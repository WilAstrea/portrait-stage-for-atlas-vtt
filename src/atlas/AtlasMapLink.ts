import type { App, WorkspaceLeaf } from 'obsidian';
import { shownConditions } from '../stage/conditions';
import type { NewPortrait } from '../stage/stageState';
import type { StageStore } from '../stage/StageStore';
import type { LiveState, Portrait, Vitals } from '../stage/types';
import { turnKey, vitalsOf, type AtlasMapState, type AtlasMapStore, type AtlasToken, type Combatant } from './atlasMap';
import { sameTag } from './atlasAssets';
import { ATLAS_VIEW_TYPE } from './atlasView';
import type { ConditionCatalog } from './conditionCatalog';
import { asToken, PortraitMatcher, type Fighter, type MatchOptions } from './fighters';
import { partyVitals } from './health';
import type { HealthBook } from './HealthBook';
import { HitWatcher } from './HitWatcher';
import { NarrativeFight, type FightMode } from './NarrativeFight';
import { writeCondition, writeConditionValue, writeHp, writePartyHp } from './tokenWrites';
import { turnPortrait } from './turnPortrait';

/** What Atlas's plugin tells other plugins: the scene players are shown. */
interface AtlasPlugin {
  readonly presentedScene?: { get(): { filePath: string } | null; onChange(listener: () => void): () => void };
}

export interface MapLinkOptions extends MatchOptions {
  /** Whether the turn moves the spotlight. */
  turnSpotlight(): boolean;
  /** Whether a fight told on the stage arranges it: who fights enters, who does not steps out. */
  arranges(): boolean;
  /** Whether the GM has the stage panel in sight. */
  panelOpen(): boolean;
  /** The fight told on the stage, kept with the plugin's data. */
  fightMode(): FightMode | null;
  setFightMode(mode: FightMode | null): void;
  /** `n` combatants found no room on the stage. */
  noRoom(n: number): void;
  /** Whose turn shows a turn portrait. */
  showcaseWho(): 'all' | 'players';
  protagonistTag(): string;
  /** The portrait a map token shows, for one brought in. */
  portraitOf(token: AtlasToken): NewPortrait;
  /** The full-size art of a token for the turn portrait (its note's, or an original), null when it has none. */
  artOf(token: AtlasToken): string | null;
}

/**
 * Ties the stage to the map players are shown, read live from the map view's own store (Atlas has no API for
 * it): each portrait finds its token (by the character's note first), and carries its health and conditions,
 * with those given to the portrait itself. In a fight told on the stage (`NarrativeFight`) the turn moves the
 * spotlight and fills the turn portrait; a change of health plays on the portrait. The GM's panel changes health and conditions through the
 * same store actions as the token's own controls, so Atlas's undo takes them back.
 */
export class AtlasMapLink {
  private watched: { readonly store: AtlasMapStore; readonly stop: () => void } | null = null;
  private lastTurn = '';
  private fighters: Fighter[] = [];
  private summary = '';
  private lastStageKey = '';
  /** What of the map was read last: Atlas's store changes many times a second (the camera, the pointer), the stage reads only these. */
  private seen: { tokens: unknown; initiative: unknown; mapPath: unknown; loaded: unknown; party: unknown } | null = null;
  /** A read in progress: a read its own writes cause runs once it ends, never inside it. */
  private reading = false;
  private again: boolean | null = null;
  private readonly listeners = new Set<() => void>();
  private readonly stops: Array<() => void>;
  private readonly matcher: PortraitMatcher;
  private readonly narrative: NarrativeFight;
  private readonly hits: HitWatcher;

  constructor(
    private readonly app: App,
    private readonly stage: StageStore,
    private readonly catalog: ConditionCatalog,
    private readonly health: HealthBook,
    private readonly options: MapLinkOptions,
  ) {
    this.hits = new HitWatcher(stage);
    this.matcher = new PortraitMatcher(options);
    this.narrative = new NarrativeFight(stage, {
      panelOpen: () => options.panelOpen(),
      arranges: () => options.arranges(),
      mode: () => options.fightMode(),
      setMode: (mode) => options.setFightMode(mode),
      portraitOf: (fighter) => options.portraitOf(asToken(fighter)),
      noRoom: (n) => options.noRoom(n),
      ended: () => health.endFight(),
    });
    this.stops = [
      // Portraits added or tied to a note find their tokens at once; the turn portrait follows its switch.
      stage.subscribe(() => {
        // Only what ties portraits to tokens, or the turn portrait's switch: the stage's own live updates change neither.
        const key = this.stageKey();
        if (key === this.lastStageKey) return;
        this.lastStageKey = key;
        this.read(false);
      }),
      catalog.onChange(() => this.read(false)),
      this.atlasPlugin()?.presentedScene?.onChange(() => this.sync()) ?? ((): void => undefined),
    ];
  }

  /** Calls `listener` when the fight's combatants, their health or the turn changed (for the panel). */
  onChange(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Watches the map players are shown (or the map last used), again after views opened or closed. */
  sync(): void {
    const store = this.mapStore();
    if (store === this.watched?.store) return;
    this.watched?.stop();
    this.watched = store ? { store, stop: store.subscribe((state) => this.onMap(state)) } : null;
    this.seen = null;
    this.lastTurn = '';
    this.hits.forgetTokens();
    this.read(true);
  }

  private onMap(state: AtlasMapState): void {
    const seen = { tokens: state.objects?.tokens, initiative: state.initiative, mapPath: state.mapPath, loaded: state.mapLoaded, party: state.partyValues };
    const last = this.seen;
    if (last && last.tokens === seen.tokens && last.initiative === seen.initiative && last.mapPath === seen.mapPath && last.loaded === seen.loaded && last.party === seen.party) return;
    this.seen = seen;
    this.read(true);
  }

  private stageKey(): string {
    const state = this.stage.get();
    return JSON.stringify([state.effects.turnPortrait, state.portraits.map((p) => [p.id, p.path, p.notePath, p.assetId, p.source, p.name, p.showHp, p.flipped, p.ownConditions])]);
  }

  /** The token resources of the watched map: which one is health. */
  private resources(): ReturnType<ConditionCatalog['resourcesForMap']> {
    return this.catalog.resourcesForMap(this.watched?.store.getState().mapPath);
  }

  /** Notes or pictures changed, and with them who a portrait is and its art: reads the map again. */
  refresh(): void {
    this.matcher.forget();
    this.read(false);
  }

  destroy(): void {
    this.watched?.stop();
    this.stops.forEach((stop) => stop());
  }

  /** The running fight's combatants, for the panel. */
  combatants(): Combatant[] {
    return this.fighters.map((f) => ({ key: f.key, name: f.name, hp: this.healthOf(f), ownHp: !this.atlasHealth(f.token, f.portrait), turn: f.turn, hidden: f.hidden }));
  }

  /** Whether the stage follows this map's fight, or will once it starts. */
  narrativeOn(): boolean {
    return this.narrative.armed(this.watched?.store.getState());
  }

  /** Tells this map's fight on the stage, or leaves the stage alone. False without a map. */
  setNarrative(on: boolean): boolean {
    if (!this.narrative.switch(this.watched?.store.getState(), on)) return false;
    if (on) this.stage.setVisible(true);
    this.lastTurn = '';
    this.read(true);
    return true;
  }

  /** The conditions tokens on the watched map may carry. */
  mapConditions(): ReturnType<ConditionCatalog['forMap']> {
    return this.catalog.forMap(this.watched?.store.getState().mapPath);
  }

  /** Damage (negative) or healing on a combatant's health: its token's, else its campaign's, else the stage's own. False for none. */
  changeHp(key: string, delta: number): boolean {
    const fighter = this.fighters.find((f) => f.key === key);
    if (!fighter) return false;
    const { token, portrait } = fighter;
    const store = this.watched?.store;
    if (token && writeHp(store?.getState(), token.id, delta, this.resources())) return true;
    if (this.atlasHealth(token, portrait)) return !token && !!portrait && writePartyHp(store, this.matcher.characterIds(portrait), delta, this.resources());
    const changed = this.health.change(fighter.healthKey, delta);
    this.read(false);
    return changed;
  }

  /** The health of a combatant Atlas keeps none for, as the GM types it. */
  setHealth(key: string, current: number, max: number): boolean {
    const fighter = this.fighters.find((f) => f.key === key);
    const set = fighter !== undefined && this.health.set(fighter.healthKey, current, max);
    this.read(false);
    return set;
  }

  setConditionValue(tokenId: string, conditionId: string, value: number): boolean {
    return writeConditionValue(this.watched?.store.getState(), tokenId, conditionId, value);
  }

  setCondition(tokenId: string, conditionId: string, on: boolean): boolean {
    return writeCondition(this.watched?.store.getState(), tokenId, conditionId, on);
  }

  private atlasPlugin(): AtlasPlugin | null {
    const plugins = (this.app as unknown as { plugins?: { plugins?: Record<string, unknown> } }).plugins?.plugins;
    return (plugins?.['atlas-vtt'] as AtlasPlugin | undefined) ?? null;
  }

  private mapStore(): AtlasMapStore | null {
    const leaves = this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE);
    const storeOf = (leaf: WorkspaceLeaf | undefined): AtlasMapStore | null =>
      (leaf?.view as unknown as { atlasStore?: AtlasMapStore } | undefined)?.atlasStore ?? null;
    const presented = this.atlasPlugin()?.presentedScene?.get()?.filePath;
    const shown = presented ? leaves.find((leaf) => storeOf(leaf)?.getState().mapPath === presented) : undefined;
    const recent = this.app.workspace.getMostRecentLeaf();
    return storeOf(shown) ?? (recent?.view.getViewType() === ATLAS_VIEW_TYPE ? storeOf(recent) : null) ?? storeOf(leaves[0]);
  }

  private read(mapChanged: boolean): void {
    if (this.reading) {
      this.again = (this.again ?? false) || mapChanged;
      return;
    }
    this.reading = true;
    try {
      this.readOnce(mapChanged);
    } finally {
      this.reading = false;
    }
    const again = this.again;
    this.again = null;
    if (again !== null) this.read(again);
  }

  /** The health Atlas keeps: the token's, or off the map what the campaign keeps for the character. */
  private atlasHealth(token: AtlasToken | undefined, portrait: Portrait | undefined): Vitals | null {
    const resources = this.resources();
    if (token) return vitalsOf(token, resources);
    return portrait ? partyVitals(this.watched?.store.getState().partyValues, this.matcher.characterIds(portrait), resources) : null;
  }

  private healthOf(fighter: Fighter): Vitals | null {
    return this.atlasHealth(fighter.token, fighter.portrait) ?? this.health.get(fighter.healthKey);
  }

  private readOnce(mapChanged: boolean): void {
    const map = this.watched?.store.getState();
    const tokens = Object.values(map?.objects?.tokens ?? {});
    this.narrative.follow(map);
    const told = this.narrative.on(map);
    if (told) this.narrative.arrange(this.matcher.fighters(map, this.stage.get().portraits));
    const portraits = this.stage.get().portraits;
    this.fighters = this.matcher.fighters(map, portraits);
    const definitions = this.catalog.byId();
    const live = new Map<string, LiveState>();
    const shownTokens = new Set<string>();
    for (const portrait of portraits) {
      // One portrait may stand for several (three goblins of one picture): it shows whoever of them holds the turn.
      const own = this.fighters.filter((f) => f.portrait?.id === portrait.id && !f.hidden);
      const fighter = own.find((f) => f.turn) ?? own[0];
      const token = fighter?.token ?? this.matcher.tokenOf(portrait, tokens);
      if (token) shownTokens.add(token.id);
      const health = this.atlasHealth(token, portrait) ?? this.health.get(fighter?.healthKey ?? this.matcher.healthKey(portrait));
      live.set(portrait.id, {
        tokenId: token?.id ?? null,
        hp: told ? health : null,
        health,
        turn: told && fighter?.turn === true,
        conditions: shownConditions(token, portrait.ownConditions, definitions),
      });
    }
    this.stage.setLive(live);
    const tag = this.options.protagonistTag();
    this.stage.setShowcase(
      told && this.stage.get().effects.turnPortrait
        ? turnPortrait(this.fighters, {
            key: turnKey(map),
            playersOnly: this.options.showcaseWho() === 'players',
            isProtagonist: (token) => (token.tags ?? []).some((t) => sameTag(t, tag)),
            artOf: (token) => this.options.artOf(token),
            healthOf: (fighter) => this.healthOf(fighter),
            definitions,
          })
        : null,
    );
    for (const figure of this.stage.get().showcase?.figures ?? []) shownTokens.add(figure.tokenId);
    this.hits.watchTokens(tokens, shownTokens, this.resources());
    this.hits.watchOffMap(live);
    this.tell();
    if (mapChanged) this.followTurn(told ? turnKey(map) : '', live);
  }

  private tell(): void {
    const summary = JSON.stringify([this.combatants(), this.mapConditions().length, this.narrativeOn()]);
    if (summary === this.summary) return;
    this.summary = summary;
    for (const listener of this.listeners) listener();
  }

  /** Whoever holds the turn takes the spotlight; a turn of someone not on stage leaves nobody in it. */
  private followTurn(key: string, live: ReadonlyMap<string, LiveState>): void {
    if (key === this.lastTurn) return;
    this.lastTurn = key;
    if (key && this.options.turnSpotlight()) this.stage.turnSpotlight(new Set([...live].flatMap(([id, { turn }]) => (turn ? [id] : []))));
  }
}

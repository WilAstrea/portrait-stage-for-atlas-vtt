import type { App } from 'obsidian';
import { shownConditions } from '../stage/conditions';
import type { StageStore } from '../stage/StageStore';
import type { LiveState, Portrait, Vitals } from '../stage/types';
import { readSceneWeather } from '../stage/weather';
import { partsOf, turnKey, vitalsOf, type AtlasMapState, type AtlasMapStore, type AtlasToken, type Combatant } from './atlasMap';
import { sameTag } from './atlasAssets';
import type { ConditionCatalog } from './conditionCatalog';
import { asToken, PortraitMatcher, tieKey, type Fighter } from './fighters';
import { partyVitals } from './health';
import type { HealthBook } from './HealthBook';
import { HitWatcher } from './HitWatcher';
import { InitiativeDesk } from './InitiativeDesk';
import { lightAt } from './mapLight';
import { NarrativeFight } from './NarrativeFight';
import type { MapLinkOptions } from './mapLinkTypes';
import { onSceneShown, shownMapStore } from './shownMap';
import { startingHealth, startingResources } from './statblockHealth';
import { writeCondition, writeConditionValue, writeHp, writePartyHp, writeStatblock } from './tokenWrites';
import { turnPortrait } from './turnPortrait';

/**
 * Ties the stage to the map players are shown, read live from the map view's own store (Atlas has no API for
 * it): each portrait finds its token (by the character's note first), and carries its health and conditions,
 * with those given to the portrait itself, and the light it stands in. In a fight told on the stage
 * (`NarrativeFight`) the turn moves the spotlight and fills the turn portrait; a change of health plays on the
 * portrait. The GM's panel changes the map through the store actions of its own controls, so Atlas's undo works.
 */
export class AtlasMapLink {
  private watched: { readonly store: AtlasMapStore; readonly stop: () => void } | null = null;
  private lastTurn = '';
  private fighters: Fighter[] = [];
  private summary = '';
  private lastStageKey = '';
  /** What of the map was read last. */
  private seen: readonly unknown[] = [];
  /** A read in progress: a read its own writes cause runs once it ends, never inside it. */
  private reading = false;
  private again: boolean | null = null;
  private readonly listeners = new Set<() => void>();
  private readonly stops: Array<() => void>;
  private readonly matcher: PortraitMatcher;
  private readonly narrative: NarrativeFight;
  /** Atlas's initiative tracker, for the panel. */
  readonly initiative: InitiativeDesk;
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
    this.initiative = new InitiativeDesk(stage, catalog, this.matcher, options, () => this.watched?.store);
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
        // Only what ties portraits to tokens, or the switches of the turn portrait and the light: the stage's own live updates change neither.
        const key = tieKey(stage.get());
        if (key === this.lastStageKey) return;
        this.lastStageKey = key;
        this.read(false);
      }),
      catalog.onChange(() => this.read(false)),
      onSceneShown(app, () => this.sync()),
    ];
  }

  /** Calls `listener` when the fight's combatants, their health or the turn changed (for the panel). */
  onChange(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Watches the map players are shown (or the map last used), again after views opened or closed. */
  sync(): void {
    const store = shownMapStore(this.app);
    if (store === this.watched?.store) return;
    this.watched?.stop();
    this.watched = store ? { store, stop: store.subscribe((state) => this.onMap(state)) } : null;
    this.seen = [];
    this.lastTurn = '';
    this.hits.forgetTokens();
    this.read(true);
  }

  private onMap(state: AtlasMapState): void {
    const seen = partsOf(state);
    if (seen.length === this.seen.length && seen.every((part, i) => part === this.seen[i])) return;
    this.seen = seen;
    this.read(true);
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
    const changed = this.health.change(fighter.healthKey, delta, this.startOf(token, portrait));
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

  private healthOf({ token, portrait, healthKey }: Pick<Fighter, 'token' | 'portrait' | 'healthKey'>): Vitals | null {
    return this.atlasHealth(token, portrait) ?? this.health.get(healthKey) ?? this.startOf(token, portrait);
  }

  /** The health its statblock gives it, until a blow is told. */
  private startOf(token: AtlasToken | undefined, portrait: Portrait | undefined): Vitals | null {
    const path = token?.statblockPath ?? (portrait && this.options.statblockOf(portrait));
    return path ? startingHealth(this.options.statblock(path), this.resources()) : null;
  }

  /** The statblock a portrait fights with: its token's on the map first, as Atlas shows it. */
  statblockOf(portrait: Portrait): string | null {
    return this.tokenOf(portrait)?.statblockPath ?? this.options.statblockOf(portrait);
  }

  private tokenOf({ tokenId }: Portrait): AtlasToken | undefined {
    return tokenId ? this.watched?.store.getState().objects?.tokens?.[tokenId] : undefined;
  }

  /** The health the statblock at `path` gives on this map, and what it adds to an initiative roll. */
  statblockSays(path: string): { health: Vitals | null; modifier: number | null } {
    return { health: startingHealth(this.options.statblock(path), this.resources()), modifier: this.initiative.modifierIn(path) };
  }

  /** The GM linked the portrait to a statblock, or took it off: its token on the map follows, and its health starts anew. */
  statblockChanged(portrait: Portrait, path: string | null): void {
    for (const { healthKey } of this.fighters.filter((f) => f.portrait?.id === portrait.id)) this.health.forget(healthKey);
    this.health.forget(this.matcher.healthKey(portrait));
    const token = this.tokenOf(portrait);
    // A link the token got in Atlas since is Atlas's to take off.
    if (token && (path || token.statblockPath === portrait.statblockPath)) writeStatblock(this.watched?.store.getState(), token.id, path, path ? startingResources(this.options.statblock(path), this.resources()) : {});
    this.read(false);
  }

  private readOnce(mapChanged: boolean): void {
    const map = this.watched?.store.getState();
    const tokens = Object.values(map?.objects?.tokens ?? {});
    this.stage.setSceneWeather(readSceneWeather(map?.weather));
    // Worked out only while the stage shows it: it changes with every step of a torch.
    const lit = this.stage.get().effects.light;
    const lightOf = (token: AtlasToken | undefined): string | null => (lit ? lightAt(map, token, this.catalog.unitDistanceForMap(map?.mapPath)) : null);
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
      const health = this.healthOf({ token, portrait, healthKey: fighter?.healthKey ?? this.matcher.healthKey(portrait) });
      live.set(portrait.id, {
        tokenId: token?.id ?? null,
        hp: told ? health : null,
        health,
        turn: told && fighter?.turn === true,
        conditions: shownConditions(token, portrait.ownConditions, definitions),
        light: lightOf(token),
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
            lightOf,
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
    const summary = JSON.stringify([this.combatants(), this.mapConditions().length, this.narrativeOn(), this.initiative.waiting(), this.initiative.round()]);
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

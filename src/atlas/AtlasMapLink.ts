import type { App, WorkspaceLeaf } from 'obsidian';
import { shownConditions } from '../stage/conditions';
import type { NewPortrait } from '../stage/stageState';
import type { StageStore } from '../stage/StageStore';
import { NO_LIVE, type LiveState, type Portrait, type Showcase, type ShowcaseFigure } from '../stage/types';
import { combatants, fightOn, onPlayersSide, tokenName, turnHolders, turnKey, vitalsOf, type AtlasMapState, type AtlasMapStore, type AtlasToken, type Combatant } from './atlasMap';
import { partyVitals } from './health';
import { writeCondition, writeConditionValue, writeHp } from './tokenWrites';
import { sameTag } from './atlasAssets';
import { ATLAS_VIEW_TYPE } from './atlasView';
import type { ConditionCatalog } from './conditionCatalog';
import { nameKey } from './originals';

/** What Atlas's plugin tells other plugins: the scene players are shown. */
interface AtlasPlugin {
  readonly presentedScene?: { get(): { filePath: string } | null; onChange(listener: () => void): () => void };
}

export interface MapLinkOptions {
  /** Whether the turn moves the spotlight. */
  turnSpotlight(): boolean;
  /** Whether a turn holder not on stage is brought in. */
  bringsIn(): boolean;
  /** Whose turn shows a turn portrait. */
  showcaseWho(): 'all' | 'players';
  protagonistTag(): string;
  /** The portrait a map token shows, for one brought in. */
  portraitOf(token: AtlasToken): NewPortrait;
  /** The full-size art of a token for the turn portrait (its note's, or an original), null when it has none. */
  artOf(token: AtlasToken): string | null;
  /** The library tokens that link the note at `path` (none until Atlas's library is read). */
  tokensOfNote(path: string): readonly string[];
  /** Whether `portraitPath` is what the stage shows for a token picture (its original, found or chosen). */
  showsPicture(portraitPath: string, tokenPicture: string, name: string): boolean;
}

/**
 * Ties the stage to the map players are shown, read live from the map view's own store (Atlas has no API for
 * it): each portrait finds its token (by the character's note first), and carries its health and conditions,
 * with those given to the portrait itself; the turn of the fight moves the spotlight and fills the turn
 * portrait; a change of health plays on the portrait. The GM's panel changes health and conditions through the
 * same store actions as the token's own controls, so Atlas's undo takes them back.
 */
export class AtlasMapLink {
  private watched: { readonly store: AtlasMapStore; readonly stop: () => void } | null = null;
  private lastTurn = '';
  private lastHp = new Map<string, number>();
  private summary = '';
  private lastStageKey = '';
  /** What of the map was read last: Atlas's store changes many times a second (the camera, the pointer), the stage reads only these. */
  private seen: { tokens: unknown; initiative: unknown; mapPath: unknown; party: unknown } | null = null;
  /** A read in progress: a read its own writes cause runs once it ends, never inside it. */
  private reading = false;
  private again: boolean | null = null;
  private readonly listeners = new Set<() => void>();
  private readonly stops: Array<() => void>;

  constructor(
    private readonly app: App,
    private readonly stage: StageStore,
    private readonly catalog: ConditionCatalog,
    private readonly options: MapLinkOptions,
  ) {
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
    this.lastHp = new Map();
    this.read(true);
  }

  private onMap(state: AtlasMapState): void {
    const seen = { tokens: state.objects?.tokens, initiative: state.initiative, mapPath: state.mapPath, party: state.partyValues };
    const last = this.seen;
    if (last && last.tokens === seen.tokens && last.initiative === seen.initiative && last.mapPath === seen.mapPath && last.party === seen.party) return;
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

  /** Reads the map again: a character's note may name other art for the turn portrait. */
  refresh(): void {
    this.read(false);
  }

  destroy(): void {
    this.watched?.stop();
    this.stops.forEach((stop) => stop());
  }

  /** The running fight's combatants, for the panel. */
  combatants(): Combatant[] {
    return combatants(this.watched?.store.getState(), this.resources());
  }

  /** The conditions tokens on the watched map may carry. */
  mapConditions(): ReturnType<ConditionCatalog['forMap']> {
    return this.catalog.forMap(this.watched?.store.getState().mapPath);
  }

  /** Damage (negative) or healing on the token's health (`writeHp`). False without a map or health. */
  changeHp(tokenId: string, delta: number): boolean {
    return writeHp(this.watched?.store.getState(), tokenId, delta, this.resources());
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

  private readOnce(mapChanged: boolean): void {
    const map = this.watched?.store.getState();
    const tokens = Object.values(map?.objects?.tokens ?? {});
    const fighting = fightOn(map);
    const holders = new Set(turnHolders(map));
    const definitions = this.catalog.byId();
    const resources = this.resources();
    const live = new Map<string, LiveState>();
    const holding = new Set<string>();
    const shownTokens = new Set<string>();
    for (const portrait of this.stage.get().portraits) {
      const token = this.tokenOf(portrait, tokens);
      if (!token) {
        // Off the map, a player character still has the health its campaign keeps.
        const health = partyVitals(map?.partyValues, this.characterIds(portrait), resources);
        live.set(portrait.id, { ...NO_LIVE, hp: fighting ? health : null, health, conditions: shownConditions(undefined, portrait.ownConditions, definitions) });
        continue;
      }
      const health = vitalsOf(token, resources);
      shownTokens.add(token.id);
      const turn = holders.has(token.id);
      if (turn) holding.add(portrait.id);
      live.set(portrait.id, {
        tokenId: token.id,
        hp: fighting ? health : null,
        health,
        turn,
        conditions: shownConditions(token, portrait.ownConditions, definitions),
      });
    }
    this.stage.setLive(live);
    this.stage.setShowcase(this.showcase(map, tokens, holders, definitions, resources));
    for (const figure of this.stage.get().showcase?.figures ?? []) shownTokens.add(figure.tokenId);
    this.playHealth(tokens, shownTokens, resources);
    this.tell();
    if (mapChanged) this.followTurn(map, tokens, holders, holding);
  }

  /** Who holds the turn, as the turn portrait shows them; null when it is off, outside a fight, or nobody has art. */
  private showcase(map: ReturnType<AtlasMapStore['getState']> | undefined, tokens: readonly AtlasToken[], holders: ReadonlySet<string>, definitions: ReturnType<ConditionCatalog['byId']>, resources: ReturnType<ConditionCatalog['resourcesForMap']>): Showcase | null {
    const state = this.stage.get();
    if (!state.effects.turnPortrait || !fightOn(map) || holders.size === 0) return null;
    const players = this.options.showcaseWho() === 'players';
    const tag = this.options.protagonistTag();
    const figures: ShowcaseFigure[] = [];
    for (const token of tokens) {
      if (!holders.has(token.id) || token.isHidden) continue;
      if (players && !onPlayersSide(token) && !(token.tags ?? []).some((t) => sameTag(t, tag))) continue;
      const portrait = state.portraits.find((p) => this.tokenOf(p, [token]));
      const path = portrait?.path ?? this.options.artOf(token);
      if (!path) continue;
      figures.push({
        tokenId: token.id,
        path,
        name: portrait?.name ?? tokenName(token),
        flipped: portrait?.flipped ?? false,
        hp: vitalsOf(token, resources),
        showHp: portrait?.showHp ?? true,
        conditions: shownConditions(token, portrait?.ownConditions, definitions),
      });
    }
    return figures.length > 0 ? { key: turnKey(map), figures } : null;
  }

  /** A change of health on a token the stage shows plays on its portrait: the first reading of a token plays nothing. */
  private playHealth(tokens: readonly AtlasToken[], shown: ReadonlySet<string>, resources: ReturnType<ConditionCatalog['resourcesForMap']>): void {
    const seen = new Map<string, number>();
    for (const token of tokens) {
      const hp = vitalsOf(token, resources);
      if (!hp) continue;
      // Temporary hit points count: a blow they take is a blow.
      const health = hp.current + hp.temp;
      seen.set(token.id, health);
      const before = this.lastHp.get(token.id);
      if (before !== undefined && before !== health && shown.has(token.id)) this.stage.pulse({ kind: 'hit', tokenId: token.id, amount: health - before });
    }
    this.lastHp = seen;
  }

  private tell(): void {
    const summary = JSON.stringify([this.combatants(), this.mapConditions().length]);
    if (summary === this.summary) return;
    this.summary = summary;
    for (const listener of this.listeners) listener();
  }

  private followTurn(map: ReturnType<AtlasMapStore['getState']> | undefined, tokens: readonly AtlasToken[], holders: ReadonlySet<string>, holding: ReadonlySet<string>): void {
    if (!this.options.turnSpotlight()) return;
    const key = turnKey(map);
    if (key === this.lastTurn) return;
    const ended = this.lastTurn !== '' && key === '';
    this.lastTurn = key;
    // The fight ended: the spotlight it gave goes.
    if (ended) this.stage.turnSpotlight(new Set());
    if (!key) return;
    if (holding.size === 0 && this.options.bringsIn()) {
      for (const token of tokens) if (holders.has(token.id) && token.imagePath && !token.isHidden) this.stage.add(this.options.portraitOf(token));
      const brought = new Set(this.stage.get().portraits.filter((p) => tokens.some((t) => holders.has(t.id) && this.tokenOf(p, [t]))).map((p) => p.id));
      this.stage.turnSpotlight(brought);
      return;
    }
    // Whoever holds the turn takes the spotlight; a turn of someone not on stage leaves nobody in it.
    this.stage.turnSpotlight(holding);
  }

  /** The library tokens a portrait may be: the one it came from, else those that link its character's note. */
  private characterIds({ assetId, notePath }: Portrait): readonly string[] {
    return assetId ? [assetId] : notePath ? this.options.tokensOfNote(notePath) : [];
  }

  /** The token a portrait shows: by the character's note, the library token, the picture, then the name. */
  private tokenOf(portrait: Portrait, tokens: readonly AtlasToken[]): AtlasToken | undefined {
    const visible = tokens.filter((t) => !t.isHidden);
    const note = portrait.notePath;
    return (
      (note ? visible.find((t) => t.notePath === note || t.statblockPath === note) : undefined) ??
      (portrait.assetId ? visible.find((t) => t.assetId === portrait.assetId) : undefined) ??
      visible.find((t) => t.imagePath !== undefined && (t.imagePath === portrait.source || t.imagePath === portrait.path)) ??
      visible.find((t) => t.imagePath !== undefined && this.options.showsPicture(portrait.path, t.imagePath, tokenName(t))) ??
      visible.find((t) => nameKey(tokenName(t)) !== '' && nameKey(tokenName(t)) === nameKey(portrait.name))
    );
  }
}

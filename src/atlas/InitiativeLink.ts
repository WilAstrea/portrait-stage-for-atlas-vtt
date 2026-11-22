import type { App, WorkspaceLeaf } from 'obsidian';
import type { NewPortrait } from '../stage/stageState';
import type { StageStore } from '../stage/StageStore';
import type { LiveState, Portrait, Vitals } from '../stage/types';
import { ATLAS_VIEW_TYPE } from './atlasView';
import { nameKey } from './originals';

/** The parts of Atlas's map state the link reads (`ViewAtlasState` in Atlas). */
interface AtlasToken {
  readonly id: string;
  readonly imagePath?: string;
  readonly assetId?: string;
  readonly name?: string;
  readonly statblockName?: string | null;
  readonly isHidden?: boolean;
  readonly resources?: Record<string, { current?: unknown; max?: unknown } | undefined>;
}
interface AtlasEntry {
  readonly tokenId: string;
  readonly isActive?: boolean;
  readonly delayed?: boolean;
  readonly sitsOut?: boolean;
}
interface AtlasMapState {
  readonly mapPath?: string | null;
  readonly objects?: { readonly tokens?: Record<string, AtlasToken> };
  readonly initiative?: { readonly isActive?: boolean; readonly round?: number; readonly entries?: readonly AtlasEntry[] };
}
interface AtlasMapStore {
  getState(): AtlasMapState;
  subscribe(listener: (state: AtlasMapState) => void): () => void;
}
/** What Atlas's plugin tells other plugins: the scene players are shown. */
interface AtlasPlugin {
  readonly presentedScene?: { get(): { filePath: string } | null; onChange(listener: () => void): () => void };
}

/** Atlas's key of hit points among a token's resources (`HP_RESOURCE` in Atlas). */
const HP_KEY = 'hp';

export interface InitiativeLinkOptions {
  /** Whether the turn moves the spotlight. */
  enabled(): boolean;
  /** Whether a turn holder not on stage is brought in. */
  bringsIn(): boolean;
  /** The portrait an Atlas map token shows, for one brought in. */
  portraitOf(token: { imagePath: string; name: string; assetId: string | null }): NewPortrait;
  /** Whether `portraitPath` is what the stage shows for a token picture (its original, found or chosen). */
  showsPicture(portraitPath: string, tokenPicture: string, name: string): boolean;
}

/**
 * Follows the fight of the map players are shown: the portraits of whoever holds the turn take the
 * spotlight when it passes, and every portrait whose token stands on that map carries its health, read
 * live from the token. Atlas has no API for this; it reads the map view's own store, as Atlas's player
 * window does.
 */
export class InitiativeLink {
  private watched: { readonly store: AtlasMapStore; readonly stop: () => void } | null = null;
  private lastTurn = '';
  private readonly stopStage: () => void;
  private readonly stopPresented: () => void;

  constructor(private readonly app: App, private readonly stage: StageStore, private readonly options: InitiativeLinkOptions) {
    // Portraits added or replaced find their tokens at once.
    this.stopStage = stage.subscribe(() => this.read(false));
    const atlas = this.atlasPlugin();
    this.stopPresented = atlas?.presentedScene?.onChange(() => this.sync()) ?? ((): void => undefined);
  }

  /** Watches the map players are shown (or the map last used), again after views opened or closed. */
  sync(): void {
    const store = this.mapStore();
    if (store === this.watched?.store) return;
    this.watched?.stop();
    this.watched = store ? { store, stop: store.subscribe(() => this.read(true)) } : null;
    this.lastTurn = '';
    this.read(true);
  }

  destroy(): void {
    this.watched?.stop();
    this.stopStage();
    this.stopPresented();
  }

  private atlasPlugin(): AtlasPlugin | null {
    const plugins = (this.app as unknown as { plugins?: { plugins?: Record<string, unknown> } }).plugins?.plugins;
    return (plugins?.['atlas-vtt'] as AtlasPlugin | undefined) ?? null;
  }

  private mapStore(): AtlasMapStore | null {
    const leaves = this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE);
    const storeOf = (leaf: WorkspaceLeaf | undefined): AtlasMapStore | null =>
      ((leaf?.view as unknown as { atlasStore?: AtlasMapStore } | undefined)?.atlasStore) ?? null;
    const presented = this.atlasPlugin()?.presentedScene?.get()?.filePath;
    const shown = presented ? leaves.find((leaf) => storeOf(leaf)?.getState().mapPath === presented) : undefined;
    const recent = this.app.workspace.getMostRecentLeaf();
    return storeOf(shown) ?? (recent?.view.getViewType() === ATLAS_VIEW_TYPE ? storeOf(recent) : null) ?? storeOf(leaves[0]);
  }

  /** Reads the map: each portrait's health and turn, and on a new turn, the spotlight. */
  private read(mapChanged: boolean): void {
    const map = this.watched?.store.getState();
    const tokens = Object.values(map?.objects?.tokens ?? {});
    const fight = map?.initiative;
    const holders = new Set(
      fight?.isActive ? (fight.entries ?? []).filter((e) => e.isActive && !e.delayed && !e.sitsOut).map((e) => e.tokenId) : [],
    );
    const live = new Map<string, LiveState>();
    const holding = new Set<string>();
    for (const portrait of this.stage.get().portraits) {
      const token = this.tokenOf(portrait, tokens);
      if (!token) continue;
      const turn = holders.has(token.id);
      if (turn) holding.add(portrait.id);
      live.set(portrait.id, { hp: fight?.isActive ? vitalsOf(token) : null, turn });
    }
    this.stage.setLive(live);
    if (!mapChanged || !this.options.enabled()) return;
    const turnKey = fight?.isActive ? `${fight.round ?? 0}|${[...holders].sort().join(',')}` : '';
    if (turnKey === this.lastTurn) return;
    const fightEnded = this.lastTurn !== '' && turnKey === '';
    this.lastTurn = turnKey;
    // The fight ended: the spotlight it gave goes.
    if (fightEnded) this.stage.turnSpotlight(new Set());
    if (!turnKey) return;
    if (holding.size === 0 && this.options.bringsIn()) this.bringIn(tokens.filter((t) => holders.has(t.id)));
    // Whoever holds the turn takes the spotlight; a turn of someone not on stage leaves nobody in it.
    else this.stage.turnSpotlight(holding);
  }

  private bringIn(tokens: readonly AtlasToken[]): void {
    for (const token of tokens) {
      if (!token.imagePath || token.isHidden) continue;
      this.stage.add(this.options.portraitOf({ imagePath: token.imagePath, name: tokenName(token), assetId: token.assetId ?? null }));
    }
    const ids = new Set(this.stage.get().portraits.filter((p) => tokens.some((t) => this.tokenOf(p, [t]))).map((p) => p.id));
    if (ids.size > 0) this.stage.turnSpotlight(ids);
  }

  /** The token on the map a portrait shows: the same library token, the same picture, or the same name. */
  private tokenOf(portrait: Portrait, tokens: readonly AtlasToken[]): AtlasToken | undefined {
    const visible = tokens.filter((t) => !t.isHidden);
    return (
      (portrait.assetId ? visible.find((t) => t.assetId === portrait.assetId) : undefined) ??
      visible.find((t) => t.imagePath !== undefined && (t.imagePath === portrait.source || t.imagePath === portrait.path)) ??
      visible.find((t) => t.imagePath !== undefined && this.options.showsPicture(portrait.path, t.imagePath, tokenName(t))) ??
      visible.find((t) => nameKey(tokenName(t)) !== '' && nameKey(tokenName(t)) === nameKey(portrait.name))
    );
  }
}

function tokenName(token: AtlasToken): string {
  return token.name || token.statblockName || '';
}

function vitalsOf(token: AtlasToken): Vitals | null {
  const hp = token.resources?.[HP_KEY];
  const current = Number(hp?.current);
  const max = Number(hp?.max);
  return hp && Number.isFinite(current) && Number.isFinite(max) && max > 0 ? { current, max } : null;
}

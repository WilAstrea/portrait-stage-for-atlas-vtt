import type { Vitals } from '../stage/types';

/** The parts of an Atlas map token the stage reads (`TokenEntity` in Atlas). */
export interface AtlasToken {
  readonly id: string;
  readonly kind?: string;
  readonly imagePath?: string;
  readonly assetId?: string;
  readonly name?: string;
  readonly statblockName?: string | null;
  readonly notePath?: string;
  readonly statblockPath?: string;
  readonly isHidden?: boolean;
  readonly side?: string;
  readonly tags?: readonly string[];
  readonly vision?: { readonly enabled?: boolean };
  readonly conditions?: readonly string[];
  readonly conditionValues?: Readonly<Record<string, number>>;
  readonly resources?: Readonly<Record<string, { readonly current?: unknown; readonly max?: unknown } | undefined>>;
}

export interface AtlasEntry {
  readonly tokenId: string;
  readonly isActive?: boolean;
  readonly delayed?: boolean;
  readonly sitsOut?: boolean;
}

/** The parts of an Atlas map view's state the stage reads (`ViewAtlasState` in Atlas). */
export interface AtlasMapState {
  readonly mapPath?: string | null;
  readonly objects?: { readonly tokens?: Readonly<Record<string, AtlasToken>> };
  readonly initiative?: { readonly isActive?: boolean; readonly round?: number; readonly entries?: readonly AtlasEntry[] };
}

/** The store actions of an Atlas map view the stage calls: the same the token's own controls call. */
export interface AtlasMapActions {
  updateTokens?(entries: Array<{ id: string; changes: { resources: Record<string, unknown> } }>): void;
  setTokensCondition?(tokenIds: string[], conditionId: string, active: boolean): void;
}

export interface AtlasMapStore {
  getState(): AtlasMapState & AtlasMapActions;
  subscribe(listener: (state: AtlasMapState) => void): () => void;
}

/** Atlas's key of hit points among a token's resources (`HP_RESOURCE` in Atlas). */
export const HP_KEY = 'hp';

export const tokenName = (token: AtlasToken): string => token.name || token.statblockName || '';

export function vitalsOf(token: AtlasToken): Vitals | null {
  const hp = token.resources?.[HP_KEY];
  const current = Number(hp?.current);
  const max = Number(hp?.max);
  return hp && Number.isFinite(current) && Number.isFinite(max) && max > 0 ? { current, max } : null;
}

/** Whether the fight is running. */
export const fightOn = (map: AtlasMapState | undefined): boolean => map?.initiative?.isActive === true;

/** The ids of the tokens that hold the turn now: the active combatant (by sides, those marked active). */
export function turnHolders(map: AtlasMapState | undefined): string[] {
  if (!fightOn(map)) return [];
  return (map?.initiative?.entries ?? []).filter((e) => e.isActive && !e.delayed && !e.sitsOut).map((e) => e.tokenId);
}

/** What tells one turn from the next: the round and who holds it; '' outside a fight. */
export function turnKey(map: AtlasMapState | undefined): string {
  return fightOn(map) ? `${map?.initiative?.round ?? 0}|${turnHolders(map).sort().join(',')}` : '';
}

/**
 * Whether a token fights on the players' side, as Atlas's `sideOf` reads it: its side when set, else a
 * token with vision is the party's.
 */
export const onPlayersSide = (token: AtlasToken): boolean => (token.side ? token.side === 'players' : token.vision?.enabled === true);

/** A combatant of the running fight, as the GM's panel lists it. */
export interface Combatant {
  readonly tokenId: string;
  readonly name: string;
  readonly hp: Vitals | null;
  readonly turn: boolean;
  readonly hidden: boolean;
}

/** The fight's combatants in the tracker's order; none outside a fight. */
export function combatants(map: AtlasMapState | undefined): Combatant[] {
  if (!fightOn(map)) return [];
  const tokens = map?.objects?.tokens ?? {};
  const holders = new Set(turnHolders(map));
  return (map?.initiative?.entries ?? []).flatMap((entry) => {
    const token = tokens[entry.tokenId];
    if (!token) return [];
    return [{ tokenId: token.id, name: tokenName(token), hp: vitalsOf(token), turn: holders.has(token.id), hidden: token.isHidden === true }];
  });
}

import type { Vitals } from '../stage/types';

export { vitalsOf, type ResourceDefinition } from './health';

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
  readonly id?: string;
  /** None for a player at the table or an enemy added by name. */
  readonly tokenId?: string;
  /** A player at the table: a member of the collection's party. */
  readonly partyMemberId?: string;
  readonly name?: string;
  readonly imagePath?: string;
  /** The GM keeps it from the players' list. */
  readonly hiddenFromPlayers?: boolean;
  readonly isActive?: boolean;
  readonly delayed?: boolean;
  readonly sitsOut?: boolean;
}

/** The parts of an Atlas map view's state the stage reads (`ViewAtlasState` in Atlas). */
export interface AtlasMapState {
  readonly mapPath?: string | null;
  /** False while the scene's file is being read: what the state holds then is not the map's. */
  readonly mapLoaded?: boolean;
  readonly objects?: { readonly tokens?: Readonly<Record<string, AtlasToken>> };
  readonly initiative?: { readonly isActive?: boolean; readonly round?: number; readonly entries?: readonly AtlasEntry[] };
  /** The played campaign's values of its player characters (Atlas 0.21): their health off the map too. */
  readonly partyValues?: Readonly<Record<string, unknown>>;
}

/** The store actions of an Atlas map view the stage calls: the same the token's own controls call. */
export interface AtlasMapActions {
  updateTokens?(entries: Array<{ id: string; changes: { resources: Record<string, unknown> } }>): void;
  setTokensCondition?(tokenIds: string[], conditionId: string, active: boolean): void;
  setTokensConditionValue?(tokenIds: string[], conditionId: string, value: number): void;
}

export interface AtlasMapStore {
  getState(): AtlasMapState & AtlasMapActions;
  setState?(changes: { partyValues: Readonly<Record<string, unknown>> }): void;
  subscribe(listener: (state: AtlasMapState) => void): () => void;
}

export const tokenName = (token: AtlasToken): string => token.name || token.statblockName || '';

/** Whether the fight is running. */
export const fightOn = (map: AtlasMapState | undefined): boolean => map?.initiative?.isActive === true;

/** Whether the turn is this combatant's: one that delayed, or sits the round out, does not hold it. */
export const holdsTurn = (entry: AtlasEntry): boolean => entry.isActive === true && !entry.delayed && !entry.sitsOut;

/** What tells one turn from the next: the round and who holds it, on the map or off it; '' outside a fight. */
export function turnKey(map: AtlasMapState | undefined): string {
  if (!fightOn(map)) return '';
  const holders = (map?.initiative?.entries ?? []).filter(holdsTurn).map((e) => e.id ?? e.tokenId ?? e.name ?? '');
  return `${map?.initiative?.round ?? 0}|${holders.sort().join(',')}`;
}

/**
 * Whether a token fights on the players' side, as Atlas's `sideOf` reads it: its side when set, else a
 * token with vision is the party's.
 */
export const onPlayersSide = (token: AtlasToken): boolean => (token.side ? token.side === 'players' : token.vision?.enabled === true);

/** A combatant of the running fight, as the GM's panel lists it. */
export interface Combatant {
  /** What the panel names it by when it changes its health. */
  readonly key: string;
  readonly name: string;
  /** Null while nobody told it: the panel asks for it. */
  readonly hp: Vitals | null;
  /** Its health is the stage's own (Atlas keeps none for it), so its maximum can be typed anew. */
  readonly ownHp: boolean;
  readonly turn: boolean;
  readonly hidden: boolean;
}

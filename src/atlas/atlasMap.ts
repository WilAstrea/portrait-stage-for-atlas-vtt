import type { Vitals } from '../stage/types';
import type { InitiativeRules } from './initiativeRules';

export { vitalsOf, type ResourceDefinition } from './health';

export interface AtlasPoint {
  readonly x: number;
  readonly y: number;
}

/** What a light gives off (`LightEmission` in Atlas), its distances in the game's units. */
export interface AtlasEmission {
  readonly bright?: number;
  readonly dim?: number;
  readonly color?: string;
  readonly intensity?: number;
  /** Magical darkness: nothing within `dim` is lit. */
  readonly darkness?: boolean;
  /** The width of its beam in degrees; none for one that shines all round. */
  readonly angle?: number;
}

/** A light on the map (`LightSource` in Atlas). */
export interface AtlasLight extends AtlasPoint {
  readonly emission: AtlasEmission;
  readonly hidden?: boolean;
  readonly rotation?: number;
  readonly activeBelowAmbient?: number;
}

/** A part of the map with ambient light of its own (`LightZone` in Atlas). */
export interface AtlasLightZone {
  readonly polygon?: readonly AtlasPoint[];
  readonly ambient?: number;
  readonly ambientColor?: string;
}

/** The parts of an Atlas map token the stage reads (`TokenEntity` in Atlas). */
export interface AtlasToken {
  readonly id: string;
  readonly kind?: string;
  readonly x?: number;
  readonly y?: number;
  readonly rotation?: number;
  /** The light it carries. */
  readonly light?: AtlasEmission;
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
  readonly statblockPath?: string;
  /** What it rolled, its modifier added. */
  readonly initiative?: number;
  /** Neither rolled nor typed yet. */
  readonly awaitingInitiative?: boolean;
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
  readonly objects?: {
    readonly tokens?: Readonly<Record<string, AtlasToken>>;
    readonly lights?: Readonly<Record<string, AtlasLight>>;
    readonly lightZones?: Readonly<Record<string, AtlasLightZone>>;
  };
  readonly grid?: { readonly size?: number; readonly unitDistanceOverride?: number } | null;
  readonly lighting?: { readonly enabled?: boolean; readonly ambient?: number; readonly ambientColor?: string };
  /** The scene's weather; read with `readSceneWeather`. */
  readonly weather?: unknown;
  readonly initiative?: { readonly isActive?: boolean; readonly round?: number; readonly entries?: readonly AtlasEntry[] };
  /** The played campaign's values of its player characters (Atlas 0.21): their health off the map too. */
  readonly partyValues?: Readonly<Record<string, unknown>>;
}

/** A combatant for Atlas's tracker (`NewInitiativeEntry` in Atlas). */
export interface NewEntry extends Omit<AtlasEntry, 'id' | 'isActive'> {
  readonly name: string;
  readonly initiative: number;
  readonly initiativeModifier: number;
  readonly imagePath: string;
  readonly isNPC: boolean;
}

/** The store actions of an Atlas map view the stage calls: the same the token's own controls call. */
export interface AtlasMapActions {
  updateTokens?(entries: Array<{ id: string; changes: { resources?: Record<string, unknown> | undefined; statblockPath?: string | undefined; overriddenMax?: undefined } }>): void;
  setTokensCondition?(tokenIds: string[], conditionId: string, active: boolean): void;
  setTokensConditionValue?(tokenIds: string[], conditionId: string, value: number): void;
  addToInitiative?(entry: NewEntry): string;
  updateInitiativeEntry?(id: string, changes: { initiative?: number; awaitingInitiative?: true }): void;
  removeFromInitiative?(id: string): void;
  resetInitiative?(): void;
  /** Everyone but the players at the table rolls `roll`, with their statblocks' modifiers by entry id. */
  rollAllInitiative?(roll: string, modifiers: ReadonlyMap<string, number>): void;
  rollEntryInitiative?(id: string, roll: string, modifier: number | null): void;
  startCombat?(rules: InitiativeRules): void;
  endCombat?(): void;
  nextTurn?(): void;
  previousTurn?(): void;
}

export interface AtlasMapStore {
  getState(): AtlasMapState & AtlasMapActions;
  setState?(changes: { partyValues: Readonly<Record<string, unknown>> }): void;
  subscribe(listener: (state: AtlasMapState) => void): () => void;
}

export const tokenName = (token: AtlasToken): string => token.name || token.statblockName || '';

/** What the stage reads of a map: Atlas's store changes many times a second (the camera, the pointer), these seldom do. */
export const partsOf = (map: AtlasMapState): readonly unknown[] =>
  [map.objects?.tokens, map.initiative, map.mapPath, map.mapLoaded, map.partyValues, map.weather, map.lighting, map.objects?.lights, map.objects?.lightZones, map.grid];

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

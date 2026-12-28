import type { LiveCondition } from './conditions';
import { NO_EFFECTS, type StageEffects } from './effects';

/** How many places the stage starts with, and how many it may grow to: always even, as many on each side. */
export const MIN_PLACES = 6;
export const MAX_PLACES = 12;

/** A portrait standing on the stage. */
export interface Portrait {
  /** Unique per showing; a portrait removed and shown again gets a new one, so it enters again. */
  readonly id: string;
  /** Vault path of the image. */
  readonly path: string;
  readonly name: string;
  /** Position from left (0) to right (the stage's places less one). */
  readonly slot: number;
  readonly flipped: boolean;
  /** Size relative to the stage's portrait height, in percent (100 = the configured height). */
  readonly scale: number;
  readonly spotlight: boolean;
  /** Out of the scene for now: drawn grey and lower, ready to step back in. Never has the spotlight. */
  readonly benched: boolean;
  /** Moved by hand from its place, percent of the stage's width (negative: to the left). */
  readonly offsetPct: number;
  /** Raised (positive) or sunk by hand, percent of the stage's height. */
  readonly raisePct: number;
  /** Whether the map's light falls on it, while the stage follows that light. */
  readonly lit: boolean;
  /** The Atlas token it came from (its library id and Atlas's copy of its picture), to find it on the map. */
  readonly assetId: string | null;
  readonly source: string | null;
  /** The character's note: the hub that ties portrait, token, statblock and turn together. */
  readonly notePath: string | null;
  /** The statblock the GM linked to it: its health and initiative, with or without a token on the map. */
  readonly statblockPath: string | null;
  /** Whether its health bar may show while its token is in a fight. */
  readonly showHp: boolean;
  /** Conditions given to the portrait itself while it had no token on the map: their level by id (1 for one without levels). */
  readonly ownConditions: Readonly<Record<string, number>>;
  /** Its token on the map players are shown, found anew whenever the map changes; never saved. */
  readonly tokenId: string | null;
  /** Its health while a fight runs on that map: what the stage's bar shows; never saved. */
  readonly hp: Vitals | null;
  /** Its health now, in a fight or out of one, its token on the map or off it: what the panel shows; never saved. */
  readonly health: Vitals | null;
  /** Its token holds the turn of the fight now; never saved. */
  readonly turn: boolean;
  /** The conditions it shows now, its token's and its own; never saved. */
  readonly conditions: readonly LiveCondition[];
  /** The colour of the light where it stands on the map (`#rrggbb`), null in a scene without dynamic lighting; never saved. */
  readonly light: string | null;
}

/** A token's health as the stage shows it: what is left of it (for health that fills with damage, the marks not taken). */
export interface Vitals {
  readonly current: number;
  readonly max: number;
  /** Temporary hit points on top, 0 for none. */
  readonly temp: number;
}

/** What the map tells about a portrait now: its token, its health and conditions, whether it holds the turn. */
export interface LiveState {
  readonly tokenId: string | null;
  readonly hp: Vitals | null;
  readonly health: Vitals | null;
  readonly turn: boolean;
  readonly conditions: readonly LiveCondition[];
  readonly light: string | null;
}

export const NO_LIVE: LiveState = { tokenId: null, hp: null, health: null, turn: false, conditions: [], light: null };

/** Whoever holds the turn of a fight, as the turn portrait shows them: their art, health and conditions. */
export interface ShowcaseFigure {
  /** Its token's id; for one with no token on the map, its portrait's, else the combatant's own. */
  readonly tokenId: string;
  readonly path: string;
  readonly name: string;
  readonly flipped: boolean;
  readonly hp: Vitals | null;
  readonly showHp: boolean;
  readonly conditions: readonly LiveCondition[];
  readonly light: string | null;
}

/** The turn portrait of a running fight; `key` tells one turn from the next. Never saved. */
export interface Showcase {
  readonly key: string;
  readonly figures: readonly ShowcaseFigure[];
}

/** What players see: the portraits and whether the stage is shown at all. */
export interface StageState {
  readonly portraits: readonly Portrait[];
  /** How many places it has now (`MIN_PLACES` to `MAX_PLACES`). */
  readonly places: number;
  /** False hides the portraits without forgetting who is on stage; the effects stay. */
  readonly visible: boolean;
  readonly effects: StageEffects;
  /** While a fight runs and the turn portrait is on: who holds the turn. Never saved. */
  readonly showcase: Showcase | null;
}

/** Remembered for an image across showings: how big it stands and which way it looks. */
export interface ImagePrefs {
  readonly scale: number;
  readonly flipped: boolean;
}

export type LayoutMode = 'sides' | 'spread';
export type EntranceStyle = 'slide' | 'fade' | 'rise';

export interface StageLook {
  /** `sides`: half the places on each side with a gap in the middle (visual novel). `spread`: who is on stage, evenly across it. */
  layout: LayoutMode;
  /** Portrait height as a percentage of the player window's height. */
  heightPct: number;
  /** Distance of the portraits' feet from the window's bottom, percent of its height. */
  bottomPct: number;
  /** Centre of the outermost places from the window's sides, percent of its width. */
  edgePct: number;
  /** Distance between neighbouring places, percent of the width. */
  spacingPct: number;
  /** Brightness of portraits out of the spotlight while someone has it, 0–100. */
  dimPct: number;
  entrance: EntranceStyle;
  /** Length of entrances, exits and spotlight changes, in milliseconds. */
  durationMs: number;
  /** How far a portrait out of the scene sinks, percent of its height. */
  benchDropPct: number;
  /** Whether the spotlight brings a portrait in front of the others; otherwise place 1 stays in front of 2, and so on. */
  spotlightFront: boolean;
  /** How dark the edges of the window grow while portraits are on stage, 0–100; 0 shows no vignette. */
  vignettePct: number;
  /** How much the map blurs behind the portraits when the blur is on, in pixels. */
  blurPx: number;
  /** The spotlight brings the film bars while anyone has it. */
  spotlightCinema: boolean;
  /** When a portrait's health bar shows: during its turn, always (in a fight), or never. */
  hpMode: 'turn' | 'always' | 'never';
  /** The side the turn portrait stands on. */
  showcaseSide: 'left' | 'right';
  /** The turn portrait's height, percent of the frame between the film bars. */
  showcaseHeightPct: number;
  /** Whose turn shows a turn portrait: everyone with art, or the players' side alone. */
  showcaseWho: 'all' | 'players';
}

export const DEFAULT_LOOK: StageLook = {
  layout: 'sides',
  heightPct: 82,
  bottomPct: 0,
  edgePct: 10,
  spacingPct: 12,
  dimPct: 45,
  entrance: 'slide',
  durationMs: 450,
  benchDropPct: 8,
  spotlightFront: true,
  vignettePct: 40,
  blurPx: 6,
  spotlightCinema: true,
  hpMode: 'always',
  showcaseSide: 'left',
  showcaseHeightPct: 100,
  showcaseWho: 'all',
};

/** A portrait as a saved scene keeps it: everything but the id of its showing and what the map tells now. */
export type ScenePortrait = Omit<Portrait, 'id' | 'tokenId' | 'hp' | 'health' | 'turn' | 'conditions' | 'light' | 'ownConditions'>;

/** A stage arrangement saved to come back to: who stands where, and how. */
export interface SavedScene {
  readonly id: string;
  readonly name: string;
  readonly portraits: readonly ScenePortrait[];
  /** The places its stage had; unset, the fewest. */
  readonly places?: number;
}

export const EMPTY_STAGE: StageState = { portraits: [], places: MIN_PLACES, visible: true, effects: NO_EFFECTS, showcase: null };

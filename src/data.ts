import { getLanguage } from 'obsidian';
import { readHealth } from './atlas/HealthBook';
import { readFightMode, type FightMode } from './atlas/NarrativeFight';
import { readScenes } from './stage/stageState';
import { DEFAULT_LOOK, type ImagePrefs, type SavedScene, type StageLook, type StageState, type Vitals } from './stage/types';

export interface PluginData {
  look: StageLook;
  eyeButton: boolean;
  stage: StageState | null;
  imagePrefs: Record<string, ImagePrefs>;
  /** Whether the first-run tutorial was shown. */
  /** The version of the tour last seen, '' for none. */
  tutorialVersion: string;
  /** The Atlas tag that marks the party's tokens. */
  protagonistTag: string;
  scenes: SavedScene[];
  /** Look for the full-quality original of an Atlas token (Atlas keeps a 400 px copy). */
  findOriginals: boolean;
  /** Originals the GM chose by hand, by the Atlas token copy's path. */
  originals: Record<string, string>;
  sounds: SoundSettings;
  /** The turn of Atlas's fight moves the spotlight. */
  initiativeLink: boolean;
  /** A fight told on the stage arranges it: who fights enters, who does not steps out of the scene. */
  fightArranges: boolean;
  /** The fight told on the stage now, null for none. */
  fightMode: FightMode | null;
  /** The health of characters Atlas keeps none for, by note or name. */
  health: Record<string, Vitals>;
  /** The frontmatter field of a character's note that names its portrait art. */
  portraitField: string;
}

/** Sounds played on this device (the table's speakers) when something happens on stage; '' plays none. */
export interface SoundSettings {
  enter: string;
  exit: string;
  spotlight: string;
  /** A token on stage gained a condition. */
  condition: string;
  damage: string;
  heal: string;
  shake: string;
  flash: string;
  /** 0–100. */
  volume: number;
}

export const SOUND_EVENTS = ['enter', 'exit', 'spotlight', 'condition', 'damage', 'heal', 'shake', 'flash'] as const;
export type SoundEvent = (typeof SOUND_EVENTS)[number];

/** The tag of the party's tokens: in the language of the interface, as the GM would write it. */
export const DEFAULT_PROTAGONIST_TAG = getLanguage().startsWith('es') ? 'Protagonista' : 'Protagonist';
export const DEFAULT_PORTRAIT_FIELD = 'retrato';

const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

/** Stored data, with defaults for anything missing or broken. */
export function readData(raw: unknown): PluginData {
  const data = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const look = (typeof data.look === 'object' && data.look !== null ? data.look : {}) as Record<string, unknown>;
  const merged: StageLook = { ...DEFAULT_LOOK };
  for (const key of ['heightPct', 'bottomPct', 'edgePct', 'spacingPct', 'dimPct', 'durationMs', 'benchDropPct', 'vignettePct', 'blurPx'] as const) {
    const value = look[key];
    if (isNumber(value)) merged[key] = value;
  }
  if (look.layout === 'sides' || look.layout === 'spread') merged.layout = look.layout;
  if (typeof look.spotlightFront === 'boolean') merged.spotlightFront = look.spotlightFront;
  if (typeof look.spotlightCinema === 'boolean') merged.spotlightCinema = look.spotlightCinema;
  if (look.hpMode === 'turn' || look.hpMode === 'always' || look.hpMode === 'never') merged.hpMode = look.hpMode;
  // Before 1.0 the bar showed on the turn alone unless chosen otherwise; now a fight on the stage shows everyone's.
  if (data.fightArranges === undefined && look.hpMode === 'turn') merged.hpMode = 'always';
  if (look.showcaseSide === 'left' || look.showcaseSide === 'right') merged.showcaseSide = look.showcaseSide;
  if (isNumber(look.showcaseHeightPct)) merged.showcaseHeightPct = Math.min(100, Math.max(40, look.showcaseHeightPct));
  if (look.showcaseWho === 'all' || look.showcaseWho === 'players') merged.showcaseWho = look.showcaseWho;
  if (look.entrance === 'slide' || look.entrance === 'fade' || look.entrance === 'rise') merged.entrance = look.entrance;
  const prefs: Record<string, ImagePrefs> = {};
  if (typeof data.imagePrefs === 'object' && data.imagePrefs !== null) {
    for (const [path, value] of Object.entries(data.imagePrefs as Record<string, unknown>)) {
      const p = value as Partial<ImagePrefs> | null;
      if (p && isNumber(p.scale)) prefs[path] = { scale: p.scale, flipped: p.flipped === true };
    }
  }
  return {
    look: merged,
    eyeButton: data.eyeButton !== false,
    stage: (data.stage as StageState | undefined) ?? null,
    imagePrefs: prefs,
    // 0.5 and before only knew whether the tour was seen.
    tutorialVersion: typeof data.tutorialVersion === 'string' ? data.tutorialVersion : data.tutorialSeen === true ? '0.5.0' : '',
    protagonistTag: typeof data.protagonistTag === 'string' && data.protagonistTag.trim() !== '' ? data.protagonistTag : DEFAULT_PROTAGONIST_TAG,
    scenes: readScenes(data.scenes),
    findOriginals: data.findOriginals !== false,
    originals: readStringMap(data.originals),
    sounds: readSounds(data.sounds),
    initiativeLink: data.initiativeLink !== false,
    fightArranges: data.fightArranges !== false,
    fightMode: readFightMode(data.fightMode),
    health: readHealth(data.health),
    portraitField: typeof data.portraitField === 'string' && data.portraitField.trim() !== '' ? data.portraitField.trim() : DEFAULT_PORTRAIT_FIELD,
  };
}

function readStringMap(value: unknown): Record<string, string> {
  const map: Record<string, string> = {};
  if (typeof value !== 'object' || value === null) return map;
  for (const [key, path] of Object.entries(value as Record<string, unknown>)) if (typeof path === 'string') map[key] = path;
  return map;
}

function readSounds(value: unknown): SoundSettings {
  const raw = (typeof value === 'object' && value !== null ? value : {}) as Record<string, unknown>;
  const sounds: SoundSettings = { enter: '', exit: '', spotlight: '', condition: '', damage: '', heal: '', shake: '', flash: '', volume: 70 };
  // 0.5 played a sound when an emotion changed; conditions took their place.
  if (typeof raw.emotion === 'string') sounds.condition = raw.emotion;
  for (const event of SOUND_EVENTS) {
    const path = raw[event];
    if (typeof path === 'string') sounds[event] = path;
  }
  if (isNumber(raw.volume)) sounds.volume = Math.min(100, Math.max(0, raw.volume));
  return sounds;
}


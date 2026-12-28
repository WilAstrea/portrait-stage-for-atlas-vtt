import { NO_EFFECTS } from './effects';
import { clampOffset, clampRaise, clampScale } from './limits';
import { readPlaces } from './places';
import { MAX_PLACES, MIN_PLACES, NO_LIVE, type Portrait, type SavedScene, type ScenePortrait, type StageState } from './types';
import { isStageWeather } from './weather';

function readLevels(value: unknown): Record<string, number> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((e): e is [string, number] => typeof e[1] === 'number' && Number.isInteger(e[1]) && e[1] > 0));
}

/** A stored stage, or null for anything that is none (an older or damaged data file). */
export function readStage(value: unknown): StageState | null {
  if (typeof value !== 'object' || value === null) return null;
  const raw = value as { portraits?: unknown; places?: unknown; visible?: unknown; effects?: unknown };
  if (!Array.isArray(raw.portraits)) return null;
  const seenSlots = new Set<number>();
  const portraits: Portrait[] = [];
  for (const item of raw.portraits as unknown[]) {
    if (typeof item !== 'object' || item === null) continue;
    const p = item as Record<string, unknown>;
    const slot = p.slot;
    if (typeof p.id !== 'string' || typeof p.path !== 'string' || typeof slot !== 'number') continue;
    if (!Number.isInteger(slot) || slot < 0 || slot >= MAX_PLACES || seenSlots.has(slot)) continue;
    seenSlots.add(slot);
    portraits.push({
      id: p.id,
      path: p.path,
      name: typeof p.name === 'string' ? p.name : p.path,
      slot,
      flipped: p.flipped === true,
      scale: clampScale(typeof p.scale === 'number' ? p.scale : 100),
      spotlight: p.spotlight === true && p.benched !== true,
      benched: p.benched === true,
      offsetPct: clampOffset(typeof p.offsetPct === 'number' && Number.isFinite(p.offsetPct) ? p.offsetPct : 0),
      raisePct: clampRaise(typeof p.raisePct === 'number' && Number.isFinite(p.raisePct) ? p.raisePct : 0),
      lit: p.lit !== false,
      assetId: typeof p.assetId === 'string' ? p.assetId : null,
      source: typeof p.source === 'string' ? p.source : null,
      notePath: typeof p.notePath === 'string' ? p.notePath : null,
      statblockPath: typeof p.statblockPath === 'string' ? p.statblockPath : null,
      showHp: p.showHp !== false,
      ownConditions: readLevels(p.ownConditions),
      ...NO_LIVE,
    });
  }
  const effects = (typeof raw.effects === 'object' && raw.effects !== null ? raw.effects : {}) as Record<string, unknown>;
  // Until 1.0 the only weather was a switch for rain.
  const weather = isStageWeather(effects.weather) ? effects.weather : effects.rain === true ? 'rain' : NO_EFFECTS.weather;
  return {
    portraits,
    places: readPlaces(raw.places, portraits),
    visible: raw.visible !== false,
    effects: { cinema: effects.cinema === true, blur: effects.blur === true, weather, light: effects.light === true, turnPortrait: effects.turnPortrait !== false },
    showcase: null,
  };
}

/** The stage as a scene keeps it. */
export function sceneOf(state: StageState): ScenePortrait[] {
  return [...state.portraits]
    .sort((a, b) => a.slot - b.slot)
    .map(({ id: _id, tokenId: _token, hp: _hp, health: _health, turn: _turn, conditions: _conditions, light: _light, ownConditions: _own, ...rest }) => rest);
}

/**
 * The stage as `scene` arranges it. A portrait already on stage keeps its showing and walks to its
 * new place; the others leave and the scene's new ones enter. The stage shows.
 */
export function applyScene(state: StageState, scene: readonly ScenePortrait[], makeId: () => string, places: number = MIN_PLACES): StageState {
  const current = new Map(state.portraits.map((p) => [p.path, p]));
  const portraits = scene.map((p) => {
    const kept = current.get(p.path);
    return { ...p, statblockPath: p.statblockPath ?? kept?.statblockPath ?? null, id: kept?.id ?? makeId(), tokenId: kept?.tokenId ?? null, hp: kept?.hp ?? null, health: kept?.health ?? null, turn: kept?.turn ?? false, conditions: kept?.conditions ?? [], light: kept?.light ?? null, ownConditions: kept?.ownConditions ?? {} };
  });
  return { ...state, portraits, places: readPlaces(places, portraits), visible: true };
}

/** Stored scenes, without anything broken (each read as a stage would be). */
export function readScenes(value: unknown): SavedScene[] {
  if (!Array.isArray(value)) return [];
  const scenes: SavedScene[] = [];
  for (const item of value as unknown[]) {
    if (typeof item !== 'object' || item === null) continue;
    const raw = item as Record<string, unknown>;
    if (typeof raw.id !== 'string' || typeof raw.name !== 'string') continue;
    const portraits = Array.isArray(raw.portraits) ? (raw.portraits as unknown[]).map((p, i) => ({ id: `s${i}`, ...(p as object) })) : null;
    const stage = readStage({ portraits, places: raw.places });
    if (stage) scenes.push({ id: raw.id, name: raw.name, portraits: sceneOf(stage), ...(stage.places > MIN_PLACES && { places: stage.places }) });
  }
  return scenes;
}

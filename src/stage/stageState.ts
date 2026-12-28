import type { StageEffects } from './effects';
import { NO_LIVE, SLOT_COUNT, type ImagePrefs, type LayoutMode, type LiveState, type Portrait, type SavedScene, type ScenePortrait, type Showcase, type StageState, type Vitals } from './types';

/** Visual novel order: outermost left first, then outermost right, working inwards. */
const SIDES_FILL_ORDER: readonly number[] = [0, 5, 1, 4, 2, 3];
const SPREAD_FILL_ORDER: readonly number[] = [0, 1, 2, 3, 4, 5];
/** The party's side: protagonists take the left places first. */
const LEFT_FILL_ORDER: readonly number[] = [0, 1, 2, 3, 4, 5];
const RIGHT_FILL_ORDER: readonly number[] = [5, 4, 3, 2, 1, 0];

export const MIN_SCALE = 30;
export const MAX_SCALE = 160;
/** How far a portrait may be moved by hand from its place, percent of the width. */
export const MAX_OFFSET = 50;

export type AddResult = 'added' | 'full' | 'already';

export interface NewPortrait {
  readonly path: string;
  readonly name: string;
  /** A protagonist: stands on the left, the party's side, when there is room. */
  readonly leftFirst?: boolean;
  /** The side it stands on when there is room, over `leftFirst`: who fights the party faces it from the right. */
  readonly side?: 'left' | 'right';
  /** The Atlas token it comes from, when it does. */
  readonly assetId?: string | null;
  readonly source?: string | null;
  /** The character's note, when known. */
  readonly notePath?: string | null;
}

const clampScale = (scale: number): number => Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(scale)));
const clampOffset = (offset: number): number => Math.round(Math.min(MAX_OFFSET, Math.max(-MAX_OFFSET, offset)) * 10) / 10;

/** The free place a new portrait takes, or null when all are taken. */
export function freeSlot(state: StageState, layout: LayoutMode, side?: 'left' | 'right'): number | null {
  const taken = new Set(state.portraits.map((p) => p.slot));
  const order = side === 'left' ? LEFT_FILL_ORDER : side === 'right' ? RIGHT_FILL_ORDER : layout === 'sides' ? SIDES_FILL_ORDER : SPREAD_FILL_ORDER;
  return order.find((slot) => !taken.has(slot)) ?? null;
}

export function portraitOfPath(state: StageState, path: string): Portrait | undefined {
  return state.portraits.find((p) => p.path === path);
}

export function addPortrait(
  state: StageState,
  image: NewPortrait,
  prefs: ImagePrefs | undefined,
  layout: LayoutMode,
  makeId: () => string,
): { state: StageState; result: AddResult } {
  if (portraitOfPath(state, image.path)) return { state, result: 'already' };
  const slot = freeSlot(state, layout, image.side ?? (image.leftFirst ? 'left' : undefined));
  if (slot === null) return { state, result: 'full' };
  const portrait: Portrait = {
    id: makeId(),
    path: image.path,
    name: image.name,
    slot,
    flipped: prefs?.flipped ?? false,
    scale: clampScale(prefs?.scale ?? 100),
    spotlight: false,
    benched: false,
    offsetPct: 0,
    assetId: image.assetId ?? null,
    source: image.source ?? null,
    notePath: image.notePath ?? null,
    showHp: true,
    ownConditions: {},
    ...NO_LIVE,
  };
  return { state: { ...state, portraits: [...state.portraits, portrait] }, result: 'added' };
}

export function removePortrait(state: StageState, id: string): StageState {
  return { ...state, portraits: state.portraits.filter((p) => p.id !== id) };
}

function update(state: StageState, id: string, change: (p: Portrait) => Portrait): StageState {
  return { ...state, portraits: state.portraits.map((p) => (p.id === id ? change(p) : p)) };
}

/**
 * Gives `id` the spotlight, or takes it back when it has it. `additive` keeps the others' spotlight
 * (several speakers at once); otherwise the spotlight moves to this portrait alone.
 */
export function toggleSpotlight(state: StageState, id: string, additive: boolean): StageState {
  const target = state.portraits.find((p) => p.id === id);
  if (!target) return state;
  // A portrait out of the scene given the spotlight steps back in.
  const on = target.benched || !target.spotlight;
  return {
    ...state,
    portraits: state.portraits.map((p) => {
      if (p.id === id) return { ...p, spotlight: on, benched: false };
      return additive ? p : { ...p, spotlight: false };
    }),
  };
}

export function clearSpotlight(state: StageState): StageState {
  return { ...state, portraits: state.portraits.map((p) => (p.spotlight ? { ...p, spotlight: false } : p)) };
}

/** These portraits out of the scene, or back in; the same stage when they are already. */
export function setBenched(state: StageState, ids: readonly string[], benched: boolean): StageState {
  if (!state.portraits.some((p) => ids.includes(p.id) && p.benched !== benched)) return state;
  return { ...state, portraits: state.portraits.map((p) => (ids.includes(p.id) && p.benched !== benched ? { ...p, benched, spotlight: false } : p)) };
}

/** Everyone out of the scene, or everyone back in. */
export const benchAll = (state: StageState, benched: boolean): StageState => setBenched(state, state.portraits.map((p) => p.id), benched);

/** Takes a portrait out of the scene (grey, lower, without the spotlight), or brings it back. */
export const toggleBench = (state: StageState, id: string): StageState => setBenched(state, [id], !state.portraits.find((p) => p.id === id)?.benched);

export const toggleFlip = (state: StageState, id: string): StageState => update(state, id, (p) => ({ ...p, flipped: !p.flipped }));

export const setScale = (state: StageState, id: string, scale: number): StageState =>
  update(state, id, (p) => ({ ...p, scale: clampScale(scale) }));

/** Moves a portrait by hand from its place: `offset` percent of the width, 0 back on its place. */
export const setOffset = (state: StageState, id: string, offset: number): StageState =>
  update(state, id, (p) => ({ ...p, offsetPct: clampOffset(offset) }));

export const setEffect = (state: StageState, effect: keyof StageEffects, on: boolean): StageState => ({ ...state, effects: { ...state.effects, [effect]: on } });

export const replaceImage = (state: StageState, id: string, image: NewPortrait): StageState =>
  update(state, id, (p) => ({
    ...p,
    path: image.path,
    name: image.name,
    source: image.source ?? p.source,
    assetId: image.assetId ?? p.assetId,
    notePath: image.notePath ?? p.notePath,
  }));

/** Ties a portrait to its character's note, or unties it with null. */
export const setNote = (state: StageState, id: string, notePath: string | null): StageState => update(state, id, (p) => ({ ...p, notePath }));

export const setShowHp = (state: StageState, id: string, showHp: boolean): StageState => update(state, id, (p) => ({ ...p, showHp }));

/** Gives the portrait itself a condition at `level`, or takes it off with null; the same stage when nothing changed. */
export function setOwnCondition(state: StageState, id: string, conditionId: string, level: number | null): StageState {
  const own = state.portraits.find((p) => p.id === id)?.ownConditions;
  if (!own || (own[conditionId] ?? null) === level) return state;
  const { [conditionId]: _before, ...others } = own;
  // A new level keeps the condition's place in the order.
  return update(state, id, (p) => ({ ...p, ownConditions: level === null ? others : { ...own, [conditionId]: level } }));
}

const sameVitals = (a: Vitals | null, b: Vitals | null): boolean => a === b || (a !== null && b !== null && a.current === b.current && a.max === b.max && a.temp === b.temp);

const sameConditions = (a: LiveState['conditions'], b: LiveState['conditions']): boolean =>
  a.length === b.length && a.every((c, i) => c.id === b[i]?.id && c.value === b[i]?.value && c.color === b[i]?.color && c.icon === b[i]?.icon);

const sameLive = (p: Portrait, live: LiveState): boolean =>
  p.tokenId === live.tokenId && p.turn === live.turn && sameVitals(p.hp, live.hp) && sameVitals(p.health, live.health) && sameConditions(p.conditions, live.conditions);

/** What the map tells now, by portrait id; the same stage when nothing changed, so listeners are not woken for nothing. */
export function setLive(state: StageState, live: ReadonlyMap<string, LiveState>): StageState {
  let changed = false;
  const portraits = state.portraits.map((p) => {
    const now = live.get(p.id) ?? NO_LIVE;
    if (sameLive(p, now)) return p;
    changed = true;
    return { ...p, tokenId: now.tokenId, hp: now.hp, health: now.health, turn: now.turn, conditions: now.conditions };
  });
  return changed ? { ...state, portraits } : state;
}

const sameShowcase = (a: Showcase | null, b: Showcase | null): boolean =>
  a === b ||
  (a !== null &&
    b !== null &&
    a.key === b.key &&
    a.figures.length === b.figures.length &&
    a.figures.every((f, i) => {
      const g = b.figures[i];
      return g !== undefined && f.tokenId === g.tokenId && f.path === g.path && f.name === g.name && f.flipped === g.flipped
        && f.showHp === g.showHp && sameVitals(f.hp, g.hp) && sameConditions(f.conditions, g.conditions);
    }));

/** The turn portrait now; the same stage when it did not change. */
export const setShowcase = (state: StageState, showcase: Showcase | null): StageState =>
  sameShowcase(state.showcase, showcase) ? state : { ...state, showcase };

/** The turn passed to `ids`: they take the spotlight (stepping back into the scene), everyone else loses it. */
export function turnSpotlight(state: StageState, ids: ReadonlySet<string>): StageState {
  return {
    ...state,
    portraits: state.portraits.map((p) => (ids.has(p.id) ? { ...p, spotlight: true, benched: false } : p.spotlight ? { ...p, spotlight: false } : p)),
  };
}

/** Puts `id` on `slot`; whoever stood there takes its old place. */
export function moveTo(state: StageState, id: string, slot: number): StageState {
  const moving = state.portraits.find((p) => p.id === id);
  if (!moving || slot < 0 || slot >= SLOT_COUNT || moving.slot === slot) return state;
  return {
    ...state,
    portraits: state.portraits.map((p) => {
      if (p.id === id) return { ...p, slot };
      if (p.slot === slot) return { ...p, slot: moving.slot };
      return p;
    }),
  };
}

/** One place to the left (-1) or right (+1), swapping with a neighbour standing there. */
export function shift(state: StageState, id: string, direction: -1 | 1): StageState {
  const moving = state.portraits.find((p) => p.id === id);
  return moving ? moveTo(state, id, moving.slot + direction) : state;
}

export const setVisible = (state: StageState, visible: boolean): StageState => ({ ...state, visible });

export const clearStage = (state: StageState): StageState => ({ ...state, portraits: [] });

function readLevels(value: unknown): Record<string, number> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((e): e is [string, number] => typeof e[1] === 'number' && Number.isInteger(e[1]) && e[1] > 0));
}

/** A stored stage, or null for anything that is none (an older or damaged data file). */
export function readStage(value: unknown): StageState | null {
  if (typeof value !== 'object' || value === null) return null;
  const raw = value as { portraits?: unknown; visible?: unknown; effects?: unknown };
  if (!Array.isArray(raw.portraits)) return null;
  const seenSlots = new Set<number>();
  const portraits: Portrait[] = [];
  for (const item of raw.portraits as unknown[]) {
    if (typeof item !== 'object' || item === null) continue;
    const p = item as Record<string, unknown>;
    const slot = p.slot;
    if (typeof p.id !== 'string' || typeof p.path !== 'string' || typeof slot !== 'number') continue;
    if (!Number.isInteger(slot) || slot < 0 || slot >= SLOT_COUNT || seenSlots.has(slot)) continue;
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
      assetId: typeof p.assetId === 'string' ? p.assetId : null,
      source: typeof p.source === 'string' ? p.source : null,
      notePath: typeof p.notePath === 'string' ? p.notePath : null,
      showHp: p.showHp !== false,
      ownConditions: readLevels(p.ownConditions),
      ...NO_LIVE,
    });
  }
  const effects = (typeof raw.effects === 'object' && raw.effects !== null ? raw.effects : {}) as Record<string, unknown>;
  return {
    portraits,
    visible: raw.visible !== false,
    effects: { cinema: effects.cinema === true, blur: effects.blur === true, rain: effects.rain === true, turnPortrait: effects.turnPortrait !== false },
    showcase: null,
  };
}

/** The stage as a scene keeps it. */
export function sceneOf(state: StageState): ScenePortrait[] {
  return [...state.portraits]
    .sort((a, b) => a.slot - b.slot)
    .map(({ id: _id, tokenId: _token, hp: _hp, health: _health, turn: _turn, conditions: _conditions, ownConditions: _own, ...rest }) => rest);
}

/**
 * The stage as `scene` arranges it. A portrait already on stage keeps its showing and walks to its
 * new place; the others leave and the scene's new ones enter. The stage shows.
 */
export function applyScene(state: StageState, scene: readonly ScenePortrait[], makeId: () => string): StageState {
  const current = new Map(state.portraits.map((p) => [p.path, p]));
  const portraits = scene.map((p) => {
    const kept = current.get(p.path);
    return { ...p, id: kept?.id ?? makeId(), tokenId: kept?.tokenId ?? null, hp: kept?.hp ?? null, health: kept?.health ?? null, turn: kept?.turn ?? false, conditions: kept?.conditions ?? [], ownConditions: kept?.ownConditions ?? {} };
  });
  return { ...state, portraits, visible: true };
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
    const stage = readStage({ portraits });
    if (stage) scenes.push({ id: raw.id, name: raw.name, portraits: sceneOf(stage) });
  }
  return scenes;
}

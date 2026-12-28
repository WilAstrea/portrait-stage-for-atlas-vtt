import type { EffectSwitch } from './effects';
import type { StageWeather } from './weather';
import { clampOffset, clampRaise, clampScale } from './limits';
import { freeSlot, grow } from './places';
import { MIN_PLACES, NO_LIVE, type ImagePrefs, type LayoutMode, type LiveState, type Portrait, type Showcase, type StageState, type Vitals } from './types';

export * from './limits';
export * from './places';
export * from './storedStage';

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
  const side = image.side ?? (image.leftFirst ? 'left' : undefined);
  // A full stage makes room for one more on each side, as long as it may.
  const roomy = freeSlot(state, layout, side) === null ? grow(state, layout) : state;
  const slot = freeSlot(roomy, layout, side);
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
    raisePct: 0,
    lit: true,
    assetId: image.assetId ?? null,
    source: image.source ?? null,
    notePath: image.notePath ?? null,
    statblockPath: null,
    showHp: true,
    ownConditions: {},
    ...NO_LIVE,
  };
  return { state: { ...roomy, portraits: [...roomy.portraits, portrait] }, result: 'added' };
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

/** Moves a portrait by hand from its place, percent of the stage's width and height; 0 and 0 back on its place. */
export const setOffset = (state: StageState, id: string, offset: number, raise?: number): StageState =>
  update(state, id, (p) => ({ ...p, offsetPct: clampOffset(offset), raisePct: raise === undefined ? p.raisePct : clampRaise(raise) }));

/** Whether the map's light falls on it. */
export const setLit = (state: StageState, id: string, lit: boolean): StageState => update(state, id, (p) => ({ ...p, lit }));

export const setEffect = (state: StageState, effect: EffectSwitch, on: boolean): StageState => ({ ...state, effects: { ...state.effects, [effect]: on } });

export const setWeather = (state: StageState, weather: StageWeather): StageState => ({ ...state, effects: { ...state.effects, weather } });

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

/** Links a portrait to its statblock, or takes it off with null. */
export const setStatblock = (state: StageState, id: string, statblockPath: string | null): StageState => update(state, id, (p) => ({ ...p, statblockPath }));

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
  p.tokenId === live.tokenId && p.turn === live.turn && sameVitals(p.hp, live.hp) && sameVitals(p.health, live.health) && p.light === live.light && sameConditions(p.conditions, live.conditions);

/** What the map tells now, by portrait id; the same stage when nothing changed, so listeners are not woken for nothing. */
export function setLive(state: StageState, live: ReadonlyMap<string, LiveState>): StageState {
  let changed = false;
  const portraits = state.portraits.map((p) => {
    const now = live.get(p.id) ?? NO_LIVE;
    if (sameLive(p, now)) return p;
    changed = true;
    return { ...p, tokenId: now.tokenId, hp: now.hp, health: now.health, turn: now.turn, conditions: now.conditions, light: now.light };
  });
  return changed ? { ...state, portraits } : state;
}

/** Whether two states differ in nothing but the light on their portraits. */
export function sameButLight(a: StageState, b: StageState): boolean {
  if (a === b || a.portraits === b.portraits || a.portraits.length !== b.portraits.length) return false;
  if (a.places !== b.places || a.visible !== b.visible || a.effects !== b.effects || a.showcase !== b.showcase) return false;
  return a.portraits.every((p, i) => {
    const q = b.portraits[i];
    return q !== undefined && (Object.keys(p) as Array<keyof Portrait>).every((key) => key === 'light' || p[key] === q[key]);
  });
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
        && f.showHp === g.showHp && f.light === g.light && sameVitals(f.hp, g.hp) && sameConditions(f.conditions, g.conditions);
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

export const setVisible = (state: StageState, visible: boolean): StageState => ({ ...state, visible });

/** Nobody on stage, and its places as few as they start. */
export const clearStage = (state: StageState): StageState => ({ ...state, portraits: [], places: MIN_PLACES });

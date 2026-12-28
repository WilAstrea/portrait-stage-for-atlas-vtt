import { MAX_PLACES, MIN_PLACES, type LayoutMode, type Portrait, type StageState } from './types';

/** The free place a new portrait takes, or null when all are taken. */
export function freeSlot(state: StageState, layout: LayoutMode, side?: 'left' | 'right'): number | null {
  const taken = new Set(state.portraits.map((p) => p.slot));
  return fillOrder(state.places, layout, side).find((slot) => !taken.has(slot)) ?? null;
}

/**
 * The party's side fills from the left, who faces it from the right; anyone else, on a stage with two
 * sides, in visual novel order: outermost left first, then outermost right, working inwards.
 */
function fillOrder(places: number, layout: LayoutMode, side?: 'left' | 'right'): number[] {
  const fromLeft = Array.from({ length: places }, (_, i) => i);
  if (side === 'right') return fromLeft.reverse();
  if (side === 'left' || layout === 'spread') return fromLeft;
  return fromLeft.map((i) => (i % 2 === 0 ? i / 2 : places - (i + 1) / 2));
}

/** Two more places: in the middle, one to each side, or at the end when the stage has no sides. The same stage when it has all it may. */
export function grow(state: StageState, layout: LayoutMode): StageState {
  if (state.places >= MAX_PLACES) return state;
  const half = state.places / 2;
  const portraits = layout === 'spread' ? state.portraits : state.portraits.map((p) => (p.slot >= half ? { ...p, slot: p.slot + 2 } : p));
  return { ...state, places: state.places + 2, portraits };
}

export const canShrink = (state: StageState): boolean => state.places > MIN_PLACES && state.portraits.length <= state.places - 2;

/** Two places fewer, as long as everyone still fits: who stands in the middle moves outwards, or to the other side. */
export function shrink(state: StageState): StageState {
  if (!canShrink(state)) return state;
  const places = state.places - 2;
  const ordered = [...state.portraits].sort((a, b) => a.slot - b.slot);
  let left = ordered.filter((p) => p.slot < state.places / 2);
  let right = ordered.filter((p) => p.slot >= state.places / 2);
  const over = left.length - places / 2;
  if (over > 0) [left, right] = [left.slice(0, -over), [...left.slice(-over), ...right]];
  const overRight = right.length - places / 2;
  if (overRight > 0) [left, right] = [[...left, ...right.slice(0, overRight)], right.slice(overRight)];
  const slots = new Map<string, number>();
  pack(left.map((p) => p.slot), places / 2).forEach((slot, i) => slots.set((left[i] as Portrait).id, slot));
  // The right side is the left one seen in a mirror.
  const mirrored = [...right].reverse();
  pack(mirrored.map((p) => state.places - 1 - p.slot), places / 2).forEach((slot, i) => slots.set((mirrored[i] as Portrait).id, places - 1 - slot));
  return { ...state, places, portraits: state.portraits.map((p) => ({ ...p, slot: slots.get(p.id) ?? p.slot })) };
}

/** Each keeps its place when all fit; those past the edge push their neighbours outwards. */
function pack(slots: readonly number[], room: number): number[] {
  const packed: number[] = [];
  let limit = room - 1;
  for (let i = slots.length - 1; i >= 0; i--) {
    const slot = Math.min(slots[i] as number, limit);
    packed.unshift(slot);
    limit = slot - 1;
  }
  return packed;
}

/** Stored places: an even number within bounds that has room for the outermost portrait. */
export function readPlaces(value: unknown, portraits: ReadonlyArray<{ readonly slot: number }>): number {
  const stored = typeof value === 'number' && Number.isInteger(value) ? value : MIN_PLACES;
  const needed = Math.max(stored, MIN_PLACES, ...portraits.map((p) => p.slot + 1));
  return Math.min(MAX_PLACES, needed + (needed % 2));
}

/** Puts `id` on `slot`; whoever stood there takes its old place. */
export function moveTo(state: StageState, id: string, slot: number): StageState {
  const moving = state.portraits.find((p) => p.id === id);
  if (!moving || slot < 0 || slot >= state.places || moving.slot === slot) return state;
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

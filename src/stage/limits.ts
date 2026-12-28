export const MIN_SCALE = 20;
export const MAX_SCALE = 300;
/** How far a portrait may be moved by hand from its place, percent of the width. */
export const MAX_OFFSET = 50;
/** How far it may be raised or sunk, percent of the height. */
export const MAX_RAISE = 100;

const tenths = (value: number, max: number): number => Math.round(Math.min(max, Math.max(-max, value)) * 10) / 10 || 0;

export const clampScale = (scale: number): number => Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(scale)));
export const clampOffset = (offset: number): number => tenths(offset, MAX_OFFSET);
export const clampRaise = (raise: number): number => tenths(raise, MAX_RAISE);

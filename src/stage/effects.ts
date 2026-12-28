import type { StageWeather } from './weather';

/** Stage effects that last until switched off; one-shot effects are told, not kept. */
export interface StageEffects {
  /** Black bars above and below, as in a film. */
  readonly cinema: boolean;
  /** The map behind the portraits out of focus. */
  readonly blur: boolean;
  /** What falls or drifts over the figures: the scene's own weather in Atlas, one of the stage's own, or none. */
  readonly weather: StageWeather;
  /** The scene's dynamic light falls on the figures. */
  readonly light: boolean;
  /** In a fight told on the stage, whoever holds the turn stands alone, large and lit, between the film bars. */
  readonly turnPortrait: boolean;
}

/** The effects that are on or off. */
export type EffectSwitch = Exclude<keyof StageEffects, 'weather'>;

export const NO_EFFECTS: StageEffects = { cinema: false, blur: false, weather: 'scene', light: false, turnPortrait: true };

export const FLASH_COLORS = ['white', 'red', 'gold', 'black'] as const;
export type FlashColor = (typeof FLASH_COLORS)[number];
export const FLASH_CSS: Record<FlashColor, string> = {
  white: 'rgba(255, 255, 255, .9)',
  red: 'rgba(200, 20, 20, .75)',
  gold: 'rgba(255, 210, 110, .8)',
  black: 'rgba(0, 0, 0, .95)',
};

/**
 * A moment, not a state: the screen shakes or flashes a colour, or a token's health changed by `amount`
 * (negative: damage), which its portrait shows wherever it stands. `tokenId` is the portrait's own id for one
 * whose health no token holds.
 */
export type Pulse =
  /** `hold`: a shake that goes on until it is let go; without it, one that dies away on its own. */
  | { readonly kind: 'shake'; readonly hold?: 'start' | 'end' }
  | { readonly kind: 'flash'; readonly color: FlashColor }
  | { readonly kind: 'hit'; readonly tokenId: string; readonly amount: number };

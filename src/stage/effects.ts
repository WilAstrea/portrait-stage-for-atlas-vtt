/** Stage effects that last until switched off; one-shot effects are told, not kept. */
export interface StageEffects {
  /** Black bars above and below, as in a film. */
  readonly cinema: boolean;
  /** The map behind the portraits out of focus. */
  readonly blur: boolean;
  /** Light rain falling in front of everyone. */
  readonly rain: boolean;
  /** In a fight told on the stage, whoever holds the turn stands alone, large and lit, between the film bars. */
  readonly turnPortrait: boolean;
}

export const NO_EFFECTS: StageEffects = { cinema: false, blur: false, rain: false, turnPortrait: true };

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
  | { readonly kind: 'shake' }
  | { readonly kind: 'flash'; readonly color: FlashColor }
  | { readonly kind: 'hit'; readonly tokenId: string; readonly amount: number };

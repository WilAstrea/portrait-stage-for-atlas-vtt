/** A press longer than this is held. */
const HOLD_MS = 220;

/**
 * What a button does while it is held down, apart from the press that a click is. It outlives the button: the panel
 * is drawn anew while it is held, so the release is heard by the window.
 */
export class Hold {
  private letGo: (() => void) | null = null;
  private held = false;
  /** The button as the panel last drew it. */
  private button: HTMLElement | null = null;

  constructor(private readonly start: () => void, private readonly end: () => void, private readonly press: () => void) {}

  attach(button: HTMLElement): void {
    this.button = button;
    button.toggleClass('is-active', this.held);
    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      this.release();
      const win = button.ownerDocument.defaultView ?? window;
      const timer = win.setTimeout(() => {
        this.held = true;
        this.button?.addClass('is-active');
        this.start();
      }, HOLD_MS);
      const stop = (): void => this.release();
      this.letGo = (): void => {
        win.clearTimeout(timer);
        for (const type of ['pointerup', 'pointercancel', 'blur']) win.removeEventListener(type, stop);
        this.button?.removeClass('is-active');
      };
      for (const type of ['pointerup', 'pointercancel', 'blur']) win.addEventListener(type, stop);
    });
  }

  /** The click that follows a hold is its end, not another press. */
  click(): void {
    if (this.held) this.held = false;
    else this.press();
  }

  /** Lets go: the pointer came up, the window lost it, or the panel closed. */
  release(): void {
    this.letGo?.();
    this.letGo = null;
    if (!this.held) return;
    this.end();
    // The click, if one comes, comes at once.
    window.setTimeout(() => {
      this.held = false;
    }, 0);
  }
}

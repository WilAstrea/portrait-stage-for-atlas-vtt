import { t } from '../i18n';
import { placeCard } from './coachPlacement';

export interface CoachStep {
  readonly title: string;
  readonly body: string;
  /** The element the step points at, looked up in the tour's document; without one, or while it is not on screen, the card stands in the middle. */
  readonly selector?: string;
  /** Keys shown as key caps under the text. */
  readonly keys?: readonly string[];
  /** Runs before the step shows: opening what it points at. */
  readonly before?: () => void | Promise<void>;
}

const CARD_WIDTH = 360;

/**
 * A tour over the real interface, as Atlas shows its own: one spotlight that glides from element to element
 * and darkens the rest, and beside it a card with the step, its progress, Skip, Back and Next. Enter and →
 * go on, ← goes back, Esc ends it. `onEnd` hears whether it was seen to the end.
 */
export class CoachTour {
  private index = 0;
  private frame = 0;
  private last = '';
  private readonly overlay: HTMLElement;
  private readonly spotlight: HTMLElement;
  private readonly card: HTMLElement;

  constructor(
    private readonly doc: Document,
    private readonly steps: readonly CoachStep[],
    private readonly label: string,
    private readonly onEnd: (finished: boolean) => void,
  ) {
    this.overlay = doc.body.createDiv({ cls: 'aps-coach' });
    this.spotlight = this.overlay.createDiv({ cls: 'aps-coach-spotlight is-none' });
    this.card = this.overlay.createDiv({ cls: 'aps-coach-card', attr: { role: 'dialog', 'aria-modal': 'true', tabindex: '-1' } });
    this.card.style.width = `${CARD_WIDTH}px`;
    // The tour's keys are the tour's: neither the map under it nor Obsidian may take them.
    this.overlay.addEventListener('keydown', (event) => {
      event.stopPropagation();
      if (event.key === 'ArrowRight') void this.go(this.index + 1);
      else if (event.key === 'ArrowLeft' && this.index > 0) void this.go(this.index - 1);
      else if (event.key === 'Escape') this.end(false);
    });
    for (const type of ['pointerdown', 'mousedown', 'wheel', 'contextmenu'] as const) this.overlay.addEventListener(type, (event) => event.stopPropagation());
  }

  start(): void {
    void this.go(0);
    this.measure();
  }

  private async go(index: number): Promise<void> {
    if (index >= this.steps.length) {
      this.end(true);
      return;
    }
    this.index = index;
    const step = this.steps[index];
    await step?.before?.();
    // A target scrolled out of the panel comes into view.
    if (step?.selector) this.visible(step.selector)?.scrollIntoView({ block: 'nearest' });
    this.draw();
  }

  private draw(): void {
    const step = this.steps[this.index];
    if (!step) return;
    const last = this.index === this.steps.length - 1;
    const card = this.card;
    card.empty();
    const content = card.createDiv({ cls: 'aps-coach-content' });
    const eyebrow = content.createDiv({ cls: 'aps-coach-eyebrow' });
    eyebrow.createSpan({ text: this.label });
    const progress = eyebrow.createSpan({ cls: 'aps-coach-progress', attr: { 'aria-label': t('tour.progress', { n: this.index + 1, total: this.steps.length }) } });
    this.steps.forEach((_, i) => progress.createSpan({ cls: `aps-coach-dot${i === this.index ? ' is-current' : i < this.index ? ' is-done' : ''}` }));
    const text = content.createDiv({ cls: 'aps-coach-step' });
    text.createEl('h3', { text: step.title });
    text.createEl('p', { text: step.body });
    if (step.keys?.length) {
      const keys = text.createDiv({ cls: 'aps-coach-keys' });
      for (const key of step.keys) keys.createEl('kbd', { text: key });
    }
    const actions = card.createDiv({ cls: 'aps-coach-actions' });
    if (!last) actions.createEl('button', { text: t('tour.skip') }).addEventListener('click', () => this.end(false));
    const end = actions.createDiv({ cls: 'aps-coach-actions-end' });
    if (this.index > 0) end.createEl('button', { text: t('tour.back') }).addEventListener('click', () => void this.go(this.index - 1));
    const next = end.createEl('button', { cls: 'mod-cta', text: last ? t('tour.gotIt') : t('tour.next') });
    next.addEventListener('click', () => void this.go(this.index + 1));
    // The step's main button keeps the focus, so Enter always goes on.
    next.focus();
    this.last = '';
  }

  /** Every frame: the spotlight follows panels that open, slide or redraw, and elements that arrive late. */
  private measure = (): void => {
    const win = this.doc.defaultView ?? window;
    const selector = this.steps[this.index]?.selector;
    const target = selector ? this.visible(selector) : null;
    const rect = target?.getBoundingClientRect() ?? null;
    const key = rect ? `${rect.left},${rect.top},${rect.width},${rect.height}` : 'none';
    if (key !== this.last) {
      this.last = key;
      this.place(rect, win);
    }
    this.frame = win.requestAnimationFrame(this.measure);
  };

  /** The first element matching `selector` that has a size on screen. */
  private visible(selector: string): HTMLElement | null {
    for (const el of Array.from(this.doc.querySelectorAll<HTMLElement>(selector))) {
      const box = el.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) return el;
    }
    return null;
  }

  private place(rect: DOMRect | null, win: Window): void {
    const view = { width: win.innerWidth, height: win.innerHeight };
    const width = Math.min(CARD_WIDTH, view.width - 32);
    const height = this.card.offsetHeight || 220;
    this.card.style.width = `${width}px`;
    this.spotlight.toggleClass('is-none', rect === null);
    if (rect) {
      Object.assign(this.spotlight.style, { left: `${rect.left - 4}px`, top: `${rect.top - 4}px`, width: `${rect.width + 8}px`, height: `${rect.height + 8}px` });
      const at = placeCard(rect, { width, height }, view);
      Object.assign(this.card.style, { left: `${at.left}px`, top: `${at.top}px` });
    } else {
      Object.assign(this.spotlight.style, { left: `${view.width / 2}px`, top: `${view.height / 2}px`, width: '0px', height: '0px' });
      Object.assign(this.card.style, { left: `${(view.width - width) / 2}px`, top: `${Math.max(16, (view.height - height) / 2)}px` });
    }
  }

  private end(finished: boolean): void {
    (this.doc.defaultView ?? window).cancelAnimationFrame(this.frame);
    this.overlay.remove();
    this.onEnd(finished);
  }
}

import { FigureView, type ResolveUrl } from './FigureView';
import type { Showcase, StageLook } from './types';

const EASE_OUT = 'cubic-bezier(.2, .8, .2, 1)';
const EASE_IN = 'cubic-bezier(.4, 0, .9, .4)';
/** Offset between figures sharing a turn, percent of the stage's width. */
const SHARED_STEP = 14;
/** Distance of the first figure from its side, percent of the stage's width. */
const EDGE = 2;

/**
 * The turn portrait of a fight: whoever holds the turn, large and lit between the film bars on one side.
 * A new turn slides the last holder out and the next one in; within a turn, health and conditions change
 * in place.
 */
export class ShowcaseView {
  private readonly layer: HTMLDivElement;
  private readonly shade: HTMLDivElement;
  private figures = new Map<string, FigureView>();
  private key = '';

  constructor(
    parent: HTMLElement,
    private readonly resolveUrl: ResolveUrl,
    private readonly duration: () => number,
    private readonly reducedMotion: () => boolean,
  ) {
    this.layer = parent.createDiv({ cls: 'aps-showcase' });
    this.shade = this.layer.createDiv({ cls: 'aps-showcase-shade' });
  }

  /** The figure showing a token, for the blows it takes. */
  figureOf(tokenId: string): FigureView | undefined {
    return this.figures.get(tokenId);
  }

  all(): Iterable<FigureView> {
    return this.figures.values();
  }

  render(showcase: Showcase | null, look: StageLook, light: boolean): void {
    const side = look.showcaseSide;
    this.layer.style.setProperty('--aps-showcase-height', String(look.showcaseHeightPct / 100));
    this.shade.style.setProperty('--aps-showcase-away', side === 'left' ? 'right' : 'left');
    const key = showcase?.key ?? '';
    if (key !== this.key) {
      // Another turn: everyone who held the last one leaves, whoever holds this one enters.
      for (const figure of this.figures.values()) this.leave(figure, side);
      this.figures = new Map();
      this.key = key;
    }
    (showcase?.figures ?? []).forEach((data, index) => {
      let figure = this.figures.get(data.tokenId);
      if (!figure) {
        figure = new FigureView(this.layer, 'aps-turn', data.path, this.resolveUrl, this.duration);
        figure.root.dataset.side = side;
        this.figures.set(data.tokenId, figure);
        this.enter(figure, side);
      }
      figure.setImage(data.path);
      figure.setFlipped(side === 'right' ? !data.flipped : data.flipped);
      figure.root.style.left = side === 'left' ? `${EDGE + index * SHARED_STEP}%` : '';
      figure.root.style.right = side === 'right' ? `${EDGE + index * SHARED_STEP}%` : '';
      figure.root.style.zIndex = String(10 - index);
      figure.setLight(light ? data.light : null);
      figure.setConditions(data.conditions);
      figure.setHealth(data.hp, data.showHp && look.hpMode !== 'never');
    });
    for (const [tokenId, figure] of this.figures) {
      if (showcase?.figures.some((f) => f.tokenId === tokenId)) continue;
      this.figures.delete(tokenId);
      this.leave(figure, side);
    }
  }

  clear(): void {
    this.figures.clear();
    this.layer.remove();
  }

  private frames(side: 'left' | 'right'): Keyframe[] {
    if (this.reducedMotion()) return [{ opacity: 0 }, { opacity: 1 }];
    const from = side === 'left' ? '-30vw' : '30vw';
    return [{ opacity: 0, transform: `translateX(${from})` }, { opacity: 1, transform: 'none' }];
  }

  private enter(figure: FigureView, side: 'left' | 'right'): void {
    // Enter once the picture can paint, so it never slides in empty.
    void figure.ready().then(() => {
      if (!figure.root.isConnected) return;
      figure.root.classList.remove('aps-pending');
      figure.root.animate(this.frames(side), { duration: this.duration() * 1.3, easing: EASE_OUT });
    });
  }

  private leave(figure: FigureView, side: 'left' | 'right'): void {
    const exit = figure.root.animate(this.frames(side).reverse(), { duration: this.duration() * 0.8, easing: EASE_IN, fill: 'forwards' });
    exit.onfinish = (): void => figure.root.remove();
  }
}

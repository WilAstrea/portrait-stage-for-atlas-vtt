import type { LiveCondition, VfxKind } from './conditions';
import { drawPaths, drawShape, RUNES, WRAPS, type ShapeName, type WrapName } from './fxShapes';

/** Many of one shape, each on its own way. */
interface Flock {
  readonly shape: ShapeName;
  readonly color: string;
  /** `rise` and `fall` pass over the figure, `orbit` circles its head, `spark` shows here and there, `ear` leaves both sides of the head. */
  readonly way: 'rise' | 'fall' | 'orbit' | 'spark' | 'ear';
  readonly count: number;
  /** Seconds one of them lives. */
  readonly life: number;
  /** Smallest and largest, in percent of the figure's height. */
  readonly size: readonly [number, number];
  /** Where they start: from the top, percent of the figure's height. */
  readonly from?: readonly [number, number];
}

/**
 * What a condition adds to a figure, besides the tint and the movement its styles give it. `back` and `skin`
 * are the figure's own silhouette, behind it and over it, that the styles fill.
 */
interface Fx {
  readonly back?: number;
  readonly skin?: number;
  readonly wrap?: WrapName;
  readonly runes?: true;
  readonly flocks?: readonly Flock[];
}

const FX: Readonly<Record<VfxKind, Fx>> = {
  stone: { skin: 1, wrap: 'cracks', flocks: [{ shape: 'puff', color: 'rgba(170, 160, 145, .5)', way: 'fall', count: 5, life: 3.4, size: [0.8, 2], from: [20, 70] }] },
  frozen: { skin: 1, flocks: [{ shape: 'flake', color: '#dff5ff', way: 'spark', count: 7, life: 3, size: [2, 4.5] }, { shape: 'puff', color: 'rgba(210, 240, 255, .4)', way: 'rise', count: 3, life: 4, size: [6, 11], from: [80, 95] }] },
  paralyzed: { skin: 1, flocks: [{ shape: 'bolt', color: '#fff6a8', way: 'spark', count: 7, life: 1.3, size: [6, 12] }] },
  invisible: { skin: 1 },
  dying: { back: 1, skin: 1, flocks: [{ shape: 'puff', color: 'rgba(60, 0, 8, .55)', way: 'rise', count: 5, life: 4, size: [7, 14], from: [60, 95] }] },
  sleep: { skin: 1, flocks: [{ shape: 'sleep', color: '#dbe8ff', way: 'rise', count: 3, life: 4.2, size: [3, 5.5], from: [4, 12] }] },
  prone: { flocks: [{ shape: 'puff', color: 'rgba(190, 170, 140, .45)', way: 'rise', count: 4, life: 3.4, size: [6, 11], from: [84, 96] }] },
  stun: { flocks: [{ shape: 'star', color: '#ffd93b', way: 'orbit', count: 5, life: 2.6, size: [3.2, 4.2] }] },
  daze: { flocks: [{ shape: 'spiral', color: '#f1f1ff', way: 'orbit', count: 3, life: 4.4, size: [3.6, 4.6] }] },
  fear: { back: 1, skin: 1, flocks: [{ shape: 'drop', color: '#bfe6ff', way: 'fall', count: 4, life: 1.9, size: [1.4, 2.4], from: [5, 14] }] },
  confused: { flocks: [{ shape: 'spiral', color: '#ffd9f5', way: 'orbit', count: 2, life: 3.6, size: [4, 5] }, { shape: 'ask', color: '#fff1b5', way: 'rise', count: 3, life: 3, size: [3, 5], from: [2, 10] }] },
  restrain: { wrap: 'chains' },
  grapple: { wrap: 'arms' },
  poison: { back: 1, skin: 1, wrap: 'veins', flocks: [{ shape: 'bubble', color: '#a6f06a', way: 'rise', count: 8, life: 3.2, size: [1.2, 3.2], from: [30, 85] }, { shape: 'puff', color: 'rgba(96, 190, 50, .38)', way: 'rise', count: 5, life: 5, size: [9, 17], from: [55, 95] }] },
  burn: { back: 1, skin: 1, flocks: [{ shape: 'flame', color: '#ff7a1a', way: 'rise', count: 9, life: 1.5, size: [6, 12], from: [70, 98] }, { shape: 'flame', color: '#ffd25a', way: 'rise', count: 6, life: 1.1, size: [3, 7], from: [78, 98] }, { shape: 'puff', color: '#ffb347', way: 'rise', count: 7, life: 2.2, size: [0.6, 1.2], from: [30, 90] }] },
  bleed: { skin: 1, flocks: [{ shape: 'drop', color: '#b80d18', way: 'fall', count: 6, life: 1.7, size: [1.4, 2.8], from: [30, 65] }] },
  charm: { back: 1, skin: 1, flocks: [{ shape: 'heart', color: '#ff5fa2', way: 'rise', count: 6, life: 3.6, size: [2.4, 5], from: [15, 65] }, { shape: 'heart', color: '#ffb3d4', way: 'orbit', count: 3, life: 4, size: [2.4, 3.2] }] },
  blind: { skin: 1, flocks: [{ shape: 'puff', color: 'rgba(6, 6, 14, .7)', way: 'spark', count: 6, life: 3.4, size: [8, 13], from: [1, 12] }] },
  deaf: { flocks: [{ shape: 'sound', color: '#8fe3f5', way: 'ear', count: 4, life: 2.4, size: [6, 7] }] },
  exhaust: { skin: 1, flocks: [{ shape: 'drop', color: '#cfe9f7', way: 'fall', count: 3, life: 2.6, size: [1.4, 2.2], from: [5, 12] }, { shape: 'puff', color: 'rgba(235, 235, 240, .35)', way: 'rise', count: 2, life: 3.4, size: [4, 7], from: [8, 13] }] },
  slow: { back: 2, skin: 1 },
  haste: { back: 2, flocks: [{ shape: 'puff', color: '#ffe680', way: 'spark', count: 6, life: 0.9, size: [0.6, 1.2] }] },
  vulnerable: { skin: 1, flocks: [{ shape: 'shield', color: '#ff8a7a', way: 'spark', count: 2, life: 2.6, size: [6, 8], from: [22, 42] }] },
  arcane: { runes: true, flocks: [{ shape: 'puff', color: '#cda6ff', way: 'rise', count: 9, life: 3.4, size: [0.7, 1.5], from: [40, 96] }] },
  aura: { back: 1 },
};

/** A figure shows what this many of its conditions add. */
const MAX_AT_ONCE = 3;

/** Same places for the same seed: a redraw does not reshuffle them. */
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const between = ([low, high]: readonly [number, number], share: number): number => low + (high - low) * share;

/** The healing a portrait shows: motes that rise once. */
const HEAL: Flock = { shape: 'puff', color: '#7dffa8', way: 'rise', count: 12, life: 1.5, size: [0.8, 1.8], from: [40, 95] };

/** The layers the conditions of one figure are drawn on: `back` lies behind its picture, `front` over it. */
export class ConditionFx {
  constructor(private readonly back: HTMLElement, private readonly front: HTMLElement) {}

  /** `kinds` with the most telling first. */
  show(conditions: readonly LiveCondition[]): void {
    this.back.empty();
    this.front.empty();
    [...new Set(conditions.map((c) => c.vfx))].slice(0, MAX_AT_ONCE).forEach((kind, salt) => this.add(kind, FX[kind], salt));
  }

  heal(): void {
    for (let i = 0; i < HEAL.count; i++) {
      const mote = particle(this.front, HEAL, i, 9);
      mote.classList.add('is-once');
      mote.addEventListener('animationend', () => mote.remove(), { once: true });
    }
  }

  private add(kind: VfxKind, fx: Fx, salt: number): void {
    for (let i = 0; i < (fx.back ?? 0); i++) this.back.createDiv({ cls: `fx-back fx-${kind} is-${i}` }).createDiv({ cls: 'aps-over' });
    if (fx.runes) drawPaths(this.back.createDiv({ cls: 'fx-runes' }), '0 0 100 100', RUNES);
    for (let i = 0; i < (fx.skin ?? 0); i++) this.front.createDiv({ cls: `aps-over fx-skin fx-${kind}` });
    if (fx.wrap) drawPaths(this.front.createDiv({ cls: `aps-over fx-wrap fx-${kind}` }), '0 0 100 100', WRAPS[fx.wrap]);
    (fx.flocks ?? []).forEach((flock, n) => {
      for (let i = 0; i < flock.count; i++) particle(this.front, flock, i, salt * 5 + n);
    });
  }
}

function particle(parent: HTMLElement, flock: Flock, i: number, salt: number): HTMLElement {
  const el = parent.createDiv({ cls: `aps-particle is-${flock.way}${flock.shape === 'puff' ? ' is-puff' : ''}` });
  drawShape(el, flock.shape);
  const random = (n: number): number => seeded(i + 1, salt * 13 + n);
  const s = el.style;
  s.setProperty('--fx-color', flock.color);
  s.setProperty('--fx-life', `${(flock.life * (flock.way === 'orbit' ? 1 : 0.85 + random(1) * 0.3)).toFixed(2)}s`);
  // Already under way when it appears: the first ones do not leave together.
  s.setProperty('--fx-delay', `${flock === HEAL ? (random(2) * 0.3).toFixed(2) : ((-flock.life * i) / flock.count).toFixed(2)}s`);
  s.setProperty('--fx-x', `${(22 + ((i + random(3)) / flock.count) * 56).toFixed(1)}%`);
  s.setProperty('--fx-y', `${between(flock.from ?? [15, 85], random(4)).toFixed(1)}%`);
  s.setProperty('--fx-drift', (random(5) * 2 - 1).toFixed(2));
  s.setProperty('--fx-turn', `${Math.round(random(6) * 70 - 35)}deg`);
  s.setProperty('--fx-size', (between(flock.size, random(7)) / 100).toFixed(4));
  if (flock.way === 'ear') el.classList.toggle('is-left', i % 2 === 0);
  return el;
}

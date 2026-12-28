import type { SceneWeather, WeatherKind } from './weather';

/** One depth of what the air carries: the far one small, slow and many, the near one large, fast and few. */
interface Depth {
  /** Pixels to one of them, each way: how thickly they come. */
  readonly cell: number;
  /** Size, against the kind's own. */
  readonly size: number;
  readonly alpha: number;
}

interface Mote {
  x: number;
  y: number;
  readonly depth: number;
  readonly size: number;
  /** Its own pace and its own moment, so no two keep step. */
  readonly pace: number;
  readonly phase: number;
  /** How far the weather sets in before it comes, 0 to 1. */
  readonly joins: number;
}

interface Look {
  readonly depths: readonly Depth[];
  /** Pixels a second in still air and in a gale, for the nearest depth. */
  readonly pace: readonly [number, number];
  /** Drawn as a streak along the wind this long, against its cell; none for flakes and sparks. */
  readonly streak?: readonly [number, number];
  readonly color: string;
  /** Sideways wander, pixels. */
  readonly sway: number;
  /** Banks of cloud, dust or fog: how many, their colour, and how opaque at their thickest. */
  readonly banks?: { readonly count: number; readonly color: string; readonly alpha: number };
  /** A thin even tint over everything: what the air does to the light. */
  readonly veil?: { readonly color: string; readonly alpha: number };
}

const NONE: readonly Depth[] = [];
const LOOKS: Readonly<Record<WeatherKind, Look>> = {
  rain: {
    depths: [{ cell: 34, size: 0.5, alpha: 0.24 }, { cell: 60, size: 0.75, alpha: 0.36 }, { cell: 112, size: 1, alpha: 0.5 }],
    pace: [650, 1900], streak: [22, 74], color: '205, 219, 242', sway: 0, veil: { color: '8, 12, 18', alpha: 0.14 },
  },
  snow: {
    depths: [{ cell: 30, size: 0.5, alpha: 0.75 }, { cell: 52, size: 0.85, alpha: 0.85 }, { cell: 100, size: 1.5, alpha: 0.75 }],
    pace: [38, 420], color: '242, 247, 255', sway: 16, veil: { color: '230, 238, 250', alpha: 0.1 },
  },
  sand: {
    depths: [{ cell: 30, size: 0.5, alpha: 0.32 }, { cell: 58, size: 0.8, alpha: 0.4 }], pace: [300, 1900], streak: [14, 60], color: '238, 210, 160', sway: 0,
    banks: { count: 9, color: '205, 168, 108', alpha: 0.42 }, veil: { color: '196, 156, 96', alpha: 0.2 },
  },
  embers: { depths: [{ cell: 88, size: 0.6, alpha: 0.8 }, { cell: 150, size: 1, alpha: 1 }], pace: [40, 460], color: '255, 150, 50', sway: 26 },
  mist: { depths: NONE, pace: [10, 130], color: '', sway: 0, banks: { count: 11, color: '226, 231, 238', alpha: 0.4 } },
  clouds: { depths: NONE, pace: [14, 190], color: '', sway: 0, banks: { count: 6, color: '0, 3, 10', alpha: 0.4 } },
};

/** Beyond the edges, so nothing appears or vanishes in sight. */
const MARGIN = 80;
const MOTES_MAX = 2600;
const SPRITE = 128;
/** The last of them come this much before the weather is all there, each growing to its size meanwhile. */
const GROWS = 0.25;

/**
 * The stage's own drawing of a weather, on any canvas: particles in a few depths and soft banks, all carried by
 * the wind. It follows the kind, wind and density Atlas gives the scene, not its exact picture.
 */
export class WeatherPainter {
  private readonly look: Look;
  private readonly motes: Mote[] = [];
  private readonly banks: Mote[] = [];
  private readonly wind: { readonly x: number; readonly y: number };
  private readonly pace: number;
  private readonly sprite: HTMLCanvasElement | null;
  private time = 0;
  private level = 1;

  constructor(readonly weather: SceneWeather, readonly width: number, readonly height: number) {
    this.look = LOOKS[weather.kind];
    const angle = (weather.direction * Math.PI) / 180;
    this.wind = { x: Math.sin(angle), y: -Math.cos(angle) };
    this.pace = this.look.pace[0] + (this.look.pace[1] - this.look.pace[0]) * weather.speed;
    const area = this.spanX * this.spanY;
    this.look.depths.forEach(({ cell }, depth) => {
      const count = Math.min(MOTES_MAX, Math.round((area / (cell * cell)) * (0.12 + 0.8 * weather.density)));
      for (let i = 0; i < count; i++) this.motes.push(this.mote(depth, 0.6 + Math.random() ** 3));
    });
    const banks = this.look.banks;
    for (let i = 0; i < (banks?.count ?? 0); i++) this.banks.push(this.mote(0, 0.55 + Math.random() * 0.6));
    this.sprite = banks ? softSprite(banks.color) : weather.kind === 'embers' ? softSprite(this.look.color) : null;
  }

  private get spanX(): number {
    return this.width + MARGIN * 2;
  }

  private get spanY(): number {
    return this.height + MARGIN * 2;
  }

  private mote(depth: number, size: number): Mote {
    return { x: Math.random() * this.spanX, y: Math.random() * this.spanY, depth, size, pace: 0.8 + Math.random() * 0.4, phase: Math.random() * Math.PI * 2, joins: Math.random() * (1 - GROWS) };
  }

  /** `seconds` later, over a canvas of `width` × `height`; `level` says how far it has set in, 0 to 1. */
  draw(ctx: CanvasRenderingContext2D, seconds: number, level: number): void {
    this.time += seconds;
    this.level = level;
    const { veil, streak, depths } = this.look;
    if (veil) {
      ctx.fillStyle = `rgba(${veil.color}, ${veil.alpha * level * (0.4 + 0.6 * this.weather.density)})`;
      ctx.fillRect(0, 0, this.width, this.height);
    }
    this.drawBanks(ctx, seconds);
    for (const mote of this.motes) {
      const depth = depths[mote.depth] as Depth;
      const step = this.pace * depth.size * mote.pace * seconds;
      mote.x = wrap(mote.x + this.wind.x * step, this.spanX);
      mote.y = wrap(mote.y + this.wind.y * step, this.spanY);
    }
    depths.forEach((depth, i) => {
      if (streak) this.drawStreaks(ctx, depth, i, streak);
      else if (this.weather.kind === 'embers') this.drawSparks(ctx, depth, i);
      else this.drawFlakes(ctx, depth, i);
    });
  }

  /** How much of its size a mote has yet, 0 before it comes. */
  private grown(mote: Mote): number {
    return Math.min(1, Math.max(0, (this.level - mote.joins) / GROWS));
  }

  private drawStreaks(ctx: CanvasRenderingContext2D, depth: Depth, index: number, [short, long]: readonly [number, number]): void {
    const length = (short + (long - short) * this.weather.speed) * depth.size;
    ctx.beginPath();
    for (const mote of this.motes) {
      if (mote.depth !== index) continue;
      const reach = length * mote.pace * this.grown(mote);
      if (reach === 0) continue;
      const [x, y] = [mote.x - MARGIN, mote.y - MARGIN];
      ctx.moveTo(x, y);
      ctx.lineTo(x + this.wind.x * reach, y + this.wind.y * reach);
    }
    ctx.lineCap = 'round';
    ctx.lineWidth = 0.7 + depth.size;
    ctx.strokeStyle = `rgba(${this.look.color}, ${depth.alpha})`;
    ctx.stroke();
  }

  private drawFlakes(ctx: CanvasRenderingContext2D, depth: Depth, index: number): void {
    ctx.fillStyle = `rgba(${this.look.color}, ${depth.alpha})`;
    ctx.beginPath();
    for (const mote of this.motes) {
      if (mote.depth !== index) continue;
      const r = 2.3 * depth.size * mote.size * this.grown(mote);
      if (r === 0) continue;
      const [x, y] = this.swayed(mote, depth);
      ctx.moveTo(x + r, y);
      ctx.ellipse(x, y, r, r * 0.86, mote.phase, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  private drawSparks(ctx: CanvasRenderingContext2D, depth: Depth, index: number): void {
    ctx.globalCompositeOperation = 'lighter';
    for (const mote of this.motes) {
      if (mote.depth !== index || !this.sprite) continue;
      const r = 1.7 * depth.size * mote.size * this.grown(mote);
      if (r === 0) continue;
      const [x, y] = this.swayed(mote, depth);
      const glow = depth.alpha * (0.55 + 0.45 * Math.sin(this.time * 5 * mote.pace + mote.phase));
      ctx.globalAlpha = glow * 0.55;
      ctx.drawImage(this.sprite, x - r * 5, y - r * 5, r * 10, r * 10);
      ctx.globalAlpha = glow;
      ctx.fillStyle = '#ffd9a0';
      ctx.fillRect(x - r * 0.6, y - r * 0.6, r * 1.2, r * 1.2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  private drawBanks(ctx: CanvasRenderingContext2D, seconds: number): void {
    const banks = this.look.banks;
    if (!banks || !this.sprite) return;
    const kindPace = this.weather.kind === 'sand' ? 0.16 : 1;
    ctx.globalAlpha = banks.alpha * this.level * (0.25 + 0.75 * this.weather.density);
    for (const bank of this.banks) {
      const [w, h] = [this.width * bank.size, this.height * bank.size * 0.8];
      // They cross the whole stage and as much again as they are wide.
      const [spanX, spanY] = [this.width + w, this.height + h];
      const step = this.pace * kindPace * bank.pace * seconds;
      bank.x = wrap(bank.x + this.wind.x * step, spanX);
      bank.y = wrap(bank.y + this.wind.y * step + Math.sin(this.time * 0.2 + bank.phase) * 0.15, spanY);
      ctx.drawImage(this.sprite, bank.x - w, bank.y - h, w, h);
    }
    ctx.globalAlpha = 1;
  }

  private swayed(mote: Mote, depth: Depth): [number, number] {
    const sway = Math.sin(this.time * 1.3 * mote.pace + mote.phase) * this.look.sway * depth.size;
    return [mote.x - MARGIN - this.wind.y * sway, mote.y - MARGIN + this.wind.x * sway];
  }
}

const wrap = (value: number, span: number): number => ((value % span) + span) % span;

/** A soft round spot, drawn once and stretched where it is wanted. */
function softSprite(color: string): HTMLCanvasElement {
  const canvas = createEl('canvas', { attr: { width: String(SPRITE), height: String(SPRITE) } });
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const half = SPRITE / 2;
  const fade = ctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [at, alpha] of [[0, 1], [0.3, 0.72], [0.6, 0.28], [0.85, 0.05], [1, 0]] as const) fade.addColorStop(at, `rgba(${color}, ${alpha})`);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, SPRITE, SPRITE);
  return canvas;
}

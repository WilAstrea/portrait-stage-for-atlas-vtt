import type { FigureView } from './FigureView';
import { shownWeather, type SceneWeather, type ShownWeather, type StageWeather } from './weather';
import { WeatherPainter } from './WeatherPainter';

/** Pictures a second: what falls blurs anyway, and the map needs the rest. */
const FRAME_MS = 1000 / 30;
/** A longer gap (the window was hidden) counts as this much. */
const LONGEST_STEP = 0.1;
/** The canvas is no wider than this: a 4K window stretches it. */
const MAX_WIDTH = 1600;
/** Seconds a weather takes to set in, and to clear. */
const SETS_IN = 2.6;
const CLEARS = 1.8;

/** A weather on the stage, setting in, in force or clearing; one clears while the next sets in. */
interface Air {
  readonly over: ShownWeather['over'];
  painter: WeatherPainter;
  /** How far it has set in, 0 to 1. */
  level: number;
  clearing: boolean;
}

const ease = (level: number): number => level * level * (3 - 2 * level);

/**
 * The weather of the stage. The scene's own is drawn over the figures alone, each within its silhouette, as
 * Atlas has already drawn it over the map behind them; one the GM picks for the stage falls over all of it.
 * It never comes or goes at once: the first drops fall before the downpour, and the last after it.
 */
export class WeatherLayer {
  private readonly win: Window;
  /** What falls over the whole stage. */
  private readonly sheet: HTMLCanvasElement;
  /** What falls over the figures, of which each takes its part; made when first needed, never on the page. */
  private buffer: HTMLCanvasElement | null = null;
  private airs: Air[] = [];
  private frame = 0;
  private last = 0;

  constructor(private readonly stage: HTMLElement, private readonly figures: () => Iterable<FigureView>, private readonly still: () => boolean) {
    this.win = stage.ownerDocument.defaultView ?? window;
    this.sheet = stage.createEl('canvas', { cls: 'aps-weather is-off' });
  }

  render(choice: StageWeather, scene: SceneWeather | null, visible: boolean): void {
    const shown = shownWeather(choice, scene);
    const wanted = shown && (shown.over === 'stage' || visible) ? shown : null;
    const same = wanted && this.airs.find((air) => air.over === wanted.over && air.painter.weather.kind === wanted.weather.kind);
    for (const air of this.airs) air.clearing = air !== same;
    if (wanted && same) this.fit(same, wanted.weather);
    else if (wanted) this.airs.push({ over: wanted.over, painter: this.painterOf(wanted.weather), level: 0, clearing: false });
    // Figures out of sight a while (behind the turn portrait) may still hold the last of it.
    if (!this.airs.some((air) => air.over === 'figures')) for (const figure of this.figures()) figure.weatherCanvas(false);
    if (this.airs.length > 0 && this.frame === 0) {
      this.last = this.win.performance.now();
      this.frame = this.win.requestAnimationFrame(this.tick);
    }
  }

  destroy(): void {
    this.win.cancelAnimationFrame(this.frame);
    this.airs = [];
    this.sheet.remove();
  }

  /** The size it is drawn at now. */
  private size(): [number, number] {
    const { clientWidth, clientHeight } = this.stage;
    const scale = Math.min(1, MAX_WIDTH / Math.max(1, clientWidth));
    return [Math.max(1, Math.round(clientWidth * scale)), Math.max(1, Math.round(clientHeight * scale))];
  }

  private painterOf(weather: SceneWeather): WeatherPainter {
    return new WeatherPainter(weather, ...this.size());
  }

  /** The same weather goes on, with another wind or in another window: drawn anew only when it must. */
  private fit(air: Air, weather: SceneWeather): void {
    const [width, height] = this.size();
    const now = air.painter;
    const { direction, speed, density } = now.weather;
    if (now.width === width && now.height === height && direction === weather.direction && speed === weather.speed && density === weather.density) return;
    air.painter = this.painterOf(weather);
  }

  private readonly tick = (time: number): void => {
    this.frame = 0;
    if (!this.stage.isConnected) return;
    // With less motion asked for, one picture stands, there or gone.
    const still = this.still();
    if (!still) this.frame = this.win.requestAnimationFrame(this.tick);
    if (!still && time - this.last < FRAME_MS - 2) return;
    const seconds = Math.min(LONGEST_STEP, Math.max(0, (time - this.last) / 1000));
    this.last = time;
    for (const air of this.airs) {
      const step = still ? 1 : seconds / (air.clearing ? CLEARS : SETS_IN);
      air.level = Math.min(1, Math.max(0, air.level + (air.clearing ? -step : step)));
    }
    // The window may have changed its size since.
    for (const air of this.airs) this.fit(air, air.painter.weather);
    this.airs = this.airs.filter((air) => air.level > 0 || !air.clearing);
    const overStage = this.airs.filter((air) => air.over === 'stage');
    const overFigures = this.airs.filter((air) => air.over === 'figures');
    this.sheet.classList.toggle('is-off', overStage.length === 0);
    if (overStage.length > 0) this.paint(this.sheet, overStage, seconds);
    if (overFigures.length > 0 && this.anyone()) {
      this.buffer ??= createEl('canvas');
      this.paint(this.buffer, overFigures, seconds);
      this.share(this.buffer);
    } else {
      for (const figure of this.figures()) figure.weatherCanvas(false);
    }
    if (this.airs.length > 0) return;
    this.win.cancelAnimationFrame(this.frame);
    this.frame = 0;
  };

  /** Whether there is a figure for the scene's weather to fall over. */
  private anyone(): boolean {
    for (const _ of this.figures()) return true;
    return false;
  }

  private paint(canvas: HTMLCanvasElement, airs: readonly Air[], seconds: number): void {
    const [width, height] = this.size();
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    for (const { painter, level } of airs) painter.draw(ctx, seconds, ease(level));
  }

  /** Each figure takes the part of the sheet it stands in front of. */
  private share(sheet: HTMLCanvasElement): void {
    const scale = sheet.width / Math.max(1, this.stage.clientWidth);
    for (const figure of this.figures()) {
      const canvas = figure.weatherCanvas(true);
      const { left, top, width, height } = figure.box();
      const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
      if (!canvas || w < 1 || h < 1) continue;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) continue;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // The silhouette of a figure turned round is turned with it; what falls over it is not.
      if (figure.flipped) ctx.setTransform(-1, 0, 0, 1, w, 0);
      ctx.drawImage(sheet, -Math.round(left * scale), -Math.round(top * scale));
    }
  }
}

import type { FigureView } from './FigureView';
import { shownWeather, type SceneWeather, type StageWeather } from './weather';
import { WeatherPainter } from './WeatherPainter';

/** Pictures a second: what falls blurs anyway, and the map needs the rest. */
const FRAME_MS = 1000 / 30;
/** A longer gap (the window was hidden) counts as this much. */
const LONGEST_STEP = 0.1;
/** The canvas is no wider than this: a 4K window stretches it. */
const MAX_WIDTH = 1600;

/**
 * The weather of the stage. The scene's own is drawn over the figures alone, each within its silhouette, as
 * Atlas has already drawn it over the map behind them; one the GM picks for the stage falls over all of it.
 */
export class WeatherLayer {
  private readonly win: Window;
  private readonly sheet: HTMLCanvasElement;
  private painter: WeatherPainter | null = null;
  private over: 'stage' | 'figures' = 'figures';
  private frame = 0;
  private last = 0;

  constructor(private readonly stage: HTMLElement, private readonly figures: () => Iterable<FigureView>, private readonly still: () => boolean) {
    this.win = stage.ownerDocument.defaultView ?? window;
    this.sheet = stage.createEl('canvas', { cls: 'aps-weather' });
  }

  render(choice: StageWeather, scene: SceneWeather | null, visible: boolean): void {
    const shown = shownWeather(choice, scene);
    const wanted = shown !== null && (shown.over === 'stage' || visible);
    this.over = shown?.over ?? 'figures';
    this.sheet.classList.toggle('is-off', !wanted || this.over === 'figures');
    for (const figure of this.figures()) figure.weatherCanvas(wanted && this.over === 'figures');
    if (!wanted || !shown) {
      this.stop();
      return;
    }
    const scale = Math.min(1, MAX_WIDTH / Math.max(1, this.stage.clientWidth));
    const width = Math.max(1, Math.round(this.stage.clientWidth * scale));
    const height = Math.max(1, Math.round(this.stage.clientHeight * scale));
    const now = this.painter;
    if (!now || now.width !== width || now.height !== height || JSON.stringify(now.weather) !== JSON.stringify(shown.weather)) {
      this.painter = new WeatherPainter(shown.weather, width, height);
      this.sheet.width = width;
      this.sheet.height = height;
    }
    if (this.frame === 0) this.frame = this.win.requestAnimationFrame(this.tick);
  }

  destroy(): void {
    this.stop();
    this.sheet.remove();
  }

  private stop(): void {
    this.win.cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.painter = null;
  }

  private readonly tick = (time: number): void => {
    this.frame = 0;
    const painter = this.painter;
    if (!painter || !this.stage.isConnected) return;
    // With less motion asked for, one picture stands.
    if (!this.still()) this.frame = this.win.requestAnimationFrame(this.tick);
    if (this.frame !== 0 && time - this.last < FRAME_MS - 2) return;
    const ctx = this.sheet.getContext('2d');
    if (!ctx) return;
    painter.draw(ctx, Math.min(LONGEST_STEP, Math.max(0, (time - this.last) / 1000)));
    this.last = time;
    if (this.over === 'figures') this.share(painter);
  };

  /** Each figure takes the part of the sheet it stands in front of. */
  private share(painter: WeatherPainter): void {
    const scale = painter.width / Math.max(1, this.stage.clientWidth);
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
      ctx.drawImage(this.sheet, -Math.round(left * scale), -Math.round(top * scale));
    }
  }
}

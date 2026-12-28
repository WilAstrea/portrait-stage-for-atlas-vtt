import { isAtlasCopy } from '../atlas/originals';
import { FLASH_CSS, type Pulse } from './effects';
import { FigureView, type ResolveUrl } from './FigureView';
import { anySpotlight, heightOf, placePortraits, spacingOf, type Placement } from './layout';
import { ScreenShake } from './ScreenShake';
import { ShowcaseView } from './ShowcaseView';
import type { EntranceStyle, Portrait, StageLook, StageState } from './types';
import type { SceneWeather } from './weather';
import { WeatherLayer } from './WeatherLayer';

export type { ResolveUrl } from './FigureView';

interface Shown {
  readonly view: FigureView;
  /** The token it shows now, for the blows it takes. */
  tokenId: string | null;
}

const EASE_OUT = 'cubic-bezier(.2, .8, .2, 1)';
const EASE_IN = 'cubic-bezier(.4, 0, .9, .4)';
const FLASH_MS = 650;

function entranceFrames(style: EntranceStyle, side: Placement['side']): Keyframe[] {
  if (style === 'fade') return [{ opacity: 0 }, { opacity: 1 }];
  if (style === 'rise') return [{ opacity: 0, transform: 'translateY(18%)' }, { opacity: 1, transform: 'none' }];
  const from = side === 'left' ? '-45vw' : '45vw';
  return [{ opacity: 0, transform: `translateX(${from})` }, { opacity: 1, transform: 'none' }];
}

/**
 * Draws the stage into one container, by id: a portrait already shown moves, turns or changes its light
 * in place; a new one enters, a gone one leaves. Under the portraits lie the map's blur and the vignette;
 * over them the turn portrait of a fight, the film bars and the flashes. It knows nothing of Obsidian or
 * Atlas, so any document (the player window, a test page) can hold it.
 */
export class StageRenderer {
  private readonly doc: Document;
  private readonly stage: HTMLDivElement;
  private readonly cast: HTMLDivElement;
  private readonly showcase: ShowcaseView;
  private readonly shown = new Map<string, Shown>();
  private look: StageLook;
  private state: StageState | null = null;
  private sceneWeather: SceneWeather | null = null;
  private readonly weather: WeatherLayer;
  private readonly shake: ScreenShake;

  constructor(private readonly host: HTMLElement, look: StageLook, private readonly resolveUrl: ResolveUrl) {
    this.doc = host.ownerDocument;
    // At the bottom of Atlas's layer, made in the player window's own document.
    this.stage = host.createDiv({ cls: 'aps-stage', prepend: true });
    this.stage.createDiv({ cls: 'aps-backdrop' });
    this.stage.createDiv({ cls: 'aps-vignette' });
    this.cast = this.stage.createDiv({ cls: 'aps-cast' });
    this.showcase = new ShowcaseView(this.stage, resolveUrl, () => this.duration(), () => this.reducedMotion());
    this.weather = new WeatherLayer(this.stage, () => this.figures(), () => this.reducedMotion());
    // The whole player window shakes: the element that holds Atlas's map and its layers.
    this.shake = new ScreenShake(host.parentElement ?? host, () => Math.min(this.stage.clientWidth, this.stage.clientHeight));
    this.stage.createDiv({ cls: 'aps-bar is-top' });
    this.stage.createDiv({ cls: 'aps-bar is-bottom' });
    this.look = look;
    this.applyLook();
  }

  /** Whether the stage still stands in its host (the host may have emptied itself). */
  get attached(): boolean {
    return this.stage.isConnected && this.stage.parentElement === this.host;
  }

  /** The stage's size in the window now. */
  size(): { width: number; height: number } {
    return { width: this.stage.clientWidth, height: this.stage.clientHeight };
  }

  setLook(look: StageLook): void {
    this.look = look;
    this.applyLook();
    if (this.state) this.render(this.state, this.sceneWeather);
  }

  render(state: StageState, sceneWeather: SceneWeather | null = null): void {
    this.state = state;
    this.sceneWeather = sceneWeather;
    const showcase = state.visible ? state.showcase : null;
    const s = this.stage.classList;
    s.toggle('is-hidden', !state.visible);
    s.toggle('has-spotlight', anySpotlight(state.portraits));
    s.toggle('has-showcase', showcase !== null);
    s.toggle('has-cast', state.visible && (state.portraits.length > 0 || showcase !== null) && this.look.vignettePct > 0);
    // The spotlight brings the film bars with it, when the look says so; the turn portrait always does.
    s.toggle('is-cinema', state.effects.cinema || showcase !== null || (this.look.spotlightCinema && anySpotlight(state.portraits)));
    s.toggle('is-blur', state.effects.blur);
    this.stage.style.setProperty('--aps-height-num', String(heightOf(state, this.look)));
    this.stage.style.setProperty('--aps-spacing', String(spacingOf(state, this.look)));
    this.showcase.render(showcase, this.look, state.effects.light);
    const placements = placePortraits(state, this.look);
    const ids = new Set(state.portraits.map((p) => p.id));
    for (const [id, shown] of this.shown) {
      if (ids.has(id)) continue;
      this.shown.delete(id);
      this.leave(shown.view);
    }
    for (const portrait of state.portraits) {
      const placement = placements.get(portrait.id);
      if (!placement) continue;
      const existing = this.shown.get(portrait.id);
      if (existing) this.place(existing, portrait, placement);
      else this.enter(portrait, placement);
    }
    this.weather.render(state.effects.weather, sceneWeather, state.visible);
  }

  private *figures(): Iterable<FigureView> {
    // The turn portrait stands alone: nobody else is seen.
    if (this.state?.showcase) yield* this.showcase.all();
    else for (const { view } of this.shown.values()) yield view;
  }

  /** A one-shot effect: the window shakes or flashes a colour, or a token's portraits take a blow or healing. */
  pulse(pulse: Pulse): void {
    if (!this.attached) return;
    if (pulse.kind === 'hit') {
      const reduced = this.reducedMotion();
      this.showcase.figureOf(pulse.tokenId)?.hitBy(pulse.amount, reduced);
      for (const [id, shown] of this.shown) if (shown.tokenId === pulse.tokenId || id === pulse.tokenId) shown.view.hitBy(pulse.amount, reduced);
      return;
    }
    if (pulse.kind === 'flash') {
      const flash = this.stage.createDiv({ cls: 'aps-flash' });
      flash.style.background = FLASH_CSS[pulse.color];
      const fade = flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], { duration: FLASH_MS, easing: 'ease-out' });
      fade.onfinish = (): void => flash.remove();
      return;
    }
    if (!this.reducedMotion()) this.shake.play(pulse.hold);
  }

  destroy(): void {
    this.shown.clear();
    this.weather.destroy();
    this.shake.stop();
    this.showcase.clear();
    this.stage.remove();
  }

  private applyLook(): void {
    const s = this.stage.style;
    s.setProperty('--aps-bottom-num', String(this.look.bottomPct));
    s.setProperty('--aps-dim', String(this.look.dimPct / 100));
    s.setProperty('--aps-duration', `${this.duration()}ms`);
    s.setProperty('--aps-bench-drop', `${this.look.benchDropPct}%`);
    s.setProperty('--aps-vignette', String(this.look.vignettePct / 100));
    s.setProperty('--aps-blur', `${this.look.blurPx}px`);
  }

  private reducedMotion(): boolean {
    return this.doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }

  private duration(): number {
    return this.reducedMotion() ? Math.min(this.look.durationMs, 200) : this.look.durationMs;
  }

  private enter(portrait: Portrait, placement: Placement): void {
    const preview = portrait.source && isAtlasCopy(portrait.source) ? portrait.source : null;
    const view = new FigureView(this.cast, 'aps-portrait', portrait.path, this.resolveUrl, () => this.duration(), preview);
    view.root.dataset.id = portrait.id;
    const shown: Shown = { view, tokenId: portrait.tokenId };
    this.shown.set(portrait.id, shown);
    this.place(shown, portrait, placement);
    const style = this.reducedMotion() ? 'fade' : this.look.entrance;
    // Enter once the picture can paint, so it never slides in empty.
    void view.ready().then(() => {
      if (!view.root.isConnected) return;
      view.root.classList.remove('aps-pending');
      view.root.animate(entranceFrames(style, placement.side), { duration: this.duration(), easing: EASE_OUT });
    });
  }

  private place(shown: Shown, portrait: Portrait, placement: Placement): void {
    const { view } = shown;
    const root = view.root;
    shown.tokenId = portrait.tokenId;
    root.style.left = `${placement.centerPct}%`;
    root.style.zIndex = String(placement.z);
    root.style.setProperty('--aps-scale', String(portrait.scale / 100));
    root.style.setProperty('--aps-raise', String(portrait.raisePct));
    root.classList.toggle('is-spotlight', portrait.spotlight);
    root.classList.toggle('is-benched', portrait.benched);
    root.dataset.side = placement.side;
    view.setFlipped(portrait.flipped);
    view.setImage(portrait.path);
    view.setLight(this.state?.effects.light && portrait.lit ? portrait.light : null);
    view.setConditions(portrait.conditions);
    const mode = this.look.hpMode;
    view.setHealth(portrait.hp, portrait.showHp && !portrait.benched && (mode === 'always' || (mode === 'turn' && portrait.turn)));
  }

  private leave(view: FigureView): void {
    const style = this.reducedMotion() ? 'fade' : this.look.entrance;
    const exit = view.root.animate(entranceFrames(style, view.side).reverse(), { duration: this.duration() * 0.8, easing: EASE_IN, fill: 'forwards' });
    exit.onfinish = (): void => view.root.remove();
  }
}

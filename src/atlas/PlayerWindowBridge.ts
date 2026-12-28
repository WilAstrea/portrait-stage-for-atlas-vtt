import type { App } from 'obsidian';
import { StageRenderer, type ResolveUrl } from '../stage/StageRenderer';
import type { StageStore } from '../stage/StageStore';
import type { StageLook } from '../stage/types';

/** Atlas's player view (`LOCAL_PLAYER_VIEW_TYPE` in Atlas). */
export const ATLAS_PLAYER_VIEW_TYPE = 'atlas-vtt-local-player';
/** Set by Atlas on the body of its player window. */
const PLAYER_WINDOW_CLASS = 'atlas-player-window';
/** Atlas's layer over the mirrored map; it turns with a sideways table TV, and the stage with it. */
const OVERLAYS_SELECTOR = '.atlas-player-overlays';

interface Watched {
  readonly win: Window;
  readonly observer: MutationObserver;
  renderer: StageRenderer | null;
  pending: boolean;
  /** Whether the whole document is observed; until the window is a player window only the body's class is. */
  deep: boolean;
}

/**
 * Keeps the stage in Atlas's player window. Atlas offers no API for this, so it looks for the window
 * the way Atlas marks it (its view type, the body's class) and puts the stage at the bottom of Atlas's
 * overlay layer: under Atlas's widgets, initiative and dice, above the map. Atlas rebuilds that layer
 * when it sets the window up again; the stage then moves into the new one.
 */
export class PlayerWindowBridge {
  private readonly watched = new Map<Window, Watched>();
  private readonly listeners = new Set<() => void>();
  private look: StageLook;
  private readonly unsubscribe: () => void;
  private readonly unsubscribePulse: () => void;

  constructor(private readonly app: App, private readonly store: StageStore, look: StageLook, private readonly resolveUrl: ResolveUrl) {
    this.look = look;
    this.unsubscribe = store.subscribe((state) => {
      for (const w of this.watched.values()) w.renderer?.render(state, store.getSceneWeather());
    });
    this.unsubscribePulse = store.onPulse((pulse) => {
      for (const w of this.watched.values()) w.renderer?.pulse(pulse);
    });
  }

  /** Whether a player window shows the stage now. */
  get showing(): boolean {
    return [...this.watched.values()].some((w) => w.renderer?.attached === true);
  }

  /** Width over height of the stage in the player window, while one shows it. */
  aspect(): number | null {
    for (const w of this.watched.values()) {
      const size = w.renderer?.attached ? w.renderer.size() : null;
      if (size && size.height > 0) return size.width / size.height;
    }
    return null;
  }

  /** Calls `listener` whenever a player window starts or stops showing the stage. */
  onShowingChange(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setLook(look: StageLook): void {
    this.look = look;
    for (const w of this.watched.values()) w.renderer?.setLook(look);
  }

  /** Looks for player windows again: on load, and when a window opens or the layout changes. */
  scan(): void {
    const windows = new Set<Window>();
    for (const leaf of this.app.workspace.getLeavesOfType(ATLAS_PLAYER_VIEW_TYPE)) {
      const win = leaf.view.containerEl.ownerDocument.defaultView;
      if (win) windows.add(win);
    }
    for (const win of windows) this.watch(win);
    for (const [win] of this.watched) if (win.closed) this.unwatch(win);
  }

  /** A window opened: Atlas fills it after opening, so it is watched until it turns out to be a player window. */
  watch(win: Window): void {
    if (win === window || this.watched.has(win) || win.closed) return;
    const watched: Watched = {
      win,
      renderer: null,
      pending: false,
      deep: false,
      observer: new MutationObserver(() => this.schedule(watched)),
    };
    this.watched.set(win, watched);
    watched.observer.observe(win.document.body, { attributes: true, attributeFilter: ['class'] });
    win.addEventListener('beforeunload', () => this.unwatch(win), { once: true });
    this.attach(watched);
  }

  unwatch(win: Window): void {
    const watched = this.watched.get(win);
    if (!watched) return;
    watched.observer.disconnect();
    watched.renderer?.destroy();
    this.watched.delete(win);
    this.notify();
  }

  destroy(): void {
    this.unsubscribe();
    this.unsubscribePulse();
    for (const win of [...this.watched.keys()]) this.unwatch(win);
  }

  /** Atlas changes the player window often (dice, widgets): look once per frame at most, and only when the stage is gone. */
  private schedule(watched: Watched): void {
    if (watched.pending || watched.renderer?.attached) return;
    watched.pending = true;
    watched.win.requestAnimationFrame(() => {
      watched.pending = false;
      this.attach(watched);
    });
  }

  private attach(watched: Watched): void {
    if (watched.renderer?.attached) return;
    const doc = watched.win.document;
    const isPlayerWindow = doc.body.classList.contains(PLAYER_WINDOW_CLASS);
    if (isPlayerWindow && !watched.deep) {
      // From now on Atlas may rebuild its layer at any time: watch the whole window.
      watched.deep = true;
      watched.observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    const overlays = isPlayerWindow ? doc.querySelector<HTMLElement>(OVERLAYS_SELECTOR) : null;
    const hadRenderer = watched.renderer !== null;
    watched.renderer?.destroy();
    watched.renderer = null;
    if (overlays) {
      watched.renderer = new StageRenderer(overlays, this.look, this.resolveUrl);
      watched.renderer.render(this.store.get(), this.store.getSceneWeather());
    }
    if (hadRenderer !== (watched.renderer !== null)) this.notify();
  }

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}

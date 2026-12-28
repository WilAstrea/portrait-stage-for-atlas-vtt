import type { EffectSwitch, Pulse } from './effects';
import * as ops from './stageState';
import type { AddResult, NewPortrait } from './stageState';
import { EMPTY_STAGE, type ImagePrefs, type LayoutMode, type LiveState, type ScenePortrait, type Showcase, type StageState } from './types';
import type { SceneWeather, StageWeather } from './weather';

type Listener = (state: StageState) => void;

/**
 * The one stage of this device: what players see, and how each image was last shown (its size and
 * direction, remembered across showings). Every change is told to the listeners (the player window,
 * the GM's panel, the asset manager's eye buttons) and to `persist`.
 */
export class StageStore {
  private state: StageState;
  private sceneWeather: SceneWeather | null = null;
  private readonly prefs: Map<string, ImagePrefs>;
  private readonly listeners = new Set<Listener>();
  private readonly pulseListeners = new Set<(pulse: Pulse) => void>();

  constructor(
    initial: StageState | null,
    prefs: Record<string, ImagePrefs>,
    private readonly layout: () => LayoutMode,
    private readonly persist: () => void,
  ) {
    this.state = initial ?? EMPTY_STAGE;
    this.prefs = new Map(Object.entries(prefs));
  }

  get(): StageState {
    return this.state;
  }

  /** The remembered size and direction of each image, for saving. */
  imagePrefs(): Record<string, ImagePrefs> {
    return Object.fromEntries(this.prefs);
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Calls `listener` for every one-shot effect (a shake, a flash). */
  onPulse(listener: (pulse: Pulse) => void): () => void {
    this.pulseListeners.add(listener);
    return () => this.pulseListeners.delete(listener);
  }

  /** A shake or a flash, now, in every window that shows the stage. */
  pulse(pulse: Pulse): void {
    for (const listener of this.pulseListeners) listener(pulse);
  }

  /** Ties a portrait to its character's note (null unties it). */
  setNote(id: string, notePath: string | null): void {
    this.set(ops.setNote(this.state, id, notePath));
  }

  /** Links a portrait to its statblock (null takes it off). */
  setStatblock(id: string, statblockPath: string | null): void {
    this.set(ops.setStatblock(this.state, id, statblockPath));
  }

  /** The turn portrait of the running fight, or none. */
  setShowcase(showcase: Showcase | null): void {
    this.set(ops.setShowcase(this.state, showcase), false);
  }

  /** What the map tells now (health, the turn), by portrait id. */
  setLive(live: ReadonlyMap<string, LiveState>): void {
    this.set(ops.setLive(this.state, live), false);
  }

  /** The turn of the fight passed to these portraits: they take the spotlight. */
  turnSpotlight(ids: ReadonlySet<string>): void {
    this.set(ops.turnSpotlight(this.state, ids));
  }

  /** Gives the portrait itself a condition at `level`, or takes it off with null. */
  setOwnCondition(id: string, conditionId: string, level: number | null): void {
    this.set(ops.setOwnCondition(this.state, id, conditionId, level));
  }

  setShowHp(id: string, showHp: boolean): void {
    this.set(ops.setShowHp(this.state, id, showHp));
  }

  setEffect(effect: EffectSwitch, on: boolean): void {
    this.set(ops.setEffect(this.state, effect, on));
  }

  setWeather(weather: StageWeather): void {
    this.set(ops.setWeather(this.state, weather));
  }

  /** The weather of the scene players are shown, or none. Kept apart from the stage: the map's, not the GM's. */
  setSceneWeather(weather: SceneWeather | null): void {
    if (JSON.stringify(weather) === JSON.stringify(this.sceneWeather)) return;
    this.sceneWeather = weather;
    for (const listener of this.listeners) listener(this.state);
  }

  getSceneWeather(): SceneWeather | null {
    return this.sceneWeather;
  }

  isShown(path: string): boolean {
    return ops.portraitOfPath(this.state, path) !== undefined;
  }

  add(image: NewPortrait): AddResult {
    const { state, result } = ops.addPortrait(this.state, image, this.prefs.get(image.path), this.layout(), () => crypto.randomUUID());
    if (result === 'added') this.set({ ...state, visible: true });
    return result;
  }

  /** Shows the image, or takes it off the stage when it is on it: the eye button. */
  toggle(image: NewPortrait): AddResult | 'removed' {
    const shown = ops.portraitOfPath(this.state, image.path);
    if (shown) {
      this.remove(shown.id);
      return 'removed';
    }
    return this.add(image);
  }

  /**
   * Brings a group on stage (the protagonists, a fight): who is missing enters on its side, the left unless
   * it says otherwise; who is out of the scene steps back in. Says how many did not fit.
   */
  bringIn(images: readonly NewPortrait[]): { added: number; left: number } {
    let state = this.state;
    let added = 0;
    let left = 0;
    for (const image of images) {
      const shown = ops.portraitOfPath(state, image.path);
      if (shown) {
        if (shown.benched) state = ops.toggleBench(state, shown.id);
        continue;
      }
      const next = ops.addPortrait(state, { ...image, side: image.side ?? 'left' }, this.prefs.get(image.path), this.layout(), () => crypto.randomUUID());
      if (next.result === 'added') added++;
      else if (next.result === 'full') left++;
      state = next.state;
    }
    if (images.length > 0) this.set({ ...state, visible: true });
    return { added, left };
  }

  /** Out of the scene (grey and lower), or back in. */
  toggleBench(id: string): void {
    this.set(ops.toggleBench(this.state, id));
  }

  /** These portraits out of the scene, or back in. */
  bench(ids: readonly string[], benched: boolean): void {
    this.set(ops.setBenched(this.state, ids, benched));
  }

  benchAll(benched: boolean): void {
    this.set(ops.benchAll(this.state, benched));
  }

  /** The current arrangement, for saving as a scene. */
  scene(): ScenePortrait[] {
    return ops.sceneOf(this.state);
  }

  applyScene(scene: readonly ScenePortrait[], places?: number): void {
    this.set(ops.applyScene(this.state, scene, () => crypto.randomUUID(), places));
  }

  remove(id: string): void {
    this.set(ops.removePortrait(this.state, id));
  }

  spotlight(id: string, additive: boolean): void {
    this.set(ops.toggleSpotlight(this.state, id, additive));
  }

  clearSpotlight(): void {
    this.set(ops.clearSpotlight(this.state));
  }

  flip(id: string): void {
    this.set(ops.toggleFlip(this.state, id));
    this.remember(id);
  }

  resize(id: string, scale: number): void {
    this.set(ops.setScale(this.state, id, scale));
    this.remember(id);
  }

  /** Moves a portrait by hand from its place, percent of the width and height; 0 and 0 put it back. */
  setOffset(id: string, offset: number, raise?: number): void {
    this.set(ops.setOffset(this.state, id, offset, raise));
  }

  setLit(id: string, lit: boolean): void {
    this.set(ops.setLit(this.state, id, lit));
  }

  /** Two more places. */
  grow(): void {
    this.set(ops.grow(this.state, this.layout()));
  }

  /** Two places fewer, while everyone fits. */
  shrink(): void {
    this.set(ops.shrink(this.state));
  }

  shift(id: string, direction: -1 | 1): void {
    this.set(ops.shift(this.state, id, direction));
  }

  moveTo(id: string, slot: number): void {
    this.set(ops.moveTo(this.state, id, slot));
  }

  replaceImage(id: string, image: NewPortrait): void {
    this.set(ops.replaceImage(this.state, id, image));
  }

  setVisible(visible: boolean): void {
    this.set(ops.setVisible(this.state, visible));
  }

  clear(): void {
    this.set(ops.clearStage(this.state));
  }

  /** A file was renamed or moved: the stage and the remembered preferences follow it. */
  renamePath(oldPath: string, newPath: string): void {
    const prefs = this.prefs.get(oldPath);
    if (prefs) {
      this.prefs.delete(oldPath);
      this.prefs.set(newPath, prefs);
    }
    const shown = ops.portraitOfPath(this.state, oldPath);
    if (shown) this.set(ops.replaceImage(this.state, shown.id, { path: newPath, name: shown.name }));
    else if (prefs) this.persist();
  }

  private remember(id: string): void {
    const portrait = this.state.portraits.find((p) => p.id === id);
    if (!portrait) return;
    this.prefs.set(portrait.path, { scale: portrait.scale, flipped: portrait.flipped });
    this.persist();
  }

  /** `saved` is false for what the map alone tells: it is never written, and a fight would write all the time. */
  private set(next: StageState, saved = true): void {
    if (next === this.state) return;
    this.state = next;
    if (saved) this.persist();
    for (const listener of this.listeners) listener(next);
  }
}

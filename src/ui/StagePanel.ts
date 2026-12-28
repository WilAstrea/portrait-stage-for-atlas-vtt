import { Menu, Notice, type App } from 'obsidian';
import type { Combatant } from '../atlas/atlasMap';
import { FLASH_COLORS } from '../stage/effects';
import { t } from '../i18n';
import { imageFromDrop } from '../images';
import type { SceneLibrary } from '../stage/SceneLibrary';
import type { StageStore } from '../stage/StageStore';
import { SLOT_COUNT, type Portrait, type SavedScene, type StageLook, type StageState } from '../stage/types';
import { ImagePickerModal } from './modals';
import { clearTips, iconButton, textButton } from './panelParts';
import { drawCombat } from './combatSection';
import { drawScenes } from './scenesSection';
import { drawSlot } from './slotCard';
import type { SlotMenuHost } from './slotMenus';
import { drawPreview } from './stagePreview';

/** What the panel needs of the plugin. */
export interface PanelHost extends SlotMenuHost {
  readonly store: StageStore;
  /** Starts the tour of the stage over the panel. */
  showTutorial(): void;
  readonly scenes: SceneLibrary;
  look(): StageLook;
  /** Calls `listener` when the look changes in the settings. */
  onLookChange(listener: () => void): () => void;
  /** Whether a player window shows the stage now. */
  playerWindowShowing(): boolean;
  /** Width over height of the player window, while it is open. */
  playerAspect(): number | null;
  onPlayerWindowChange(listener: () => void): () => void;
  addImage(path: string, slot?: number): void;
  bringProtagonists(): Promise<void>;
  saveScene(): void;
  loadScene(scene: SavedScene): void;
  updateScene(scene: SavedScene): void;
  /** Opens or closes Atlas's asset manager in the map last used; false when no map is open. */
  toggleAssetManager(): boolean;
  /** Lets the GM pick the full-quality original of an Atlas token copy. */
  chooseOriginal(portrait: Portrait): void;
  /** The running fight on the map players are shown, in turn order. */
  combatants(): Combatant[];
  changeHp(key: string, delta: number): boolean;
  /** The health of a combatant Atlas keeps none for. */
  setHealth(key: string, current: number, max: number): boolean;
  /** Whether the stage follows the map's fight, or will once it starts. */
  narrativeOn(): boolean;
  setNarrative(on: boolean): void;
  /** Calls `listener` when the fight changed: who is in it, their health, the turn, the map's conditions. */
  onCombatChange(listener: () => void): () => void;
}

/**
 * The GM's side of the stage, drawn into any element: Atlas's map view (from its toolbar) or
 * Obsidian's sidebar. The main actions, the stage in small to place portraits by hand, its six
 * places from left to right as players see them, the running fight, and the saved scenes.
 */
export class StagePanel {
  private el: HTMLElement | null = null;
  private stops: Array<() => void> = [];
  private queued = false;
  /** Amounts typed in the fight section, kept while the panel redraws. */
  private readonly amounts = new Map<string, string>();
  /** The combatants whose health is being typed anew. */
  private readonly editing = new Set<string>();

  /**
   * `assetManager` opens Atlas's asset manager of the map the panel stands in; without it, the host's
   * (the map last used).
   */
  constructor(private readonly app: App, private readonly host: PanelHost, private readonly assetManager?: () => boolean) {}

  mount(el: HTMLElement): void {
    this.el = el;
    el.addClass('aps-panel');
    this.stops.push(
      this.host.store.subscribe(() => this.schedule()),
      this.host.scenes.subscribe(() => this.schedule()),
      this.host.onPlayerWindowChange(() => this.schedule()),
      this.host.onLookChange(() => this.schedule()),
      this.host.onCombatChange(() => this.schedule()),
    );
    const over = (event: DragEvent): void => event.preventDefault();
    const drop = (event: DragEvent): void => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      const file = imageFromDrop(this.app, event.dataTransfer);
      if (file) this.host.addImage(file.path);
    };
    el.addEventListener('dragover', over);
    el.addEventListener('drop', drop);
    this.stops.push(() => {
      el.removeEventListener('dragover', over);
      el.removeEventListener('drop', drop);
    });
    this.draw();
  }

  destroy(): void {
    this.stops.forEach((stop) => stop());
    this.stops = [];
    if (this.el) clearTips(this.el.ownerDocument);
    this.el?.empty();
    this.el = null;
  }

  /** Several changes in one frame (a turn moves the spotlight and the health together) draw the panel once. */
  private schedule(): void {
    if (this.queued || !this.el) return;
    this.queued = true;
    (this.el.ownerDocument.defaultView ?? window).requestAnimationFrame(() => {
      this.queued = false;
      this.draw();
    });
  }

  private draw(): void {
    const el = this.el;
    if (!el) return;
    clearTips(el.ownerDocument);
    // Drawn anew on every change: keep where the GM was (scroll, the control that had focus).
    const scroller = el.closest<HTMLElement>('.aps-scroll') ?? el;
    const scroll = scroller.scrollTop;
    const focusKey = el.ownerDocument.activeElement?.getAttribute('data-focus-key');
    el.empty();
    const state = this.host.store.get();
    this.drawToolbar(el, state);
    const status = el.createDiv({ cls: 'aps-status' });
    const showing = this.host.playerWindowShowing();
    status.toggleClass('is-live', showing);
    status.setText(showing ? t('view.playerWindow.open') : t('view.playerWindow.closed'));
    if (state.portraits.length === 0) el.createDiv({ cls: 'aps-empty', text: t('view.empty') });
    else drawPreview(el, state, { app: this.app, store: this.host.store, look: this.host.look(), aspect: this.host.playerAspect() });
    const grid = el.createDiv({ cls: 'aps-slots' });
    grid.toggleClass('has-spotlight', state.portraits.some((p) => p.spotlight));
    grid.toggleClass('is-hidden', !state.visible);
    const host = this.host;
    const ctx = {
      app: this.app,
      store: host.store,
      addImage: (path: string, slot?: number) => host.addImage(path, slot),
      chooseOriginal: (portrait: Portrait) => host.chooseOriginal(portrait),
      mapConditions: () => host.mapConditions(),
      setCondition: (tokenId: string, conditionId: string, on: boolean) => host.setCondition(tokenId, conditionId, on),
      setConditionValue: (tokenId: string, conditionId: string, value: number) => host.setConditionValue(tokenId, conditionId, value),
      linkNote: (portrait: Portrait) => host.linkNote(portrait),
      unlinkNote: (portrait: Portrait) => host.unlinkNote(portrait),
      openNote: (path: string) => host.openNote(path),
    };
    for (let slot = 0; slot < SLOT_COUNT; slot++) drawSlot(grid, slot, state.portraits.find((p) => p.slot === slot), ctx);
    drawCombat(el, {
      combatants: () => host.combatants(),
      changeHp: (key, delta) => host.changeHp(key, delta),
      setHealth: (key, current, max) => host.setHealth(key, current, max),
      narrativeOn: () => host.narrativeOn(),
      setNarrative: (on) => host.setNarrative(on),
      amounts: this.amounts,
      editing: this.editing,
      redraw: () => this.schedule(),
    });
    drawScenes(el, {
      app: this.app,
      scenes: host.scenes,
      saveScene: () => host.saveScene(),
      loadScene: (scene) => host.loadScene(scene),
      updateScene: (scene) => host.updateScene(scene),
    });
    scroller.scrollTop = scroll;
    if (focusKey) el.querySelector<HTMLElement>(`[data-focus-key="${CSS.escape(focusKey)}"]`)?.focus();
  }

  private drawToolbar(el: HTMLElement, state: StageState): void {
    const store = this.host.store;
    const visible = state.visible;
    const anyone = state.portraits.length > 0;
    const allOut = anyone && state.portraits.every((p) => p.benched);

    const bar = el.createDiv({ cls: 'aps-toolbar' });
    const assets = iconButton(bar, 'image', t('action.assetManager'), () => {
      if (!(this.assetManager ?? (() => this.host.toggleAssetManager()))()) new Notice(t('notice.noMap'));
    }, 'aps-atlas-button');
    assets.createSpan({ text: t('action.assetManager') });
    textButton(bar, 'log-out', t('action.clearAll'), () => store.clear(), 'mod-warning').toggleClass('is-disabled', !anyone);

    // Icons, their words in a tip: the panel stays small over the map.
    const quick = el.createDiv({ cls: 'aps-icon-row' });
    iconButton(quick, 'image-plus', t('action.add'), () => new ImagePickerModal(this.app, (file) => this.host.addImage(file.path)).open());
    iconButton(quick, 'sun-dim', t('action.clearSpotlight'), () => store.clearSpotlight()).toggleClass('is-disabled', !state.portraits.some((p) => p.spotlight));
    iconButton(quick, visible ? 'eye-off' : 'eye', visible ? t('action.hide') : t('action.show'), () => store.setVisible(!visible)).toggleClass('is-active', !visible);
    iconButton(quick, 'users', t('action.protagonists'), () => void this.host.bringProtagonists());
    iconButton(quick, allOut ? 'user-check' : 'user-minus', allOut ? t('action.unbenchAll') : t('action.benchAll'), () => store.benchAll(!allOut)).toggleClass('is-disabled', !anyone);

    const effects = quick.createDiv({ cls: 'aps-effects' });
    effects.createSpan({ cls: 'aps-effects-label', text: t('effects.title') });
    const { cinema, blur, rain, turnPortrait } = state.effects;
    iconButton(effects, 'square-user', `${t('effects.turnPortrait')}: ${t('effects.turnPortrait.desc')}`, () => {
      store.setEffect('turnPortrait', !turnPortrait);
      // Asked for in a fight the stage does not follow yet: it follows it from now on.
      if (!turnPortrait && !this.host.narrativeOn() && this.host.combatants().length > 0) this.host.setNarrative(true);
    }).toggleClass('is-active', turnPortrait);
    const autoCinema = !cinema && this.host.look().spotlightCinema && state.portraits.some((p) => p.spotlight);
    const film = iconButton(effects, 'rectangle-horizontal', autoCinema ? t('effects.cinemaAuto') : t('effects.cinema'), () => store.setEffect('cinema', !cinema));
    film.toggleClass('is-active', cinema);
    film.toggleClass('is-auto', autoCinema);
    iconButton(effects, 'droplets', t('effects.blur'), () => store.setEffect('blur', !blur)).toggleClass('is-active', blur);
    iconButton(effects, 'cloud-rain', t('effects.rain'), () => store.setEffect('rain', !rain)).toggleClass('is-active', rain);
    iconButton(effects, 'vibrate', t('effects.shake'), () => store.pulse({ kind: 'shake' }));
    iconButton(effects, 'zap', t('effects.flash'), (event) => {
      const menu = new Menu();
      for (const color of FLASH_COLORS) {
        menu.addItem((item) => item.setTitle(t(`flash.${color}`)).onClick(() => store.pulse({ kind: 'flash', color })));
      }
      menu.showAtMouseEvent(event);
    });
  }
}

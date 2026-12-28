import type { App } from 'obsidian';
import { t } from '../i18n';
import { imageFromDrop } from '../images';
import type { SceneLibrary } from '../stage/SceneLibrary';
import type { StageStore } from '../stage/StageStore';
import { canShrink } from '../stage/places';
import { sameButLight } from '../stage/stageState';
import { MAX_PLACES, type Portrait, type SavedScene, type StageLook, type StageState } from '../stage/types';
import { Hold } from './holdButton';
import { clearTips, iconButton } from './panelParts';
import { drawCombat, type FightHost } from './combatSection';
import { drawScenes } from './scenesSection';
import { drawSlot } from './slotCard';
import type { SlotMenuHost } from './slotMenus';
import { drawPreview } from './stagePreview';
import { drawToolbar } from './stageToolbar';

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
  /** The fight on the map players are shown. */
  readonly fight: FightHost;
  /** Whether the stage follows the map's fight, or will once it starts. */
  narrativeOn(): boolean;
  setNarrative(on: boolean): void;
  /** Calls `listener` when the fight changed: who is in it, their health, the turn, the map's conditions. */
  onCombatChange(listener: () => void): () => void;
}

/**
 * The GM's side of the stage, drawn into any element: Atlas's map view (from its toolbar) or
 * Obsidian's sidebar. The main actions, the stage in small to place portraits by hand, the running fight
 * while there is one, its places from left to right as players see them, and the saved scenes.
 */
export class StagePanel {
  private el: HTMLElement | null = null;
  private stops: Array<() => void> = [];
  private queued = false;
  /** The stage as last told. */
  private drawn: StageState | null = null;
  /** A drag in the small stage goes on: it is drawn anew once it ends. */
  private dragging = false;
  private readonly shake: Hold;
  /** Amounts typed in the fight section, kept while the panel redraws. */
  private readonly amounts = new Map<string, string>();
  /** The combatants whose health is being typed anew. */
  private readonly editing = new Set<string>();

  /**
   * `assetManager` opens Atlas's asset manager of the map the panel stands in; without it, the host's
   * (the map last used).
   */
  constructor(private readonly app: App, private readonly host: PanelHost, private readonly assetManager?: () => boolean) {
    const { store } = host;
    this.shake = new Hold(
      () => store.pulse({ kind: 'shake', hold: 'start' }),
      () => store.pulse({ kind: 'shake', hold: 'end' }),
      () => store.pulse({ kind: 'shake' }),
    );
  }

  mount(el: HTMLElement): void {
    this.el = el;
    el.addClass('aps-panel');
    this.stops.push(
      this.host.store.subscribe((state) => {
        // The light a token walks through changes many times a second, and the panel does not show it.
        const before = this.drawn;
        this.drawn = state;
        if (!before || !sameButLight(before, state)) this.schedule();
      }),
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
    this.shake.release();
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
    if (!el || this.dragging) return;
    clearTips(el.ownerDocument);
    // Drawn anew on every change: keep where the GM was (scroll, the control that had focus).
    const scroller = el.closest<HTMLElement>('.aps-scroll') ?? el;
    const scroll = scroller.scrollTop;
    const focusKey = el.ownerDocument.activeElement?.getAttribute('data-focus-key');
    el.empty();
    const state = this.host.store.get();
    const host = this.host;
    drawToolbar(el, state, {
      app: this.app,
      store: host.store,
      look: host.look(),
      shake: this.shake,
      assetManager: () => (this.assetManager ? this.assetManager() : host.toggleAssetManager()),
      addImage: (path) => host.addImage(path),
      bringProtagonists: () => host.bringProtagonists(),
      saveScene: () => host.saveScene(),
    });
    if (state.portraits.length === 0) el.createDiv({ cls: 'aps-empty', text: t('view.empty') });
    else {
      drawPreview(el, state, {
        app: this.app,
        store: host.store,
        look: host.look(),
        aspect: host.playerAspect(),
        hold: (on) => {
          this.dragging = on;
          if (!on) this.schedule();
        },
      });
    }
    const status = el.createDiv({ cls: 'aps-status' });
    const showing = host.playerWindowShowing();
    status.toggleClass('is-live', showing && state.visible);
    status.setText(!showing ? t('view.playerWindow.closed') : state.visible ? t('view.playerWindow.open') : t('view.playerWindow.hidden'));
    // A running fight is what the GM works with: it goes before the cards.
    const { initiative } = host.fight;
    // At hand while there is one, or numbers to type for it.
    const fighting = initiative.running() || initiative.waiting().some((entry) => entry.initiative === null);
    if (fighting) this.drawFight(el, state);
    this.drawPlaces(el, state);
    const grid = el.createDiv({ cls: 'aps-slots' });
    grid.toggleClass('has-spotlight', state.portraits.some((p) => p.spotlight));
    grid.toggleClass('is-hidden', !state.visible);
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
      statblocks: host.statblocks,
    };
    for (let slot = 0; slot < state.places; slot++) drawSlot(grid, slot, state.portraits.find((p) => p.slot === slot), ctx);
    if (!fighting) this.drawFight(el, state);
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

  /** The title over the cards, with room for more of them. */
  private drawPlaces(el: HTMLElement, state: StageState): void {
    const { store } = this.host;
    const title = el.createDiv({ cls: 'aps-section-title aps-places' });
    title.createSpan({ text: t('places.title') });
    title.createSpan({ cls: 'aps-muted', text: `${state.portraits.length}/${state.places}` });
    const tools = title.createDiv({ cls: 'aps-places-tools' });
    iconButton(tools, 'minus', t('places.fewer'), () => store.shrink()).toggleClass('is-disabled', !canShrink(state));
    iconButton(tools, 'plus', t('places.more', { max: MAX_PLACES }), () => store.grow()).toggleClass('is-disabled', state.places >= MAX_PLACES);
  }

  private drawFight(el: HTMLElement, state: StageState): void {
    const host = this.host;
    drawCombat(el, {
      fight: host.fight,
      turnPortrait: state.effects.turnPortrait,
      setTurnPortrait: (on) => {
        host.store.setEffect('turnPortrait', on);
        // Asked for in a fight the stage does not follow yet: it follows it from now on.
        if (on && !host.narrativeOn() && host.fight.initiative.running()) host.setNarrative(true);
      },
      narrativeOn: () => host.narrativeOn(),
      setNarrative: (on) => host.setNarrative(on),
      amounts: this.amounts,
      editing: this.editing,
      redraw: () => this.schedule(),
    });
  }
}

import { setIcon, type App, type WorkspaceLeaf } from 'obsidian';
import { t } from '../i18n';
import { StagePanel, type PanelHost } from '../ui/StagePanel';
import { ATLAS_VIEW_TYPE } from './atlasView';

/** Atlas's end slot of its main toolbar: always shown, never moved into "More tools" (where Tabletop puts its button too). */
const TOOLBAR_END = '.atlas-main-toolbar > .atlas-toolbar-end';
const ITEM_CLASS = 'aps-toolbar-item';
/** Atlas draws its toolbar with React and may take the button away; it is put back, also on this beat as a fallback. */
const POLL_MS = 1500;
/** Room kept between the panel and the toolbar, and the view's edges. */
const GAP = 8;

/** The part of Atlas's map view the panel uses: its store, to open the asset manager. */
interface AtlasStoreView {
  readonly atlasStore?: {
    getState(): { isAssetManagerOpen?: boolean; openAssetManager?: (tab?: string) => void; closeAssetManager?: () => void };
  };
}

interface Watched {
  readonly root: HTMLElement;
  readonly view: AtlasStoreView;
  readonly observer: MutationObserver;
  readonly poll: number;
  item: HTMLElement | null;
  panel: { readonly el: HTMLElement; readonly stage: StagePanel; readonly resize: ResizeObserver } | null;
}

/**
 * The stage's button in the main toolbar of every Atlas map view, made with the markup of Atlas's own tool
 * buttons so their look applies. It opens the stage panel over the map, above the toolbar, as Atlas's own
 * panels open; the panel stays open while the GM works on the map or in the asset manager.
 */
export class AtlasToolbar {
  private readonly watched = new Map<HTMLElement, Watched>();

  constructor(private readonly app: App, private readonly host: PanelHost) {}

  /** Brings the buttons in line with the map views open now. */
  sync(): void {
    const views = new Map(this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE).map((leaf) => [leaf.view.containerEl, leaf.view]));
    for (const [root, entry] of [...this.watched]) if (!views.has(root) || !root.isConnected) this.release(entry);
    for (const [root, view] of views) {
      if (!root.isConnected) continue;
      const entry = this.watched.get(root) ?? this.watch(root, view as unknown as AtlasStoreView);
      this.ensure(entry);
    }
  }

  /** Opens or closes the panel of the map view last used (or the first open one); false when no map is open. */
  toggleActive(): boolean {
    this.sync();
    const leaf = this.activeLeaf();
    const entry = leaf ? this.watched.get(leaf.view.containerEl) : undefined;
    if (!entry?.item?.isConnected) return false;
    this.toggle(entry);
    return true;
  }

  stop(): void {
    for (const entry of [...this.watched.values()]) this.release(entry);
  }

  /** Opens or closes Atlas's asset manager of the map last used (or the first open one); false when there is none. */
  toggleAssetManagerOfActive(): boolean {
    this.sync();
    const leaf = this.activeLeaf();
    return leaf ? toggleAssetManager(leaf.view as unknown as AtlasStoreView) : false;
  }

  /** The map view last used, else the first open one. */
  private activeLeaf(): WorkspaceLeaf | undefined {
    const recent = this.app.workspace.getMostRecentLeaf();
    return recent?.view.getViewType() === ATLAS_VIEW_TYPE ? recent : this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE)[0];
  }

  private watch(root: HTMLElement, view: AtlasStoreView): Watched {
    const win = root.ownerDocument.defaultView ?? window;
    let queued = false;
    const again = (): void => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        const entry = this.watched.get(root);
        // Only when the button is gone: reacting to our own changes would never settle.
        if (entry && !entry.item?.isConnected && root.isConnected) this.ensure(entry);
      });
    };
    const observer = new win.MutationObserver(again);
    observer.observe(root, { childList: true, subtree: true });
    const entry: Watched = { root, view, observer, poll: win.setInterval(again, POLL_MS), item: null, panel: null };
    this.watched.set(root, entry);
    return entry;
  }

  private release(entry: Watched): void {
    entry.observer.disconnect();
    (entry.root.ownerDocument.defaultView ?? window).clearInterval(entry.poll);
    this.close(entry);
    entry.item?.remove();
    this.watched.delete(entry.root);
  }

  private ensure(entry: Watched): void {
    const end = entry.root.querySelector<HTMLElement>(TOOLBAR_END);
    if (!end || entry.item?.isConnected) return;
    entry.item = this.makeItem(entry, end);
    end.addClass('aps-toolbar-end');
    this.markOpen(entry);
  }

  /** The button, first in the toolbar's end group. */
  private makeItem(entry: Watched, end: HTMLElement): HTMLElement {
    // The markup of Atlas's ToolButton, so its look and spacing apply.
    const item = end.createDiv({ cls: `atlas-toolbar-item ${ITEM_CLASS}`, prepend: true });
    const tool = item.createDiv({ cls: 'atlas-toolbar-item__content' }).createDiv({ cls: 'atlas-tool-button' });
    const button = tool.createSpan({ cls: 'aps-toolbar-holder' }).createEl('button', {
      cls: 'btn btn--toolbar btn--icon',
      attr: { type: 'button', 'aria-label': t('toolbar.button') },
    });
    setIcon(button, 'drama');
    item.createSpan({ cls: 'aps-toolbar-tip', text: t('toolbar.button') });
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.toggle(entry);
    });
    return item;
  }

  private toggle(entry: Watched): void {
    if (entry.panel) this.close(entry);
    else this.open(entry);
  }

  private open(entry: Watched): void {
    const doc = entry.root.ownerDocument;
    if ((doc.defaultView ?? window).getComputedStyle(entry.root).position === 'static') entry.root.addClass('aps-relative');
    const el = entry.root.createDiv({ cls: 'aps-atlas-panel' });
    // Presses, wheels and keys in the panel are the panel's: the map under it must not pan, zoom or take shortcuts.
    for (const type of ['pointerdown', 'mousedown', 'wheel', 'contextmenu', 'keydown', 'dblclick'] as const) {
      el.addEventListener(type, (event) => event.stopPropagation());
    }
    const header = el.createDiv({ cls: 'aps-atlas-panel-header' });
    header.createSpan({ text: t('view.title') });
    const help = header.createEl('button', { cls: 'clickable-icon aps-icon aps-help', attr: { 'aria-label': t('tour.help') } });
    setIcon(help, 'help-circle');
    help.addEventListener('click', () => this.host.showTutorial());
    const close = header.createEl('button', { cls: 'clickable-icon aps-icon', attr: { 'aria-label': t('common.close') } });
    setIcon(close, 'x');
    close.addEventListener('click', () => this.close(entry));
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.close(entry);
    });
    const scroll = el.createDiv({ cls: 'aps-scroll aps-atlas-panel-body' });
    const stage = new StagePanel(this.app, this.host, () => toggleAssetManager(entry.view));
    stage.mount(scroll.createDiv());
    const resize = new (doc.defaultView ?? window).ResizeObserver(() => this.place(entry));
    resize.observe(entry.root);
    entry.panel = { el, stage, resize };
    this.place(entry);
    this.markOpen(entry);
  }

  private close(entry: Watched): void {
    if (!entry.panel) return;
    entry.panel.resize.disconnect();
    entry.panel.stage.destroy();
    entry.panel.el.remove();
    entry.panel = null;
    this.markOpen(entry);
  }

  private markOpen(entry: Watched): void {
    entry.item?.querySelector('button')?.toggleClass('is-active', entry.panel !== null);
  }

  /** Above the toolbar, its right edge under the button's, inside the view. */
  private place(entry: Watched): void {
    const panel = entry.panel?.el;
    if (!panel) return;
    const view = entry.root.getBoundingClientRect();
    const anchor = (entry.item?.isConnected ? entry.item : entry.root.querySelector('.atlas-main-toolbar'))?.getBoundingClientRect();
    const top = anchor ? anchor.top : view.bottom - 64;
    const right = anchor ? Math.max(GAP, view.right - anchor.right) : GAP;
    panel.style.right = `${right}px`;
    panel.style.bottom = `${Math.max(GAP, view.bottom - top + GAP)}px`;
    panel.style.maxHeight = `${Math.max(160, top - view.top - 2 * GAP)}px`;
    panel.style.width = `${Math.min(440, view.width - 2 * GAP)}px`;
  }
}

/**
 * Opens Atlas's asset manager on its Tokens tab, or closes it, through the map view's own store, as
 * Atlas's toolbar button does. False where the view has no such store (another version of Atlas).
 */
function toggleAssetManager(view: AtlasStoreView): boolean {
  const state = view.atlasStore?.getState();
  if (!state?.openAssetManager || !state.closeAssetManager) return false;
  if (state.isAssetManagerOpen) state.closeAssetManager();
  else state.openAssetManager('tokens');
  return true;
}

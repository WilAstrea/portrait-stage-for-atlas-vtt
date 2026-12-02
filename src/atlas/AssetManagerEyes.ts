import { Notice, setIcon } from 'obsidian';
import { t } from '../i18n';
import { SLOT_COUNT } from '../stage/types';
import type { NewPortrait } from '../stage/stageState';
import type { StageStore } from '../stage/StageStore';
import type { AtlasAssetResolver, AtlasImage } from './atlasAssets';

/** Atlas's grid cell (`CELL_CLASS` in Atlas), holding a card and its ⋯ button. */
const CELL = 'atlas-asset-grid-cell';
/** Cards whose art is a token picture: the Tokens and Player characters tabs. */
const TOKEN_CARD = '.atlas-asset-card[data-type="tokens"][data-asset-id]';
const HOST = 'aps-eye-host';
const BUTTON = 'aps-eye';

/** Events a press on the eye must keep from Atlas's grid (selection, drags, the card's menu). */
const SWALLOWED = ['pointerdown', 'mousedown', 'mouseup', 'dblclick', 'contextmenu', 'dragstart'] as const;

/**
 * Puts an eye button on every token card of Atlas's asset manager: a press shows the token's picture on
 * the stage, or takes it off. Atlas has no place for other plugins' card buttons, so the button stands
 * beside the card in Atlas's grid cell, where Atlas puts its own ⋯ button, and is added again whenever
 * Atlas draws new cards.
 */
export class AssetManagerEyes {
  private readonly observers = new Map<Document, MutationObserver>();
  private readonly pending = new Set<Document>();
  private readonly unsubscribe: () => void;

  constructor(
    private readonly store: StageStore,
    private readonly resolver: AtlasAssetResolver,
    private readonly enabled: () => boolean,
    /** What the stage shows for a token: its full-quality original when known, on the left for protagonists. */
    private readonly toPortrait: (image: AtlasImage) => NewPortrait,
  ) {
    this.unsubscribe = store.subscribe(() => this.refreshAll());
  }

  observe(doc: Document): void {
    if (this.observers.has(doc)) return;
    const observer = new MutationObserver((mutations) => {
      // Every change anywhere in Obsidian lands here (typing in a note too): look only while no scan is queued.
      if (this.pending.has(doc)) return;
      for (const m of mutations) {
        for (let i = 0; i < m.addedNodes.length; i++) {
          const node = m.addedNodes[i];
          if (node && mayHoldCards(node)) {
            this.schedule(doc);
            return;
          }
        }
      }
    });
    observer.observe(doc.body, { childList: true, subtree: true });
    this.observers.set(doc, observer);
    this.schedule(doc);
  }

  forget(doc: Document): void {
    this.observers.get(doc)?.disconnect();
    this.observers.delete(doc);
  }

  /** The setting changed, or Atlas's library did: draw every eye again. */
  rescan(): void {
    for (const doc of this.observers.keys()) this.scan(doc);
  }

  destroy(): void {
    this.unsubscribe();
    for (const observer of this.observers.values()) observer.disconnect();
    for (const doc of this.observers.keys()) doc.querySelectorAll(`.${HOST}`).forEach((host) => host.remove());
    this.observers.clear();
  }

  private schedule(doc: Document): void {
    if (this.pending.has(doc)) return;
    this.pending.add(doc);
    (doc.defaultView ?? window).requestAnimationFrame(() => {
      this.pending.delete(doc);
      this.scan(doc);
    });
  }

  private scan(doc: Document): void {
    const enabled = this.enabled();
    doc.querySelectorAll<HTMLElement>(`.${CELL}`).forEach((cell) => {
      const card = cell.querySelector<HTMLElement>(`:scope > ${TOKEN_CARD}`);
      const host = cell.querySelector<HTMLElement>(`:scope > .${HOST}`);
      if (!enabled || !card) {
        host?.remove();
        return;
      }
      const button = host?.querySelector<HTMLButtonElement>(`.${BUTTON}`) ?? this.addButton(cell);
      const assetId = card.dataset.assetId ?? '';
      if (button.dataset.assetId !== assetId) {
        button.dataset.assetId = assetId;
        void this.resolver.resolve(assetId).then(() => this.refresh(button));
      }
      this.refresh(button);
    });
  }

  private addButton(cell: HTMLElement): HTMLButtonElement {
    const button = cell.createDiv({ cls: HOST }).createEl('button', { cls: `${BUTTON} clickable-icon`, attr: { type: 'button' } });
    for (const type of SWALLOWED) button.addEventListener(type, (event) => event.stopPropagation());
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      void this.press(cell, button);
    });
    return button;
  }

  private async press(cell: HTMLElement, button: HTMLButtonElement): Promise<void> {
    // The card under the button now, which Atlas may have changed since the button was made.
    const card = cell.querySelector<HTMLElement>(`:scope > ${TOKEN_CARD}`);
    const assetId = card?.dataset.assetId;
    if (!assetId) return;
    const image = await this.resolver.resolve(assetId);
    if (!image) {
      new Notice(t('notice.notFound'));
      return;
    }
    if (this.store.toggle(this.toPortrait(image)) === 'full') new Notice(t('notice.full', { max: SLOT_COUNT }));
    this.refresh(button);
  }

  private refresh(button: HTMLButtonElement): void {
    const image = this.resolver.cached(button.dataset.assetId ?? '');
    const on = image !== undefined && this.store.isShown(this.toPortrait(image).path);
    if (button.dataset.on === String(on)) return;
    button.dataset.on = String(on);
    button.closest(`.${HOST}`)?.classList.toggle('is-on', on);
    setIcon(button, on ? 'eye-off' : 'eye');
    button.setAttribute('aria-label', on ? t('eye.hide') : t('eye.show'));
  }

  private refreshAll(): void {
    for (const doc of this.observers.keys()) {
      doc.querySelectorAll<HTMLButtonElement>(`.${HOST} .${BUTTON}`).forEach((button) => this.refresh(button));
    }
  }
}

function mayHoldCards(node: Node): boolean {
  // `instanceof Element` fails for nodes of another window (a popout), so ask the node what it is.
  if (node.nodeType !== Node.ELEMENT_NODE) return false;
  const el = node as Element;
  return el.classList.contains(CELL) || el.classList.contains('atlas-asset-card') || el.getElementsByClassName(CELL).length > 0;
}

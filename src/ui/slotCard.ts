import type { App } from 'obsidian';
import { isAtlasCopy } from '../atlas/originals';
import { t } from '../i18n';
import { imageFromDrop } from '../images';
import type { StageStore } from '../stage/StageStore';
import type { Portrait } from '../stage/types';
import { healthText, iconButton, withTip } from './panelParts';
import { showConditionsMenu, showSlotMenu, type SlotMenuContext } from './slotMenus';
import { naturalHeight, thumbnail } from './thumbnails';

const SCALE_STEP = 5;
/** A picture shorter than this blurs at the size the stage shows it (a full-height portrait on a 1080 p screen). */
const LOW_RES_PX = 480;
/** Carries a portrait dragged between places in the panel. */
const PORTRAIT_DRAG_TYPE = 'application/x-atlas-portrait-stage';

export interface SlotContext extends SlotMenuContext {
  readonly app: App;
  readonly store: StageStore;
  addImage(path: string, slot?: number): void;
}

/**
 * One place of the stage in the panel. A press on the portrait gives it the spotlight (Shift adds it);
 * "In scene" unticked leaves it grey and lower; a portrait dragged onto another place moves there; an
 * image dropped on an empty place stands there, on a portrait it becomes its image. Under it only what is
 * used all the time (flip, size, conditions); the rest is behind ⋯ and a right click.
 */
export function drawSlot(grid: HTMLElement, slot: number, portrait: Portrait | undefined, ctx: SlotContext): void {
  const { store } = ctx;
  const card = grid.createDiv({ cls: 'aps-slot' });
  card.createDiv({ cls: 'aps-slot-number', text: String(slot + 1) });
  acceptDrops(card, slot, portrait, ctx);
  if (!portrait) {
    card.addClass('is-empty');
    card.createDiv({ cls: 'aps-slot-empty', text: t('view.slot.empty') });
    return;
  }
  card.toggleClass('is-spotlight', portrait.spotlight);
  card.toggleClass('is-benched', portrait.benched);
  card.toggleClass('is-turn', portrait.turn);
  card.draggable = true;
  card.addEventListener('dragstart', (event) => event.dataTransfer?.setData(PORTRAIT_DRAG_TYPE, portrait.id));
  card.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    showSlotMenu(event, portrait, ctx);
  });

  const inScene = card.createEl('label', { cls: 'aps-in-scene', attr: { 'aria-label': t('view.inScene.desc') } });
  const check = inScene.createEl('input', { attr: { type: 'checkbox' } });
  check.checked = !portrait.benched;
  check.addEventListener('change', () => store.bench(portrait.id));
  inScene.createSpan({ text: t('view.inScene') });

  const thumb = card.createDiv({ cls: 'aps-thumb', attr: { 'aria-label': t('action.spotlight'), role: 'button', tabindex: '0' } });
  const img = thumb.createEl('img');
  img.draggable = false;
  thumbnail(ctx.app, portrait.path, img);
  img.toggleClass('is-flipped', portrait.flipped);
  thumb.addEventListener('click', (event) => store.spotlight(portrait.id, event.shiftKey));
  thumb.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      store.spotlight(portrait.id, event.shiftKey);
    }
  });
  // Atlas keeps tokens as 400 px copies, which blur on stage: say so where it shows, and offer the original.
  const lowRes = (height: number | null): void => {
    if (thumb.querySelector('.aps-lowres')) return;
    const text = height ? `${t('view.lowres')} · ${height} px` : t('view.lowres');
    const low = thumb.createEl('button', { cls: 'aps-lowres', text, attr: { 'aria-label': t('view.lowres.desc') } });
    low.addEventListener('click', (event) => {
      event.stopPropagation();
      ctx.chooseOriginal(portrait);
    });
  };
  if (isAtlasCopy(portrait.path)) lowRes(null);
  else void naturalHeight(ctx.app, portrait.path).then((height) => {
    if (height !== null && height < LOW_RES_PX) lowRes(height);
  });
  card.createDiv({ cls: 'aps-name', text: portrait.name });
  if (portrait.conditions.length > 0) {
    // Its token's conditions, in Atlas's colours: the menu below changes them.
    const dots = card.createDiv({ cls: 'aps-slot-conditions' });
    for (const condition of portrait.conditions) {
      const dot = dots.createSpan({ cls: 'aps-condition-dot', attr: { 'aria-label': condition.name } });
      dot.style.background = condition.color;
      withTip(dot, condition.name);
    }
  }
  if (portrait.health) {
    // Its health now, in a fight or out of one, on the map or off it: a press switches its bar over the portrait off or on.
    const hp = card.createEl('button', {
      cls: `aps-hp-chip${portrait.showHp ? '' : ' is-off'}`,
      text: `${portrait.turn ? '⚔ ' : ''}${healthText(portrait.health)}`,
      attr: { 'aria-label': portrait.showHp ? t('action.hideHp') : t('action.showHp') },
    });
    withTip(hp, portrait.showHp ? t('action.hideHp') : t('action.showHp'));
    hp.addEventListener('click', (event) => {
      event.stopPropagation();
      store.setShowHp(portrait.id, !portrait.showHp);
    });
  }

  const actions = card.createDiv({ cls: 'aps-actions' });
  iconButton(actions, 'flip-horizontal-2', t('action.flip'), () => store.flip(portrait.id));
  iconButton(actions, 'minus', `${t('action.smaller')} (${portrait.scale}%)`, () => store.resize(portrait.id, portrait.scale - SCALE_STEP));
  iconButton(actions, 'plus', `${t('action.bigger')} (${portrait.scale}%)`, () => store.resize(portrait.id, portrait.scale + SCALE_STEP));
  const states = iconButton(actions, 'activity', portrait.tokenId ? t('action.conditions') : t('action.conditions.noToken'), (event) => showConditionsMenu(event, portrait, ctx));
  states.toggleClass('is-active', portrait.conditions.length > 0);
  states.toggleClass('is-faint', portrait.tokenId === null);
  iconButton(actions, 'more-horizontal', t('action.more'), (event) => showSlotMenu(event, portrait, ctx));
}

function acceptDrops(card: HTMLElement, slot: number, portrait: Portrait | undefined, ctx: SlotContext): void {
  card.addEventListener('dragover', (event) => {
    event.preventDefault();
    card.addClass('is-drop-target');
  });
  card.addEventListener('dragleave', () => card.removeClass('is-drop-target'));
  card.addEventListener('drop', (event) => {
    event.preventDefault();
    card.removeClass('is-drop-target');
    const { store } = ctx;
    const movedId = event.dataTransfer?.getData(PORTRAIT_DRAG_TYPE);
    if (movedId) {
      store.moveTo(movedId, slot);
      return;
    }
    const file = imageFromDrop(ctx.app, event.dataTransfer);
    if (!file) return;
    const already = store.get().portraits.find((p) => p.path === file.path);
    if (already) store.moveTo(already.id, slot);
    else if (portrait) store.replaceImage(portrait.id, { path: file.path, name: portrait.name });
    else ctx.addImage(file.path, slot);
  });
}

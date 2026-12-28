import type { App } from 'obsidian';
import { t } from '../i18n';
import { thumbnail } from './thumbnails';
import { anySpotlight, heightOf, placePortraits, type Placement } from '../stage/layout';
import { clampOffset, clampRaise, clampScale } from '../stage/limits';
import type { StageStore } from '../stage/StageStore';
import type { Portrait, StageLook, StageState } from '../stage/types';

/** How far an arrow key moves a portrait, percent of the stage (Shift: the larger step). */
const NUDGE = 0.5;
const NUDGE_LARGE = 2;
/** What a key or a notch of the wheel makes it grow, in percent. */
const SCALE_STEP = 5;
/** A press that moves less than this is no drag. */
const DRAG_THRESHOLD_PX = 3;
/** A drag that strays from its height by less than this keeps it, percent of the stage's height: sideways stays sideways. */
const LEVEL_PCT = 3;

export interface PreviewContext {
  readonly app: App;
  readonly store: StageStore;
  readonly look: StageLook;
  /** Width over height of the player window, when it is open. */
  readonly aspect: number | null;
  /** A drag began or ended: the panel must not be drawn anew under it. */
  hold(on: boolean): void;
}

/**
 * The stage in small, shaped like the player window: a press gives a portrait the spotlight (Shift adds it), a
 * drag places it by hand, up and down too, and the corner handle, the wheel or + and − make it larger or
 * smaller. The change is drawn here as it happens and reaches players when it is let go.
 */
export function drawPreview(parent: HTMLElement, state: StageState, ctx: PreviewContext): void {
  const wrap = parent.createDiv({ cls: 'aps-preview-wrap' });
  const box = wrap.createDiv({ cls: 'aps-preview' });
  box.style.aspectRatio = String(ctx.aspect ?? 16 / 9);
  box.toggleClass('has-spotlight', anySpotlight(state.portraits));
  box.toggleClass('is-hidden', !state.visible);
  box.style.setProperty('--aps-height-num', String(heightOf(state, ctx.look)));
  box.style.setProperty('--aps-bottom-num', String(ctx.look.bottomPct));
  wrap.createDiv({ cls: 'aps-preview-hint', text: t('preview.hint') });
  const placements = placePortraits(state, ctx.look);
  for (const portrait of state.portraits) {
    const place = placements.get(portrait.id);
    if (place) drawItem(box, portrait, place, ctx);
  }
}

function drawItem(box: HTMLElement, portrait: Portrait, place: Placement, ctx: PreviewContext): void {
  const { store } = ctx;
  const { id, offsetPct, raisePct, scale } = portrait;
  const item = box.createDiv({
    cls: 'aps-preview-item',
    attr: { tabindex: '0', role: 'button', 'data-focus-key': `preview:${id}`, 'aria-label': `${portrait.name}: ${t('preview.hint')}` },
  });
  item.style.left = `${place.centerPct}%`;
  item.style.zIndex = String(place.z);
  item.style.setProperty('--aps-scale', String(scale / 100));
  item.style.setProperty('--aps-raise', String(raisePct));
  item.toggleClass('is-spotlight', portrait.spotlight);
  item.toggleClass('is-benched', portrait.benched);
  item.toggleClass('is-turn', portrait.turn);
  const img = item.createEl('img');
  img.draggable = false;
  img.toggleClass('is-flipped', portrait.flipped);
  img.addEventListener('load', () => {
    if (img.naturalHeight > 0) item.style.setProperty('--aps-ratio', String(img.naturalWidth / img.naturalHeight));
  });
  thumbnail(ctx.app, portrait.path, img);
  // On the side of the middle of the stage, where it is never past its edge.
  const handle = item.createDiv({ cls: `aps-preview-handle is-${place.side === 'left' ? 'right' : 'left'}`, attr: { 'aria-label': t('preview.scale') } });
  const readout = item.createDiv({ cls: 'aps-preview-readout' });

  item.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? NUDGE_LARGE : NUDGE;
    const act = {
      ArrowLeft: () => store.setOffset(id, offsetPct - step),
      ArrowRight: () => store.setOffset(id, offsetPct + step),
      ArrowUp: () => store.setOffset(id, offsetPct, raisePct + step),
      ArrowDown: () => store.setOffset(id, offsetPct, raisePct - step),
      '+': () => store.resize(id, scale + SCALE_STEP),
      '-': () => store.resize(id, scale - SCALE_STEP),
      '0': () => putBack(store, id),
      Enter: () => store.spotlight(id, event.shiftKey),
    }[event.key];
    if (!act || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    act();
  });
  // Only the one chosen last: the wheel over any other scrolls the panel.
  item.addEventListener('wheel', (event) => {
    if (item.ownerDocument.activeElement !== item || event.deltaY === 0) return;
    event.preventDefault();
    event.stopPropagation();
    store.resize(id, scale + (event.deltaY < 0 ? SCALE_STEP : -SCALE_STEP));
  }, { passive: false });

  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    event.preventDefault();
    item.focus();
    if (event.altKey) {
      store.resize(id, 100);
      return;
    }
    // The feet stay where they are: the figure is as tall as the pointer is above them.
    const feet = item.getBoundingClientRect().bottom;
    const start = Math.max(1, feet - event.clientY);
    let now = scale;
    track(event, handle, ctx, (e) => {
      now = clampScale((scale * Math.max(1, feet - e.clientY)) / start);
      item.style.setProperty('--aps-scale', String(now / 100));
      readout.setText(`${now} %`);
    }, () => store.resize(id, now));
    item.addClass('is-dragging');
  });

  item.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    item.focus();
    if (event.altKey) {
      putBack(store, id);
      return;
    }
    const { width, height } = box.getBoundingClientRect();
    const [startX, startY] = [event.clientX, event.clientY];
    let dragging = false;
    let [offset, raise] = [offsetPct, raisePct];
    track(event, item, ctx, (e) => {
      if (!dragging && Math.hypot(e.clientX - startX, e.clientY - startY) < DRAG_THRESHOLD_PX) return;
      dragging = true;
      item.addClass('is-dragging');
      offset = clampOffset(offsetPct + ((e.clientX - startX) / (width || 1)) * 100);
      raise = clampRaise(raisePct + ((startY - e.clientY) / (height || 1)) * 100);
      if (Math.abs(raise - raisePct) < LEVEL_PCT) raise = raisePct;
      else if (Math.abs(raise) < LEVEL_PCT) raise = 0;
      item.style.left = `${place.centerPct - offsetPct + offset}%`;
      item.style.setProperty('--aps-raise', String(raise));
      readout.setText(raise === 0 ? `↔ ${offset}` : `↔ ${offset}  ↕ ${raise}`);
    }, () => {
      if (dragging) store.setOffset(id, offset, raise);
      else store.spotlight(id, event.shiftKey);
    });
  });
}

/** On its place again, at the size its picture is meant to have. */
function putBack(store: StageStore, id: string): void {
  store.setOffset(id, 0, 0);
  store.resize(id, 100);
}

/** Follows the pointer from a press until it is let go (`done`) or taken away. */
function track(event: PointerEvent, el: HTMLElement, ctx: PreviewContext, move: (e: PointerEvent) => void, done: () => void): void {
  ctx.hold(true);
  el.setPointerCapture(event.pointerId);
  const end = (e: PointerEvent): void => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', end);
    el.removeEventListener('pointercancel', end);
    if (e.type === 'pointerup') done();
    // Drawn anew from the stage as it is now, moved or not.
    ctx.hold(false);
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

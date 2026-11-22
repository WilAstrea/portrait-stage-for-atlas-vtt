import type { App } from 'obsidian';
import { t } from '../i18n';
import { imageUrl } from '../images';
import { anySpotlight, placePortraits } from '../stage/layout';
import type { StageStore } from '../stage/StageStore';
import type { StageLook, StageState } from '../stage/types';

/** How far an arrow key moves a portrait, percent of the width (Shift: the larger step). */
const NUDGE = 0.5;
const NUDGE_LARGE = 2;
/** A press that moves less than this is no drag. */
const DRAG_THRESHOLD_PX = 3;

export interface PreviewContext {
  readonly app: App;
  readonly store: StageStore;
  readonly look: StageLook;
  /** Width over height of the player window, when it is open. */
  readonly aspect: number | null;
}

/**
 * The stage in small, shaped like the player window: a press gives a portrait the spotlight (Shift adds
 * it to the spotlight), a drag sideways places it by hand (arrow keys nudge it, Alt and a press put it
 * back on its place). The drag is drawn here as it happens and reaches players when it is let go.
 */
export function drawPreview(parent: HTMLElement, state: StageState, ctx: PreviewContext): void {
  const wrap = parent.createDiv({ cls: 'aps-preview-wrap' });
  const box = wrap.createDiv({ cls: 'aps-preview' });
  box.style.aspectRatio = String(ctx.aspect ?? 16 / 9);
  box.toggleClass('has-spotlight', anySpotlight(state.portraits));
  box.toggleClass('is-hidden', !state.visible);
  box.style.setProperty('--aps-height-num', String(ctx.look.heightPct));
  box.style.setProperty('--aps-bottom', `${ctx.look.bottomPct}%`);
  wrap.createDiv({ cls: 'aps-preview-hint', text: t('preview.hint') });

  const placements = placePortraits(state.portraits, ctx.look);
  for (const portrait of state.portraits) {
    const place = placements.get(portrait.id);
    if (!place) continue;
    const item = box.createDiv({
      cls: 'aps-preview-item',
      attr: { tabindex: '0', role: 'slider', 'data-focus-key': `preview:${portrait.id}`, 'aria-label': `${portrait.name}: ${t('preview.hint')}` },
    });
    item.style.left = `${place.centerPct}%`;
    item.style.zIndex = String(place.z);
    item.style.setProperty('--aps-scale', String(portrait.scale / 100));
    item.toggleClass('is-spotlight', portrait.spotlight);
    item.toggleClass('is-benched', portrait.benched);
    item.toggleClass('is-moved', portrait.offsetPct !== 0);
    item.toggleClass('is-turn', portrait.turn);
    const img = item.createEl('img');
    img.draggable = false;
    img.toggleClass('is-flipped', portrait.flipped);
    img.addEventListener('load', () => {
      if (img.naturalHeight > 0) item.style.setProperty('--aps-ratio', String(img.naturalWidth / img.naturalHeight));
    });
    img.src = imageUrl(ctx.app, portrait.path) ?? '';

    item.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      event.stopPropagation();
      const step = (event.shiftKey ? NUDGE_LARGE : NUDGE) * (event.key === 'ArrowLeft' ? -1 : 1);
      ctx.store.setOffset(portrait.id, portrait.offsetPct + step);
    });
    item.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      item.focus();
      if (event.altKey) {
        ctx.store.setOffset(portrait.id, 0);
        return;
      }
      item.setPointerCapture(event.pointerId);
      const startX = event.clientX;
      const width = box.getBoundingClientRect().width || 1;
      let dragging = false;
      const deltaPct = (x: number): number => ((x - startX) / width) * 100;
      const move = (e: PointerEvent): void => {
        if (!dragging && Math.abs(e.clientX - startX) < DRAG_THRESHOLD_PX) return;
        dragging = true;
        item.addClass('is-dragging');
        item.style.left = `${place.centerPct + deltaPct(e.clientX)}%`;
      };
      const end = (e: PointerEvent): void => {
        item.removeEventListener('pointermove', move);
        item.removeEventListener('pointerup', end);
        item.removeEventListener('pointercancel', end);
        item.removeClass('is-dragging');
        if (dragging && e.type === 'pointerup') ctx.store.setOffset(portrait.id, portrait.offsetPct + deltaPct(e.clientX));
        else if (!dragging && e.type === 'pointerup') ctx.store.spotlight(portrait.id, e.shiftKey);
        else item.style.left = `${place.centerPct}%`;
      };
      item.addEventListener('pointermove', move);
      item.addEventListener('pointerup', end);
      item.addEventListener('pointercancel', end);
    });
  }
}

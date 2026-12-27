import { setIcon } from 'obsidian';
import type { Vitals } from '../stage/types';

/** Shown this long after the pointer comes to rest on a button. */
const TIP_DELAY_MS = 350;

/**
 * Its words over a button while the pointer rests on it. Atlas switches Obsidian's tooltips off over its
 * map, so the panel shows its own: in the document's body, fixed, so the panel's scrolling never cuts it.
 */
export function withTip(el: HTMLElement, text: string): void {
  let tip: HTMLElement | null = null;
  let timer = 0;
  const win = (): Window => el.ownerDocument.defaultView ?? window;
  const hide = (): void => {
    win().clearTimeout(timer);
    tip?.remove();
    tip = null;
  };
  el.addEventListener('pointerenter', () => {
    hide();
    timer = win().setTimeout(() => {
      if (!el.isConnected) return;
      const box = el.getBoundingClientRect();
      tip = el.ownerDocument.body.createDiv({ cls: 'aps-tooltip', text });
      const width = tip.offsetWidth;
      const left = Math.min(Math.max(4, box.left + box.width / 2 - width / 2), win().innerWidth - width - 4);
      const above = box.top - tip.offsetHeight - 6;
      tip.style.left = `${left}px`;
      tip.style.top = `${above > 4 ? above : box.bottom + 6}px`;
    }, TIP_DELAY_MS);
  });
  el.addEventListener('pointerleave', hide);
  el.addEventListener('pointerdown', hide);
}

/** Health as the panel writes it: 33/47, or 33/47 +5 with temporary hit points. */
export const healthText = (hp: Vitals): string => (hp.temp > 0 ? `${hp.current}/${hp.max} +${hp.temp}` : `${hp.current}/${hp.max}`);

/** An icon button of the panel, its name in a tip and for screen readers. */
export function iconButton(parent: HTMLElement, icon: string, label: string, onClick: (event: MouseEvent) => void, cls = ''): HTMLButtonElement {
  const button = parent.createEl('button', { cls: `clickable-icon aps-icon ${cls}`.trim(), attr: { 'aria-label': label } });
  setIcon(button, icon);
  withTip(button, label);
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    onClick(event);
  });
  return button;
}

/** A button with its icon and its words, for the actions that must say what they do at a glance. */
export function textButton(parent: HTMLElement, icon: string, label: string, onClick: () => void, cls = ''): HTMLButtonElement {
  const button = parent.createEl('button', { cls: `aps-text-button ${cls}`.trim() });
  setIcon(button.createSpan({ cls: 'aps-text-button-icon' }), icon);
  button.createSpan({ text: label });
  button.addEventListener('click', onClick);
  return button;
}

/** Removes every tip still open in `doc`: the panel is drawn anew or closed. */
export function clearTips(doc: Document): void {
  doc.body.querySelectorAll('.aps-tooltip').forEach((tip) => tip.remove());
}

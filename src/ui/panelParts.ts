import { setIcon } from 'obsidian';

/** An icon button of the panel; its label names it for screen readers and Obsidian's tooltip. */
export function iconButton(parent: HTMLElement, icon: string, label: string, onClick: (event: MouseEvent) => void, cls = ''): HTMLButtonElement {
  const button = parent.createEl('button', { cls: `clickable-icon aps-icon ${cls}`.trim(), attr: { 'aria-label': label } });
  setIcon(button, icon);
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    onClick(event);
  });
  return button;
}

/** A button with its icon and its words, for the panel's main actions. */
export function textButton(parent: HTMLElement, icon: string, label: string, onClick: () => void, cls = ''): HTMLButtonElement {
  const button = parent.createEl('button', { cls: `aps-text-button ${cls}`.trim() });
  setIcon(button.createSpan({ cls: 'aps-text-button-icon' }), icon);
  button.createSpan({ text: label });
  button.addEventListener('click', onClick);
  return button;
}

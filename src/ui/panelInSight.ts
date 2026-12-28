import type { App } from 'obsidian';

/** Whether the GM has the panel in sight, over the map or in the sidebar. */
export function panelInSight(app: App): boolean {
  const doc = app.workspace.containerEl.ownerDocument;
  return Array.from(doc.querySelectorAll<HTMLElement>('.aps-panel')).some((el) => el.offsetParent !== null);
}

import { Menu } from 'obsidian';
import { t } from '../i18n';
import type { ConditionDefinition } from '../stage/conditions';
import type { Portrait } from '../stage/types';

/** What the slot menus need of the plugin: the map's conditions, and the character's note. */
export interface SlotMenuHost {
  /** The conditions the map players are shown defines, in its system's order. */
  mapConditions(): readonly ConditionDefinition[];
  /** Gives the token a condition or takes it off, through Atlas's own store (its undo takes it back). */
  setCondition(tokenId: string, conditionId: string, on: boolean): void;
  linkNote(portrait: Portrait): void;
  unlinkNote(portrait: Portrait): void;
  openNote(path: string): void;
}

/**
 * The conditions of the map's system, ticked for those its token carries: a pick writes the condition on
 * the token, as Atlas's own condition menu does, and the stage follows the token.
 */
export function showConditionsMenu(event: MouseEvent, portrait: Portrait, host: SlotMenuHost): void {
  const menu = new Menu();
  const tokenId = portrait.tokenId;
  if (!tokenId) {
    menu.addItem((item) => item.setTitle(t('action.conditions.noToken')).setIcon('map-pin-off').setDisabled(true));
    menu.showAtMouseEvent(event);
    return;
  }
  const definitions = host.mapConditions();
  if (definitions.length === 0) menu.addItem((item) => item.setTitle(t('conditions.none')).setDisabled(true));
  const carried = new Set(portrait.conditions.map((c) => c.id));
  for (const condition of definitions) {
    const on = carried.has(condition.id);
    const value = portrait.conditions.find((c) => c.id === condition.id)?.value;
    menu.addItem((item) => {
      item
        .setTitle(value !== undefined ? `${condition.name} ${value}` : condition.name)
        .setChecked(on)
        .onClick(() => host.setCondition(tokenId, condition.id, !on));
      // Atlas's colour beside the name, as in its own menu.
      const dot = (item as unknown as { dom?: HTMLElement }).dom?.querySelector('.menu-item-icon');
      if (dot?.instanceOf(HTMLElement) && !on) {
        dot.empty();
        dot.createSpan({ cls: 'aps-condition-dot' }).style.background = condition.color;
      }
    });
  }
  if (carried.size > 0) {
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle(t('conditions.clear'))
        .setIcon('circle-off')
        .onClick(() => carried.forEach((id) => host.setCondition(tokenId, id, false))),
    );
  }
  menu.showAtMouseEvent(event);
}

/** The character's note of a portrait: open it, tie the portrait to another, or untie it. */
export function showNoteMenu(event: MouseEvent, portrait: Portrait, host: SlotMenuHost): void {
  const menu = new Menu();
  const note = portrait.notePath;
  if (note) {
    menu.addItem((item) => item.setTitle(t('note.linked', { name: note.split('/').pop()?.replace(/\.md$/, '') ?? note })).setIcon('file-text').setDisabled(true));
    menu.addItem((item) => item.setTitle(t('note.open')).setIcon('arrow-up-right').onClick(() => host.openNote(note)));
  }
  menu.addItem((item) => item.setTitle(t('note.link')).setIcon('link').onClick(() => host.linkNote(portrait)));
  if (note) menu.addItem((item) => item.setTitle(t('note.unlink')).setIcon('unlink').onClick(() => host.unlinkNote(portrait)));
  menu.showAtMouseEvent(event);
}

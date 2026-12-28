import { Menu } from 'obsidian';
import { isAtlasCopy } from '../atlas/originals';
import { t } from '../i18n';
import type { ConditionDefinition } from '../stage/conditions';
import type { StageStore } from '../stage/StageStore';
import { SLOT_COUNT, type Portrait } from '../stage/types';
import { ImagePickerModal } from './modals';
import type { App } from 'obsidian';

/** What the slot menus need of the plugin: the map's conditions, and the character's note. */
export interface SlotMenuHost {
  /** The conditions the map players are shown defines, in its system's order. */
  mapConditions(): readonly ConditionDefinition[];
  /** Gives the token a condition or takes it off, through Atlas's own store (its undo takes it back). */
  setCondition(tokenId: string, conditionId: string, on: boolean): void;
  /** Sets the level of a valued condition (Exhaustion 3). */
  setConditionValue(tokenId: string, conditionId: string, value: number): void;
  linkNote(portrait: Portrait): void;
  unlinkNote(portrait: Portrait): void;
  openNote(path: string): void;
}

export interface SlotMenuContext extends SlotMenuHost {
  readonly app: App;
  readonly store: StageStore;
  /** Lets the GM pick the full-quality original of an Atlas token copy. */
  chooseOriginal(portrait: Portrait): void;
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
    // A level to raise or lower, as Atlas's own menu steps it: 0 takes the condition off.
    if (on && condition.valued && value !== undefined) {
      menu.addItem((item) => item.setTitle(t('conditions.up', { name: condition.name, n: value + 1 })).setIcon('chevron-up').onClick(() => host.setConditionValue(tokenId, condition.id, value + 1)));
      menu.addItem((item) => item.setTitle(t('conditions.down', { name: condition.name, n: value - 1 })).setIcon('chevron-down').onClick(() =>
        value > 1 ? host.setConditionValue(tokenId, condition.id, value - 1) : host.setCondition(tokenId, condition.id, false)));
    }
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

/** Everything else a portrait can do, behind its ⋯ button and a right click: placing, its note, its picture. */
export function showSlotMenu(event: MouseEvent, portrait: Portrait, ctx: SlotMenuContext): void {
  const { store } = ctx;
  const menu = new Menu();
  const add = (icon: string, title: string, onClick: () => void, disabled = false): void =>
    void menu.addItem((item) => item.setIcon(icon).setTitle(title).setDisabled(disabled).onClick(onClick));

  add(portrait.spotlight ? 'sun-dim' : 'sun', portrait.spotlight ? t('action.spotlightOff') : t('action.spotlightOn'), () => store.spotlight(portrait.id, true));
  add(portrait.benched ? 'user-check' : 'user-minus', portrait.benched ? t('action.toScene') : t('action.outOfScene'), () => store.bench(portrait.id));
  menu.addSeparator();
  add('chevron-left', t('action.left'), () => store.shift(portrait.id, -1), portrait.slot === 0);
  add('chevron-right', t('action.right'), () => store.shift(portrait.id, 1), portrait.slot === SLOT_COUNT - 1);
  if (portrait.offsetPct !== 0) {
    add('locate-fixed', t('action.resetPosition', { n: portrait.offsetPct > 0 ? `+${portrait.offsetPct}` : portrait.offsetPct }), () => store.setOffset(portrait.id, 0));
  }
  menu.addSeparator();
  const note = portrait.notePath;
  if (note) add('arrow-up-right', t('note.open'), () => ctx.openNote(note));
  add('link', t('note.link'), () => ctx.linkNote(portrait));
  if (note) add('unlink', t('note.unlink'), () => ctx.unlinkNote(portrait));
  menu.addSeparator();
  add('replace', t('action.replace'), () =>
    new ImagePickerModal(ctx.app, (file) => store.replaceImage(portrait.id, { path: file.path, name: portrait.name, notePath: portrait.notePath })).open(),
  );
  if (isAtlasCopy(portrait.path) || portrait.source) add('image-up', t('action.original'), () => ctx.chooseOriginal(portrait));
  if (portrait.health) add(portrait.showHp ? 'heart-off' : 'heart', portrait.showHp ? t('action.hideHp') : t('action.showHp'), () => store.setShowHp(portrait.id, !portrait.showHp));
  menu.addSeparator();
  menu.addItem((item) =>
    item
      .setIcon('x')
      .setTitle(t('action.remove'))
      .setWarning(true)
      .onClick(() => store.remove(portrait.id)),
  );
  menu.showAtMouseEvent(event);
}

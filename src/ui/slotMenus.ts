import { Menu } from 'obsidian';
import { isAtlasCopy } from '../atlas/originals';
import { t } from '../i18n';
import type { ConditionDefinition } from '../stage/conditions';
import type { StatblockLinks } from '../notes/StatblockLinks';
import type { StageStore } from '../stage/StageStore';
import type { Portrait } from '../stage/types';
import { changeCondition, type ConditionWriter } from './conditionChange';
import { ImagePickerModal } from './modals';
import type { App } from 'obsidian';

/** What the slot menus need of the plugin: the map's conditions, and the character's note. */
export interface SlotMenuHost extends ConditionWriter {
  /** The conditions the map players are shown defines, in its system's order. */
  mapConditions(): readonly ConditionDefinition[];
  linkNote(portrait: Portrait): void;
  unlinkNote(portrait: Portrait): void;
  openNote(path: string): void;
  /** The portraits' statblocks. */
  readonly statblocks: Pick<StatblockLinks, 'of' | 'link' | 'unlink'>;
}

export interface SlotMenuContext extends SlotMenuHost {
  readonly app: App;
  readonly store: StageStore;
  /** Lets the GM pick the full-quality original of an Atlas token copy. */
  chooseOriginal(portrait: Portrait): void;
}

/** The conditions of the map's system, ticked for those the portrait shows: a pick gives or takes one (`changeCondition`). */
export function showConditionsMenu(event: MouseEvent, portrait: Portrait, ctx: SlotMenuContext): void {
  const menu = new Menu();
  const change = (id: string, level: number | null | undefined): void => changeCondition(portrait, id, level, ctx.store, ctx);
  const definitions = ctx.mapConditions();
  if (definitions.length === 0) menu.addItem((item) => item.setTitle(t('conditions.none')).setDisabled(true));
  const carried = new Set(portrait.conditions.map((c) => c.id));
  for (const condition of definitions) {
    const on = carried.has(condition.id);
    const value = portrait.conditions.find((c) => c.id === condition.id)?.value;
    menu.addItem((item) => {
      item
        .setTitle(value !== undefined ? `${condition.name} ${value}` : condition.name)
        .setChecked(on)
        .onClick(() => change(condition.id, on ? null : undefined));
      // Atlas's colour beside the name, as in its own menu.
      const dot = (item as unknown as { dom?: HTMLElement }).dom?.querySelector('.menu-item-icon');
      if (dot?.instanceOf(HTMLElement) && !on) {
        dot.empty();
        dot.createSpan({ cls: 'aps-condition-dot' }).style.background = condition.color;
      }
    });
    // A level to raise or lower, as Atlas's own menu steps it: 0 takes the condition off.
    if (on && condition.valued && value !== undefined) {
      menu.addItem((item) => item.setTitle(t('conditions.up', { name: condition.name, n: value + 1 })).setIcon('chevron-up').onClick(() => change(condition.id, value + 1)));
      menu.addItem((item) => item.setTitle(t('conditions.down', { name: condition.name, n: value - 1 })).setIcon('chevron-down').onClick(() => change(condition.id, value > 1 ? value - 1 : null)));
    }
  }
  if (carried.size > 0) {
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle(t('conditions.clear'))
        .setIcon('circle-off')
        .onClick(() => carried.forEach((id) => change(id, null))),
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
  add(portrait.benched ? 'user-check' : 'user-minus', portrait.benched ? t('action.toScene') : t('action.outOfScene'), () => store.toggleBench(portrait.id));
  menu.addSeparator();
  add('chevron-left', t('action.left'), () => store.shift(portrait.id, -1), portrait.slot === 0);
  add('chevron-right', t('action.right'), () => store.shift(portrait.id, 1), portrait.slot === store.get().places - 1);
  if (portrait.offsetPct !== 0 || portrait.raisePct !== 0) add('locate-fixed', t('action.resetPosition'), () => store.setOffset(portrait.id, 0, 0));
  if (portrait.scale !== 100) add('scaling', t('action.resetSize', { n: portrait.scale }), () => store.resize(portrait.id, 100));
  menu.addSeparator();
  const note = portrait.notePath;
  if (note) add('arrow-up-right', t('note.open'), () => ctx.openNote(note));
  add('link', t('note.link'), () => ctx.linkNote(portrait));
  if (note) add('unlink', t('note.unlink'), () => ctx.unlinkNote(portrait));
  menu.addSeparator();
  const statblock = ctx.statblocks.of(portrait);
  if (statblock) add('scroll-text', t('statblock.open', { name: statblock.replace(/^.*\//, '').replace(/\.md$/, '') }), () => ctx.openNote(statblock));
  add('swords', t(statblock ? 'statblock.change' : 'statblock.link'), () => ctx.statblocks.link(portrait));
  if (portrait.statblockPath) add('unlink', t('statblock.unlink'), () => ctx.statblocks.unlink(portrait));
  menu.addSeparator();
  add('replace', t('action.replace'), () =>
    new ImagePickerModal(ctx.app, (file) => store.replaceImage(portrait.id, { path: file.path, name: portrait.name, notePath: portrait.notePath })).open(),
  );
  if (isAtlasCopy(portrait.path) || portrait.source) add('image-up', t('action.original'), () => ctx.chooseOriginal(portrait));
  if (store.get().effects.light) add(portrait.lit ? 'lightbulb-off' : 'lightbulb', portrait.lit ? t('action.unlit') : t('action.lit'), () => store.setLit(portrait.id, !portrait.lit));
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

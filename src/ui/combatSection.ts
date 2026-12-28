import { setIcon } from 'obsidian';
import type { Combatant } from '../atlas/atlasMap';
import type { InitiativeDesk } from '../atlas/InitiativeDesk';
import { t } from '../i18n';
import { drawLaunch, drawTurns, type InitiativeContext } from './initiativeSection';
import { healthText, iconButton, textButton, withTip } from './panelParts';

/** The fight on the map players are shown. */
export interface FightHost {
  /** Atlas's initiative tracker. */
  readonly initiative: InitiativeDesk;
  /** The running fight's combatants, in turn order. */
  combatants(): Combatant[];
  /** Damage (negative) or healing on a combatant's hit points; false when it has none. */
  changeHp(key: string, delta: number): boolean;
  /** The health of a combatant Atlas keeps none for. */
  setHealth(key: string, current: number, max: number): boolean;
}

export interface CombatContext {
  readonly fight: FightHost;
  /** Whether the stage follows the map's fight, or will once it starts. */
  narrativeOn(): boolean;
  setNarrative(on: boolean): void;
  /** Whoever holds the turn stands alone and large. */
  readonly turnPortrait: boolean;
  setTurnPortrait(on: boolean): void;
  /** The amount typed for each combatant, kept across redraws of the panel. */
  readonly amounts: Map<string, string>;
  /** The combatants whose health is being typed anew. */
  readonly editing: Set<string>;
  redraw(): void;
}

/**
 * The fight: before it, the button that launches it; once it runs, its turns and, in Atlas's turn order, each combatant's health, and an amount to deal as damage or
 * healing, and whether the stage follows it (a tactical fight needs the screen for its map). It writes the
 * token's hit points as Atlas's own health control does, so the token, its sheet and the stage's health bar
 * follow, and the portrait plays the blow.
 */
export function drawCombat(el: HTMLElement, ctx: CombatContext): void {
  const section = el.createDiv({ cls: 'aps-combat' });
  const title = section.createDiv({ cls: 'aps-section-title' });
  setIcon(title.createSpan({ cls: 'aps-section-icon' }), 'swords');
  title.createSpan({ text: t('combat.title') });
  const desk = ctx.fight.initiative;
  const running = desk.running();
  if (running) title.createSpan({ cls: 'aps-muted', text: t('combat.round', { n: desk.round() }) });
  const initiative: InitiativeContext = { desk, amounts: ctx.amounts };
  if (running) drawTurns(section, initiative);
  else drawLaunch(section, initiative);
  const told = ctx.narrativeOn();
  const modes = section.createDiv({ cls: 'aps-fight-modes' });
  mode(modes, 'drama', t('combat.narrative'), t(told ? 'combat.narrative.on' : 'combat.narrative.off'), told, () => ctx.setNarrative(!told));
  mode(modes, 'square-user', t('effects.turnPortrait'), t('effects.turnPortrait.desc'), ctx.turnPortrait, () => ctx.setTurnPortrait(!ctx.turnPortrait));
  for (const combatant of ctx.fight.combatants()) drawRow(section, combatant, ctx);
}

/** One of the ways a fight shows: on or off, what it does in its tip. */
function mode(parent: HTMLElement, icon: string, label: string, tip: string, on: boolean, onClick: () => void): void {
  const el = textButton(parent, icon, label, onClick, 'aps-mode');
  el.toggleClass('is-active', on);
  el.setAttribute('aria-pressed', String(on));
  withTip(el, tip);
}

function drawRow(section: HTMLElement, combatant: Combatant, ctx: CombatContext): void {
  const row = section.createDiv({ cls: 'aps-combatant' });
  row.toggleClass('is-turn', combatant.turn);
  row.toggleClass('is-hidden-token', combatant.hidden);
  const head = row.createDiv({ cls: 'aps-combatant-head' });
  head.createSpan({ cls: 'aps-combatant-name', text: combatant.hidden ? `${combatant.name} (${t('combat.hidden')})` : combatant.name });
  const { hp, key } = combatant;
  if (!hp || (combatant.ownHp && ctx.editing.has(key))) {
    drawHealthForm(row, combatant, ctx);
    return;
  }
  const health = head.createSpan({ cls: 'aps-combatant-hp', text: healthText(hp) });
  if (combatant.ownHp) {
    iconButton(health, 'pencil', t('combat.editHp'), () => {
      ctx.editing.add(key);
      ctx.redraw();
    }, 'aps-edit-hp');
  }
  const bar = row.createDiv({ cls: 'aps-combatant-bar' });
  const share = hp.max > 0 ? Math.max(0, Math.min(1, hp.current / hp.max)) : 0;
  const fill = bar.createDiv({ cls: 'aps-combatant-fill' });
  fill.style.width = `${share * 100}%`;
  fill.style.background = share > 0.5 ? 'var(--color-green)' : share > 0.25 ? 'var(--color-yellow)' : 'var(--color-red)';

  const controls = row.createDiv({ cls: 'aps-combatant-controls' });
  const input = controls.createEl('input', {
    cls: 'aps-combatant-amount',
    attr: { type: 'number', min: '0', step: '1', placeholder: t('combat.amount'), 'aria-label': t('combat.amount'), 'data-focus-key': `hp-${key}` },
  });
  input.value = ctx.amounts.get(key) ?? '';
  input.addEventListener('input', () => ctx.amounts.set(key, input.value));
  const apply = (sign: -1 | 1): void => {
    const amount = Math.floor(Math.abs(Number(input.value)));
    if (!Number.isFinite(amount) || amount === 0) {
      input.focus();
      return;
    }
    if (ctx.fight.changeHp(key, sign * amount)) ctx.amounts.delete(key);
    ctx.redraw();
  };
  // Enter deals damage, Shift+Enter heals: the hands stay on the keyboard.
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    apply(event.shiftKey ? 1 : -1);
  });
  button(controls, 'heart-crack', t('combat.damage'), 'is-damage', () => apply(-1));
  button(controls, 'heart-pulse', t('combat.heal'), 'is-heal', () => apply(1));
}

/** Health for a combatant Atlas keeps none for (a player at the table): "47", or "33/47" when already hurt. */
function drawHealthForm(row: HTMLElement, combatant: Combatant, ctx: CombatContext): void {
  const { key, hp } = combatant;
  const typed = `set-${key}`;
  const form = row.createDiv({ cls: 'aps-combatant-controls' });
  const input = form.createEl('input', {
    cls: 'aps-combatant-set',
    attr: { type: 'text', placeholder: t('combat.setHp'), 'aria-label': `${combatant.name}: ${t('combat.setHp')}`, 'data-focus-key': typed },
  });
  input.value = ctx.amounts.get(typed) ?? (hp ? `${hp.current}/${hp.max}` : '');
  input.addEventListener('input', () => ctx.amounts.set(typed, input.value));
  const save = (): void => {
    const [, first, second] = /^\s*(\d+)\s*(?:\/\s*(\d+)\s*)?$/.exec(input.value) ?? [];
    if (first === undefined || !ctx.fight.setHealth(key, Number(first), Number(second ?? first))) {
      input.focus();
      return;
    }
    ctx.amounts.delete(typed);
    ctx.editing.delete(key);
    ctx.redraw();
  };
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    save();
  });
  button(form, 'heart', t('combat.setHp.save'), 'is-set', save);
}

function button(parent: HTMLElement, icon: string, label: string, cls: string, onClick: () => void): void {
  const el = parent.createEl('button', { cls: `aps-combat-button ${cls}` });
  setIcon(el.createSpan({ cls: 'aps-text-button-icon' }), icon);
  el.createSpan({ text: label });
  el.addEventListener('click', (event) => {
    event.stopPropagation();
    onClick();
  });
}

import { setIcon } from 'obsidian';
import type { Combatant } from '../atlas/atlasMap';
import { t } from '../i18n';

export interface CombatContext {
  combatants(): Combatant[];
  /** Damage (negative) or healing on a token's hit points; false when it has none. */
  changeHp(tokenId: string, delta: number): boolean;
  /** The amount typed for each combatant, kept across redraws of the panel. */
  readonly amounts: Map<string, string>;
}

/**
 * The running fight, in Atlas's turn order: each combatant's health, and an amount to deal as damage or
 * healing. It writes the token's hit points as Atlas's own health control does, so the token, its sheet and
 * the stage's health bar follow, and the portrait plays the blow.
 */
export function drawCombat(el: HTMLElement, ctx: CombatContext): void {
  const section = el.createDiv({ cls: 'aps-combat' });
  const title = section.createDiv({ cls: 'aps-section-title' });
  setIcon(title.createSpan({ cls: 'aps-section-icon' }), 'swords');
  title.createSpan({ text: t('combat.title') });
  const combatants = ctx.combatants();
  if (combatants.length === 0) {
    section.createDiv({ cls: 'aps-muted aps-combat-none', text: t('combat.none') });
    return;
  }
  for (const combatant of combatants) drawRow(section, combatant, ctx);
}

function drawRow(section: HTMLElement, combatant: Combatant, ctx: CombatContext): void {
  const row = section.createDiv({ cls: 'aps-combatant' });
  row.toggleClass('is-turn', combatant.turn);
  row.toggleClass('is-hidden-token', combatant.hidden);
  const head = row.createDiv({ cls: 'aps-combatant-head' });
  head.createSpan({ cls: 'aps-combatant-name', text: combatant.hidden ? `${combatant.name} (${t('combat.hidden')})` : combatant.name });
  const hp = combatant.hp;
  const tokenId = combatant.tokenId;
  if (!hp || !tokenId) {
    head.createSpan({ cls: 'aps-muted', text: tokenId ? t('combat.noHp') : t('combat.noToken') });
    return;
  }
  head.createSpan({ cls: 'aps-combatant-hp', text: hp.temp > 0 ? `${hp.current}/${hp.max} +${hp.temp}` : `${hp.current}/${hp.max}` });
  const bar = row.createDiv({ cls: 'aps-combatant-bar' });
  const share = hp.max > 0 ? Math.max(0, Math.min(1, hp.current / hp.max)) : 0;
  const fill = bar.createDiv({ cls: 'aps-combatant-fill' });
  fill.style.width = `${share * 100}%`;
  fill.style.background = share > 0.5 ? 'var(--color-green)' : share > 0.25 ? 'var(--color-yellow)' : 'var(--color-red)';

  const controls = row.createDiv({ cls: 'aps-combatant-controls' });
  const input = controls.createEl('input', {
    cls: 'aps-combatant-amount',
    attr: { type: 'number', min: '0', step: '1', placeholder: t('combat.amount'), 'aria-label': t('combat.amount'), 'data-focus-key': `hp-${tokenId}` },
  });
  input.value = ctx.amounts.get(tokenId) ?? '';
  input.addEventListener('input', () => ctx.amounts.set(tokenId, input.value));
  const apply = (sign: -1 | 1): void => {
    const amount = Math.floor(Math.abs(Number(input.value)));
    if (!Number.isFinite(amount) || amount === 0) {
      input.focus();
      return;
    }
    if (ctx.changeHp(tokenId, sign * amount)) ctx.amounts.delete(tokenId);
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

function button(parent: HTMLElement, icon: string, label: string, cls: string, onClick: () => void): void {
  const el = parent.createEl('button', { cls: `aps-combat-button ${cls}` });
  setIcon(el.createSpan({ cls: 'aps-text-button-icon' }), icon);
  el.createSpan({ text: label });
  el.addEventListener('click', (event) => {
    event.stopPropagation();
    onClick();
  });
}

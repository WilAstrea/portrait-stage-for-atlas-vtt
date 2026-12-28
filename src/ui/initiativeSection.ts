import { Notice } from 'obsidian';
import type { InitiativeDesk, Launch, Rolled } from '../atlas/InitiativeDesk';
import { t } from '../i18n';
import { iconButton, textButton } from './panelParts';

export interface InitiativeContext {
  readonly desk: InitiativeDesk;
  /** The numbers typed and not yet given, kept across redraws of the panel. */
  readonly amounts: Map<string, string>;
}

/** Launches the initiative or starts the fight, and tells the GM what is missing when neither happens. */
export function tellLaunch(launch: Launch): void {
  if (launch === 'no-map') new Notice(t('notice.noMap'));
  if (launch === 'nobody') new Notice(t('initiative.nobody'));
  if (launch === 'few-cards') new Notice(t('initiative.fewCards'));
}

/** The running fight's turns: the next one at hand, the one before and the end beside it. */
export function drawTurns(section: HTMLElement, { desk }: InitiativeContext): void {
  const row = section.createDiv({ cls: 'aps-turns' });
  iconButton(row, 'chevron-left', t('initiative.previous'), () => desk.previous());
  textButton(row, 'chevron-right', t('initiative.next'), () => desk.next(), 'mod-cta');
  iconButton(row, 'flag', t('initiative.end'), () => desk.end());
}

/**
 * Before a fight: one button puts everyone on stage in Atlas's tracker and rolls.
 * Until it starts, who fights is listed with their numbers, to type in the players' or roll them, and the button starts it:
 * launching again would take back the numbers just typed.
 */
export function drawLaunch(section: HTMLElement, ctx: InitiativeContext): void {
  const { desk, amounts } = ctx;
  const listed = desk.waiting();
  const missing = listed.some((entry) => entry.initiative === null) && desk.numbered();
  const start = (): void => {
    for (const { id } of listed) give(ctx, id);
    tellLaunch(desk.start());
  };
  const row = section.createDiv({ cls: 'aps-turns' });
  const launch = (): void => {
    for (const { id } of listed) amounts.delete(typed(id));
    tellLaunch(desk.launch());
  };
  if (missing || (listed.length > 0 && desk.prepared())) {
    textButton(row, 'swords', t('initiative.start'), start, 'mod-cta');
    iconButton(row, 'dices', t('initiative.again'), launch);
  } else {
    textButton(row, 'dices', t('initiative.launch'), launch, 'mod-cta');
    if (listed.length > 0) iconButton(row, 'swords', t('initiative.start.kept'), start);
  }
  if (listed.length === 0) {
    section.createDiv({ cls: 'aps-muted aps-combat-none', text: t('initiative.hint') });
    return;
  }
  iconButton(row, 'trash-2', t('initiative.clear'), () => desk.clear());
  if (missing) section.createDiv({ cls: 'aps-muted aps-combat-none', text: t('initiative.missing') });
  const list = section.createDiv({ cls: 'aps-rolls' });
  for (const entry of listed) drawRolled(list, entry, ctx, desk.numbered());
}

const typed = (id: string): string => `roll-${id}`;

/** Gives Atlas the number typed for a combatant; false when there is none to give. */
function give({ desk, amounts }: InitiativeContext, id: string): boolean {
  const text = amounts.get(typed(id))?.trim() ?? '';
  const number = Number(text);
  if (text === '' || !Number.isFinite(number)) return false;
  amounts.delete(typed(id));
  desk.set(id, number);
  return true;
}

function drawRolled(list: HTMLElement, { id, name, initiative }: Rolled, ctx: InitiativeContext, numbered: boolean): void {
  const { desk, amounts } = ctx;
  const row = list.createDiv({ cls: 'aps-roll' });
  row.createSpan({ cls: 'aps-combatant-name', text: name });
  if (numbered) {
    const input = row.createEl('input', {
      cls: 'aps-roll-number',
      attr: { type: 'number', step: '1', placeholder: '—', 'aria-label': t('initiative.of', { name }), 'data-focus-key': typed(id) },
    });
    input.toggleClass('is-missing', initiative === null);
    input.value = amounts.get(typed(id)) ?? (initiative === null ? '' : String(initiative));
    input.addEventListener('input', () => amounts.set(typed(id), input.value));
    // Enter gives the number and goes on to the next one missing.
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      if (give(ctx, id)) Array.from(list.querySelectorAll<HTMLInputElement>('.is-missing')).find((other) => other !== input && other.value === '')?.focus();
    });
    iconButton(row, 'dices', t('initiative.roll', { name }), () => {
      amounts.delete(typed(id));
      desk.roll(id);
    });
  }
  iconButton(row, 'x', t('initiative.remove', { name }), () => desk.remove(id));
}

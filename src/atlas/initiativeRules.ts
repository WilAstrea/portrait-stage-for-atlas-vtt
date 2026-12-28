/** How a map's fights go, as Atlas's `startCombat` takes it (`InitiativeRules` in Atlas); read here only as far as the stage needs. */
export interface InitiativeRules {
  readonly mode: 'turn-order' | 'sides' | 'cards';
  /** What each combatant rolls, `1d20`. */
  readonly roll: string;
  readonly firstSide: 'players' | 'opponents';
  readonly modifier?: ModifierSource;
  readonly modifierFallback?: ModifierSource;
  readonly deck?: number;
  readonly lookAlikesShare?: boolean;
  readonly sideRoll?: string;
}

/** The statblock field that holds what is added to the roll. */
export interface ModifierSource {
  readonly field: string;
  /** The field holds an ability score, not its modifier. */
  readonly abilityScore?: boolean;
}

/** A player at the table, of a collection's party (`PartyMember` in Atlas). */
export interface PartyMember {
  readonly id: string;
  readonly name: string;
  readonly imagePath?: string;
}

const D20: InitiativeRules = { mode: 'turn-order', roll: '1d20', firstSide: 'players' };

/** The rules of Atlas's own systems that are not a plain d20, by their id: a collection keeps rules of its own only once edited. */
const SYSTEMS: Readonly<Record<string, InitiativeRules>> = {
  dnd5e: { ...D20, modifier: { field: 'initiative' }, modifierFallback: { field: 'stats.1', abilityScore: true } },
  pathfinder2e: { ...D20, modifier: { field: 'initiative' } },
  cyberpunkred: { ...D20, roll: '1d10' },
  cairn: { ...D20, mode: 'sides' },
  ose: { ...D20, mode: 'sides', sideRoll: '1d6' },
};

/** The rules in a collection's or campaign's settings: its own, else its system's, else a d20 each. */
export function readRules(settings: Readonly<Record<string, unknown>>): InitiativeRules {
  const own = settings.initiative as Partial<InitiativeRules> | null | undefined;
  const known = own && typeof own === 'object' && (own.mode === 'turn-order' || own.mode === 'sides' || own.mode === 'cards') && typeof own.roll === 'string';
  if (known) return { ...D20, ...own };
  const system = typeof settings.systemPresetId === 'string' ? settings.systemPresetId.replace(/^.*[:/]/, '') : '';
  return SYSTEMS[system] ?? D20;
}

export function readParty(value: unknown): readonly PartyMember[] {
  if (!Array.isArray(value)) return [];
  return value.filter((member: Partial<PartyMember> | null): member is PartyMember => typeof member?.id === 'string' && typeof member.name === 'string' && member.name.trim() !== '');
}

const plainKey = (key: string): string => key.toLowerCase().replace(/[\s_-]/g, '');

/** The value at a dotted path (`stats.1`), its keys in any spelling. */
export function valueAt(fields: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, part) => {
    if (typeof value !== 'object' || value === null) return undefined;
    if (Array.isArray(value)) return value[Number(part)] as unknown;
    const key = Object.keys(value).find((k) => plainKey(k) === plainKey(part));
    return key === undefined ? undefined : (value as Record<string, unknown>)[key];
  }, fields);
}

/** A modifier as statblocks write it: 3, "+3", "−1", "+3 (13)"; "16 (+3)" is a score with its modifier beside it. */
function modifierIn(value: unknown, isScore: boolean): number | null {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  const [, sign, digits, beside] = /^\s*([+-]?)(\d+)(?:\s*\(([+-]\d+)\))?/.exec(String(value).replace(/[−–]/g, '-')) ?? [];
  if (digits === undefined) return null;
  if (!sign && beside !== undefined) return Number(beside);
  const number = Number(`${sign ?? ''}${digits}`);
  return isScore && !sign ? Math.floor((number - 10) / 2) : number;
}

/** What a combatant with this statblock adds to its roll; null when the statblock does not say. */
export function modifierOf(statblock: Readonly<Record<string, unknown>>, { modifier, modifierFallback }: InitiativeRules): number | null {
  // `modifier` is where Fantasy Statblocks keeps a creature's own.
  const sources = [modifier, { field: 'initiative' }, { field: 'modifier' }, modifierFallback];
  for (const source of sources) {
    const read = source ? modifierIn(valueAt(statblock, source.field), source.abilityScore === true) : null;
    if (read !== null) return read;
  }
  return null;
}

import { isConditionIcon, type ConditionIcon } from './conditionIcons';

/**
 * How a condition shows on a portrait: a tint, a way of moving and, for some, particles. Named after what
 * they show, not after any game: a system's conditions find theirs by the glyph Atlas gives them (shared
 * by every system: `frozen-body` is paralysed in 5e, Pathfinder, Cairn and OSE alike), else by their name.
 */
export const VFX_KINDS = [
  'stone', 'frozen', 'paralyzed', 'invisible', 'dying', 'sleep', 'stun', 'daze', 'fear', 'confused', 'restrain', 'grapple', 'prone',
  'poison', 'burn', 'bleed', 'charm', 'blind', 'deaf', 'exhaust', 'slow', 'haste', 'vulnerable', 'arcane', 'aura',
] as const;
/** In this order a portrait shows the tint and movement of its first condition: stone wins over everything. */
export type VfxKind = (typeof VFX_KINDS)[number];

/** A condition its token carries now, as the stage draws it: Atlas's badge and the effect it alludes to. */
export interface LiveCondition {
  readonly id: string;
  /** "Frightened 2" for a valued condition. */
  readonly name: string;
  /** `#rrggbb`. */
  readonly color: string;
  readonly icon: ConditionIcon | null;
  readonly value?: number;
  readonly vfx: VfxKind;
}

/** A condition as Atlas defines it for a collection or campaign (`ConditionDefinition` in Atlas). */
export interface ConditionDefinition {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly icon?: string;
  readonly valued?: boolean;
}

const BY_ICON: Partial<Record<ConditionIcon, VfxKind>> = {
  'stoned-skull': 'stone',
  'frozen-body': 'paralyzed',
  invisible: 'invisible', hidden: 'invisible', hood: 'invisible', ghost: 'invisible', fog: 'invisible',
  skull: 'dying', heartbeat: 'dying', 'grim-reaper': 'dying',
  sleepy: 'sleep',
  'foot-trip': 'prone', falling: 'prone',
  'knocked-out-stars': 'stun', knockout: 'daze', surprised: 'stun',
  terror: 'fear', run: 'fear',
  'spiral-bloom': 'confused', 'brain-freeze': 'confused', 'brain-tentacle': 'confused', 'psychic-waves': 'confused', screaming: 'confused', puppet: 'confused',
  imprisoned: 'restrain', 'spider-web': 'restrain', grab: 'grapple',
  poison: 'poison', vomiting: 'poison',
  flame: 'burn',
  'bleeding-wound': 'bleed', 'broken-bone': 'bleed', 'life-tap': 'bleed',
  heart: 'charm', eye: 'charm',
  blindfold: 'blind', 'bleeding-eye': 'blind', sun: 'blind',
  'hearing-disabled': 'deaf',
  'tired-eye': 'exhaust', weight: 'exhaust', rations: 'exhaust', 'arm-sling': 'exhaust',
  snail: 'slow',
  lightning: 'haste',
  'cracked-shield': 'vulnerable',
  spellbook: 'arcane', meditation: 'arcane',
};

/** For conditions without a glyph Atlas knows, or a custom one: words of their name, in English and Spanish. */
const BY_NAME: ReadonlyArray<readonly [RegExp, VfxKind]> = [
  [/petrif|stone|piedra/, 'stone'],
  [/paraly|paralis|paraliz/, 'paralyzed'],
  [/frozen|congel|helad/, 'frozen'],
  [/invisib|hidden|ocult|escondid|undetect|unnotic|conceal/, 'invisible'],
  [/dying|dead|moribund|muert|doom|agoniz/, 'dying'],
  [/unconscious|asleep|sleep|inconscien|dormid|sueñ/, 'sleep'],
  [/prone|derribad|tumbad|caid/, 'prone'],
  [/incapacit|daze/, 'daze'],
  [/stun|aturdid|surpris|sorprend/, 'stun'],
  [/fright|fear|scared|asustad|aterroriz|miedo|flee|huyend/, 'fear'],
  [/confus|insan|madness|locura|delir|stupef|control/, 'confused'],
  [/grappl|grabb|agarrad|apresad/, 'grapple'],
  [/restrain|inmoviliz|immobil|entangl|enred/, 'restrain'],
  [/poison|sicken|envenen|nause/, 'poison'],
  [/fire|burn|ardiend|quemad|llamas/, 'burn'],
  [/bleed|wound|sangr|herid|injur|lesion/, 'bleed'],
  [/charm|hechiz|encant|fascin|taunt|provoc/, 'charm'],
  [/blind|ciego|ceguer|cegad|dazzl|deslumbr/, 'blind'],
  [/deaf|sordo|ensorde/, 'deaf'],
  [/exhaust|fatig|tired|agotad|cansad|enfeebl|weak|debilit|encumb|deprived/, 'exhaust'],
  [/slow|ralentiz|lent/, 'slow'],
  [/haste|quick|rapid|acelerad/, 'haste'],
  [/vulnerab|off-guard|expuest|desprevenid/, 'vulnerable'],
  [/spell|concentr|conjur|hechizo|magia|focus|meditat|bendec|bless/, 'arcane'],
];

/** The effect a condition alludes to: its glyph first, then its name; a soft glow in its colour otherwise. */
export function vfxOf(definition: Pick<ConditionDefinition, 'name' | 'icon'>): VfxKind {
  const name = definition.name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const byName = BY_NAME.find(([words]) => words.test(name))?.[1];
  const byIcon = isConditionIcon(definition.icon) ? BY_ICON[definition.icon] : undefined;
  // Atlas has one glyph for whoever cannot move: the name tells ice from paralysis.
  if (byIcon === 'paralyzed' && byName === 'frozen') return byName;
  return byIcon ?? byName ?? 'aura';
}

/** Conditions with the most telling first: a portrait takes the tint and movement of the first one. */
export const byWeight = (conditions: readonly LiveCondition[]): LiveCondition[] =>
  [...conditions].sort((a, b) => VFX_KINDS.indexOf(a.vfx) - VFX_KINDS.indexOf(b.vfx));

/** Kinds that leave the figure on the ground, and those that make it slump, whatever else it carries. */
const FALLEN: ReadonlySet<VfxKind> = new Set(['prone']);
const SLUMPED: ReadonlySet<VfxKind> = new Set(['sleep', 'dying']);

export function postureOf(conditions: readonly LiveCondition[]): 'fallen' | 'slumped' | null {
  if (conditions.some((c) => SLUMPED.has(c.vfx))) return 'slumped';
  return conditions.some((c) => FALLEN.has(c.vfx)) ? 'fallen' : null;
}

/** What a portrait shows: its token's conditions, then its own that the token does not carry. */
export function shownConditions(
  token: { readonly conditions?: readonly string[]; readonly conditionValues?: Readonly<Record<string, number>> } | undefined,
  own: Readonly<Record<string, number>> | undefined,
  definitions: ReadonlyMap<string, ConditionDefinition>,
): LiveCondition[] {
  const carried = token?.conditions ?? [];
  const added = Object.keys(own ?? {}).filter((id) => !carried.includes(id));
  return liveConditions([...carried, ...added], { ...own, ...token?.conditionValues }, definitions);
}

/** A token's conditions as the stage draws them, in the order it gained them, skipping those nobody defines. */
export function liveConditions(
  ids: readonly string[] | undefined,
  values: Readonly<Record<string, number>> | undefined,
  definitions: ReadonlyMap<string, ConditionDefinition>,
): LiveCondition[] {
  return (ids ?? []).flatMap((id) => {
    const definition = definitions.get(id);
    if (!definition) return [];
    const value = definition.valued ? values?.[id] ?? 1 : undefined;
    return [{
      id,
      name: value !== undefined ? `${definition.name} ${value}` : definition.name,
      color: /^#[0-9a-f]{6}$/i.test(definition.color) ? definition.color : '#808080',
      icon: isConditionIcon(definition.icon) ? definition.icon : null,
      ...(value !== undefined && { value }),
      vfx: vfxOf(definition),
    }];
  });
}

import type { Vitals } from '../stage/types';
import { vitalsOf, type ResourceDefinition } from './health';
import { valueAt } from './initiativeRules';
import type { StatblockFields } from './Statblocks';

interface Quantity {
  readonly current: number;
  readonly max: number;
}

/** What hit points are called in a statblock, whatever its collection names them. */
const HP_FIELDS = ['hp', 'hit_points', 'health', 'pg', 'puntos de golpe'];

const whole = (value: unknown): number | null => {
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
};

/** A quantity as statblocks write it: 45, "45 (6d10+12)", "12/27" or { current, max }; `fills` starts empty. */
function quantityIn(value: unknown, fills: boolean): Quantity | null {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    const max = whole(record.max);
    const current = whole(record.current ?? record.value ?? (fills ? 0 : max));
    return max === null || current === null ? null : { current: Math.min(current, max), max };
  }
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  const [, first, second] = /^\s*(\d+(?:\.\d+)?)\s*(?:\/\s*(\d+(?:\.\d+)?)|\([^()]*\))?\s*$/.exec(String(value)) ?? [];
  const max = whole(second ?? first);
  if (max === null) return null;
  return { current: second === undefined ? (fills ? 0 : max) : Math.min(whole(first) ?? max, max), max };
}

/** The resources a token starts with when it is linked to this statblock, by the collection's definitions. */
export function startingResources(fields: StatblockFields, definitions: readonly ResourceDefinition[]): Record<string, Quantity> {
  const start: Record<string, Quantity> = {};
  for (const { key, field, direction } of definitions) {
    const quantity = typeof key === 'string' && typeof field === 'string' ? quantityIn(valueAt(fields, field), direction === 'fills') : null;
    if (quantity) start[key as string] = quantity;
  }
  if (vitalsOf({ resources: start }, definitions)) return start;
  // The collection says nothing of hit points under a name the statblock uses.
  for (const name of HP_FIELDS) {
    const quantity = quantityIn(valueAt(fields, name), false);
    if (quantity && quantity.max > 0) return { ...start, hp: quantity };
  }
  return start;
}

/** The health a character with this statblock starts with; null when the statblock does not say. */
export function startingHealth(fields: StatblockFields, definitions: readonly ResourceDefinition[]): Vitals | null {
  return vitalsOf({ resources: startingResources(fields, definitions) }, definitions);
}

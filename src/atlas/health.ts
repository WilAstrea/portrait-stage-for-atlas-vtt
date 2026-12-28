import type { Vitals } from '../stage/types';

/** The token's resources as Atlas keeps them (`TokenEntity.resources`). */
export type Resources = Readonly<Record<string, { readonly current?: unknown; readonly max?: unknown } | undefined>>;

/** Which of a token's resources is its health, and whether it fills as damage is taken (Daggerheart's marks) or drains. */
export interface HpResource {
  readonly key: string;
  readonly fills: boolean;
}

/** A collection's resource definition, as `collection.json` stores it (`ResourceDefinition` in Atlas). */
export interface ResourceDefinition {
  readonly key?: unknown;
  readonly name?: unknown;
  readonly field?: unknown;
  readonly direction?: unknown;
}

const HP_FIELD = /^(hp|hit_?points|health)$/i;
const HP_NAME = /^(hp|hit points|health)$/i;
const HP_KEYS = ['hp', 'health', 'hitpoints'];
/** Temporary hit points among a token's resources, under the names Combat+ for Atlas VTT and GMs give them. */
const TEMP_KEY = /^(?:temp|thp|temp[-_ ]?hp|temporary[-_ ]?(?:hit[-_ ]?points|hp))(?:-\d+)?$/i;

/** The token's health resource: the collection's resource for hit points, else one named so. */
export function hpResourceOf(resources: Resources, definitions: readonly ResourceDefinition[]): HpResource | null {
  const defined = definitions.find(
    (d) => typeof d.key === 'string' && resources[d.key] !== undefined && ((typeof d.field === 'string' && HP_FIELD.test(d.field)) || (typeof d.name === 'string' && HP_NAME.test(d.name.trim()))),
  );
  if (defined) return { key: defined.key as string, fills: defined.direction === 'fills' };
  const key = HP_KEYS.find((k) => resources[k] !== undefined);
  return key ? { key, fills: false } : null;
}

export const tempKeyOf = (resources: Resources): string | undefined => Object.keys(resources).find((k) => TEMP_KEY.test(k));

const numberOf = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
};

export function vitalsOf(token: { readonly resources?: Resources }, definitions: readonly ResourceDefinition[] = []): Vitals | null {
  const resources = token.resources ?? {};
  const hp = hpResourceOf(resources, definitions);
  const value = hp ? resources[hp.key] : undefined;
  const current = numberOf(value?.current);
  const max = numberOf(value?.max);
  if (!hp || !Number.isFinite(current) || !Number.isFinite(max) || max <= 0) return null;
  const tempKey = hp.fills ? undefined : tempKeyOf(resources);
  const temp = tempKey ? Math.max(0, numberOf(resources[tempKey]?.current) || 0) : 0;
  return { current: hp.fills ? Math.max(0, max - current) : current, max, temp };
}

/**
 * The resources the played campaign keeps for the player character `characterId` (`partyValues` in Atlas
 * 0.21, by `JSON.stringify([campaignId, characterId, resourceKey])`), as a token's `resources` record:
 * what the character has whether its token is on the map or not. Null when the campaign keeps none.
 */
export function partyResources(values: Readonly<Record<string, unknown>> | undefined, characterId: string): Resources | null {
  const resources: Record<string, { current: number; max: number }> = {};
  for (const [key, value] of Object.entries(values ?? {})) {
    let parts: unknown;
    try {
      parts = JSON.parse(key);
    } catch {
      continue;
    }
    if (!Array.isArray(parts) || parts[1] !== characterId || typeof parts[2] !== 'string') continue;
    const { current, max } = (value ?? {}) as { current?: unknown; max?: unknown };
    if (typeof current === 'number' && typeof max === 'number') resources[parts[2]] = { current, max };
  }
  return Object.keys(resources).length > 0 ? resources : null;
}

/** The health the campaign keeps for the first of `characterIds` it keeps any for; null when for none. */
export function partyVitals(values: Readonly<Record<string, unknown>> | undefined, characterIds: readonly string[], definitions: readonly ResourceDefinition[]): Vitals | null {
  for (const id of characterIds) {
    const resources = partyResources(values, id);
    const vitals = resources ? vitalsOf({ resources }, definitions) : null;
    if (vitals) return vitals;
  }
  return null;
}

/**
 * The token's resources after damage (negative) or healing, as Atlas's own health control and Combat+ write
 * them: damage takes temporary hit points first; health that fills with damage (Daggerheart's marks) counts
 * up. Kept between 0 and its maximum. Null when the token has no health or nothing changes.
 */
export function healthChange(token: { readonly resources?: Resources }, definitions: readonly ResourceDefinition[], delta: number): Record<string, unknown> | null {
  const resources: Record<string, { current?: unknown; max?: unknown } | undefined> = { ...(token.resources ?? {}) };
  const hp = hpResourceOf(resources, definitions);
  const value = hp ? resources[hp.key] : undefined;
  const current = numberOf(value?.current);
  const max = numberOf(value?.max);
  if (!hp || !value || !Number.isFinite(current) || !(max > 0) || delta === 0) return null;
  let left = delta;
  const tempKey = hp.fills ? undefined : tempKeyOf(resources);
  const temp = tempKey ? resources[tempKey] : undefined;
  const tempNow = numberOf(temp?.current) || 0;
  if (tempKey && temp && left < 0 && tempNow > 0) {
    const absorbed = Math.min(tempNow, -left);
    resources[tempKey] = { ...temp, current: tempNow - absorbed };
    left += absorbed;
  }
  const next = hp.fills ? current - left : current + left;
  resources[hp.key] = { ...value, current: Math.max(0, Math.min(max, next)), max };
  return resources;
}

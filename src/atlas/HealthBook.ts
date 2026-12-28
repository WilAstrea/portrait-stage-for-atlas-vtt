import type { Vitals } from '../stage/types';
import { healthChange } from './health';

/** Keys of combatants that live only as long as their fight (an enemy added by name). */
const FIGHT_KEY = 'entry:';

export const fightHealthKey = (entryId: string): string => `${FIGHT_KEY}${entryId}`;

/**
 * The health of characters Atlas keeps none for: a player at the table or an enemy added by name has no token,
 * and a campaign keeps only what a token once held. The GM types it once in the panel; a character keeps it
 * from one fight to the next, by its note or its name.
 */
export class HealthBook {
  constructor(private readonly pages: Record<string, Vitals>, private readonly persist: () => void) {}

  get(key: string): Vitals | null {
    return this.pages[key] ?? null;
  }

  set(key: string, current: number, max: number): boolean {
    if (!Number.isInteger(max) || !Number.isInteger(current) || max <= 0) return false;
    this.pages[key] = { current: Math.max(0, Math.min(max, current)), max, temp: 0 };
    this.persist();
    return true;
  }

  /** Damage (negative) or healing, kept between 0 and the maximum. `start` is what one without a page has. False when none is known or nothing changes. */
  change(key: string, delta: number, start: Vitals | null = null): boolean {
    const now = this.pages[key] ?? start;
    const next = now ? healthChange({ resources: { hp: now } }, [], delta) : null;
    return now && next ? this.set(key, Number((next.hp as Vitals).current), now.max) : false;
  }

  /** The character starts anew: with another statblock, its health is that one's. */
  forget(key: string): void {
    if (!this.pages[key]) return;
    delete this.pages[key];
    this.persist();
  }

  /** A character's note was renamed or moved: its health follows it. */
  rename(oldKey: string, newKey: string): void {
    const page = this.pages[oldKey];
    if (!page) return;
    delete this.pages[oldKey];
    this.pages[newKey] = page;
    this.persist();
  }

  /** The fight ended: the health of enemies added by name goes with them. */
  endFight(): void {
    const gone = Object.keys(this.pages).filter((key) => key.startsWith(FIGHT_KEY));
    for (const key of gone) delete this.pages[key];
    if (gone.length > 0) this.persist();
  }
}

/** Stored health, without anything broken. */
export function readHealth(value: unknown): Record<string, Vitals> {
  const pages: Record<string, Vitals> = {};
  if (typeof value !== 'object' || value === null) return pages;
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    const { current, max } = (raw ?? {}) as { current?: unknown; max?: unknown };
    if (typeof current === 'number' && typeof max === 'number' && Number.isInteger(current) && Number.isInteger(max) && max > 0) {
      pages[key] = { current: Math.max(0, Math.min(max, current)), max, temp: 0 };
    }
  }
  return pages;
}

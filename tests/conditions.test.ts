import { describe, expect, it } from 'vitest';
import { byWeight, liveConditions, postureOf, vfxOf } from '../src/stage/conditions';
import { isConditionIcon } from '../src/stage/conditionIcons';

describe('what a condition alludes to', () => {
  it('reads Atlas’s glyph first, shared by every system', () => {
    expect(vfxOf({ name: 'Paralyzed', icon: 'frozen-body' })).toBe('paralyzed');
    expect(vfxOf({ name: 'Paralizado', icon: 'frozen-body' })).toBe('paralyzed');
    expect(vfxOf({ name: 'Whatever', icon: 'stoned-skull' })).toBe('stone');
  });

  it('then its name, in English or Spanish, accents aside', () => {
    expect(vfxOf({ name: 'Envenenado' })).toBe('poison');
    expect(vfxOf({ name: 'Asustado' })).toBe('fear');
    expect(vfxOf({ name: 'Inconsciente' })).toBe('sleep');
    expect(vfxOf({ name: 'Hidden', icon: 'not-a-glyph' })).toBe('invisible');
  });

  it('tells ice from paralysis by the name: Atlas has one glyph for both', () => {
    expect(vfxOf({ name: 'Congelado', icon: 'frozen-body' })).toBe('frozen');
  });

  it('falls back to a glow in its colour', () => {
    expect(vfxOf({ name: 'Marked by Vex' })).toBe('aura');
  });
});

describe('a token’s conditions', () => {
  const defs = new Map([
    ['p', { id: 'p', name: 'Poisoned', color: '#00ff00', icon: 'poison' }],
    ['s', { id: 's', name: 'Petrified', color: 'red', icon: 'stoned-skull' }],
    ['e', { id: 'e', name: 'Exhaustion', color: '#777777', icon: 'tired-eye', valued: true }],
  ]);

  it('skips undefined ones, keeps values and repairs bad colours', () => {
    const live = liveConditions(['p', 'x', 'e', 's'], { e: 3 }, defs);
    expect(live.map((c) => c.name)).toEqual(['Poisoned', 'Exhaustion 3', 'Petrified']);
    expect(live.find((c) => c.id === 's')?.color).toBe('#808080');
    expect(live.find((c) => c.id === 'e')?.value).toBe(3);
  });

  it('shows the most telling one: stone over poison', () => {
    expect(byWeight(liveConditions(['p', 's'], {}, defs)).map((c) => c.id)).toEqual(['s', 'p']);
    expect(byWeight([])).toEqual([]);
  });
});

describe('D&D 5e as Atlas 0.21 defines it', () => {
  // The collection's own list (`settings.conditions` of collection.json), from Atlas's dnd5e preset.
  const FIVE_E: Array<[string, string, string]> = [
    ['Blinded', 'blindfold', 'blind'], ['Charmed', 'heart', 'charm'], ['Deafened', 'hearing-disabled', 'deaf'],
    ['Exhaustion', 'tired-eye', 'exhaust'], ['Frightened', 'terror', 'fear'], ['Grappled', 'grab', 'grapple'],
    ['Incapacitated', 'knockout', 'daze'], ['Invisible', 'invisible', 'invisible'], ['Paralyzed', 'frozen-body', 'paralyzed'],
    ['Petrified', 'stoned-skull', 'stone'], ['Poisoned', 'poison', 'poison'], ['Prone', 'foot-trip', 'prone'],
    ['Restrained', 'imprisoned', 'restrain'], ['Stunned', 'knocked-out-stars', 'stun'], ['Unconscious', 'sleepy', 'sleep'],
  ];
  it('gives each of the 15 conditions its own effect and Atlas’s glyph', () => {
    for (const [name, icon, vfx] of FIVE_E) {
      expect(vfxOf({ name, icon }), name).toBe(vfx);
      expect(isConditionIcon(icon), icon).toBe(true);
    }
    expect(new Set(FIVE_E.map(([, , vfx]) => vfx)).size).toBe(15);
  });
});

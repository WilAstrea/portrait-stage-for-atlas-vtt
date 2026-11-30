import { describe, expect, it } from 'vitest';
import { dominant, liveConditions, vfxOf } from '../src/stage/conditions';

describe('what a condition alludes to', () => {
  it('reads Atlas’s glyph first, shared by every system', () => {
    expect(vfxOf({ name: 'Paralyzed', icon: 'frozen-body' })).toBe('frozen');
    expect(vfxOf({ name: 'Paralizado', icon: 'frozen-body' })).toBe('frozen');
    expect(vfxOf({ name: 'Whatever', icon: 'stoned-skull' })).toBe('stone');
  });

  it('then its name, in English or Spanish, accents aside', () => {
    expect(vfxOf({ name: 'Envenenado' })).toBe('poison');
    expect(vfxOf({ name: 'Asustado' })).toBe('fear');
    expect(vfxOf({ name: 'Inconsciente' })).toBe('sleep');
    expect(vfxOf({ name: 'Hidden', icon: 'not-a-glyph' })).toBe('invisible');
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
    expect(dominant(liveConditions(['p', 's'], {}, defs))?.id).toBe('s');
    expect(dominant([])).toBeNull();
  });
});

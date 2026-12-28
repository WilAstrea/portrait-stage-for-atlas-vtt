import { describe, expect, it } from 'vitest';
import * as ops from '../src/stage/stageState';
import { placePortraits } from '../src/stage/layout';
import { DEFAULT_LOOK, EMPTY_STAGE, type LiveState, type StageState } from '../src/stage/types';

let counter = 0;
const makeId = (): string => `p${++counter}`;

function stageOf(count: number, layout: 'sides' | 'spread' = 'sides'): StageState {
  let state = EMPTY_STAGE;
  for (let i = 0; i < count; i++) state = ops.addPortrait(state, { path: `img/${i}.png`, name: `N${i}` }, undefined, layout, makeId).state;
  return state;
}

describe('adding portraits', () => {
  it('fills the sides from the outside in', () => {
    expect(stageOf(6).portraits.map((p) => p.slot)).toEqual([0, 5, 1, 4, 2, 3]);
  });

  it('makes room for a seventh, two places at a time, up to twelve', () => {
    const seven = stageOf(7);
    expect(seven.places).toBe(8);
    // Everyone keeps their side: the new places are in the middle.
    expect(seven.portraits.map((p) => p.slot)).toEqual([0, 7, 1, 6, 2, 5, 3]);
    const full = stageOf(12);
    expect(full.places).toBe(12);
    expect(new Set(full.portraits.map((p) => p.slot)).size).toBe(12);
    expect(ops.addPortrait(full, { path: 'x.png', name: 'x' }, undefined, 'sides', makeId).result).toBe('full');
    expect(ops.addPortrait(full, { path: 'img/0.png', name: 'x' }, undefined, 'sides', makeId).result).toBe('already');
  });

  it('gives places back only while everyone fits, each on their side', () => {
    const seven = stageOf(7);
    expect(ops.shrink(seven)).toBe(seven);
    const six = ops.shrink(ops.removePortrait(seven, seven.portraits[1]!.id));
    expect(six.places).toBe(6);
    expect(six.portraits.map((p) => p.slot).sort()).toEqual([0, 1, 2, 3, 4, 5]);
    expect(ops.shrink(six)).toBe(six);
    const two = ops.shrink(ops.grow(stageOf(2), 'sides'));
    expect(two.portraits.map((p) => p.slot)).toEqual([0, 5]);
  });

  it('keeps a crowded stage apart in the middle, and remembers its places in a scene', () => {
    const full = stageOf(12);
    const xs = [...placePortraits(full, DEFAULT_LOOK).values()].map((p) => p.centerPct).sort((a, b) => a - b);
    expect(Math.min(...xs.slice(1).map((x, i) => x - xs[i]!))).toBeGreaterThan(6);
    const read = ops.readScenes([{ id: 's', name: 'Asedio', places: 10, portraits: [{ path: 'a.png', slot: 9 }] }]);
    expect(read[0]).toMatchObject({ places: 10 });
    expect(ops.applyScene(EMPTY_STAGE, read[0]!.portraits, makeId, read[0]!.places).places).toBe(10);
  });

  it('takes remembered size and direction', () => {
    const { state } = ops.addPortrait(EMPTY_STAGE, { path: 'a.png', name: 'a' }, { scale: 70, flipped: true }, 'sides', makeId);
    expect(state.portraits[0]).toMatchObject({ scale: 70, flipped: true });
  });

  it('reuses the place a removed portrait left', () => {
    const state = stageOf(3);
    const right = state.portraits.find((p) => p.slot === 5)!;
    const after = ops.addPortrait(ops.removePortrait(state, right.id), { path: 'n.png', name: 'n' }, undefined, 'sides', makeId).state;
    expect(after.portraits.find((p) => p.path === 'n.png')!.slot).toBe(5);
  });
});

describe('spotlight', () => {
  it('moves to one portrait, or adds with additive', () => {
    const state = stageOf(3);
    const [a, b] = state.portraits;
    let s = ops.toggleSpotlight(state, a!.id, false);
    s = ops.toggleSpotlight(s, b!.id, false);
    expect(s.portraits.filter((p) => p.spotlight).map((p) => p.id)).toEqual([b!.id]);
    s = ops.toggleSpotlight(s, a!.id, true);
    expect(s.portraits.filter((p) => p.spotlight)).toHaveLength(2);
    s = ops.toggleSpotlight(s, a!.id, true);
    expect(s.portraits.filter((p) => p.spotlight).map((p) => p.id)).toEqual([b!.id]);
  });
});

describe('moving', () => {
  it('swaps with the neighbour and stays on stage', () => {
    const state = stageOf(2);
    const left = state.portraits.find((p) => p.slot === 0)!;
    const moved = ops.shift(state, left.id, -1);
    expect(moved).toBe(state);
    const swapped = ops.moveTo(state, left.id, 5);
    expect(swapped.portraits.map((p) => [p.path, p.slot])).toEqual([['img/0.png', 5], ['img/1.png', 0]]);
  });
});

describe('reading stored stages', () => {
  it('drops broken entries and duplicate places', () => {
    const read = ops.readStage({ portraits: [{ id: 'a', path: 'a.png', slot: 1 }, { id: 'b', path: 'b.png', slot: 1 }, { id: 'c', slot: 2 }, null], visible: false });
    expect(read).toEqual({ portraits: [{ id: 'a', path: 'a.png', name: 'a.png', slot: 1, flipped: false, scale: 100, spotlight: false, benched: false, offsetPct: 0, raisePct: 0, lit: true, assetId: null, source: null, notePath: null, statblockPath: null, showHp: true, ownConditions: {}, tokenId: null, hp: null, health: null, turn: false, conditions: [], light: null }], places: 6, visible: false, effects: { cinema: false, blur: false, weather: 'scene', light: false, turnPortrait: true }, showcase: null });
    expect(ops.readStage('nope')).toBeNull();
  });
});

describe('layout', () => {
  it('puts inner portraits in front and the spotlight before all', () => {
    let state = stageOf(6);
    const places = placePortraits(state, DEFAULT_LOOK);
    const bySlot = (slot: number) => places.get(state.portraits.find((p) => p.slot === slot)!.id)!;
    expect(bySlot(0).centerPct).toBe(10);
    expect(bySlot(5).centerPct).toBe(90);
    expect(bySlot(0).z).toBeGreaterThan(bySlot(1).z);
    expect(bySlot(1).z).toBeGreaterThan(bySlot(5).z);
    expect(bySlot(0).side).toBe('left');
    expect(bySlot(3).side).toBe('right');
    state = ops.toggleSpotlight(state, state.portraits.find((p) => p.slot === 0)!.id, false);
    const lit = placePortraits(state, DEFAULT_LOOK);
    expect(Math.max(...[...lit.values()].map((p) => p.z))).toBe(lit.get(state.portraits.find((p) => p.slot === 0)!.id)!.z);
  });

  it('spreads who is on stage evenly', () => {
    const state = stageOf(1, 'spread');
    expect(placePortraits(state, { ...DEFAULT_LOOK, layout: 'spread' }).values().next().value!.centerPct).toBe(50);
  });
});

describe('out of the scene', () => {
  it('takes the spotlight away, and the spotlight brings it back', () => {
    let state = stageOf(2);
    const [a] = state.portraits;
    state = ops.toggleSpotlight(state, a!.id, false);
    state = ops.toggleBench(state, a!.id);
    expect(state.portraits[0]).toMatchObject({ benched: true, spotlight: false });
    state = ops.toggleSpotlight(state, a!.id, false);
    expect(state.portraits[0]).toMatchObject({ benched: false, spotlight: true });
  });

  it('benches and returns everyone', () => {
    const out = ops.benchAll(ops.toggleSpotlight(stageOf(3), stageOf(3).portraits[0]!.id, false), true);
    expect(out.portraits.every((p) => p.benched && !p.spotlight)).toBe(true);
    expect(ops.benchAll(out, false).portraits.every((p) => !p.benched)).toBe(true);
  });
});

describe('protagonists', () => {
  it('stand on the left first', () => {
    let state = stageOf(1); // takes slot 0
    for (const n of ['a', 'b', 'c']) state = ops.addPortrait(state, { path: `${n}.png`, name: n, leftFirst: true }, undefined, 'sides', makeId).state;
    expect(state.portraits.map((p) => p.slot)).toEqual([0, 1, 2, 3]);
  });
});

describe('scenes', () => {
  it('keeps the showing of who stays, so they walk instead of entering again', () => {
    const state = stageOf(3);
    const keep = state.portraits[0]!;
    const scene = [{ ...ops.sceneOf(state)[0]!, slot: 4, benched: true }, { path: 'new.png', name: 'New', slot: 0, flipped: true, scale: 80, spotlight: false, benched: false, offsetPct: 0, raisePct: 0, lit: true, assetId: null, source: null, notePath: null, statblockPath: null, showHp: true }];
    const applied = ops.applyScene(state, scene, makeId);
    expect(applied.portraits).toHaveLength(2);
    expect(applied.portraits.find((p) => p.path === keep.path)).toMatchObject({ id: keep.id, slot: 4, benched: true });
    expect(applied.portraits.find((p) => p.path === 'new.png')!.id).not.toBe(keep.id);
  });

  it('reads stored scenes and drops broken ones', () => {
    const scenes = ops.readScenes([{ id: 's', name: 'Taberna', portraits: [{ path: 'a.png', name: 'A', slot: 2, benched: true }] }, { name: 'sin id' }, 4]);
    expect(scenes).toEqual([{ id: 's', name: 'Taberna', portraits: [{ path: 'a.png', name: 'A', slot: 2, flipped: false, scale: 100, spotlight: false, benched: true, offsetPct: 0, raisePct: 0, lit: true, assetId: null, source: null, notePath: null, statblockPath: null, showHp: true }] }]);
  });
});

describe('moving by hand', () => {
  it('raises and sinks too, and turns the old rain switch into weather', () => {
    let state = stageOf(1);
    const id = state.portraits[0]!.id;
    state = ops.setOffset(state, id, 5, -12.34);
    expect(state.portraits[0]).toMatchObject({ offsetPct: 5, raisePct: -12.3 });
    expect(ops.setOffset(state, id, 2).portraits[0]).toMatchObject({ offsetPct: 2, raisePct: -12.3 });
    expect(ops.readStage(JSON.parse(JSON.stringify(state)))?.portraits[0]?.raisePct).toBe(-12.3);
    expect(ops.readStage({ portraits: [], effects: { rain: true } })?.effects.weather).toBe('rain');
  });

  it('shifts the centre, is kept within bounds, and leaves the side alone', () => {
    let state = stageOf(1);
    const id = state.portraits[0]!.id;
    state = ops.setOffset(state, id, 73.456);
    expect(state.portraits[0]!.offsetPct).toBe(50);
    state = ops.setOffset(state, id, 3.04);
    const place = placePortraits(state, DEFAULT_LOOK).get(id)!;
    expect(place.centerPct).toBeCloseTo(13);
    expect(place.side).toBe('left');
  });

  it('keeps place 1 in front of the spotlight when the look says so', () => {
    let state = stageOf(2);
    const right = state.portraits.find((p) => p.slot === 5)!;
    state = ops.toggleSpotlight(state, right.id, false);
    const places = placePortraits(state, { ...DEFAULT_LOOK, spotlightFront: false });
    const left = state.portraits.find((p) => p.slot === 0)!;
    expect(places.get(left.id)!.z).toBeGreaterThan(places.get(right.id)!.z);
  });
});

describe('the fight', () => {
  it('gives the turn holders the spotlight and brings them back into the scene', () => {
    let state = stageOf(3);
    const [a, b, c] = state.portraits;
    state = ops.toggleBench(ops.toggleSpotlight(state, c!.id, false), b!.id);
    state = ops.turnSpotlight(state, new Set([b!.id]));
    expect(state.portraits.map((p) => [p.spotlight, p.benched])).toEqual([[false, false], [true, false], [false, false]]);
    expect(a).toBeDefined();
  });

  it('only changes the stage when the map tells something new', () => {
    const state = stageOf(2);
    const id = state.portraits[0]!.id;
    const poisoned = { id: 'poisoned', name: 'Poisoned', color: '#22aa22', icon: 'poison' as const, vfx: 'poison' as const };
    const live = (): Map<string, LiveState> => new Map([[id, { tokenId: 't1', hp: { current: 30, max: 50, temp: 0 }, health: { current: 30, max: 50, temp: 0 }, turn: true, conditions: [poisoned], light: null }]]);
    const once = ops.setLive(state, live());
    expect(once.portraits[0]).toMatchObject({ tokenId: 't1', hp: { current: 30, max: 50, temp: 0 }, turn: true, conditions: [poisoned] });
    expect(ops.setLive(once, live())).toBe(once);
    for (const field of ['hp', 'tokenId', 'conditions', 'turn']) expect(ops.sceneOf(once)[0]).not.toHaveProperty(field);
  });

  it('keeps the turn portrait until the turn or what it shows changes', () => {
    const state = stageOf(1);
    const figure = { tokenId: 't1', path: 'kakapo.png', name: 'Kakapo', flipped: false, hp: { current: 9, max: 12, temp: 0 }, showHp: true, conditions: [], light: null };
    const shown = ops.setShowcase(state, { key: 'r1:t1', figures: [figure] });
    expect(shown.showcase?.figures[0]?.name).toBe('Kakapo');
    expect(ops.setShowcase(shown, { key: 'r1:t1', figures: [{ ...figure }] })).toBe(shown);
    expect(ops.setShowcase(shown, { key: 'r1:t1', figures: [{ ...figure, hp: { current: 4, max: 12, temp: 0 } }] })).not.toBe(shown);
    expect(ops.readStage(JSON.parse(JSON.stringify(shown)))?.showcase).toBeNull();
  });

  it('ties a portrait to its note and keeps it in saved scenes', () => {
    const state = stageOf(1);
    const id = state.portraits[0]!.id;
    const tied = ops.setNote(state, id, 'Personajes/Kaelen.md');
    expect(ops.sceneOf(tied)[0]?.notePath).toBe('Personajes/Kaelen.md');
    expect(ops.readStage(JSON.parse(JSON.stringify(tied)))?.portraits[0]?.notePath).toBe('Personajes/Kaelen.md');
  });
});

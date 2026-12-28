import { describe, expect, it } from 'vitest';
import { AtlasMapLink } from '../src/atlas/AtlasMapLink';
import type { ConditionCatalog } from '../src/atlas/conditionCatalog';
import type { ConditionDefinition } from '../src/stage/conditions';
import { changeCondition } from '../src/ui/conditionChange';
import type { Pulse } from '../src/stage/effects';
import { readStage } from '../src/stage/stageState';
import { StageStore } from '../src/stage/StageStore';

type State = Record<string, unknown>;

function fakeAtlas(initial: State) {
  let state: State = initial;
  const listeners = new Set<(s: unknown) => void>();
  const calls: unknown[][] = [];
  const set = (next: State): void => {
    state = { ...state, ...next };
    listeners.forEach((l) => l(state));
  };
  const tokensOf = (): Record<string, Record<string, unknown>> => (state.objects as { tokens: Record<string, Record<string, unknown>> }).tokens;
  const actions = {
    updateTokens: (entries: Array<{ id: string; changes: Record<string, unknown> }>) => {
      calls.push(['updateTokens', entries]);
      const tokens = { ...tokensOf() };
      for (const { id, changes } of entries) tokens[id] = { ...tokens[id], ...changes };
      set({ objects: { tokens } });
    },
    setTokensCondition: (ids: string[], condition: string, on: boolean) => {
      calls.push(['setTokensCondition', ids, condition, on]);
      const tokens = { ...tokensOf() };
      for (const id of ids) {
        const had = (tokens[id]?.conditions as string[] | undefined) ?? [];
        tokens[id] = { ...tokens[id], conditions: on ? [...had, condition] : had.filter((c) => c !== condition) };
      }
      set({ objects: { tokens } });
    },
  };
  const atlasStore = {
    getState: () => ({ ...state, ...actions }),
    subscribe: (l: (s: unknown) => void) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
  const leaf = { view: { getViewType: () => 'atlas-vtt', atlasStore } };
  const app = { workspace: { getLeavesOfType: () => [leaf], getMostRecentLeaf: () => leaf } };
  return { app: app as never, set, calls };
}

const DEFINITIONS: ConditionDefinition[] = [
  { id: 'poisoned', name: 'Poisoned', color: '#4caf50', icon: 'poison' },
  { id: 'frightened', name: 'Frightened', color: '#9c27b0', icon: 'terror', valued: true },
];
let RESOURCES: unknown[] = [];
const catalog = {
  byId: () => new Map(DEFINITIONS.map((d) => [d.id, d])),
  forMap: () => DEFINITIONS,
  resourcesForMap: () => RESOURCES,
  onChange: () => () => undefined,
} as unknown as ConditionCatalog;

const baseTokens = {
  t1: { id: 't1', imagePath: 'atlas-vtt/c/tokens/kaelen.webp', assetId: 'a-kaelen', name: 'Kaelen', notePath: 'PJ/Kaelen.md', side: 'players', resources: { hp: { current: 50, max: 50 } } },
  t2: { id: 't2', imagePath: 'atlas-vtt/c/tokens/brisa.webp', name: 'Brisa', resources: { hp: { current: 12, max: 30 } } },
  t3: { id: 't3', imagePath: 'atlas-vtt/c/tokens/goblin.webp', name: 'Goblin', side: 'enemies', resources: { hp: { current: 7, max: 7 } } },
};
const fight = (active: string | null, round = 1) => ({
  isActive: active !== null,
  round,
  entries: Object.keys(baseTokens).map((id) => ({ tokenId: id, isActive: id === active })),
});

function setup(options: { bringsIn?: boolean; who?: 'all' | 'players' } = {}) {
  RESOURCES = [];
  const atlas = fakeAtlas({ mapPath: 'atlas-vtt/collections/c/scenes/m.json', objects: { tokens: baseTokens }, initiative: fight(null) });
  const store = new StageStore(null, {}, () => 'sides', () => undefined);
  // Kaelen is found by its note alone: another picture, another name.
  store.add({ path: 'Assets/Kaelen full.png', name: 'Kaelen el Bravo', notePath: 'PJ/Kaelen.md' });
  store.add({ path: 'Assets/Brisa.png', name: 'Brisa' });
  const pulses: Pulse[] = [];
  store.onPulse((p) => pulses.push(p));
  const link = new AtlasMapLink(atlas.app, store, catalog, {
    turnSpotlight: () => true,
    bringsIn: () => options.bringsIn ?? false,
    showcaseWho: () => options.who ?? 'all',
    protagonistTag: () => 'Protagonista',
    portraitOf: (t) => ({ path: t.imagePath ?? '', name: t.name ?? '', assetId: t.assetId ?? null, source: t.imagePath ?? null }),
    artOf: (t) => (t.id === 't3' ? 'Assets/Goblin.png' : null),
    tokensOfNote: (path) => (path === 'PJ/Umbra.md' ? ['a-umbra-old', 'a-umbra'] : []),
    showsPicture: () => false,
  });
  link.sync();
  const byName = (n: string) => store.get().portraits.find((p) => p.name.startsWith(n))!;
  return { atlas, store, link, byName, pulses };
}

describe('the map players are shown', () => {
  it('ties each portrait to its token, by the character note first', () => {
    const { byName } = setup();
    expect(byName('Kaelen').tokenId).toBe('t1');
    expect(byName('Brisa').tokenId).toBe('t2');
  });

  it('carries the token conditions, in the system’s colours and with their effects', () => {
    const { atlas, byName } = setup();
    atlas.set({ objects: { tokens: { ...baseTokens, t1: { ...baseTokens.t1, conditions: ['poisoned', 'frightened', 'unknown'], conditionValues: { frightened: 2 } } } } });
    expect(byName('Kaelen').conditions.map((c) => [c.name, c.vfx, c.icon])).toEqual([
      ['Poisoned', 'poison', 'poison'],
      ['Frightened 2', 'fear', 'terror'],
    ]);
  });

  it('writes conditions and health through Atlas’s own actions, kept within 0 and the maximum', () => {
    const { atlas, link, byName } = setup();
    expect(link.setCondition('t2', 'poisoned', true)).toBe(true);
    expect(byName('Brisa').conditions.map((c) => c.id)).toEqual(['poisoned']);
    atlas.set({ initiative: fight('t1') });
    expect(link.changeHp('t2', -20)).toBe(true);
    expect(link.changeHp('t1', 10)).toBe(true);
    expect(byName('Brisa').hp).toEqual({ current: 0, max: 30, temp: 0 });
    expect(byName('Kaelen').hp).toEqual({ current: 50, max: 50, temp: 0 });
    expect(atlas.calls.map((c) => c[0])).toEqual(['setTokensCondition', 'updateTokens', 'updateTokens']);
  });

  it('plays a blow or healing on tokens the stage shows, not on its first reading', () => {
    const { atlas, link, pulses } = setup();
    atlas.set({ initiative: fight('t1') });
    expect(pulses).toEqual([]);
    link.changeHp('t2', -5);
    link.changeHp('t2', 3);
    expect(pulses).toEqual([{ kind: 'hit', tokenId: 't2', amount: -5 }, { kind: 'hit', tokenId: 't2', amount: 3 }]);
  });

  it('takes damage from temporary hit points first, as Combat+ does', () => {
    const { atlas, link, byName, pulses } = setup();
    atlas.set({ objects: { tokens: { ...baseTokens, t2: { ...baseTokens.t2, resources: { hp: { current: 12, max: 30 }, 'temp-hp': { current: 5, max: 5 } } } } } });
    atlas.set({ initiative: fight('t1') });
    pulses.length = 0;
    link.changeHp('t2', -8);
    expect(byName('Brisa').hp).toEqual({ current: 9, max: 30, temp: 0 });
    expect(pulses).toEqual([{ kind: 'hit', tokenId: 't2', amount: -8 }]);
  });

  it('counts health that fills with damage (Daggerheart) the other way', () => {
    const { atlas, link, byName, pulses } = setup();
    RESOURCES = [{ key: 'hp', name: 'HP', field: 'hp', direction: 'fills' }];
    atlas.set({ objects: { tokens: { ...baseTokens, t2: { ...baseTokens.t2, resources: { hp: { current: 1, max: 6 } } } } } });
    atlas.set({ initiative: fight('t1') });
    expect(byName('Brisa').hp).toEqual({ current: 5, max: 6, temp: 0 });
    pulses.length = 0;
    link.changeHp('t2', -2);
    expect(byName('Brisa').hp).toEqual({ current: 3, max: 6, temp: 0 });
    expect(pulses).toEqual([{ kind: 'hit', tokenId: 't2', amount: -2 }]);
    expect(atlas.calls.at(-1)?.[1]).toEqual([{ id: 't2', changes: { resources: { hp: { current: 3, max: 6 } } } }]);
  });

  it('lists combatants with no token on the map, without health, and ignores them for the turn', () => {
    const { atlas, link, store } = setup();
    atlas.set({ initiative: { isActive: true, round: 1, entries: [{ name: 'Ari', isActive: true }, { tokenId: 't1', isActive: false }] } });
    expect(link.combatants().map((c) => [c.name, c.tokenId, c.hp, c.turn])).toEqual([['Ari', null, null, true], ['Kaelen', 't1', { current: 50, max: 50, temp: 0 }, false]]);
    expect(store.get().showcase).toBeNull();
    expect(store.get().portraits.some((p) => p.spotlight)).toBe(false);
  });

  it('lists the fight’s combatants in turn order', () => {
    const { atlas, link } = setup();
    expect(link.combatants()).toEqual([]);
    atlas.set({ initiative: fight('t3') });
    expect(link.combatants().map((c) => [c.name, c.turn])).toEqual([['Kaelen', false], ['Brisa', false], ['Goblin', true]]);
  });
});

describe('the turn portrait', () => {
  it('shows whoever holds the turn, with the portrait’s art when on stage and the note’s otherwise', () => {
    const { atlas, store } = setup();
    atlas.set({ initiative: fight('t1') });
    expect(store.get().showcase?.figures.map((f) => [f.name, f.path])).toEqual([['Kaelen el Bravo', 'Assets/Kaelen full.png']]);
    atlas.set({ initiative: fight('t3') });
    expect(store.get().showcase?.figures.map((f) => f.path)).toEqual(['Assets/Goblin.png']);
  });

  it('shows nobody without art, outside a fight, or when switched off', () => {
    const { atlas, store } = setup();
    atlas.set({ initiative: fight('t2') });
    expect(store.get().showcase?.figures[0]?.name).toBe('Brisa');
    store.setEffect('turnPortrait', false);
    expect(store.get().showcase).toBeNull();
    store.setEffect('turnPortrait', true);
    atlas.set({ initiative: fight(null) });
    expect(store.get().showcase).toBeNull();
  });

  it('keeps to the players’ side when asked', () => {
    const { atlas, store } = setup({ who: 'players' });
    atlas.set({ initiative: fight('t3') });
    expect(store.get().showcase).toBeNull();
    atlas.set({ initiative: fight('t1') });
    expect(store.get().showcase?.figures).toHaveLength(1);
  });
});

describe('following Atlas initiative', () => {
  it('moves the spotlight with the turn and clears it when the fight ends', () => {
    const { atlas, store, byName } = setup();
    atlas.set({ initiative: fight('t1') });
    expect([byName('Kaelen').spotlight, byName('Brisa').spotlight]).toEqual([true, false]);
    atlas.set({ initiative: fight('t3') });
    expect(store.get().portraits.some((p) => p.spotlight)).toBe(false);
    atlas.set({ initiative: fight('t2', 2) });
    atlas.set({ initiative: fight(null) });
    expect(store.get().portraits.some((p) => p.spotlight)).toBe(false);
  });

  it('brings in a turn holder not on stage, when asked', () => {
    const { atlas, byName } = setup({ bringsIn: true });
    atlas.set({ initiative: fight('t3') });
    expect(byName('Goblin')).toMatchObject({ spotlight: true, tokenId: 't3' });
  });
});

describe('Atlas 0.21 player characters', () => {
  it('shows a portrait whose token is off the map with the health its campaign keeps', () => {
    const { atlas, store } = setup();
    store.add({ path: 'Assets/Umbra.png', name: 'Umbra', assetId: 'a-umbra' });
    const umbra = () => store.get().portraits.find((p) => p.name === 'Umbra')!;
    atlas.set({
      partyValues: { [JSON.stringify(['camp', 'a-umbra', 'hp'])]: { current: 9, max: 33 }, [JSON.stringify(['camp', 'other', 'hp'])]: { current: 1, max: 2 } },
      initiative: fight('t1'),
    });
    expect(umbra()).toMatchObject({ tokenId: null, hp: { current: 9, max: 33, temp: 0 } });
  });

  it('finds that health by the character’s note when the portrait came from no library token', () => {
    const { atlas, store } = setup();
    store.add({ path: 'Assets/Umbra.png', name: 'Umbra', notePath: 'PJ/Umbra.md' });
    atlas.set({ partyValues: { [JSON.stringify(['camp', 'a-umbra', 'hp'])]: { current: 9, max: 33 } } });
    expect(store.get().portraits.find((p) => p.name === 'Umbra')).toMatchObject({ tokenId: null, hp: null, health: { current: 9, max: 33, temp: 0 } });
  });

  it('tells the health out of a fight for the panel, and only in one for the stage', () => {
    const { atlas, byName } = setup();
    expect(byName('Kaelen')).toMatchObject({ hp: null, health: { current: 50, max: 50 } });
    atlas.set({ initiative: fight('t1') });
    expect(byName('Kaelen')).toMatchObject({ hp: { current: 50 }, health: { current: 50 } });
    atlas.set({ initiative: fight(null), objects: { tokens: { ...baseTokens, t1: { ...baseTokens.t1, resources: { hp: { current: 41, max: 50 } } } } } });
    expect(byName('Kaelen')).toMatchObject({ hp: null, health: { current: 41, max: 50 } });
  });

  it('steps a valued condition with Atlas’s own action', () => {
    const { atlas, link } = setup();
    const calls: unknown[] = [];
    const state = (atlas.app as unknown as { workspace: { getMostRecentLeaf(): { view: { atlasStore: { getState(): Record<string, unknown> } } } } }).workspace.getMostRecentLeaf().view.atlasStore;
    const original = state.getState;
    state.getState = () => ({ ...original(), setTokensConditionValue: (...args: unknown[]) => calls.push(args) });
    expect(link.setConditionValue('t1', 'frightened', 2)).toBe(true);
    expect(calls).toEqual([[['t1'], 'frightened', 2]]);
  });
});

describe('conditions without a token on the map', () => {
  const writer = (link: AtlasMapLink) => ({
    setCondition: (token: string, id: string, on: boolean) => void link.setCondition(token, id, on),
    setConditionValue: (token: string, id: string, value: number) => void link.setConditionValue(token, id, value),
  });
  const withUmbra = () => {
    const all = setup();
    all.store.add({ path: 'Assets/Umbra.png', name: 'Umbra', assetId: 'a-umbra' });
    const change = (name: string, id: string, level: number | null | undefined) => changeCondition(all.byName(name), id, level, all.store, writer(all.link));
    return { ...all, change };
  };

  it('stay on the portrait, with their level, and Atlas is not written to', () => {
    const { atlas, byName, change } = withUmbra();
    change('Umbra', 'poisoned', undefined);
    change('Umbra', 'frightened', undefined);
    change('Umbra', 'frightened', 2);
    expect(byName('Umbra').tokenId).toBeNull();
    expect(byName('Umbra').conditions.map((c) => [c.name, c.vfx])).toEqual([['Poisoned', 'poison'], ['Frightened 2', 'fear']]);
    change('Umbra', 'poisoned', null);
    expect(byName('Umbra').conditions.map((c) => c.id)).toEqual(['frightened']);
    expect(byName('Kaelen').conditions).toEqual([]);
    expect(atlas.calls).toEqual([]);
  });

  it('are saved with the stage, not with scenes, and survive loading one', () => {
    const { store, byName, change } = withUmbra();
    change('Umbra', 'frightened', 3);
    const saved = JSON.parse(JSON.stringify(store.get())) as { portraits: Array<{ name: string }> };
    expect(readStage(saved)?.portraits.find((p) => p.name === 'Umbra')?.ownConditions).toEqual({ frightened: 3 });
    const scene = store.scene();
    expect(scene.every((p) => !('ownConditions' in p))).toBe(true);
    store.applyScene(scene);
    expect(byName('Umbra').conditions.map((c) => c.name)).toEqual(['Frightened 3']);
  });

  it('show beside the token’s once it is on the map, and come off with one press', () => {
    const { atlas, byName, change } = withUmbra();
    change('Umbra', 'poisoned', undefined);
    atlas.set({ objects: { tokens: { ...baseTokens, t4: { id: 't4', name: 'Umbra', assetId: 'a-umbra', conditions: ['frightened', 'poisoned'] } } } });
    expect(byName('Umbra')).toMatchObject({ tokenId: 't4' });
    expect(byName('Umbra').conditions.map((c) => c.id)).toEqual(['frightened', 'poisoned']);
    change('Umbra', 'poisoned', null);
    expect(byName('Umbra').conditions.map((c) => c.id)).toEqual(['frightened']);
    expect(byName('Umbra').ownConditions).toEqual({});
  });
});

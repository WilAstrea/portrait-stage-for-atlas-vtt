import { describe, expect, it } from 'vitest';
import { InitiativeLink } from '../src/atlas/InitiativeLink';
import { StageStore } from '../src/stage/StageStore';

function fakeAtlas(initial: Record<string, unknown>) {
  let state = initial;
  const listeners = new Set<(s: unknown) => void>();
  const atlasStore = {
    getState: () => state,
    subscribe: (l: (s: unknown) => void) => { listeners.add(l); return () => listeners.delete(l); },
  };
  const leaf = { view: { getViewType: () => 'atlas-vtt', atlasStore } };
  const app = { workspace: { getLeavesOfType: () => [leaf], getMostRecentLeaf: () => leaf } };
  const set = (next: Record<string, unknown>): void => { state = { ...state, ...next }; listeners.forEach((l) => l(state)); };
  return { app: app as never, set };
}

const tokens = {
  t1: { id: 't1', imagePath: 'atlas-vtt/c/tokens/kaelen.webp', assetId: 'a-kaelen', name: 'Kaelen', resources: { hp: { current: 50, max: 50 } } },
  t2: { id: 't2', imagePath: 'atlas-vtt/c/tokens/brisa.webp', name: 'Brisa', resources: { hp: { current: 12, max: 30 } } },
  t3: { id: 't3', imagePath: 'atlas-vtt/c/tokens/goblin.webp', name: 'Goblin', resources: { hp: { current: 7, max: 7 } } },
};
const fight = (active: string | null, round = 1) => ({
  isActive: active !== null,
  round,
  entries: Object.keys(tokens).map((id) => ({ tokenId: id, isActive: id === active })),
});

function setup(bringsIn = false) {
  const atlas = fakeAtlas({ mapPath: 'm.atlasmap', objects: { tokens }, initiative: fight(null) });
  const store = new StageStore(null, {}, () => 'sides', () => undefined);
  store.add({ path: 'Assets/Kaelen.png', name: 'Kaelen', assetId: 'a-kaelen', source: 'atlas-vtt/c/tokens/kaelen.webp' });
  store.add({ path: 'Assets/Brisa.png', name: 'Brisa' });
  const link = new InitiativeLink(atlas.app, store, {
    enabled: () => true,
    bringsIn: () => bringsIn,
    portraitOf: (t) => ({ path: t.imagePath, name: t.name, assetId: t.assetId, source: t.imagePath }),
    showsPicture: () => false,
  });
  link.sync();
  const byName = (n: string) => store.get().portraits.find((p) => p.name === n)!;
  return { atlas, store, byName };
}

describe('following Atlas initiative', () => {
  it('gives the turn holder the spotlight and their health, live', () => {
    const { atlas, byName } = setup();
    atlas.set({ initiative: fight('t1') });
    expect(byName('Kaelen')).toMatchObject({ spotlight: true, turn: true, hp: { current: 50, max: 50 } });
    expect(byName('Brisa')).toMatchObject({ spotlight: false, turn: false, hp: { current: 12, max: 30 } });
    atlas.set({ objects: { tokens: { ...tokens, t1: { ...tokens.t1, resources: { hp: { current: 41, max: 50 } } } } } });
    expect(byName('Kaelen').hp).toEqual({ current: 41, max: 50 });
    atlas.set({ initiative: fight('t2') });
    expect([byName('Kaelen').spotlight, byName('Brisa').spotlight]).toEqual([false, true]);
  });

  it('leaves nobody in the spotlight on the turn of someone not on stage, and clears it when the fight ends', () => {
    const { atlas, store } = setup();
    atlas.set({ initiative: fight('t1') });
    atlas.set({ initiative: fight('t3') });
    expect(store.get().portraits.some((p) => p.spotlight)).toBe(false);
    atlas.set({ initiative: fight('t1', 2) });
    atlas.set({ initiative: fight(null) });
    expect(store.get().portraits.some((p) => p.spotlight || p.turn || p.hp)).toBe(false);
  });

  it('brings the turn holder on stage when asked to', () => {
    const { atlas, store } = setup(true);
    atlas.set({ initiative: fight('t3') });
    const goblin = store.get().portraits.find((p) => p.name === 'Goblin');
    expect(goblin).toMatchObject({ spotlight: true, turn: true, hp: { current: 7, max: 7 } });
  });
});

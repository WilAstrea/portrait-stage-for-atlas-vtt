import { describe, expect, it } from 'vitest';
import type { AtlasEntry, AtlasMapStore, NewEntry } from '../src/atlas/atlasMap';
import type { ConditionCatalog } from '../src/atlas/conditionCatalog';
import { PortraitMatcher } from '../src/atlas/fighters';
import { InitiativeDesk } from '../src/atlas/InitiativeDesk';
import { modifierOf, readRules, type InitiativeRules, type PartyMember } from '../src/atlas/initiativeRules';
import { Statblocks } from '../src/atlas/Statblocks';
import { StageStore } from '../src/stage/StageStore';
import { TFile } from './obsidianStub';

const FIVE_E = readRules({ systemPresetId: 'builtin:dnd5e' });

/** A tracker that keeps entries and rolls a flat 10, the players left out, as Atlas's does. */
function setup(options: { rules?: InitiativeRules; party?: PartyMember[]; entries?: AtlasEntry[] } = {}) {
  const calls: unknown[][] = [];
  let entries: AtlasEntry[] = options.entries ?? [];
  let active = false;
  const patch = (id: string, changes: Partial<AtlasEntry>): void => {
    entries = entries.map((e) => {
      if (e.id !== id) return e;
      const { awaitingInitiative, ...rest } = { ...e, ...changes };
      return changes.initiative === undefined && awaitingInitiative ? { ...rest, awaitingInitiative } : rest;
    });
  };
  const tokens = {
    t1: { id: 't1', name: 'Goblin', imagePath: 'atlas-vtt/goblin.webp', statblockPath: 'Bestiario/Goblin.md' },
    t2: { id: 't2', name: 'Bystander', imagePath: 'atlas-vtt/other.webp' },
  };
  const store = {
    getState: () => ({
      mapPath: 'm.json', mapLoaded: true, objects: { tokens }, initiative: { isActive: active, round: active ? 1 : 0, entries },
      addToInitiative: (entry: NewEntry) => {
        const id = `e${entries.length + 1}`;
        entries = [...entries, { ...entry, id }];
        return id;
      },
      updateInitiativeEntry: patch,
      rollAllInitiative: (roll: string, modifiers: ReadonlyMap<string, number>) => {
        calls.push(['roll', roll, [...modifiers]]);
        for (const e of entries) if (e.partyMemberId === undefined) patch(e.id ?? '', { initiative: 10 + (modifiers.get(e.id ?? '') ?? 0) });
      },
      startCombat: (rules: InitiativeRules) => {
        calls.push(['start', rules.mode]);
        active = true;
      },
    }),
  } as unknown as AtlasMapStore;
  const stage = new StageStore(null, {}, () => 'sides', () => undefined);
  const matcher = new PortraitMatcher({ tokensOfNote: () => [], showsPicture: () => false, noteOfName: (name) => (name.includes('Umbra') ? 'PJ/Umbra.md' : null) });
  const catalog = { initiativeForMap: () => options.rules ?? FIVE_E, partyForMap: () => options.party ?? [] } as unknown as ConditionCatalog;
  const note = new TFile('Bestiario/Goblin.md');
  const app = { vault: { getAbstractFileByPath: () => note, cachedRead: () => Promise.resolve('') }, metadataCache: { getFileCache: () => ({ frontmatter: { stats: [8, 14, 10, 10, 8, 8] } }) } };
  Object.assign(globalThis, { window: globalThis });
  return { desk: new InitiativeDesk(stage, catalog, matcher, { statblockOf: (p) => p.statblockPath, statblock: (path) => new Statblocks(app as never).fields(path) }, () => store), stage, calls, entries: () => entries };
}

describe('launching the initiative from the panel', () => {
  it('puts who is on stage in the tracker, rolls for the enemies and waits for the players', () => {
    const { desk, stage, calls, entries } = setup();
    stage.add({ path: 'Assets/Tabaxi_Umbra_fullbody.png', name: 'Tabaxi_Umbra_fullbody' });
    stage.bringIn([{ path: 'atlas-vtt/goblin.webp', name: 'Goblin', side: 'right' }]);
    expect(desk.launch()).toBe('waiting');
    expect(entries().map((e) => [e.name, e.tokenId, e.partyMemberId !== undefined])).toEqual([['Umbra', undefined, true], ['Goblin', 't1', false]]);
    // DEX 14 adds 2.
    expect(calls).toEqual([['roll', '1d20', [['e2', 2]]]]);
    expect(desk.waiting()).toEqual([{ id: 'e1', name: 'Umbra', initiative: null }, { id: 'e2', name: 'Goblin', initiative: 12 }]);
    desk.set('e1', 17);
    // Every number is in, and the fight is still to start with them.
    expect(desk.prepared()).toBe(true);
    expect(desk.start()).toBe('started');
    expect(desk.running()).toBe(true);
    expect(desk.prepared()).toBe(false);
  });

  it('rolls for a portrait with no token by the statblock linked to it', () => {
    const { desk, stage, calls, entries } = setup();
    for (const name of ['A', 'B', 'C', 'Ogro']) stage.add({ path: `Assets/${name}.png`, name });
    stage.setVisible(true);
    const ogre = stage.get().portraits.find((p) => p.slot >= 3);
    stage.setStatblock(ogre?.id ?? '', 'Bestiario/Goblin.md');
    desk.launch();
    const entry = entries().find((e) => e.name === ogre?.name);
    expect(entry).toMatchObject({ statblockPath: 'Bestiario/Goblin.md', initiative: 12 });
    expect(calls).toContainEqual(['roll', '1d20', [[entry?.id, 2]]]);
  });

  it('starts at once with nobody to wait for, and never lists anyone twice', () => {
    const { desk, stage, calls, entries } = setup({ entries: [{ id: 'x', tokenId: 't1', name: 'Goblin' }] });
    stage.add({ path: 'atlas-vtt/goblin.webp', name: 'Goblin' });
    expect(desk.launch()).toBe('started');
    expect(entries()).toHaveLength(1);
    expect(calls.at(-1)).toEqual(['start', 'turn-order']);
  });

  it('knows the party of the collection, asks its players anew and leaves out who is out of the scene', () => {
    const { desk, stage, entries } = setup({ party: [{ id: 'p1', name: 'Umbra' }], entries: [{ id: 'k', partyMemberId: 'p2', name: 'Kaelen', initiative: 15 }] });
    stage.add({ path: 'Assets/Umbra.png', name: 'Umbra 12' });
    stage.add({ path: 'Assets/Brisa.png', name: 'Brisa' });
    stage.bench([stage.get().portraits.find((p) => p.name === 'Brisa')?.id ?? ''], true);
    expect(desk.launch()).toBe('waiting');
    expect(entries().map((e) => e.partyMemberId)).toEqual(['p2', 'p1']);
    expect(desk.waiting().map((e) => e.initiative)).toEqual([null, null]);
  });

  it('rolls nothing by sides, and says why no fight starts', () => {
    const sides = setup({ rules: readRules({ systemPresetId: 'builtin:cairn' }), entries: [{ id: 'x', tokenId: 't1' }] });
    expect(sides.desk.launch()).toBe('started');
    expect(sides.calls).toEqual([['start', 'sides']]);
    expect(setup().desk.launch()).toBe('nobody');
    const cards = setup({ rules: readRules({ initiative: { mode: 'cards', roll: '1d20', firstSide: 'players', deck: 2 } }), entries: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] });
    expect(cards.desk.launch()).toBe('few-cards');
  });
});

describe('what a statblock adds to the roll', () => {
  it('is read as statblocks write it', () => {
    expect(modifierOf({ Initiative: '+3 (13)' }, FIVE_E)).toBe(3);
    expect(modifierOf({ initiative: '−1' }, FIVE_E)).toBe(-1);
    expect(modifierOf({ stats: [10, '16 (+3)'] }, FIVE_E)).toBe(3);
    expect(modifierOf({ stats: [10, 7] }, FIVE_E)).toBe(-2);
    expect(modifierOf({ modifier: 4, stats: [10, 10] }, FIVE_E)).toBe(4);
    expect(modifierOf({}, FIVE_E)).toBeNull();
  });
});

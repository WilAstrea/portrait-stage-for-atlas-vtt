import { describe, expect, it, vi } from 'vitest';
import { startingHealth, startingResources } from '../src/atlas/statblockHealth';
import { Statblocks } from '../src/atlas/Statblocks';
import { TFile } from './obsidianStub';

type Note = { frontmatter?: Record<string, unknown>; text?: string };

function vault(notes: Record<string, Note>, bestiary: Array<Record<string, unknown>> = []): Statblocks {
  const files = new Map(Object.keys(notes).map((path) => [path, new TFile(path)]));
  const app = {
    vault: {
      getAbstractFileByPath: (path: string) => files.get(path) ?? null,
      getMarkdownFiles: () => [...files.values()],
      cachedRead: (file: TFile) => Promise.resolve(notes[file.path]?.text ?? ''),
    },
    metadataCache: { getFileCache: ({ path }: TFile) => ({ frontmatter: notes[path]?.frontmatter, sections: notes[path]?.text ? [{ type: 'code' }] : [] }) },
  };
  const FantasyStatblocks = { getCreatureFromBestiary: (name: string) => bestiary.find((c) => c.name === name) ?? null, getBestiaryCreatures: () => bestiary };
  Object.assign(globalThis, { window: { FantasyStatblocks } });
  return new Statblocks(app as never);
}

describe('statblock notes', () => {
  it('are read from their properties, their block and the bestiary', async () => {
    const goblin = { name: 'Goblin', hp: 7, stats: [8, 14] };
    const statblocks = vault({
      'B/Troll.md': { frontmatter: { statblock: true, name: 'Troll', hp: 84 } },
      'B/Jefe.md': { text: 'Un goblin\n```statblock\nmonster: Goblin\nhp: 21\n```\n' },
      'Notas/Diario.md': { text: '```js\n1\n```' },
    }, [goblin]);
    const read = vi.fn();
    statblocks.onRead(read);
    expect(statblocks.known().map((s) => s.name)).toEqual(['Troll']);
    expect(statblocks.fields('B/Troll.md').hp).toBe(84);
    statblocks.fields('B/Jefe.md');
    await statblocks.loadAll();
    expect(read).toHaveBeenCalled();
    // The block's own fields over the creature it names.
    expect(statblocks.fields('B/Jefe.md')).toMatchObject({ hp: 21, stats: [8, 14] });
    expect(statblocks.known().map((s) => s.name)).toEqual(['Jefe', 'Troll']);
    expect([statblocks.isStatblock('B/Jefe.md'), statblocks.isStatblock('Notas/Diario.md')]).toEqual([true, false]);
  });
});

describe('the health a statblock gives', () => {
  it('is read as statblocks write it', () => {
    const max = (hp: unknown): number | undefined => startingHealth({ hp }, [])?.max;
    expect([max(45), max('45 (6d10+12)'), max('45'), max({ current: 3, max: 9 })]).toEqual([45, 45, 45, 9]);
    expect(startingHealth({ hp: '12/27' }, [])).toEqual({ current: 12, max: 27, temp: 0 });
    expect([max('6d10'), max(undefined), max(0)]).toEqual([undefined, undefined, undefined]);
    expect(startingHealth({ 'Hit Points': 30 }, [])?.max).toBe(30);
  });

  it('follows the collection’s resources, marks that fill included', () => {
    const definitions = [{ key: 'hp', name: 'HP', field: 'hp', direction: 'fills' }, { key: 'stress', name: 'Stress', field: 'max_stress', direction: 'fills' }];
    expect(startingResources({ hp: 5, 'Max Stress': 3 }, definitions)).toEqual({ hp: { current: 0, max: 5 }, stress: { current: 0, max: 3 } });
    expect(startingHealth({ hp: 5 }, definitions)).toEqual({ current: 5, max: 5, temp: 0 });
  });
});

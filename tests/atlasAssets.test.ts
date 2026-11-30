import { describe, expect, it } from 'vitest';
import { TFile } from './obsidianStub';
import { AtlasAssetResolver } from '../src/atlas/atlasAssets';

function fakeApp(files: Record<string, string>): never {
  const tfiles = Object.keys(files).map((p) => new TFile(p));
  return {
    vault: {
      getFiles: () => tfiles,
      getAbstractFileByPath: (p: string) => tfiles.find((f) => f.path === p) ?? null,
      adapter: {
        read: async (p: string) => { if (!(p in files)) throw new Error('missing'); return files[p]; },
        exists: async (p: string) => p in files,
      },
    },
  } as never;
}

describe('finding an Atlas token picture', () => {
  it('reads the record file named after the token', async () => {
    const app = fakeApp({
      'atlas-vtt/collections/eldorath/tokens/abc.json': JSON.stringify({ atlasRecord: { format: 1, id: 'abc', type: 'token', name: 'Irbis', imagePath: 'art/irbis.png' } }),
      'art/irbis.png': '',
    });
    expect(await new AtlasAssetResolver(app).resolve('abc')).toEqual({ id: 'abc', path: 'art/irbis.png', name: 'Irbis', tags: [], notePath: null });
  });

  it('finds a record under another name, then Atlas’s hidden index', async () => {
    const app = fakeApp({
      'atlas-vtt/collections/c/tokens/old-name.json': JSON.stringify({ id: 'x1', name: 'Frog', imagePath: 'art/frog.webp' }),
      'atlas-vtt/.atlas-data/assets-metadata.json': JSON.stringify({ assets: { y2: { id: 'y2', name: 'Elf', imagePath: 'art/elf.png' } } }),
      'art/frog.webp': '',
      'art/elf.png': '',
    });
    const resolver = new AtlasAssetResolver(app);
    expect(await resolver.resolve('x1')).toEqual({ id: 'x1', path: 'art/frog.webp', name: 'Frog', tags: [], notePath: null });
    expect(await resolver.resolve('y2')).toEqual({ id: 'y2', path: 'art/elf.png', name: 'Elf', tags: [], notePath: null });
    expect(resolver.cached('y2')?.path).toBe('art/elf.png');
  });

  it('answers null for a picture that is gone', async () => {
    const app = fakeApp({ 'atlas-vtt/collections/c/tokens/z.json': JSON.stringify({ atlasRecord: { id: 'z', imagePath: 'gone.png' } }) });
    expect(await new AtlasAssetResolver(app).resolve('z')).toBeNull();
  });
});

describe('tagged tokens', () => {
  it('finds tokens by tag name, by tag id of older versions, and ignores case and #', async () => {
    const app = fakeApp({
      'atlas-vtt/collections/eldorath/collection.json': JSON.stringify({ tags: { 'tokens:t1': { id: 't1', name: 'Protagonista', group: 'tokens' } } }),
      'atlas-vtt/collections/eldorath/tokens/a.json': JSON.stringify({ atlasRecord: { id: 'a', name: 'Kaelen', imagePath: 'art/kaelen.png', tags: ['Protagonista'] } }),
      'atlas-vtt/collections/eldorath/tokens/b.json': JSON.stringify({ atlasRecord: { id: 'b', name: 'Brisa', imagePath: 'art/brisa.png', tags: ['t1'] } }),
      'atlas-vtt/collections/eldorath/tokens/c.json': JSON.stringify({ atlasRecord: { id: 'c', name: 'Orco', imagePath: 'art/orco.png', tags: ['Enemigo'] } }),
      'art/kaelen.png': '', 'art/brisa.png': '', 'art/orco.png': '',
    });
    const found = await new AtlasAssetResolver(app).tagged('#protagonista');
    expect(found.map((i) => i.name)).toEqual(['Brisa', 'Kaelen']);
  });
});

import { describe, expect, it } from 'vitest';
import { TFile } from './obsidianStub';
import { CharacterNotes } from '../src/notes/characterNotes';
import { isAtlasCopy, knowFileSizes } from '../src/atlas/originals';

const TOKENS = 'atlas-vtt/collections/Los Hilos del Destino/tokens/Protagonistas/Umbra';

function vault(files: Array<[string, number]>, frontmatter: Record<string, Record<string, unknown>>, embeds: Record<string, string[]>) {
  const tfiles = files.map(([path, size]) => new TFile(path, { size }));
  const byPath = (p: string) => tfiles.find((f) => f.path === p) ?? null;
  knowFileSizes((p) => byPath(p)?.stat.size ?? null);
  return {
    vault: { getMarkdownFiles: () => tfiles.filter((f) => f.extension === 'md'), getAbstractFileByPath: byPath, getFiles: () => tfiles },
    metadataCache: {
      getFileCache: (f: TFile) => ({ frontmatter: frontmatter[f.path], embeds: (embeds[f.path] ?? []).map((link) => ({ link })) }),
      getFirstLinkpathDest: (link: string) => byPath(link),
    },
  } as never;
}

describe('a character note and its art', () => {
  const files: Array<[string, number]> = [
    ['Campañas/Protagonistas/Umbra.md', 4_000],
    ['Mundo/Lugares/Umbra del norte.md', 2_000],
    ['8. Adjuntos/Umbra/umbra.png', 5_463_538],
    [`${TOKENS}/Tabaxi_Umbra_6.png`, 714_078],
    [`${TOKENS}/Tabaxi_Umbra_fullbody.png`, 2_942_843],
    [`${TOKENS}/Tabaxi_Umbra_7.png`, 262_015],
    [`${TOKENS}/Tabaxi_Umbra_12.png`, 1_947],
  ];
  const app = vault(
    files,
    { 'Campañas/Protagonistas/Umbra.md': { tipo: 'protagonista' }, 'Mundo/Lugares/Umbra del norte.md': { tipo: 'lugar' } },
    { 'Campañas/Protagonistas/Umbra.md': ['8. Adjuntos/Umbra/umbra.png', `${TOKENS}/Tabaxi_Umbra_6.png`, `${TOKENS}/Tabaxi_Umbra_fullbody.png`, `${TOKENS}/Tabaxi_Umbra_7.png`] },
  );
  const notes = new CharacterNotes(app, () => 'retrato');

  it('tells Atlas’s small token copies from art kept in its folder', () => {
    expect(isAtlasCopy(`${TOKENS}/Tabaxi_Umbra_12.png`)).toBe(true);
    expect(isAtlasCopy(`${TOKENS}/Tabaxi_Umbra_fullbody.png`)).toBe(false);
    expect(isAtlasCopy('atlas-vtt/assets/Umbra_1795037520013_w0i8c7.webp')).toBe(true);
  });

  it('finds the note of a token named after the character, among character notes only', () => {
    expect(notes.noteByName('Tabaxi Umbra 12')?.path).toBe('Campañas/Protagonistas/Umbra.md');
  });

  it('takes the full-body picture of the sheet over its first one', () => {
    const note = notes.note('Campañas/Protagonistas/Umbra.md')!;
    expect(notes.artOf(note)).toBe(`${TOKENS}/Tabaxi_Umbra_fullbody.png`);
  });
});

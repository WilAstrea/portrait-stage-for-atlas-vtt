import { describe, expect, it } from 'vitest';
import { TFile } from './obsidianStub';
import { nameKey, OriginalFinder } from '../src/atlas/originals';

function app(files: Array<[string, number]>): never {
  const tfiles = files.map(([path, size]) => new TFile(path, { size }));
  return { vault: { getFiles: () => tfiles, getAbstractFileByPath: (p: string) => tfiles.find((f) => f.path === p) ?? null } } as never;
}

describe('originals of Atlas tokens', () => {
  it('names match without case, accents or separators', () => {
    expect(nameKey('Káelen_Vey')).toBe(nameKey('kaelen vey'));
  });

  it('finds the largest image of the same name outside Atlas, bigger than the copy', () => {
    const vault = app([
      ['atlas-vtt/collections/c/tokens/kaelen.webp', 40_000],
      ['Assets/Personajes/Kaelen.png', 3_000_000],
      ['Assets/old/kaelen.jpg', 900_000],
      ['Assets/Otro.png', 5_000_000],
    ]);
    const finder = new OriginalFinder(vault, () => ({}), () => true);
    expect(finder.pathFor({ path: 'atlas-vtt/collections/c/tokens/kaelen.webp', name: 'Kaelen' })).toBe('Assets/Personajes/Kaelen.png');
  });

  it('prefers the GM’s choice, and keeps the copy when switched off or nothing matches', () => {
    const vault = app([['atlas-vtt/t/x.webp', 10], ['Assets/X.png', 99], ['Assets/Elegida.png', 50]]);
    expect(new OriginalFinder(vault, () => ({ 'atlas-vtt/t/x.webp': 'Assets/Elegida.png' }), () => true).pathFor({ path: 'atlas-vtt/t/x.webp', name: 'X' })).toBe('Assets/Elegida.png');
    expect(new OriginalFinder(vault, () => ({}), () => false).pathFor({ path: 'atlas-vtt/t/x.webp', name: 'X' })).toBe('atlas-vtt/t/x.webp');
    expect(new OriginalFinder(vault, () => ({}), () => true).pathFor({ path: 'atlas-vtt/t/x.webp', name: 'Nadie' })).toBe('Assets/X.png');
  });
});

describe('partial names', () => {
  it('finds "Kaelen - cuerpo entero" for the token Kaelen, an exact name still first', () => {
    const vault = app([
      ['atlas-vtt/collections/c/tokens/a1.webp', 40_000],
      ['Assets/Kaelen - cuerpo entero.png', 2_000_000],
      ['Assets/Mapa de Kaelenor.png', 9_000_000],
    ]);
    // "Kaelenor" is another word: the larger map is not taken for the character.
    const finder = new OriginalFinder(vault, () => ({}), () => true);
    expect(finder.find({ path: 'atlas-vtt/collections/c/tokens/a1.webp', name: 'Kaelen' })?.path).toBe('Assets/Kaelen - cuerpo entero.png');
    const exact = app([['atlas-vtt/t/a1.webp', 10], ['Assets/Kaelen.png', 500], ['Assets/Kaelen y Brisa en la taberna.png', 9_000]]);
    expect(new OriginalFinder(exact, () => ({}), () => true).find({ path: 'atlas-vtt/t/a1.webp', name: 'Kaelen' })?.path).toBe('Assets/Kaelen.png');
  });

  it('matches whole words only', () => {
    const vault = app([
      ['atlas-vtt/t/u.webp', 10],
      ['Mapas/Bosque de Penumbra.png', 9_000_000],
      ['Mapas/Umbral del templo.png', 8_000_000],
      ['Arte/Retrato de Umbra.png', 600],
    ]);
    expect(new OriginalFinder(vault, () => ({}), () => true).find({ path: 'atlas-vtt/t/u.webp', name: 'Umbra' })?.path).toBe('Arte/Retrato de Umbra.png');
    expect(nameKey('UmbraFullBody2')).toBe(nameKey('umbra full body 2'));
  });

  it('never matches short names partially', () => {
    const vault = app([['atlas-vtt/t/x.webp', 10], ['Assets/Banana.png', 500]]);
    expect(new OriginalFinder(vault, () => ({}), () => true).find({ path: 'atlas-vtt/t/x.webp', name: 'Ana' })).toBeNull();
  });
});

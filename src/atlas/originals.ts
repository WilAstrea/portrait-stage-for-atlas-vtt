import { TFile, type App } from 'obsidian';
import { isImageFile } from '../images';
import type { AtlasImage } from './atlasAssets';

/** Atlas's own folder: what lies there is Atlas's copy (tokens are cut down to 400 px), never an original. */
const ATLAS_FOLDER = 'atlas-vtt/';

/** "Kaelen Vey.PNG", "kaelen_vey" and "Káelen-Vey" name the same character. */
export function nameKey(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, '');
}

const NO_MATCH = 9;
/** Names shorter than this only ever match exactly: "Ana" must not find "Banana". */
const MIN_PARTIAL = 4;

/** How well a file's name key matches a token's: 0 the same, 1 one starts with the other, 2 one holds the other. */
export function matchTier(token: string, file: string): number {
  if (token === file) return 0;
  if (Math.min(token.length, file.length) < MIN_PARTIAL) return NO_MATCH;
  if (file.startsWith(token) || token.startsWith(file)) return 1;
  if (file.includes(token) || token.includes(file)) return 2;
  return NO_MATCH;
}

/** Whether `path` is an image Atlas made (a token's 400 px copy). */
export const isAtlasCopy = (path: string): boolean => path.startsWith(ATLAS_FOLDER);

/**
 * Finds the full-quality picture behind an Atlas token. Atlas keeps only a copy cut down to 400 px of
 * what was imported, which blurs at the size the stage shows it; the original usually lies elsewhere in
 * the vault under the character's name. The GM's own choice (`linked`) comes first.
 */
export class OriginalFinder {
  private index: Map<string, TFile[]> | null = null;
  /** Answers already found, until the vault changes: the map asks for the same tokens many times. */
  private readonly found = new Map<string, string>();

  constructor(
    private readonly app: App,
    /** Originals the GM chose by hand, by the token copy's path. */
    private readonly linked: () => Record<string, string>,
    private readonly enabled: () => boolean,
  ) {}

  /** The vault changed: the index is built again when next asked. */
  invalidate(): void {
    this.index = null;
    this.found.clear();
  }

  /** The image the stage shows for an Atlas token: its original when one is known or found, else Atlas's copy. */
  pathFor(image: Pick<AtlasImage, 'path' | 'name'>): string {
    const chosen = this.linked()[image.path];
    if (chosen && isImageFile(this.app.vault.getAbstractFileByPath(chosen))) return chosen;
    if (!this.enabled() || !isAtlasCopy(image.path)) return image.path;
    const key = `${image.path}\n${image.name}`;
    const known = this.found.get(key);
    if (known !== undefined) return known;
    const path = this.find(image)?.path ?? image.path;
    this.found.set(key, path);
    return path;
  }

  /**
   * The vault image outside Atlas's folder that is most likely the token's original, bigger than Atlas's
   * copy: named exactly like the token or its picture first, then a name that holds the other ("Kaelen"
   * and "Kaelen - cuerpo entero"); among equals, the largest file.
   */
  find(image: Pick<AtlasImage, 'path' | 'name'>): TFile | null {
    const copy = this.app.vault.getAbstractFileByPath(image.path);
    const copySize = copy instanceof TFile ? copy.stat.size : 0;
    const wanted = [...new Set([nameKey(image.name), nameKey(image.path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? '')])].filter((k) => k.length > 0);
    let best: { file: TFile; tier: number } | null = null;
    for (const [key, files] of this.files()) {
      const tier = Math.min(...wanted.map((w) => matchTier(w, key)));
      if (tier === NO_MATCH) continue;
      for (const file of files) {
        if (file.stat.size <= copySize) continue;
        if (!best || tier < best.tier || (tier === best.tier && file.stat.size > best.file.stat.size)) best = { file, tier };
      }
    }
    return best?.file ?? null;
  }

  private files(): Map<string, TFile[]> {
    if (this.index) return this.index;
    const index = new Map<string, TFile[]>();
    for (const file of this.app.vault.getFiles()) {
      if (isAtlasCopy(file.path) || !isImageFile(file)) continue;
      const key = nameKey(file.basename);
      if (!key) continue;
      const list = index.get(key);
      if (list) list.push(file);
      else index.set(key, [file]);
    }
    this.index = index;
    return index;
  }
}

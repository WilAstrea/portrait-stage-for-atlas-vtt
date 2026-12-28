import { TFile, type App } from 'obsidian';
import { isImageFile } from '../images';
import type { AtlasImage } from './atlasAssets';

/** Atlas's own folder: what lies there is Atlas's copy (tokens are cut down to 400 px), never an original. */
const ATLAS_FOLDER = 'atlas-vtt/';

/** The words of a name, without case or accents: "KaelenVey_2" is kaelen, vey, 2. */
export function nameWords(name: string): string[] {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{L})(\p{N})|(\p{N})(\p{L})/gu, '$1$3 $2$4')
    .toLowerCase()
    .split(/[^\p{Letter}\p{Number}]+/u)
    .filter((word) => word.length > 0);
}

/** "Kaelen Vey.PNG", "kaelen_vey" and "Káelen-Vey" name the same character. */
export function nameKey(name: string): string {
  let key = nameKeys.get(name);
  if (key === undefined) {
    if (nameKeys.size >= NAME_KEYS_MAX) nameKeys.clear();
    nameKeys.set(name, (key = nameWords(name).join('')));
  }
  return key;
}

/** Keys already made: every token on the map is compared with every portrait each time the map changes. */
const nameKeys = new Map<string, string>();
const NAME_KEYS_MAX = 5000;

const NO_MATCH = 9;
/** Names shorter than this are found only at the start of another: "Ana" must not find "Mapa de Ana". */
const MIN_PARTIAL = 4;

const startsWithWords = (long: readonly string[], short: readonly string[]): boolean => short.every((word, i) => long[i] === word);

/** Words that only say which picture of a character it is ("Aiden Fullbody", "Umbra 12"), never who it is. */
const VARIANT_WORD = /^(\d+|full|body|fullbody|cuerpo|entero|token|retrato|portrait|ficha|sheet|arte|art|imagen|image|copia|copy|v\d+)$/;

/**
 * How well a file's name matches a token's, by whole words: 0 the same, 1 one begins with the other
 * ("Kaelen - cuerpo entero"), 2 one holds the other ("Retrato de Kaelen"). Never part of a word: "Umbra"
 * is not "Penumbra", nor "Kaelen" the map of "Kaelenor".
 */
export function matchTier(token: readonly string[], file: readonly string[]): number {
  if (token.length === 0 || file.length === 0) return NO_MATCH;
  if (token.join('') === file.join('')) return 0;
  const [short, long] = token.length <= file.length ? [token, file] : [file, token];
  if (startsWithWords(long, short)) {
    // A lone word that heads a longer name is usually a kind, not a character: "mediano" is not the original
    // of "Mediano Juan" nor of "Mediano Esmeralda". It still names "Aiden Fullbody" and "Umbra 2".
    const kindOnly = short === file && short.length === 1 && !long.slice(1).every((word) => VARIANT_WORD.test(word));
    return kindOnly ? NO_MATCH : 1;
  }
  if (short.join('').length < MIN_PARTIAL) return NO_MATCH;
  for (let i = 1; i + short.length <= long.length; i++) if (startsWithWords(long.slice(i), short)) return 2;
  return NO_MATCH;
}

/** Atlas's own copies of pictures it imports: never originals. */
const ATLAS_ASSETS = 'atlas-vtt/assets/';
/**
 * Atlas cuts the tokens it makes down to 400 px (a few hundred KB at most); a picture in Atlas's folder
 * larger than this was put there whole, by hand (a collection's token folder kept as the art's home).
 */
const COPY_MAX_BYTES = 700_000;

let sizeOf: (path: string) => number | null = () => null;

/** How `isAtlasCopy` learns a file's size: the vault, once the plugin has loaded. */
export function knowFileSizes(lookup: (path: string) => number | null): void {
  sizeOf = lookup;
}

/** Whether `path` is a small copy Atlas made of a picture (a token cut down to 400 px), not art of its own. */
export function isAtlasCopy(path: string): boolean {
  if (!path.startsWith(ATLAS_FOLDER)) return false;
  if (path.startsWith(ATLAS_ASSETS)) return true;
  const size = sizeOf(path);
  return size === null || size < COPY_MAX_BYTES;
}

/**
 * Finds the full-quality picture behind an Atlas token. Atlas keeps only a copy cut down to 400 px of
 * what was imported, which blurs at the size the stage shows it; the original usually lies elsewhere in
 * the vault under the character's name. The GM's own choice (`linked`) comes first.
 */
export class OriginalFinder {
  private index: Array<{ file: TFile; words: string[] }> | null = null;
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
    const wanted = [nameWords(image.name), nameWords(image.path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? '')].filter((w) => w.length > 0);
    let best: { file: TFile; tier: number } | null = null;
    for (const { file, words } of this.files()) {
      if (file.stat.size <= copySize) continue;
      const tier = Math.min(...wanted.map((w) => matchTier(w, words)));
      if (tier === NO_MATCH) continue;
      if (!best || tier < best.tier || (tier === best.tier && file.stat.size > best.file.stat.size)) best = { file, tier };
    }
    return best?.file ?? null;
  }

  private files(): Array<{ file: TFile; words: string[] }> {
    if (this.index) return this.index;
    this.index = this.app.vault
      .getFiles()
      .filter((file) => !isAtlasCopy(file.path) && isImageFile(file))
      .map((file) => ({ file, words: nameWords(file.basename) }))
      .filter((entry) => entry.words.length > 0);
    return this.index;
  }
}

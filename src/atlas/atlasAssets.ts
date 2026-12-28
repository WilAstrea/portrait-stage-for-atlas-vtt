import { normalizePath, TFile, type App } from 'obsidian';
import { isImageFile } from '../images';

/** An Atlas token as the stage needs it: its picture, its name and the names of its tags. */
export interface AtlasImage {
  /** The token's id in Atlas's library. */
  readonly id: string;
  readonly path: string;
  readonly name: string;
  readonly tags: readonly string[];
  /** The character's note the token links (its note, else its statblock's), the hub of portrait and token. */
  readonly notePath: string | null;
  /** The statblock the token links. */
  readonly statblockPath: string | null;
}

const COLLECTIONS_PREFIX = 'atlas-vtt/collections/';
/** Atlas keeps a hidden copy of its whole library index here (`getDataFilePath` in Atlas). */
const HIDDEN_INDEX = 'atlas-vtt/.atlas-data/assets-metadata.json';
/** Versions before the hidden index kept it here. */
const LEGACY_INDEX = 'atlas-vtt/assets-metadata.json';
/** A token record file: `atlas-vtt/collections/<collection>/tokens/<...>.json`. */
const TOKEN_RECORD = /^atlas-vtt\/collections\/([^/]+)\/tokens\/.+\.json$/;

interface RecordFields {
  readonly id?: unknown;
  readonly type?: unknown;
  readonly name?: unknown;
  readonly imagePath?: unknown;
  readonly tags?: unknown;
  readonly collection?: unknown;
  readonly notePath?: unknown;
  readonly statblockPath?: unknown;
}

/** Tag ids to names, by collection: assets made by older versions keep tag ids instead of names. */
type TagNames = Map<string, Map<string, string>>;

function recordOf(json: unknown): RecordFields | null {
  if (typeof json !== 'object' || json === null) return null;
  // Record files keep the record under `atlasRecord`, beside a payload older versions read.
  const record = (json as { atlasRecord?: unknown }).atlasRecord;
  return typeof record === 'object' && record !== null ? record : json;
}

/** The tag ids and names a collection defines (`collection.json`'s `tags`, keyed `tokens:<id>`). */
function tagMapOf(json: unknown): Map<string, string> {
  const names = new Map<string, string>();
  const tags = typeof json === 'object' && json !== null ? (json as { tags?: unknown }).tags : null;
  if (typeof tags !== 'object' || tags === null) return names;
  for (const tag of Object.values(tags as Record<string, unknown>)) {
    const t = tag as { id?: unknown; name?: unknown } | null;
    if (typeof t?.id === 'string' && typeof t.name === 'string') names.set(t.id, t.name);
  }
  return names;
}

/** `#Protagonista`, ` protagonista ` and `Protagonista` are one tag. */
export const sameTag = (a: string, b: string): boolean => a.trim().replace(/^#/, '').toLowerCase() === b.trim().replace(/^#/, '').toLowerCase();

/**
 * Reads Atlas's library from its files, since Atlas has no API for other plugins: a token's own record
 * file first, Atlas's index for what has none. Answers are kept until Atlas says its library changed.
 */
export class AtlasAssetResolver {
  private readonly cache = new Map<string, AtlasImage>();
  /** Whether the whole library was read since the last `forget`. */
  private scanned = false;
  /** Grows with every `forget`: a reading one overtook does not count as whole. */
  private changes = 0;
  /** The library tokens that link each note, as the last whole reading found them. */
  private byNote = new Map<string, string[]>();
  /** A reading of the whole library under way, started by `tokensOfNote`. */
  private reading = false;
  private readonly readListeners = new Set<() => void>();

  constructor(private readonly app: App) {}

  /** The last answer for `assetId`, without reading anything. */
  cached(assetId: string): AtlasImage | undefined {
    return this.cache.get(assetId);
  }

  /** Atlas changed its library: answers read before may be stale. */
  forget(): void {
    this.cache.clear();
    this.scanned = false;
    this.changes += 1;
  }

  /** The picture of the Atlas token with `assetId` (its card's `data-asset-id`), or null. */
  async resolve(assetId: string): Promise<AtlasImage | null> {
    // Atlas names a token's record after its id: one read in the usual case.
    for (const file of this.recordFiles().filter((f) => f.basename === assetId)) {
      const record = recordOf(await this.readJson(file.path));
      const image = record?.id === assetId ? this.imageOf(record, assetId, await this.tagNamesOf(this.collectionOf(file.path))) : null;
      if (image) {
        this.cache.set(assetId, image);
        return image;
      }
    }
    if (!this.scanned) await this.scan();
    return this.cache.get(assetId) ?? null;
  }

  /** Calls `listener` when a reading of the library `tokensOfNote` started has ended. */
  onRead(listener: () => void): () => void {
    this.readListeners.add(listener);
    return () => this.readListeners.delete(listener);
  }

  /**
   * The ids of the library tokens that link the note at `path`, as last read. The first question, and the
   * first after the library changed, reads it in the background; `onRead` tells when to ask again.
   */
  tokensOfNote(path: string): readonly string[] {
    this.readBehind();
    return this.byNote.get(path) ?? [];
  }

  /** The statblock the first of these library tokens to have one links, as last read (like `tokensOfNote`). */
  statblockOf(assetIds: readonly string[]): string | null {
    if (assetIds.length > 0) this.readBehind();
    for (const id of assetIds) {
      const path = this.cache.get(id)?.statblockPath;
      if (path) return path;
    }
    return null;
  }

  private readBehind(): void {
    if (this.scanned || this.reading) return;
    this.reading = true;
    void this.scan().finally(() => {
      this.reading = false;
      for (const listener of this.readListeners) listener();
    });
  }

  /** Every token whose tags include `tag`, by name, read afresh. */
  async tagged(tag: string): Promise<AtlasImage[]> {
    await this.scan();
    const found = new Map<string, AtlasImage>();
    for (const image of this.cache.values()) if (image.tags.some((t) => sameTag(t, tag))) found.set(image.path, image);
    return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  private recordFiles(): TFile[] {
    return this.app.vault.getFiles().filter((file) => file.path.startsWith(COLLECTIONS_PREFIX) && TOKEN_RECORD.test(file.path));
  }

  private collectionOf(path: string): string | null {
    return TOKEN_RECORD.exec(path)?.[1] ?? null;
  }

  private async scan(): Promise<void> {
    const changes = this.changes;
    this.cache.clear();
    const tagNames: TagNames = new Map();
    for (const file of this.recordFiles()) {
      const record = recordOf(await this.readJson(file.path));
      if (typeof record?.id !== 'string') continue;
      const collection = this.collectionOf(file.path);
      const image = this.imageOf(record, record.id, await this.tagNamesOf(collection, tagNames));
      if (image) this.cache.set(record.id, image);
    }
    // Tokens only Atlas's index knows (libraries of older versions).
    for (const path of [HIDDEN_INDEX, LEGACY_INDEX]) {
      const index = (await this.app.vault.adapter.exists(path)) ? await this.readJson(path) : null;
      const assets = typeof index === 'object' && index !== null ? (index as { assets?: unknown }).assets : null;
      if (typeof assets !== 'object' || assets === null) continue;
      const collections = (index as { collections?: Record<string, unknown> }).collections ?? {};
      for (const [id, value] of Object.entries(assets as Record<string, unknown>)) {
        const record = recordOf(value);
        if (this.cache.has(id) || !record || (record.type !== undefined && record.type !== 'token')) continue;
        const collection = typeof record.collection === 'string' ? record.collection : null;
        const image = this.imageOf(record, id, collection ? tagMapOf(collections[collection]) : new Map<string, string>());
        if (image) this.cache.set(id, image);
      }
    }
    if (changes !== this.changes) return;
    this.scanned = true;
    this.byNote = new Map();
    for (const { id, notePath } of this.cache.values()) if (notePath) this.byNote.set(notePath, [...(this.byNote.get(notePath) ?? []), id]);
  }

  private async tagNamesOf(collection: string | null, memo: TagNames = new Map()): Promise<Map<string, string>> {
    if (!collection) return new Map();
    let names = memo.get(collection);
    if (!names) {
      names = tagMapOf(await this.readJson(`${COLLECTIONS_PREFIX}${collection}/collection.json`));
      memo.set(collection, names);
    }
    return names;
  }

  private imageOf(record: RecordFields, id: string, tagNames: Map<string, string>): AtlasImage | null {
    if (typeof record.imagePath !== 'string') return null;
    const file = this.app.vault.getAbstractFileByPath(normalizePath(record.imagePath));
    if (!(file instanceof TFile) || !isImageFile(file)) return null;
    const tags = Array.isArray(record.tags) ? (record.tags as unknown[]).filter((t): t is string => typeof t === 'string').map((t) => tagNames.get(t) ?? t) : [];
    const [ownNote, statblock] = [record.notePath, record.statblockPath].map((v) => (typeof v === 'string' && v.endsWith('.md') ? v : null));
    return { id, path: file.path, name: typeof record.name === 'string' && record.name !== '' ? record.name : file.basename, tags, notePath: ownNote ?? statblock ?? null, statblockPath: statblock ?? null };
  }

  private async readJson(path: string): Promise<unknown> {
    try {
      return JSON.parse(await this.app.vault.adapter.read(path)) as unknown;
    } catch {
      return null;
    }
  }
}

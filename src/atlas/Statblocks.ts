import { parseYaml, TFile, type App } from 'obsidian';

export type StatblockFields = Readonly<Record<string, unknown>>;

/** A statblock note as the picker lists it. */
export interface StatblockEntry {
  readonly path: string;
  readonly name: string;
}

/** Fantasy Statblocks' API, as far as the stage reads it. */
interface Bestiary {
  getCreatureFromBestiary?(name: string): StatblockFields | null;
  getBestiaryCreatures?(): readonly StatblockFields[];
}

/** A ```statblock block, its body captured. */
const FENCE = /^[ \t]*(?:```+|~~~+)[ \t]*statblock[ \t]*$([\s\S]*?)^[ \t]*(?:```+|~~~+)[ \t]*$/m;

const textOf = (value: unknown): string | null => (typeof value === 'string' && value.trim() !== '' ? value.trim() : null);

/**
 * The vault's statblock notes, in the forms Atlas links: its own and Fantasy Statblocks' frontmatter
 * (`statblock: true`), a ```statblock block, and the creatures of Fantasy Statblocks' bestiary.
 */
export class Statblocks {
  /** The fields of each note's block, null for a note without one; read from the file, so kept until the note changes. */
  private readonly blocks = new Map<string, StatblockFields | null>();
  private readonly reading = new Map<string, Promise<void>>();
  private readonly listeners = new Set<() => void>();

  constructor(private readonly app: App) {}

  /** Calls `listener` when a block that `fields` had asked for was read. */
  onRead(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** The note changed, was renamed or deleted. */
  forget(path: string): void {
    this.blocks.delete(path);
    this.reading.delete(path);
  }

  /** What the statblock at `path` says, as far as it is read; its block, if any, is read behind the first question. */
  fields(path: string): StatblockFields {
    const file = this.note(path);
    if (!file) return {};
    const properties = this.properties(file);
    // Atlas's own: the bestiary's copy of it lags behind.
    if (isNative(properties)) return properties;
    this.readBehind(path);
    const block = this.blocks.get(path) ?? {};
    const name = textOf(block.monster) ?? textOf(block.creature) ?? textOf(properties.name) ?? file.basename;
    return { ...this.creature(name), ...properties, ...block };
  }

  /** Whether the note at `path` is a statblock itself, by what is read of it. */
  isStatblock(path: string): boolean {
    const file = this.note(path);
    if (!file) return false;
    const properties = this.properties(file);
    if (isMarked(properties) || properties.hp !== undefined || this.blocks.get(path)) return true;
    if (this.holdsCode(file)) this.readBehind(path);
    return this.creature(textOf(properties.name) ?? file.basename)?.path === path;
  }

  private readBehind(path: string): void {
    if (this.blocks.has(path) || this.reading.has(path)) return;
    void this.load(path).then(() => this.listeners.forEach((listener) => listener()));
  }

  /** Reads the note's block, once until the note changes. */
  load(path: string): Promise<void> {
    const file = this.note(path);
    if (!file || this.blocks.has(path)) return Promise.resolve();
    const known = this.reading.get(path);
    if (known) return known;
    const job: Promise<void> = this.app.vault.cachedRead(file).then(blockIn, () => null).then((block) => {
      // Changed meanwhile: the next question reads it again.
      if (this.reading.get(path) !== job) return;
      this.reading.delete(path);
      this.blocks.set(path, block);
    });
    this.reading.set(path, job);
    return job;
  }

  /** The statblock notes known without opening any file, by name. */
  known(): StatblockEntry[] {
    const found = new Map<string, StatblockEntry>();
    for (const creature of this.bestiary()?.getBestiaryCreatures?.() ?? []) {
      const path = textOf(creature.path);
      if (path && this.note(path)) found.set(path, { path, name: textOf(creature.name) ?? path });
    }
    for (const file of this.app.vault.getMarkdownFiles()) {
      const properties = this.properties(file);
      if (isMarked(properties) || this.blocks.get(file.path)) found.set(file.path, { path: file.path, name: textOf(properties.name) ?? found.get(file.path)?.name ?? file.basename });
    }
    return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  /** Reads the blocks of the notes that hold any code, so that `known` lists them too. */
  async loadAll(): Promise<void> {
    const waiting = this.app.vault.getMarkdownFiles().filter((file) => !this.blocks.has(file.path) && !isMarked(this.properties(file)) && this.holdsCode(file));
    // A few at a time: the vault may lie on a network drive.
    const reader = async (): Promise<void> => {
      for (let file = waiting.pop(); file; file = waiting.pop()) await this.load(file.path);
    };
    await Promise.all(Array.from({ length: 8 }, reader));
  }

  private holdsCode(file: TFile): boolean {
    return this.app.metadataCache.getFileCache(file)?.sections?.some((section) => section.type === 'code') === true;
  }

  private note(path: string): TFile | null {
    const file = this.app.vault.getAbstractFileByPath(path);
    return file instanceof TFile && file.extension === 'md' ? file : null;
  }

  private properties(file: TFile): StatblockFields {
    return this.app.metadataCache.getFileCache(file)?.frontmatter ?? {};
  }

  private bestiary(): Bestiary | undefined {
    return (window as unknown as { FantasyStatblocks?: Bestiary }).FantasyStatblocks;
  }

  private creature(name: string): StatblockFields | null {
    try {
      return this.bestiary()?.getCreatureFromBestiary?.(name) ?? null;
    } catch {
      // It has not read the vault yet.
      return null;
    }
  }
}

const isMarked = ({ statblock }: StatblockFields): boolean => statblock === true || statblock === 'true' || statblock === 'inline';
const isNative = (properties: StatblockFields): boolean => isMarked(properties) && textOf(properties['atlas-template']) !== null;

function blockIn(text: string): StatblockFields | null {
  const body = FENCE.exec(text)?.[1];
  if (body === undefined) return null;
  try {
    const fields = parseYaml(body) as unknown;
    return typeof fields === 'object' && fields !== null && !Array.isArray(fields) ? (fields as StatblockFields) : {};
  } catch {
    // Still a statblock, one its owner has to mend.
    return {};
  }
}

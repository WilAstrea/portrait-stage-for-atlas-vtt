import { TFile, type App } from 'obsidian';
import { isAtlasCopy } from '../atlas/originals';
import { isImageFile } from '../images';

/** What a character's note may name its art by, besides the stage's own field: Atlas's statblock image fields. */
const STATBLOCK_IMAGE_FIELDS = ['image', 'token', 'token-image'] as const;

/** A link as frontmatter writes it: `[[Kaelen.png]]`, `![[Kaelen.png|300]]`, a path, or a list of those. */
function linkText(value: unknown): string | null {
  if (Array.isArray(value)) return linkText(value[0]);
  if (typeof value !== 'string' || value.trim() === '') return null;
  const wiki = /^!?\[\[([^\]|#]+)/.exec(value.trim());
  return (wiki?.[1] ?? value).trim();
}

/**
 * The character's note is the hub: Atlas's token links it (`notePath`, or `statblockPath` where the
 * statblock lives in the same note, as this vault keeps them), the portrait names it, and the note names
 * the portrait's art in its frontmatter. One note, one character, everywhere.
 */
export class CharacterNotes {
  constructor(private readonly app: App, private readonly portraitField: () => string) {}

  /** The markdown note at `path`, if there is one. */
  note(path: string | null | undefined): TFile | null {
    if (!path) return null;
    const file = this.app.vault.getAbstractFileByPath(path);
    return file instanceof TFile && file.extension === 'md' ? file : null;
  }

  /** The note an Atlas token links: its note, else its statblock's. */
  noteOfToken(token: { notePath?: string | null; statblockPath?: string | null }): TFile | null {
    return this.note(token.notePath) ?? this.note(token.statblockPath);
  }

  /**
   * The full-size art a note names for its character: the stage's field (`retrato` by default), else a
   * statblock image field that is not Atlas's token copy, else the first image the note embeds (the
   * picture in its character sheet). Null when it names none.
   */
  artOf(note: TFile): string | null {
    const cache = this.app.metadataCache.getFileCache(note);
    const frontmatter = cache?.frontmatter ?? {};
    for (const field of [this.portraitField(), 'portrait', ...STATBLOCK_IMAGE_FIELDS]) {
      const image = this.resolve(linkText(frontmatter[field]), note);
      if (image && !isAtlasCopy(image.path)) return image.path;
    }
    for (const embed of cache?.embeds ?? []) {
      const image = this.resolve(embed.link, note);
      if (image && !isAtlasCopy(image.path)) return image.path;
    }
    return null;
  }

  /**
   * Ties `note` to the art at `imagePath`: written into the note's field when the note names no art of its
   * own yet, never over art it names. Says whether it wrote.
   */
  async remember(note: TFile, imagePath: string): Promise<boolean> {
    const field = this.portraitField();
    const image = this.app.vault.getAbstractFileByPath(imagePath);
    if (!(image instanceof TFile) || linkText(this.app.metadataCache.getFileCache(note)?.frontmatter?.[field])) return false;
    const link = this.app.metadataCache.fileToLinktext(image, note.path, false);
    await this.app.fileManager.processFrontMatter(note, (frontmatter: Record<string, unknown>) => {
      if (!linkText(frontmatter[field])) frontmatter[field] = `[[${link}]]`;
    });
    return true;
  }

  private resolve(link: string | null, from: TFile): TFile | null {
    if (!link) return null;
    const file = this.app.metadataCache.getFirstLinkpathDest(link.split('|')[0] ?? link, from.path) ?? this.app.vault.getAbstractFileByPath(link);
    return isImageFile(file) ? file : null;
  }
}

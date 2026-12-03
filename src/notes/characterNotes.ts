import { TFile, type App } from 'obsidian';
import { isAtlasCopy, matchTier, nameWords } from '../atlas/originals';
import { isImageFile } from '../images';

/** What a character's note may name its art by, besides the stage's own field: Atlas's statblock image fields. */
const STATBLOCK_IMAGE_FIELDS = ['image', 'token', 'token-image'] as const;

/** Words that name a picture of the whole figure: what the stage wants of a note's pictures. */
const FULL_BODY = /full[\s_-]*body|cuerpo[\s_-]*entero|fullbody|full[\s_-]*length/i;
/** Pictures of a character that are not its figure: the token, the sheet, its layers. */
const NOT_FIGURE = /token|ficha|sheet|capas|layers|detras|fondo|background|\d{2,3}px|^\D*\d{2}$/i;

/** What marks a note as a character's: its kind in the frontmatter, or the folder it lives in. */
const CHARACTER_KIND = /protagonista|personaje|pnj|npc|character|criatura|monst|villan|aliad/i;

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
   * The character note named like `name` ("Tabaxi Umbra 12" finds "Umbra"), by whole words, among notes
   * marked as characters (`tipo`, `type` or `atlas-type` in the frontmatter, or a folder like
   * "Protagonistas"). Null when none matches, or when two match equally well.
   */
  noteByName(name: string): TFile | null {
    const wanted = nameWords(name);
    if (wanted.length === 0) return null;
    let best: { note: TFile; tier: number } | null = null;
    let tied = false;
    for (const note of this.app.vault.getMarkdownFiles()) {
      const tier = matchTier(wanted, nameWords(note.basename));
      if (tier > 2 || (best && tier > best.tier) || !this.isCharacter(note)) continue;
      tied = best !== null && tier === best.tier;
      if (!tied) best = { note, tier };
    }
    return tied ? null : (best?.note ?? null);
  }

  private isCharacter(note: TFile): boolean {
    const frontmatter = this.app.metadataCache.getFileCache(note)?.frontmatter ?? {};
    const kind = [frontmatter.tipo, frontmatter.type, frontmatter['atlas-type']].filter((v) => typeof v === 'string').join(' ');
    return CHARACTER_KIND.test(kind) || CHARACTER_KIND.test(note.parent?.path ?? '');
  }

  /**
   * The full-size art a note names for its character: the stage's field (`retrato` by default), else a
   * statblock image field that is not Atlas's token copy, else among the images the note embeds (its
   * character sheet's pictures) one named as the whole figure ("fullbody", "cuerpo entero"), else the
   * first that is not a token or a sheet. Null when it names none.
   */
  artOf(note: TFile): string | null {
    const cache = this.app.metadataCache.getFileCache(note);
    const frontmatter = cache?.frontmatter ?? {};
    for (const field of [this.portraitField(), 'portrait', ...STATBLOCK_IMAGE_FIELDS]) {
      const image = this.resolve(linkText(frontmatter[field]), note);
      if (image && !isAtlasCopy(image.path)) return image.path;
    }
    const pictures = (cache?.embeds ?? [])
      .map((embed) => this.resolve(embed.link, note))
      .filter((image): image is TFile => image !== null && !isAtlasCopy(image.path));
    const figure = pictures.find((image) => FULL_BODY.test(image.basename)) ?? pictures.find((image) => !NOT_FIGURE.test(image.basename)) ?? pictures[0];
    return figure?.path ?? null;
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

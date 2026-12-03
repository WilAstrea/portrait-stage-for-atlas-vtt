import { Notice, type App } from 'obsidian';
import { sameTag, type AtlasImage } from '../atlas/atlasAssets';
import { tokenName, type AtlasToken } from '../atlas/atlasMap';
import { isAtlasCopy, type OriginalFinder } from '../atlas/originals';
import { t } from '../i18n';
import type { NewPortrait } from '../stage/stageState';
import type { StageStore } from '../stage/StageStore';
import type { Portrait } from '../stage/types';
import { ImagePickerModal, NotePickerModal } from '../ui/modals';
import type { CharacterNotes } from './characterNotes';

/**
 * One character, one note: the portrait, the token and its turn all lead to the character's note, and the
 * note names the art. Decides which picture a token or a library asset shows (the note's art, else the
 * original of Atlas's copy) and ties portraits to notes.
 */
export class CharacterLinks {
  constructor(
    private readonly app: App,
    private readonly store: StageStore,
    private readonly notes: CharacterNotes,
    private readonly originals: OriginalFinder,
    private readonly options: {
      portraitField(): string;
      protagonistTag(): string;
      /** Keeps the original the GM chose for an Atlas token copy. */
      rememberOriginal(copy: string, path: string): void;
    },
  ) {}

  private portraitField(): string {
    return this.options.portraitField();
  }

  private protagonistTag(): string {
    return this.options.protagonistTag();
  }

  /** What the stage shows for a library token (its eye, the protagonists): its note's art, else its original. */
  portraitOf(image: AtlasImage): NewPortrait {
    const note = this.notes.note(image.notePath) ?? this.notes.noteByName(image.name);
    return {
      path: (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor(image),
      name: image.name,
      leftFirst: image.tags.some((tag) => sameTag(tag, this.protagonistTag())),
      assetId: image.id,
      source: image.path,
      notePath: note?.path ?? null,
    };
  }

  /** What the stage shows for a token on the map, brought in by its turn. */
  tokenPortrait(token: AtlasToken): NewPortrait {
    const name = tokenName(token);
    const note = this.notes.noteOfToken(token) ?? this.notes.noteByName(name);
    const picture = token.imagePath ?? '';
    return {
      path: (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor({ path: picture, name }),
      name,
      leftFirst: (token.tags ?? []).some((tag) => sameTag(tag, this.protagonistTag())),
      assetId: token.assetId ?? null,
      source: picture || null,
      notePath: note?.path ?? null,
    };
  }

  /** The full-size art of a map token for the turn portrait; null when it has only Atlas's small copy. */
  artOf(token: AtlasToken): string | null {
    const note = this.notes.noteOfToken(token) ?? this.notes.noteByName(tokenName(token));
    const art = note ? this.notes.artOf(note) : null;
    if (art) return art;
    if (!token.imagePath) return null;
    const original = this.originals.pathFor({ path: token.imagePath, name: tokenName(token) });
    return isAtlasCopy(original) ? null : original;
  }

  /** The note's art for a portrait still showing Atlas's copy, else the original; the path it shows otherwise. */
  betterPicture(portrait: Pick<Portrait, 'path' | 'name' | 'notePath'>): string {
    if (!isAtlasCopy(portrait.path)) return portrait.path;
    const note = this.notes.note(portrait.notePath) ?? this.notes.noteByName(portrait.name);
    return (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor({ path: portrait.path, name: portrait.name });
  }

  /** The character note of a portrait that has none yet, found by its name; null when none fits. */
  noteFor(portrait: Pick<Portrait, 'name' | 'notePath'>): string | null {
    return portrait.notePath ? null : (this.notes.noteByName(portrait.name)?.path ?? null);
  }

  /** What a portrait made from an Atlas token shows when nothing is remembered: its note's art, else the original found now. */
  freshPicture(portrait: Pick<Portrait, 'path' | 'name' | 'notePath' | 'source'>): string {
    if (!portrait.source) return portrait.path;
    const note = this.notes.note(portrait.notePath) ?? this.notes.noteByName(portrait.name);
    return (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor({ path: portrait.source, name: portrait.name });
  }

  /**
   * Ties a portrait to the character's note the GM picks: the portrait then finds its token by that note.
   * A note naming no art yet takes the portrait's (when it is not Atlas's small copy); a portrait showing
   * Atlas's copy takes the art the note names.
   */
  linkNote(portrait: Portrait): void {
    new NotePickerModal(this.app, (note) => {
      this.store.setNote(portrait.id, note.path);
      const art = this.notes.artOf(note);
      if (art && isAtlasCopy(portrait.path)) this.store.replaceImage(portrait.id, { path: art, name: portrait.name, source: portrait.source ?? portrait.path, notePath: note.path });
      if (isAtlasCopy(portrait.path)) return;
      void this.notes.remember(note, portrait.path).then((wrote) => {
        if (wrote) new Notice(t('note.remembered', { field: this.portraitField(), name: note.basename }));
      });
    }).open();
  }

  /** The GM picks the original of an Atlas token copy: shown now, and whenever the token's eye is pressed. */
  chooseOriginal(portrait: Portrait): void {
    const source = portrait.source ?? (isAtlasCopy(portrait.path) ? portrait.path : null);
    const found = source ? this.originals.find({ path: source, name: portrait.name }) : null;
    const modal = new ImagePickerModal(this.app, (file) => {
      if (source) this.options.rememberOriginal(source, file.path);
      this.store.replaceImage(portrait.id, { path: file.path, name: portrait.name, source, notePath: portrait.notePath });
    });
    modal.open();
    // The likeliest original first: its name typed in.
    if (found) modal.inputEl.value = found.basename;
    modal.inputEl.dispatchEvent(new Event('input'));
  }

  unlinkNote(portrait: Portrait): void {
    this.store.setNote(portrait.id, null);
  }

  /** Opens the note in a new tab, never over the Atlas map. */
  openNote(path: string): void {
    void this.app.workspace.openLinkText(path, '', 'tab');
  }
}

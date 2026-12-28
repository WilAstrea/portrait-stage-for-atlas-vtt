import type { SceneLibrary } from '../stage/SceneLibrary';
import type { StageStore } from '../stage/StageStore';
import type { CharacterLinks } from './CharacterLinks';

/**
 * Portraits and scenes still showing Atlas's 400 px copy of a token (shown before its original was
 * found, or by an older version) take the original once one is known.
 */
export function upgradeCopies(store: StageStore, scenes: SceneLibrary, characters: CharacterLinks): void {
  for (const portrait of store.get().portraits) {
    const note = characters.noteFor(portrait);
    if (note) store.setNote(portrait.id, note);
  }
  for (const portrait of store.get().portraits) {
    const path = characters.betterPicture(portrait);
    if (path !== portrait.path) store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source ?? portrait.path, notePath: portrait.notePath });
  }
  scenes.mapPaths((p) => characters.betterPicture(p));
}

/** Every portrait on stage made from a token takes the picture its note or the vault offers now. */
export function refreshPictures(store: StageStore, characters: CharacterLinks): void {
  for (const portrait of store.get().portraits) {
    const path = characters.freshPicture(portrait);
    if (path !== portrait.path) store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source, notePath: portrait.notePath });
  }
}

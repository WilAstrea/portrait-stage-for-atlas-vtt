import { debounce, TFile, type Plugin, type TAbstractFile } from 'obsidian';
import { isImageFile } from './images';
import type { ConditionCatalog } from './atlas/conditionCatalog';
import type { OriginalFinder } from './atlas/originals';
import type { Statblocks } from './atlas/Statblocks';
import type { SceneLibrary } from './stage/SceneLibrary';
import type { StageStore } from './stage/StageStore';

export interface VaultParts {
  readonly store: StageStore;
  readonly scenes: SceneLibrary;
  readonly originals: OriginalFinder;
  readonly catalog: ConditionCatalog;
  readonly statblocks: Statblocks;
  /** A note was renamed or moved. */
  noteMoved(oldPath: string, newPath: string): void;
  /** The originals the GM chose, by Atlas token copy. */
  originalsChosen(): Record<string, string>;
  /** Files or notes changed: portraits showing Atlas's copies and the turn portrait may have better art now. */
  artMayChange(): void;
}

/**
 * The stage follows the vault: pictures and notes renamed or deleted, the index of originals, a note naming
 * new art, and Atlas's settings files, where its conditions are defined. Started once Obsidian has loaded the
 * vault: before that, Obsidian reports every file of the vault as created.
 */
export function followVault(plugin: Plugin, parts: VaultParts): void {
  const { app } = plugin;
  const { store, scenes } = parts;
  const artMayChange = debounce(() => parts.artMayChange(), 1000, true);
  // Only pictures can be originals; other files coming and going change nothing here.
  const onFile = (file: TAbstractFile): void => {
    if (!isImageFile(file)) return;
    parts.originals.invalidate();
    artMayChange();
  };
  plugin.registerEvent(app.vault.on('create', onFile));
  plugin.registerEvent(app.vault.on('delete', onFile));
  plugin.registerEvent(app.vault.on('rename', onFile));
  plugin.registerEvent(app.metadataCache.on('changed', (file) => {
    parts.statblocks.forget(file.path);
    artMayChange();
  }));
  plugin.registerEvent(
    app.vault.on('modify', (file) => {
      if (file.path.startsWith('atlas-vtt/') && (file.name === 'collection.json' || file.name === 'campaign.json')) parts.catalog.invalidate();
    }),
  );
  plugin.registerEvent(
    app.vault.on('rename', (file, oldPath) => {
      if (!(file instanceof TFile)) return;
      for (const p of store.get().portraits) {
        if (p.notePath === oldPath) store.setNote(p.id, file.path);
        if (p.statblockPath === oldPath) store.setStatblock(p.id, file.path);
      }
      parts.statblocks.forget(oldPath);
      parts.noteMoved(oldPath, file.path);
      store.renamePath(oldPath, file.path);
      scenes.renamePath(oldPath, file.path);
      const chosen = parts.originalsChosen();
      for (const [copy, original] of Object.entries(chosen)) if (original === oldPath) chosen[copy] = file.path;
    }),
  );
  plugin.registerEvent(
    app.vault.on('delete', (file) => {
      const portrait = store.get().portraits.find((p) => p.path === file.path);
      if (portrait) store.remove(portrait.id);
    }),
  );
}

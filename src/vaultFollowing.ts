import { debounce, TFile, type Plugin } from 'obsidian';
import type { ConditionCatalog } from './atlas/conditionCatalog';
import type { OriginalFinder } from './atlas/originals';
import type { SceneLibrary } from './stage/SceneLibrary';
import type { StageStore } from './stage/StageStore';

export interface VaultParts {
  readonly store: StageStore;
  readonly scenes: SceneLibrary;
  readonly originals: OriginalFinder;
  readonly catalog: ConditionCatalog;
  /** The originals the GM chose, by Atlas token copy. */
  originalsChosen(): Record<string, string>;
  /** Files or notes changed: portraits showing Atlas's copies and the turn portrait may have better art now. */
  artMayChange(): void;
}

/**
 * The stage follows the vault: pictures and notes renamed or deleted, the index of originals, a note naming
 * new art, and Atlas's settings files, where its conditions are defined.
 */
export function followVault(plugin: Plugin, parts: VaultParts): void {
  const { app } = plugin;
  const { store, scenes } = parts;
  const artMayChange = debounce(() => parts.artMayChange(), 1000, true);
  for (const event of ['create', 'delete', 'rename'] as const) {
    plugin.registerEvent(
      app.vault.on(event as 'create', () => {
        parts.originals.invalidate();
        artMayChange();
      }),
    );
  }
  plugin.registerEvent(app.metadataCache.on('changed', () => artMayChange()));
  plugin.registerEvent(
    app.vault.on('modify', (file) => {
      if (file.path.startsWith('atlas-vtt/') && (file.name === 'collection.json' || file.name === 'campaign.json')) parts.catalog.invalidate();
    }),
  );
  plugin.registerEvent(
    app.vault.on('rename', (file, oldPath) => {
      if (!(file instanceof TFile)) return;
      for (const p of store.get().portraits) if (p.notePath === oldPath) store.setNote(p.id, file.path);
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

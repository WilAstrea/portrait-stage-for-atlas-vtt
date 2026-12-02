import type { EventRef, Plugin } from 'obsidian';
import type { AssetManagerEyes } from './atlas/AssetManagerEyes';
import type { AtlasAssetResolver } from './atlas/atlasAssets';
import type { AtlasMapLink } from './atlas/AtlasMapLink';
import type { AtlasToolbar } from './atlas/AtlasToolbar';
import type { ConditionCatalog } from './atlas/conditionCatalog';
import type { PlayerWindowBridge } from './atlas/PlayerWindowBridge';

/** Atlas tells other views its library changed with this workspace event. */
const ATLAS_ASSETS_CHANGED = 'atlas-vtt:refresh-assets';
/** …and that a collection's or campaign's settings (its conditions among them) changed with this one. */
const ATLAS_SETTINGS_CHANGED = 'atlas-vtt:collection-settings-changed';

/** The workspace's `on` for events Obsidian's types do not list. */
type CustomEvents = { on(name: string, callback: () => void): EventRef };

export interface WorkspaceParts {
  readonly bridge: PlayerWindowBridge;
  readonly eyes: AssetManagerEyes;
  readonly toolbar: AtlasToolbar;
  readonly mapLink: AtlasMapLink;
  readonly resolver: AtlasAssetResolver;
  readonly catalog: ConditionCatalog;
  /** Runs once Obsidian has laid out its windows. */
  ready(): void;
}

/**
 * The player window, the asset manager and the map views may live in any window: each is watched as it
 * opens, and found again when the layout changes. Nothing is looked for before Obsidian has laid out its
 * windows, so starting Obsidian waits on none of it.
 */
export function watchWorkspace(plugin: Plugin, parts: WorkspaceParts): void {
  const { workspace } = plugin.app;
  const { bridge, eyes, toolbar, mapLink } = parts;
  workspace.onLayoutReady(() => {
    plugin.registerEvent(
      workspace.on('window-open', (_win, win) => {
        bridge.watch(win);
        eyes.observe(win.document);
      }),
    );
    plugin.registerEvent(
      workspace.on('window-close', (_win, win) => {
        bridge.unwatch(win);
        eyes.forget(win.document);
      }),
    );
    plugin.registerEvent(
      workspace.on('layout-change', () => {
        bridge.scan();
        toolbar.sync();
        mapLink.sync();
      }),
    );
    plugin.registerEvent(
      workspace.on('active-leaf-change', () => {
        toolbar.sync();
        mapLink.sync();
      }),
    );
    const custom = workspace as unknown as CustomEvents;
    plugin.registerEvent(
      custom.on(ATLAS_ASSETS_CHANGED, () => {
        parts.resolver.forget();
        eyes.rescan();
      }),
    );
    plugin.registerEvent(custom.on(ATLAS_SETTINGS_CHANGED, () => parts.catalog.invalidate()));
    // The main window's document, whichever window has the focus now.
    eyes.observe(workspace.containerEl.ownerDocument);
    workspace.iterateAllLeaves((leaf) => {
      const win = leaf.view.containerEl.ownerDocument.defaultView;
      if (win && win !== window) {
        bridge.watch(win);
        eyes.observe(win.document);
      }
    });
    bridge.scan();
    toolbar.sync();
    mapLink.sync();
    parts.ready();
  });
}

import type { App, WorkspaceLeaf } from 'obsidian';
import type { AtlasMapStore } from './atlasMap';
import { ATLAS_VIEW_TYPE } from './atlasView';

/** What Atlas's plugin tells other plugins: the scene players are shown. */
interface AtlasPlugin {
  readonly presentedScene?: { get(): { filePath: string } | null; onChange(listener: () => void): () => void };
}

function atlasPlugin(app: App): AtlasPlugin | undefined {
  return (app as unknown as { plugins?: { plugins?: Record<string, unknown> } }).plugins?.plugins?.['atlas-vtt'] as AtlasPlugin | undefined;
}

/** Calls `listener` when players are shown another scene. */
export function onSceneShown(app: App, listener: () => void): () => void {
  return atlasPlugin(app)?.presentedScene?.onChange(listener) ?? ((): void => undefined);
}

/** The store of the map players are shown, else of the map view last used, else of any. */
export function shownMapStore(app: App): AtlasMapStore | null {
  const leaves = app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE);
  const storeOf = (leaf: WorkspaceLeaf | undefined): AtlasMapStore | null =>
    (leaf?.view as unknown as { atlasStore?: AtlasMapStore } | undefined)?.atlasStore ?? null;
  const presented = atlasPlugin(app)?.presentedScene?.get()?.filePath;
  const shown = presented ? leaves.find((leaf) => storeOf(leaf)?.getState().mapPath === presented) : undefined;
  const recent = app.workspace.getMostRecentLeaf();
  return storeOf(shown) ?? (recent?.view.getViewType() === ATLAS_VIEW_TYPE ? storeOf(recent) : null) ?? storeOf(leaves[0]);
}

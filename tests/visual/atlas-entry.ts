import { AtlasToolbar } from '../../src/atlas/AtlasToolbar';
import { StageStore } from '../../src/stage/StageStore';
import { SceneLibrary } from '../../src/stage/SceneLibrary';
import { DEFAULT_LOOK } from '../../src/stage/types';
import { TFile } from './panel-shim';
const names = ['knight', 'tiger', 'frog', 'skeleton', 'elf', 'girl'];
const files = names.map((n) => new TFile(`assets/${n}.png`));
const root = document.getElementById('leaf')!;
const atlasState = { isAssetManagerOpen: false, openAssetManager: (tab: string) => { atlasState.isAssetManagerOpen = true; (window as any).openedTab = tab; }, closeAssetManager: () => { atlasState.isAssetManagerOpen = false; } };
const leaf = { view: { containerEl: root, getViewType: () => 'atlas-vtt', atlasStore: { getState: () => atlasState } } };
const app = {
  vault: { getAbstractFileByPath: (p: string) => files.find((f) => f.path === p) ?? null, getResourcePath: (f: TFile) => '/home/claude/atlas-portrait-stage/tests/visual/' + f.path },
  workspace: { getLeavesOfType: () => [leaf], getMostRecentLeaf: () => leaf },
};
const store = new StageStore(null, {}, () => 'sides', () => undefined);
const scenes = new SceneLibrary([], () => undefined);
const host = {
  store, scenes, look: () => DEFAULT_LOOK, onLookChange: () => () => undefined, playerWindowShowing: () => true, playerAspect: () => 1007 / 776,
  onPlayerWindowChange: () => () => undefined, addImage: () => undefined, bringProtagonists: async () => undefined,
  saveScene: () => undefined, loadScene: () => undefined, updateScene: () => undefined,
  toggleAssetManager: () => true, chooseOriginal: () => undefined,
};
const toolbar = new AtlasToolbar(app as never, host as never);
toolbar.sync();
(window as any).t = { store, scenes, toolbar, atlasState };

import './dom-helpers';
import { AtlasToolbar } from '../../src/atlas/AtlasToolbar';
import { StageStore } from '../../src/stage/StageStore';
import { SceneLibrary } from '../../src/stage/SceneLibrary';
import { DEFAULT_LOOK } from '../../src/stage/types';
import { TFile } from './panel-shim';
import { CoachTour } from '../../src/ui/CoachTour';
import { tourSteps } from '../../src/ui/tourSteps';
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
  showTutorial: () => new CoachTour(document, tourSteps(async () => undefined, () => true), 'Escenario de retratos', (done: boolean) => { (window as any).tourDone = done; }).start(),
  combatants: () => (window as any).fight ?? [], changeHp: (id: string, d: number) => { (window as any).hpCalls = [...((window as any).hpCalls ?? []), [id, d]]; return true; },
  onCombatChange: (l: () => void) => { (window as any).redraw = l; return () => undefined; },
  mapConditions: () => [{ id: 'poisoned', name: 'Poisoned', color: '#4caf50' }, { id: 'charmed', name: 'Charmed', color: '#e91e63' }],
  setCondition: () => undefined, setConditionValue: () => undefined, linkNote: () => undefined, unlinkNote: () => undefined, openNote: () => undefined,
};
const toolbar = new AtlasToolbar(app as never, host as never);
toolbar.sync();
(window as any).t = { store, scenes, toolbar, atlasState };

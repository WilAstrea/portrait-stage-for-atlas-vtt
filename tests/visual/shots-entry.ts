import './dom-helpers';
import { liveConditions } from '../../src/stage/conditions';
import { SceneLibrary } from '../../src/stage/SceneLibrary';
import { StageRenderer } from '../../src/stage/StageRenderer';
import { StageStore } from '../../src/stage/StageStore';
import { DEFAULT_LOOK, NO_LIVE, type LiveState } from '../../src/stage/types';
import { StagePanel } from '../../src/ui/StagePanel';
import { TFile } from './panel-shim';

/** The stage and the real panel side by side, with a stand-in for Obsidian and Atlas; `shots.mjs` drives it. */
const files = ['knight', 'tiger', 'frog', 'skeleton', 'elf', 'girl'].map((n) => new TFile(`assets/${n}.png`));
// Its own copy of a picture for each: the stage shows a picture once.
const url = (path: string): string => new URL(`assets/${path.replace(/^.*\//, '').replace(/-\d+/, '')}`, location.href).href;
const app = { vault: { getAbstractFileByPath: (p: string) => new TFile(p), getResourcePath: (f: TFile) => url(f.path), readBinary: () => Promise.reject(new Error('none')) } };
const look = { ...DEFAULT_LOOK, durationMs: 200 };
const store = new StageStore(null, {}, () => look.layout, () => undefined);
const scenes = new SceneLibrary([], () => undefined);
const renderer = new StageRenderer(document.querySelector('.atlas-player-overlays') as HTMLElement, look, url);
const draw = (): void => renderer.render(store.get(), store.getSceneWeather());
store.subscribe(draw);
store.onPulse((pulse) => renderer.pulse(pulse));
draw();

let fight: unknown[] = [];
let told = false;
let rolls: Array<{ id: string; name: string; initiative: number | null }> = [];
const desk = {
  running: () => fight.length > 0, round: () => 2, numbered: () => true, waiting: () => rolls, prepared: () => rolls.length > 0,
  set: (id: string, initiative: number) => {
    rolls = rolls.map((r) => (r.id === id ? { ...r, initiative } : r));
    combat.forEach((l) => l());
  },
  start: () => (console.log('START', JSON.stringify(rolls)), 'started'), launch: () => 'waiting',
};
const combat = new Set<() => void>();
const nothing = (): (() => void) => () => undefined;
const host = new Proxy({
  store, scenes, look: () => look, onLookChange: nothing, onPlayerWindowChange: nothing, playerWindowShowing: () => true, playerAspect: () => 16 / 9,
  fight: { combatants: () => fight, changeHp: () => true, setHealth: () => true, initiative: desk }, narrativeOn: () => told, mapConditions: () => [],
  setNarrative: (on: boolean) => {
    told = on;
    combat.forEach((l) => l());
  },
  onCombatChange: (l: () => void) => {
    combat.add(l);
    return () => combat.delete(l);
  },
} as Record<string, unknown>, { get: (target, key) => target[key as string] ?? (() => undefined) });
new StagePanel(app as never, host as never).mount(document.getElementById('panel') as HTMLElement);

(window as unknown as Record<string, unknown>).shots = {
  store, look, files, renderer,
  /** Conditions by portrait, as Atlas's 5e preset defines them. */
  live(states: Record<string, { conditions?: Array<[string, string, string]>; value?: number } & Partial<Omit<LiveState, 'conditions'>>>) {
    store.setLive(new Map(store.get().portraits.map((p) => {
      const { conditions = [], value, ...rest } = states[p.name] ?? {};
      const definitions = new Map(conditions.map(([name, color, icon]) => [name, { id: name, name, color, icon, valued: value !== undefined }]));
      return [p.id, { ...NO_LIVE, ...rest, conditions: liveConditions([...definitions.keys()], value === undefined ? undefined : Object.fromEntries([...definitions.keys()].map((k) => [k, value])), definitions) }];
    })));
  },
  rolls(entries: typeof rolls) {
    rolls = entries;
    combat.forEach((l) => l());
  },
  fight(entries: unknown[]) {
    fight = entries;
    combat.forEach((l) => l());
  },
};

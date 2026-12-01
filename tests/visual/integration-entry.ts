import './dom-helpers';
import { PlayerWindowBridge } from '../../src/atlas/PlayerWindowBridge';
import { AssetManagerEyes } from '../../src/atlas/AssetManagerEyes';
import { StageStore } from '../../src/stage/StageStore';
import { DEFAULT_LOOK } from '../../src/stage/types';
const store = new StageStore(null, {}, () => 'sides', () => undefined);
const app = { workspace: { getLeavesOfType: () => [] } } as any;
const bridge = new PlayerWindowBridge(app, store, { ...DEFAULT_LOOK, durationMs: 200 }, (p) => '/home/claude/atlas-portrait-stage/tests/visual/' + p);
const images: Record<string, { path: string; name: string }> = {
  tokA: { path: 'assets/knight.png', name: 'Sir Aldren' },
  tokB: { path: 'assets/tiger.png', name: 'Irbis' },
};
const resolver = { cache: new Map<string, any>(), cached(id: string) { return this.cache.get(id); }, async resolve(id: string) { const r = images[id] ?? null; if (r) this.cache.set(id, r); return r; }, forget() {} } as any;
const eyes = new AssetManagerEyes(store, resolver, () => true, (i: any) => ({ path: i.path, name: i.name }));
(window as any).it = { store, bridge, eyes };

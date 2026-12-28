import type { SavedScene, ScenePortrait } from './types';

/** The saved scenes: arrangements of the stage the GM comes back to. */
export class SceneLibrary {
  private scenes: SavedScene[];
  private readonly listeners = new Set<() => void>();

  constructor(initial: readonly SavedScene[], private readonly persist: () => void) {
    this.scenes = [...initial];
  }

  list(): readonly SavedScene[] {
    return this.scenes;
  }

  get(id: string): SavedScene | undefined {
    return this.scenes.find((scene) => scene.id === id);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Saves `portraits` as `name`; a scene of the same name is replaced. Says whether it replaced one. */
  save(name: string, portraits: readonly ScenePortrait[], places?: number): 'created' | 'replaced' {
    const trimmed = name.trim();
    const existing = this.scenes.find((scene) => scene.name.toLowerCase() === trimmed.toLowerCase());
    if (existing) {
      this.change(this.scenes.map((scene) => (scene.id === existing.id ? { ...scene, name: trimmed, portraits: [...portraits], places } : scene)));
      return 'replaced';
    }
    this.change([...this.scenes, { id: crypto.randomUUID(), name: trimmed, portraits: [...portraits], places }]);
    return 'created';
  }

  update(id: string, portraits: readonly ScenePortrait[], places?: number): void {
    this.change(this.scenes.map((scene) => (scene.id === id ? { ...scene, portraits: [...portraits], places } : scene)));
  }

  rename(id: string, name: string): void {
    const trimmed = name.trim();
    if (trimmed === '') return;
    this.change(this.scenes.map((scene) => (scene.id === id ? { ...scene, name: trimmed } : scene)));
  }

  delete(id: string): void {
    this.change(this.scenes.filter((scene) => scene.id !== id));
  }

  /** An image was renamed or moved: the scenes that show it follow. */
  renamePath(oldPath: string, newPath: string): void {
    // A picture, a character's note or a statblock was renamed: the scenes follow each.
    if (!this.scenes.some((scene) => scene.portraits.some((p) => p.path === oldPath || p.notePath === oldPath || p.statblockPath === oldPath))) return;
    const moved = (path: string | null): string | null => (path === oldPath ? newPath : path);
    const renamed = (p: SavedScene['portraits'][number]): SavedScene['portraits'][number] =>
      ({ ...p, path: p.path === oldPath ? newPath : p.path, notePath: moved(p.notePath), statblockPath: moved(p.statblockPath) });
    this.change(this.scenes.map((scene) => ({ ...scene, portraits: scene.portraits.map(renamed) })));
  }

  /** Gives every portrait of every scene the picture `pathFor` says (Atlas's copies their originals); saves only on a change. */
  mapPaths(pathFor: (portrait: SavedScene['portraits'][number]) => string): void {
    let changed = false;
    const scenes = this.scenes.map((scene) => ({
      ...scene,
      portraits: scene.portraits.map((p) => {
        const path = pathFor(p);
        if (path === p.path) return p;
        changed = true;
        return { ...p, path, source: p.source ?? p.path };
      }),
    }));
    if (changed) this.change(scenes);
  }

  private change(scenes: SavedScene[]): void {
    this.scenes = scenes;
    this.persist();
    for (const listener of this.listeners) listener();
  }
}

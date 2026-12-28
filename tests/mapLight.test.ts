import { describe, expect, it } from 'vitest';
import type { AtlasMapState } from '../src/atlas/atlasMap';
import { lightAt } from '../src/atlas/mapLight';
import { readSceneWeather, shownWeather } from '../src/stage/weather';

const brightness = (hex: string | null): number => Math.max(...[1, 3, 5].map((i) => Number.parseInt((hex as string).slice(i, i + 2), 16)));
const token = { id: 't', x: 0, y: 0 };
const map = (extra: Partial<AtlasMapState> = {}): AtlasMapState => ({ lighting: { enabled: true, ambient: 0 }, grid: { size: 100 }, ...extra });
const torch = { x: 0, y: 300, emission: { bright: 20, dim: 40, color: '#ff8000', intensity: 1 } };

describe('the light a figure stands in', () => {
  it('leaves a scene without dynamic lighting alone, and daylight white', () => {
    expect(lightAt({ lighting: { enabled: false, ambient: 0 } }, token)).toBeNull();
    expect(lightAt(map({ lighting: { enabled: true, ambient: 1 } }), undefined)).toBe('#ffffff');
  });

  it('never blacks a figure out', () => {
    expect(brightness(lightAt(map(), token))).toBeGreaterThan(50);
  });

  it('takes the colour of a light within reach, less in its dim ring, none behind its beam', () => {
    const near = lightAt(map({ objects: { lights: { a: torch } } }), token);
    expect(near).toBe('#ff9e3d');
    const dim = lightAt(map({ objects: { lights: { a: { ...torch, y: 600 } } } }), token);
    expect(brightness(dim)).toBeLessThan(brightness(near));
    expect(brightness(dim)).toBeGreaterThan(brightness(lightAt(map(), token)));
    // It stands below the figure and shines down the map, away from it.
    expect(lightAt(map({ objects: { lights: { a: { ...torch, rotation: 180, emission: { ...torch.emission, angle: 60 } } } } }), token)).toBe(lightAt(map(), token));
    expect(lightAt(map({ objects: { lights: { a: { ...torch, hidden: true } } } }), token)).toBe(lightAt(map(), token));
  });

  it('counts the torch another token carries, a zone of its own light, and magical darkness', () => {
    const carried = { objects: { tokens: { b: { id: 'b', x: 100, y: 0, light: torch.emission } } } };
    expect(brightness(lightAt(map(carried), token))).toBe(255);
    const zone = { z: { polygon: [{ x: -50, y: -50 }, { x: 50, y: -50 }, { x: 50, y: 50 }, { x: -50, y: 50 }], ambient: 1 } };
    expect(lightAt(map({ objects: { lightZones: zone } }), token)).toBe('#ffffff');
    const darkness = { d: { x: 0, y: 0, emission: { darkness: true, dim: 15 } }, a: torch };
    expect(lightAt(map({ objects: { lights: darkness } }), token)).toBe(lightAt(map(), token));
  });
});

describe('the weather over the figures', () => {
  it('reads Atlas’s, and leaves out what it does not know or none of it', () => {
    expect(readSceneWeather({ kind: 'snow', direction: 90, speed: 2, density: 0.4 })).toEqual({ kind: 'snow', direction: 90, speed: 1, density: 0.4 });
    expect(readSceneWeather({ kind: 'frogs', density: 1 })).toBeNull();
    expect(readSceneWeather({ kind: 'rain', density: 0 })).toBeNull();
    expect(readSceneWeather(null)).toBeNull();
  });

  it('falls on the figures alone when it is the map’s, on all the stage when it is the GM’s', () => {
    const scene = readSceneWeather({ kind: 'sand' });
    expect(shownWeather('scene', scene)?.over).toBe('figures');
    expect(shownWeather('snow', scene)).toMatchObject({ over: 'stage', weather: { kind: 'snow' } });
    expect(shownWeather('none', scene)).toBeNull();
    expect(shownWeather('scene', null)).toBeNull();
  });
});

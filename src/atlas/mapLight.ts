import type { AtlasLight, AtlasLightZone, AtlasMapState, AtlasPoint, AtlasToken } from './atlasMap';

/** Atlas's own cell, for a map without a grid. */
const CELL_PX = 70;
const DEFAULT_UNIT_DISTANCE = 5;
/** Even in pitch black this much of a figure shows: players must see who speaks. */
const FLOOR = 0.24;

type Rgb = [number, number, number];

const WHITE: Rgb = [1, 1, 1];

function rgb(hex: string | undefined): Rgb {
  const n = /^#[0-9a-f]{6}$/i.test(hex ?? '') ? Number.parseInt((hex as string).slice(1), 16) : null;
  return n === null ? WHITE : [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

const add = (a: Rgb, b: Rgb, times: number): Rgb => [a[0] + b[0] * times, a[1] + b[1] * times, a[2] + b[2] * times];

function within(polygon: readonly AtlasPoint[], { x, y }: AtlasPoint): boolean {
  let inside = false;
  polygon.forEach((a, i) => {
    const b = polygon[(i + polygon.length - 1) % polygon.length] as AtlasPoint;
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  });
  return inside;
}

/** How much of a light reaches `at`: all of it within its bright radius, none beyond its dim one or outside its beam. */
function reach(light: AtlasLight, at: AtlasPoint, pixels: number): number {
  const { bright = 0, dim = 0, angle } = light.emission;
  const [near, far] = [bright * pixels, Math.max(bright, dim) * pixels];
  const distance = Math.hypot(at.x - light.x, at.y - light.y);
  if (distance >= far && distance > 0) return 0;
  if (angle && angle < 360 && distance > pixels) {
    // 0 faces up the map, 90 to the right.
    const towards = (Math.atan2(at.x - light.x, light.y - at.y) * 180) / Math.PI;
    const off = Math.abs(((((towards - (light.rotation ?? 0)) % 360) + 540) % 360) - 180);
    if (off > angle / 2) return 0;
  }
  if (distance <= near) return 1;
  // The dim ring gives half the light, and less towards its edge.
  return 0.55 * (1 - (distance - near) / Math.max(1, far - near)) ** 0.7;
}

/**
 * The light a figure stands in, as the colour Atlas's lighting would multiply its picture by; null for a scene
 * without dynamic lighting. On the map, the scene's light (or its zone's) and what the lights and torches near its
 * token add; off the map, the scene's alone. It does not know of walls: a light behind one still counts.
 */
export function lightAt(map: AtlasMapState | undefined, token: AtlasToken | undefined, unitDistance = DEFAULT_UNIT_DISTANCE): string | null {
  const scene = map?.lighting;
  if (!scene?.enabled) return null;
  let ambient = scene.ambient ?? 0;
  let tint = scene.ambientColor;
  let sum: Rgb | null = null;
  if (token && typeof token.x === 'number' && typeof token.y === 'number') {
    const at: AtlasPoint = { x: token.x, y: token.y };
    for (const zone of Object.values<AtlasLightZone>(map?.objects?.lightZones ?? {})) {
      if (!within(zone.polygon ?? [], at)) continue;
      ambient = zone.ambient ?? ambient;
      tint = zone.ambientColor ?? scene.ambientColor;
    }
    const pixels = (map?.grid?.size || CELL_PX) / (map?.grid?.unitDistanceOverride || unitDistance);
    const placed = Object.values(map?.objects?.lights ?? {}).filter((l) => !l.hidden && (l.activeBelowAmbient ?? 1) >= (scene.ambient ?? 0));
    const carried = Object.values(map?.objects?.tokens ?? {}).flatMap((t) => (t.light && typeof t.x === 'number' && typeof t.y === 'number' ? [{ x: t.x, y: t.y, rotation: t.rotation, emission: t.light }] : []));
    const lights: AtlasLight[] = [...placed, ...carried];
    const dark = lights.some((l) => l.emission.darkness && Math.hypot(at.x - l.x, at.y - l.y) <= (l.emission.dim ?? 0) * pixels);
    if (dark) return hex([0, 0, 0]);
    sum = add([0, 0, 0], rgb(tint), ambient);
    for (const light of lights) if (!light.emission.darkness) sum = add(sum, rgb(light.emission.color), reach(light, at, pixels) * (light.emission.intensity ?? 1));
  }
  return hex(sum ?? add([0, 0, 0], rgb(tint), ambient));
}

function hex(light: Rgb): string {
  // Brighter than white is white, its hue kept.
  const peak = Math.max(1, ...light);
  return `#${light.map((c) => Math.round((FLOOR + (1 - FLOOR) * (c / peak)) * 255).toString(16).padStart(2, '0')).join('')}`;
}

/** The kinds of weather Atlas gives a scene (`WEATHER_KINDS` in Atlas), which the stage draws over its figures. */
export const WEATHER_KINDS = ['rain', 'snow', 'sand', 'embers', 'mist', 'clouds'] as const;
export type WeatherKind = (typeof WEATHER_KINDS)[number];

/** The GM's choice: the scene's own weather, a weather of the stage alone, or none. */
export type StageWeather = 'scene' | 'none' | WeatherKind;

/** The weather of an Atlas scene (`SceneWeather` in Atlas). */
export interface SceneWeather {
  readonly kind: WeatherKind;
  /** Where the wind blows to, degrees clockwise from up. */
  readonly direction: number;
  /** 0 still air, 1 a gale. */
  readonly speed: number;
  /** 0 none, 1 as much as it gets. */
  readonly density: number;
}

const isKind = (value: unknown): value is WeatherKind => WEATHER_KINDS.some((kind) => kind === value);

export const isStageWeather = (value: unknown): value is StageWeather => value === 'scene' || value === 'none' || isKind(value);

/** How the stage's own weather blows: rain and snow fall, the rest crosses the stage. */
const OWN: Readonly<Record<WeatherKind, Omit<SceneWeather, 'kind'>>> = {
  rain: { direction: 192, speed: 0.55, density: 0.5 },
  snow: { direction: 165, speed: 0.25, density: 0.6 },
  sand: { direction: 98, speed: 0.7, density: 0.7 },
  embers: { direction: 20, speed: 0.3, density: 0.6 },
  mist: { direction: 90, speed: 0.25, density: 0.6 },
  clouds: { direction: 110, speed: 0.3, density: 0.6 },
};

/** A map's weather as its store holds it, or null for none or one this version does not know. */
export function readSceneWeather(value: unknown): SceneWeather | null {
  if (typeof value !== 'object' || value === null) return null;
  const { kind, direction, speed, density } = value as Record<string, unknown>;
  if (!isKind(kind)) return null;
  const share = (n: unknown, fallback: number): number => (typeof n === 'number' && Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : fallback);
  const read = { kind, direction: typeof direction === 'number' && Number.isFinite(direction) ? direction : 135, speed: share(speed, 0.3), density: share(density, 0.5) };
  return read.density > 0 ? read : null;
}

/** A weather to draw, over the whole stage or the figures alone. */
export interface ShownWeather {
  readonly weather: SceneWeather;
  readonly over: 'stage' | 'figures';
}

/**
 * What the stage draws: its own weather over all of it, or the scene's over the figures alone, since Atlas
 * already draws it over the map behind them.
 */
export function shownWeather(choice: StageWeather, scene: SceneWeather | null): ShownWeather | null {
  if (choice === 'none') return null;
  if (choice === 'scene') return scene && { weather: scene, over: 'figures' };
  return { weather: { kind: choice, ...OWN[choice] }, over: 'stage' };
}

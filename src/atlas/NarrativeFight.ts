import type { StageStore } from '../stage/StageStore';
import type { NewPortrait } from '../stage/stageState';
import { fightOn, type AtlasMapState } from './atlasMap';
import type { Fighter } from './fighters';

/** A fight told on the stage: kept across restarts, so a fight goes on as it was. */
export interface FightMode {
  /** The map it is on: a fight on any other map leaves the stage alone. */
  readonly map: string;
  /** The combatants the stage was arranged for so far; null until its fight starts. */
  readonly cast: readonly string[] | null;
  /** The portraits out of the scene because they do not fight: they step back in when it ends. */
  readonly benched: readonly string[];
}

export interface NarrativeOptions {
  /** Whether the GM has the stage panel in sight: a fight that starts then is told on the stage. */
  panelOpen(): boolean;
  /** Whether the stage is arranged by the initiative. */
  arranges(): boolean;
  mode(): FightMode | null;
  setMode(mode: FightMode | null): void;
  /** The portrait of a combatant not on stage. */
  portraitOf(fighter: Fighter): NewPortrait;
  /** `n` combatants found no room on the stage. */
  noRoom(n: number): void;
  ended(): void;
}

/**
 * Whether the running fight is told on the stage. A tactical fight needs the screen for its map, so the stage
 * follows only a fight that starts with its panel open, or one the GM switches on; until it ends, or the GM
 * switches it off. Then it arranges the stage: who fights is on it, who does not steps out of the scene.
 */
export class NarrativeFight {
  /** The map as last read, to tell a fight that starts from one a map was opened with. */
  private last: { readonly map: string; readonly on: boolean } | null = null;

  constructor(private readonly stage: StageStore, private readonly options: NarrativeOptions) {}

  /** Switched on for this map, its fight running or yet to start. */
  armed(map: AtlasMapState | undefined): boolean {
    return map?.mapPath != null && this.options.mode()?.map === map.mapPath;
  }

  /** Whether the stage follows the map's fight now. */
  on(map: AtlasMapState | undefined): boolean {
    return fightOn(map) && this.armed(map);
  }

  switch(map: AtlasMapState | undefined, on: boolean): boolean {
    if (!map?.mapPath) return false;
    if (!on) this.finish();
    else if (!this.armed(map)) this.begin(map.mapPath);
    return true;
  }

  /** The map changed: a fight may have started or ended on it. */
  follow(map: AtlasMapState | undefined): void {
    // A map still loading has no fight yet, or that of the map before.
    const now = map?.mapPath && map.mapLoaded !== false ? { map: map.mapPath, on: fightOn(map) } : null;
    const before = this.last;
    this.last = now;
    if (!now || before?.map !== now.map || before.on === now.on) return;
    if (!now.on) {
      if (this.armed(map)) this.finish();
      this.options.ended();
    } else if (!this.armed(map) && this.options.panelOpen() && this.stage.get().visible) {
      this.begin(now.map);
    }
  }

  /** Puts who fights on stage, players' side on the left, and takes who does not out of the scene; later, who joins. */
  arrange(fighters: readonly Fighter[]): void {
    const mode = this.options.mode();
    if (!mode) return;
    const known = new Set(mode.cast ?? []);
    const joined = fighters.filter((f) => !f.hidden && !known.has(f.key));
    if (mode.cast !== null && joined.length === 0) return;
    const fighting = new Set(fighters.flatMap((f) => (f.portrait && !f.hidden ? [f.portrait.id] : [])));
    const idle = mode.cast === null && this.options.arranges() ? this.stage.get().portraits.filter((p) => !p.benched && !fighting.has(p.id)).map((p) => p.id) : [];
    this.options.setMode({ ...mode, cast: [...known, ...joined.map((f) => f.key)], benched: [...mode.benched, ...idle] });
    if (!this.options.arranges()) return;
    this.stage.bench(idle, true);
    this.stage.bench(joined.flatMap((f) => (f.portrait ? [f.portrait.id] : [])), false);
    const missing = joined.filter((f) => !f.portrait).map((f) => ({ ...this.options.portraitOf(f), side: f.players ? ('left' as const) : ('right' as const) }));
    const { left } = this.stage.bringIn(missing.filter((image) => image.path !== ''));
    if (left > 0) this.options.noRoom(left);
  }

  private begin(map: string): void {
    this.finish();
    this.options.setMode({ map, cast: null, benched: [] });
  }

  private finish(): void {
    const mode = this.options.mode();
    if (!mode) return;
    this.options.setMode(null);
    this.stage.bench(mode.benched, false);
    if (mode.cast !== null) this.stage.turnSpotlight(new Set());
  }
}

/** A stored fight, or null for none or a broken one. */
export function readFightMode(value: unknown): FightMode | null {
  const { map, cast, benched } = (value ?? {}) as { map?: unknown; cast?: unknown; benched?: unknown };
  const strings = (list: unknown): string[] => (Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : []);
  return typeof map === 'string' ? { map, cast: Array.isArray(cast) ? strings(cast) : null, benched: strings(benched) } : null;
}

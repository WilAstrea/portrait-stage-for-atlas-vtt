import type { StageStore } from '../stage/StageStore';
import type { LiveState, Vitals } from '../stage/types';
import { vitalsOf, type AtlasToken, type ResourceDefinition } from './atlasMap';

/** Temporary hit points count: a blow they take is a blow. */
const totalOf = (health: Vitals): number => health.current + health.temp;

/** Plays a change of health on whoever shows it. The first reading of anyone plays nothing. */
export class HitWatcher {
  private tokens = new Map<string, number>();
  /** The health of portraits with no token on the map, by portrait. */
  private offMap = new Map<string, Vitals>();

  constructor(private readonly stage: StageStore) {}

  /** Another map: its tokens are read for the first time. */
  forgetTokens(): void {
    this.tokens = new Map();
  }

  /** The tokens the stage shows, of all on the map. */
  watchTokens(tokens: readonly AtlasToken[], shown: ReadonlySet<string>, resources: readonly ResourceDefinition[]): void {
    const seen = new Map<string, number>();
    for (const token of tokens) {
      const hp = vitalsOf(token, resources);
      if (!hp) continue;
      const health = totalOf(hp);
      seen.set(token.id, health);
      const before = this.tokens.get(token.id);
      if (before !== undefined && before !== health && shown.has(token.id)) this.stage.pulse({ kind: 'hit', tokenId: token.id, amount: health - before });
    }
    this.tokens = seen;
  }

  /** The portraits whose health no token holds; another maximum is a correction, not a blow. */
  watchOffMap(live: ReadonlyMap<string, LiveState>): void {
    const seen = new Map<string, Vitals>();
    for (const [id, { tokenId, health }] of live) {
      if (tokenId !== null || !health) continue;
      seen.set(id, health);
      const before = this.offMap.get(id);
      const amount = before?.max === health.max ? totalOf(health) - totalOf(before) : 0;
      if (amount !== 0) this.stage.pulse({ kind: 'hit', tokenId: id, amount });
    }
    this.offMap = seen;
  }
}

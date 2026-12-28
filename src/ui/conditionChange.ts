import type { StageStore } from '../stage/StageStore';
import type { Portrait } from '../stage/types';

/** Writes conditions on a token of the map players are shown. */
export interface ConditionWriter {
  /** Gives the token a condition or takes it off, through Atlas's own store (its undo takes it back). */
  setCondition(tokenId: string, conditionId: string, on: boolean): void;
  /** Sets the level of a valued condition (Exhaustion 3). */
  setConditionValue(tokenId: string, conditionId: string, value: number): void;
}

/**
 * Changes a condition of a portrait: `level` null takes it off, undefined gives it without a level. On the
 * token when the portrait has one on the map (as Atlas's own menu does), else on the portrait itself.
 */
export function changeCondition(portrait: Portrait, conditionId: string, level: number | null | undefined, store: StageStore, host: ConditionWriter): void {
  const { tokenId } = portrait;
  if (!tokenId) {
    store.setOwnCondition(portrait.id, conditionId, level === undefined ? 1 : level);
    return;
  }
  if (level === null) host.setCondition(tokenId, conditionId, false);
  else if (level === undefined) host.setCondition(tokenId, conditionId, true);
  else host.setConditionValue(tokenId, conditionId, level);
  // One it was given before its token came to the map: the token has the say from now on.
  store.setOwnCondition(portrait.id, conditionId, null);
}

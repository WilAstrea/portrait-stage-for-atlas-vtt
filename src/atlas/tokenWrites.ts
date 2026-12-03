import type { AtlasMapActions, AtlasMapState } from './atlasMap';
import { healthChange, type ResourceDefinition } from './health';

type MapState = (AtlasMapState & AtlasMapActions) | undefined;

/**
 * Damage (negative) or healing on the token's health, as Atlas's own health control and Combat+ write it:
 * damage takes temporary hit points first; health that fills with damage (Daggerheart's marks) counts up.
 * Kept between 0 and its maximum. False without the token or its health.
 */
export function writeHp(state: MapState, tokenId: string, delta: number, definitions: readonly ResourceDefinition[]): boolean {
  const token = state?.objects?.tokens?.[tokenId];
  const resources = token ? healthChange(token, definitions, delta) : null;
  if (!state?.updateTokens || !resources) return false;
  // The whole record, from the token as the store holds it now (`resourceUpdate` in Atlas).
  state.updateTokens([{ id: tokenId, changes: { resources } }]);
  return true;
}

/** Gives the token a condition, or takes it off, with the action of Atlas's own menu (its undo works). */
export function writeCondition(state: MapState, tokenId: string, conditionId: string, on: boolean): boolean {
  if (!state?.setTokensCondition || !state.objects?.tokens?.[tokenId]) return false;
  state.setTokensCondition([tokenId], conditionId, on);
  return true;
}

/** Sets the level of a valued condition (Exhaustion 3) on the token. */
export function writeConditionValue(state: MapState, tokenId: string, conditionId: string, value: number): boolean {
  if (!state?.setTokensConditionValue || !state.objects?.tokens?.[tokenId]) return false;
  state.setTokensConditionValue([tokenId], conditionId, value);
  return true;
}

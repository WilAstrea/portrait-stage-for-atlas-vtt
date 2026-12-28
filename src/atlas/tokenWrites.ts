import type { AtlasMapActions, AtlasMapState, AtlasMapStore } from './atlasMap';
import { healthChange, partyResources, vitalsOf, type ResourceDefinition } from './health';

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

/**
 * Damage or healing on the health the played campaign keeps for the first of `characterIds` it keeps any for.
 * Atlas takes a changed value of the view's state as an edit: it writes the campaign's file. False for none.
 */
export function writePartyHp(store: AtlasMapStore | undefined, characterIds: readonly string[], delta: number, definitions: readonly ResourceDefinition[]): boolean {
  const values = store?.getState().partyValues;
  if (!store?.setState || !values) return false;
  for (const id of characterIds) {
    const before = partyResources(values, id);
    if (!before || !vitalsOf({ resources: before }, definitions)) continue;
    const after = healthChange({ resources: before }, definitions, delta);
    if (!after) return false;
    const next: Record<string, unknown> = { ...values };
    for (const [key, value] of Object.entries(values)) {
      const [, character, resource] = readKey(key);
      if (character === id && resource && after[resource]) next[key] = { ...(value as object), ...after[resource] };
    }
    store.setState({ partyValues: next });
    return true;
  }
  return false;
}

/**
 * Links the token on the map to a statblock, or takes it off with null, as Atlas's link dialog changes a token: it starts
 * the resources the statblock supplies, and loses them with it. Its name stays. The library and other maps are left alone.
 */
export function writeStatblock(state: MapState, tokenId: string, statblockPath: string | null, start: Readonly<Record<string, unknown>>): void {
  const token = state?.objects?.tokens?.[tokenId];
  if (!token) return;
  const resources = statblockPath ? { ...token.resources, ...start } : undefined;
  state?.updateTokens?.([{ id: tokenId, changes: { statblockPath: statblockPath ?? undefined, resources, overriddenMax: undefined } }]);
}

/** The parts of a party value's key: campaign, character, resource; none for a broken one. */
function readKey(key: string): string[] {
  try {
    const parts: unknown = JSON.parse(key);
    return Array.isArray(parts) ? parts.map(String) : [];
  } catch {
    return [];
  }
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

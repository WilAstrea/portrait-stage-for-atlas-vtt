import { shownConditions, type ConditionDefinition } from '../stage/conditions';
import type { Showcase, ShowcaseFigure, Vitals } from '../stage/types';
import type { AtlasToken } from './atlasMap';
import { asToken, type Fighter } from './fighters';

export interface TurnPortraitContext {
  readonly key: string;
  /** Whether a turn off the players' side shows nobody. */
  readonly playersOnly: boolean;
  isProtagonist(token: AtlasToken): boolean;
  /** The full-size art of a combatant off the stage, null when it has none. */
  artOf(token: AtlasToken): string | null;
  healthOf(fighter: Fighter): Vitals | null;
  /** The light it stands in. */
  lightOf(token: AtlasToken | undefined): string | null;
  readonly definitions: ReadonlyMap<string, ConditionDefinition>;
}

/** Who holds the turn, as the turn portrait shows them; null when nobody players may see has art. */
export function turnPortrait(fighters: readonly Fighter[], ctx: TurnPortraitContext): Showcase | null {
  const figures: ShowcaseFigure[] = [];
  for (const fighter of fighters) {
    if (!fighter.turn || fighter.hidden) continue;
    if (ctx.playersOnly && !fighter.players && !ctx.isProtagonist(asToken(fighter))) continue;
    const { portrait, token } = fighter;
    const path = portrait?.path ?? ctx.artOf(asToken(fighter));
    if (!path) continue;
    figures.push({
      tokenId: token?.id ?? portrait?.id ?? fighter.key,
      path,
      name: portrait?.name ?? fighter.name,
      flipped: portrait?.flipped ?? false,
      hp: ctx.healthOf(fighter),
      showHp: portrait?.showHp ?? true,
      conditions: shownConditions(token, portrait?.ownConditions, ctx.definitions),
      light: portrait?.lit === false ? null : ctx.lightOf(token),
    });
  }
  return figures.length > 0 ? { key: ctx.key, figures } : null;
}

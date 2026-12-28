import type { NewPortrait } from '../stage/stageState';
import type { AtlasToken } from './atlasMap';
import type { MatchOptions } from './fighters';
import type { FightMode } from './NarrativeFight';
import type { StatblockFields } from './Statblocks';
import type { Portrait } from '../stage/types';

/** What the link with the map asks of the plugin. */
export interface MapLinkOptions extends MatchOptions {
  /** Whether the turn moves the spotlight. */
  turnSpotlight(): boolean;
  /** Whether a fight told on the stage arranges it: who fights enters, who does not steps out. */
  arranges(): boolean;
  /** Whether the GM has the stage panel in sight. */
  panelOpen(): boolean;
  /** The fight told on the stage, kept with the plugin's data. */
  fightMode(): FightMode | null;
  setFightMode(mode: FightMode | null): void;
  /** `n` combatants found no room on the stage. */
  noRoom(n: number): void;
  /** Whose turn shows a turn portrait. */
  showcaseWho(): 'all' | 'players';
  protagonistTag(): string;
  /** The statblock of a portrait, its token on the map aside; null for none. */
  statblockOf(portrait: Portrait): string | null;
  /** What the statblock note at `path` says. */
  statblock(path: string): StatblockFields;
  /** The portrait a map token shows, for one brought in. */
  portraitOf(token: AtlasToken): NewPortrait;
  /** The full-size art of a token for the turn portrait (its note's, or an original), null when it has none. */
  artOf(token: AtlasToken): string | null;
}

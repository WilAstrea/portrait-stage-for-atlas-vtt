import type { Portrait, StageState } from '../stage/types';
import { fightOn, holdsTurn, onPlayersSide, tokenName, type AtlasEntry, type AtlasMapState, type AtlasToken } from './atlasMap';
import { fightHealthKey } from './HealthBook';
import { matchTier, nameKey, nameWords } from './originals';

export interface MatchOptions {
  /** The library tokens that link the note at `path` (none until Atlas's library is read). */
  tokensOfNote(path: string): readonly string[];
  /** Whether `portraitPath` is what the stage shows for a token picture (its original, found or chosen). */
  showsPicture(portraitPath: string, tokenPicture: string, name: string): boolean;
  /** The note of the character named `name`, null when none fits. */
  noteOfName(name: string): string | null;
}

/** A combatant of the running fight, with the portrait that stands for it. */
export interface Fighter {
  /** Its token's id, else one of its own. */
  readonly key: string;
  readonly name: string;
  readonly entry: AtlasEntry;
  /** Its token on the map: the entry's, or for a player at the table the one its portrait stands for. */
  readonly token: AtlasToken | undefined;
  readonly portrait: Portrait | undefined;
  readonly turn: boolean;
  /** Players must not learn of it: never on stage. */
  readonly hidden: boolean;
  readonly players: boolean;
  /** Where its health is kept while Atlas keeps none. */
  readonly healthKey: string;
}

/** The loosest name match that still ties a combatant to a portrait: one name holds the other. */
const LOOSEST_NAME = 2;

/** Ties portraits to the map's tokens and to the fight's combatants. */
export class PortraitMatcher {
  /** Notes found by name: looked for in the whole vault, so remembered until notes or pictures change. */
  private readonly notes = new Map<string, string | null>();

  constructor(private readonly options: MatchOptions) {}

  /** Notes or pictures changed: names are looked up again. */
  forget(): void {
    this.notes.clear();
  }

  /** The library tokens a portrait may be: the one it came from, else those that link its character's note. */
  characterIds({ assetId, notePath }: Pick<Portrait, 'assetId' | 'notePath'>): readonly string[] {
    return assetId ? [assetId] : notePath ? this.options.tokensOfNote(notePath) : [];
  }

  /** Where the health of a character is kept while Atlas keeps none: by its note, else its name. */
  healthKey({ notePath, name }: Pick<Portrait, 'notePath' | 'name'>): string {
    return notePath ?? this.noteOf(name) ?? `name:${nameKey(name)}`;
  }

  /** What a portrait's character is called: its note's name, else the portrait's own. */
  characterName({ notePath, name }: Pick<Portrait, 'notePath' | 'name'>): string {
    const note = notePath ?? this.noteOf(name);
    return note ? note.replace(/^.*\//, '').replace(/\.md$/, '') : name;
  }

  /** The token a portrait shows: by the character's note, the library token, the picture, then the name. */
  tokenOf(portrait: Portrait, tokens: readonly AtlasToken[]): AtlasToken | undefined {
    const visible = tokens.filter((t) => !t.isHidden);
    const note = portrait.notePath;
    return (
      (note ? visible.find((t) => t.notePath === note || t.statblockPath === note) : undefined) ??
      (portrait.assetId ? visible.find((t) => t.assetId === portrait.assetId) : undefined) ??
      visible.find((t) => t.imagePath !== undefined && (t.imagePath === portrait.source || t.imagePath === portrait.path)) ??
      visible.find((t) => t.imagePath !== undefined && this.options.showsPicture(portrait.path, t.imagePath, tokenName(t))) ??
      visible.find((t) => nameKey(tokenName(t)) !== '' && nameKey(tokenName(t)) === nameKey(portrait.name))
    );
  }

  /** The running fight's combatants in the tracker's order, each with its portrait; none outside a fight. */
  fighters(map: AtlasMapState | undefined, portraits: readonly Portrait[]): Fighter[] {
    return fightOn(map) ? this.combatants(map, portraits) : [];
  }

  /** The same of whoever is in the tracker, before the fight too. */
  combatants(map: AtlasMapState | undefined, portraits: readonly Portrait[]): Fighter[] {
    const tokens = map?.objects?.tokens ?? {};
    const entries = map?.initiative?.entries ?? [];
    const own = new Map<AtlasEntry, Portrait | undefined>();
    const taken = new Set<string>();
    const listed = new Set<string>();
    for (const entry of entries) {
      const token = entry.tokenId ? tokens[entry.tokenId] : undefined;
      if (!token) continue;
      listed.add(token.id);
      const portrait = portraits.find((p) => this.tokenOf(p, [token]));
      own.set(entry, portrait);
      if (portrait) taken.add(portrait.id);
    }
    // A combatant with no token is found among the portraits no token took.
    const beside = Object.values(tokens).filter((t) => !listed.has(t.id));
    return entries.flatMap<Fighter>((entry) => {
      const token = entry.tokenId ? tokens[entry.tokenId] : undefined;
      const turn = holdsTurn(entry);
      const hiddenEntry = entry.hiddenFromPlayers === true;
      if (token) {
        const portrait = own.get(entry);
        const name = tokenName(token);
        const healthKey = onPlayersSide(token) ? this.healthKey(portrait ?? { notePath: token.notePath ?? null, name }) : fightHealthKey(token.id);
        return [{ key: token.id, name, entry, token, portrait, turn, hidden: token.isHidden === true || hiddenEntry, players: onPlayersSide(token), healthKey }];
      }
      if (entry.tokenId || !entry.name) return entry.name ? [this.offMap(entry, entry.name, undefined, [], turn, hiddenEntry)] : [];
      const portrait = this.portraitOfEntry(entry, entry.name, portraits.filter((p) => !taken.has(p.id)));
      if (portrait) taken.add(portrait.id);
      return [this.offMap(entry, entry.name, portrait, beside, turn, hiddenEntry)];
    });
  }

  private offMap(entry: AtlasEntry, name: string, portrait: Portrait | undefined, tokens: readonly AtlasToken[], turn: boolean, hidden: boolean): Fighter {
    const id = entry.id ?? name;
    const players = entry.partyMemberId !== undefined;
    return {
      key: `entry:${id}`,
      name,
      entry,
      token: portrait ? this.tokenOf(portrait, tokens) : undefined,
      portrait,
      turn,
      hidden,
      players,
      healthKey: players ? this.healthKey(portrait ?? { notePath: null, name }) : fightHealthKey(id),
    };
  }

  /** The portrait of a combatant with no token: by its character's note, its picture, then its name ("Umbra" finds "Tabaxi_Umbra_fullbody"). */
  private portraitOfEntry(entry: AtlasEntry, name: string, portraits: readonly Portrait[]): Portrait | undefined {
    const note = this.noteOf(name);
    const picture = entry.imagePath;
    return (
      (note ? portraits.find((p) => p.notePath === note) : undefined) ??
      (picture ? portraits.find((p) => p.source === picture || p.path === picture) : undefined) ??
      (picture ? portraits.find((p) => this.options.showsPicture(p.path, picture, name)) : undefined) ??
      closestName(name, portraits)
    );
  }

  private noteOf(name: string): string | null {
    let note = this.notes.get(name);
    if (note === undefined) this.notes.set(name, (note = this.options.noteOfName(name)));
    return note;
  }
}

/** Whether a portrait's name is the character's, or holds it. */
export const sameCharacter = (name: string, portraitName: string): boolean => matchTier(nameWords(name), nameWords(portraitName)) <= LOOSEST_NAME;

/** The portrait named most like `name`; none when two are equally close. */
function closestName(name: string, portraits: readonly Portrait[]): Portrait | undefined {
  const wanted = nameWords(name);
  const tiers = portraits.map((portrait) => ({ portrait, tier: matchTier(wanted, nameWords(portrait.name)) })).filter(({ tier }) => tier <= LOOSEST_NAME);
  const best = Math.min(...tiers.map(({ tier }) => tier));
  const closest = tiers.filter(({ tier }) => tier === best);
  return closest.length === 1 ? closest[0]?.portrait : undefined;
}

/** The token a combatant stands for, or what a token of it would say, for finding its art. */
export const asToken = (fighter: Fighter): AtlasToken => fighter.token ?? { id: fighter.key, name: fighter.name, imagePath: fighter.entry.imagePath };

/** What of the stage a reading of the map depends on: what ties portraits to tokens, and the switches it follows. */
export const tieKey = (state: StageState): string =>
  JSON.stringify([state.effects.turnPortrait, state.effects.light, state.portraits.map((p) => [p.id, p.path, p.notePath, p.statblockPath, p.assetId, p.source, p.name, p.showHp, p.flipped, p.ownConditions])]);

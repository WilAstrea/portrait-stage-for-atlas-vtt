import { TFile, type App } from 'obsidian';
import type { StageStore } from '../stage/StageStore';
import type { Portrait } from '../stage/types';
import { fightOn, tokenName, type AtlasEntry, type AtlasMapActions, type AtlasMapState, type AtlasMapStore } from './atlasMap';
import type { ConditionCatalog } from './conditionCatalog';
import { sameCharacter, type PortraitMatcher } from './fighters';
import { modifierOf, type InitiativeRules, type PartyMember } from './initiativeRules';

/** What came of launching the initiative: a fight, a wait for the players' own rolls, or why there is none. */
export type Launch = 'started' | 'waiting' | 'no-map' | 'nobody' | 'few-cards';

/** A combatant in Atlas's tracker, as the panel lists it before the fight. */
export interface Rolled {
  readonly id: string;
  readonly name: string;
  /** Null while nobody rolled or typed it. */
  readonly initiative: number | null;
}

/** The cards of a deck whose size the rules leave out. */
const DECK = 10;

const waits = (entry: AtlasEntry): boolean => entry.awaitingInitiative === true || (entry.partyMemberId !== undefined && !entry.initiative);

/**
 * Atlas's initiative tracker from the stage's panel: it fills it with who is on stage, rolls, starts the fight, and
 * passes the turns, through the store actions of the tracker's own buttons. The players' rolls are theirs:
 * the GM types them in, or rolls for them one by one.
 */
export class InitiativeDesk {
  /** The map whose fight was launched here and has not started: its numbers are this fight's, not the last one's. */
  private launched: string | null = null;

  constructor(
    private readonly app: App,
    private readonly stage: StageStore,
    private readonly catalog: ConditionCatalog,
    private readonly matcher: PortraitMatcher,
    private readonly store: () => AtlasMapStore | undefined,
  ) {}

  /** The map's state while its scene is loaded: a fight begun before would be lost. */
  private map(): (AtlasMapState & AtlasMapActions) | null {
    const map = this.store()?.getState();
    return map?.mapPath && map.mapLoaded !== false && map.addToInitiative ? map : null;
  }

  private rules(): InitiativeRules {
    return this.catalog.initiativeForMap(this.map()?.mapPath);
  }

  running(): boolean {
    return fightOn(this.map() ?? undefined);
  }

  round(): number {
    return this.map()?.initiative?.round ?? 0;
  }

  /** Whether combatants act by a number of their own; by sides or by cards none is rolled. */
  numbered(): boolean {
    return this.rules().mode === 'turn-order';
  }

  /** Whether everyone has been rolled for from here and only the start is left. */
  prepared(): boolean {
    return this.launched !== null && this.launched === this.map()?.mapPath && !this.running();
  }

  /** Who is in the tracker while no fight runs, in its order. */
  waiting(): Rolled[] {
    const map = this.map();
    if (!map || fightOn(map)) return [];
    const tokens = map.objects?.tokens ?? {};
    return (map.initiative?.entries ?? []).flatMap((entry) => {
      const token = entry.tokenId ? tokens[entry.tokenId] : undefined;
      return entry.id ? [{ id: entry.id, name: (token && tokenName(token)) || entry.name || '?', initiative: waits(entry) ? null : (entry.initiative ?? 0) }] : [];
    });
  }

  /**
   * Everyone on stage joins those already in the tracker, all roll anew, and the fight starts, unless a player's
   * own roll is still to come.
   */
  launch(): Launch {
    if (!this.map()) return 'no-map';
    this.enlist();
    const entries = this.entries();
    if (entries.length === 0) return 'nobody';
    this.launched = this.map()?.mapPath ?? null;
    if (!this.numbered()) return this.start();
    for (const { id, partyMemberId } of entries) if (id && partyMemberId !== undefined) this.askAgain(id);
    this.map()?.rollAllInitiative?.(this.rules().roll, this.modifiers(entries));
    return this.entries().some(waits) ? 'waiting' : this.start();
  }

  start(): Launch {
    const map = this.map();
    if (!map) return 'no-map';
    const rules = this.rules();
    const entries = this.entries();
    if (entries.length === 0) return 'nobody';
    // Atlas's own button refuses a deck too small for everyone; look-alikes may share a card there.
    if (rules.mode === 'cards' && !rules.lookAlikesShare && entries.length > (rules.deck ?? DECK)) return 'few-cards';
    this.launched = null;
    map.startCombat?.(rules);
    return 'started';
  }

  roll(id: string): void {
    const entry = this.entries().find((e) => e.id === id);
    if (entry) this.map()?.rollEntryInitiative?.(id, this.rules().roll, this.modifiers([entry]).get(id) ?? null);
  }

  set(id: string, initiative: number): void {
    this.map()?.updateInitiativeEntry?.(id, { initiative });
  }

  remove(id: string): void {
    this.map()?.removeFromInitiative?.(id);
  }

  clear(): void {
    this.launched = null;
    this.map()?.resetInitiative?.();
  }

  next(): void {
    if (this.running()) this.map()?.nextTurn?.();
  }

  previous(): void {
    if (this.running()) this.map()?.previousTurn?.();
  }

  end(): void {
    this.map()?.endCombat?.();
  }

  private entries(): readonly AtlasEntry[] {
    return this.map()?.initiative?.entries ?? [];
  }

  /** A number once given is no wait to Atlas until it is taken back, which a number of 0 alone would not do. */
  private askAgain(id: string): void {
    this.map()?.updateInitiativeEntry?.(id, { initiative: 0 });
    this.map()?.updateInitiativeEntry?.(id, { awaitingInitiative: true });
  }

  /** Puts in the tracker whoever is on stage, in the scene, and not in it yet. */
  private enlist(): void {
    const map = this.map();
    if (!map) return;
    const { portraits, places } = this.stage.get();
    const listed = new Set(this.matcher.combatants(map, portraits).flatMap((f) => (f.portrait ? [f.portrait.id] : [])));
    const members = new Set((map.initiative?.entries ?? []).map((entry) => entry.partyMemberId));
    const party = this.catalog.partyForMap(map.mapPath).filter(({ id }) => !members.has(id));
    const tokens = Object.values(map.objects?.tokens ?? {});
    const inTracker = new Set((map.initiative?.entries ?? []).map((entry) => entry.tokenId));
    for (const portrait of [...portraits].sort((a, b) => a.slot - b.slot)) {
      if (portrait.benched || listed.has(portrait.id)) continue;
      const token = this.matcher.tokenOf(portrait, tokens);
      // One token for two portraits fights once.
      if (token && inTracker.has(token.id)) continue;
      if (token) {
        inTracker.add(token.id);
        map.addToInitiative?.({ ...NEW, tokenId: token.id, name: tokenName(token), imagePath: token.imagePath ?? '', isNPC: true, ...(token.statblockPath && { statblockPath: token.statblockPath }) });
      } else {
        this.enlistOffMap(map, portrait, party, portrait.slot < places / 2);
      }
    }
  }

  /** A combatant with no token: a player of the collection's party, or by the side it stands on, a player or an enemy. */
  private enlistOffMap(map: AtlasMapActions, portrait: Portrait, party: readonly PartyMember[], onPlayersSide: boolean): void {
    const imagePath = portrait.source ?? portrait.path;
    const member = party.find((m) => m.imagePath !== undefined && m.imagePath === imagePath) ?? party.find((m) => sameCharacter(m.name, portrait.name));
    const player = member?.id ?? (onPlayersSide ? `portrait-stage:${portrait.id}` : undefined);
    map.addToInitiative?.({
      ...NEW,
      name: member?.name ?? this.matcher.characterName(portrait),
      imagePath: member?.imagePath ?? imagePath,
      isNPC: player === undefined,
      ...(player !== undefined && { partyMemberId: player }),
    });
  }

  /** What each combatant's statblock adds to its roll, by its id in the tracker. */
  private modifiers(entries: readonly AtlasEntry[]): Map<string, number> {
    const tokens = this.map()?.objects?.tokens ?? {};
    const rules = this.rules();
    const found = new Map<string, number>();
    for (const { id, tokenId } of entries) {
      const path = tokenId ? tokens[tokenId]?.statblockPath : undefined;
      const modifier = path ? modifierOf(this.statblock(path), rules) : null;
      if (id && modifier !== null) found.set(id, modifier);
    }
    return found;
  }

  /** A statblock note's fields: its properties, and what Fantasy Statblocks read of it. */
  private statblock(path: string): Record<string, unknown> {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) return {};
    const properties = (this.app.metadataCache.getFileCache(file)?.frontmatter ?? {}) as Record<string, unknown>;
    const name = typeof properties.name === 'string' ? properties.name : file.basename;
    const bestiary = (window as unknown as { FantasyStatblocks?: { getCreatureFromBestiary?(name: string): Record<string, unknown> | null } }).FantasyStatblocks;
    try {
      return { ...bestiary?.getCreatureFromBestiary?.(name), ...properties };
    } catch {
      // It has not read the vault yet.
      return properties;
    }
  }
}

const NEW = { initiative: 0, awaitingInitiative: true, initiativeModifier: 0 } as const;

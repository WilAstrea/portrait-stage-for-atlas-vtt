import type { App } from 'obsidian';
import type { ConditionDefinition } from '../stage/conditions';
import type { ResourceDefinition } from './atlasMap';
import { readParty, readRules, type InitiativeRules, type PartyMember } from './initiativeRules';

const COLLECTIONS = 'atlas-vtt/collections/';
const CAMPAIGNS = 'atlas-vtt/campaigns/';
/** The campaign this device's online table plays (`CampaignPlay` in Atlas), in the vault's local storage. */
const TABLE_CAMPAIGN_KEY = 'atlas-vtt:table-campaign';
/** How deep a settings file is searched for its list of conditions. */
const MAX_DEPTH = 4;

interface Source {
  readonly path: string;
  /** A campaign's id inside its file; null for a collection, which its folder names. */
  readonly campaignId: string | null;
  readonly conditions: readonly ConditionDefinition[];
  /** The collection's or campaign's token resources, its hit points among them. */
  readonly resources: readonly ResourceDefinition[];
  /** How far a cell of the map spans, in the game's units. */
  readonly unitDistance?: number;
  readonly initiative: InitiativeRules;
  /** The players at the table; a collection's alone. */
  readonly party: readonly PartyMember[];
}

function isDefinition(value: unknown): value is ConditionDefinition {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === 'string' && typeof v.name === 'string' && typeof v.color === 'string';
}

/** The settings in a settings file (the object holding its conditions), wherever its version keeps them. */
function findSettings(value: unknown, depth = 0): Record<string, unknown> | null {
  if (typeof value !== 'object' || value === null || depth > MAX_DEPTH) return null;
  const record = value as Record<string, unknown>;
  const list = record.conditions;
  if (Array.isArray(list) && list.every(isDefinition)) return record;
  for (const child of Object.values(record)) {
    if (typeof child !== 'object' || child === null || Array.isArray(child)) continue;
    const found = findSettings(child, depth + 1);
    if (found) return found;
  }
  return null;
}

/**
 * The conditions and token resources Atlas's collections and campaigns define, read from their files (`collection.json`,
 * `campaign.json`): Atlas has no API for them. A map plays by the campaign its table plays, else by the
 * collection its scene lies in, as Atlas's `rulesForMap` decides.
 */
export class ConditionCatalog {
  private sources: Source[] | null = null;
  private reading: Promise<void> | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(private readonly app: App) {}

  /** Calls `listener` when the definitions were read anew. */
  onChange(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Atlas's settings changed: read them again. */
  invalidate(): void {
    this.sources = null;
    void this.load();
  }

  /** Every definition by id, whichever collection or campaign defines it; empty until read. */
  byId(): Map<string, ConditionDefinition> {
    if (!this.sources) void this.load();
    const map = new Map<string, ConditionDefinition>();
    for (const source of this.sources ?? []) for (const condition of source.conditions) if (!map.has(condition.id)) map.set(condition.id, condition);
    return map;
  }

  /** The conditions tokens on the map at `mapPath` may carry, in their collection's order. */
  forMap(mapPath: string | null | undefined): readonly ConditionDefinition[] {
    return this.sourceOf(mapPath)?.conditions ?? [];
  }

  /** The token resources of the map at `mapPath`: which one is health, and how it counts. */
  resourcesForMap(mapPath: string | null | undefined): readonly ResourceDefinition[] {
    return this.sourceOf(mapPath)?.resources ?? [];
  }

  /** How far a cell of the map at `mapPath` spans, in the units its lights are measured in. */
  unitDistanceForMap(mapPath: string | null | undefined): number | undefined {
    return this.sourceOf(mapPath)?.unitDistance;
  }

  /** How the fights of the map at `mapPath` go. */
  initiativeForMap(mapPath: string | null | undefined): InitiativeRules {
    return this.sourceOf(mapPath)?.initiative ?? readRules({});
  }

  /** The players at the table of the collection the map lies in, whatever campaign is played. */
  partyForMap(mapPath: string | null | undefined): readonly PartyMember[] {
    return this.collectionOf(mapPath)?.party ?? [];
  }

  /** The rules a map plays by: its table's campaign, else its scene's collection. */
  private sourceOf(mapPath: string | null | undefined): Source | undefined {
    if (!this.sources) void this.load();
    const sources = this.sources ?? [];
    const played = this.app.loadLocalStorage(TABLE_CAMPAIGN_KEY) as unknown;
    const campaign = typeof played === 'string' ? sources.find((s) => s.campaignId === played) : undefined;
    if (campaign) return campaign;
    return this.collectionOf(mapPath);
  }

  private collectionOf(mapPath: string | null | undefined): Source | undefined {
    const folder = mapPath?.startsWith(COLLECTIONS) ? mapPath.slice(COLLECTIONS.length).split('/')[0] : undefined;
    return this.sources?.find((s) => s.campaignId === null && folder !== undefined && s.path === `${COLLECTIONS}${folder}/collection.json`);
  }

  private load(): Promise<void> {
    this.reading ??= this.read().finally(() => {
      this.reading = null;
    });
    return this.reading;
  }

  private async read(): Promise<void> {
    const files = this.app.vault
      .getFiles()
      .filter((f) => (f.path.startsWith(COLLECTIONS) && f.name === 'collection.json') || (f.path.startsWith(CAMPAIGNS) && f.name === 'campaign.json'));
    const sources: Source[] = [];
    for (const file of files) {
      try {
        const json = JSON.parse(await this.app.vault.cachedRead(file)) as unknown;
        const settings = findSettings(json);
        if (!settings) continue;
        const id = file.name === 'campaign.json' ? (json as { id?: unknown }).id : null;
        const { unitDistance } = (settings.gridDefaults ?? {}) as { unitDistance?: unknown };
        const resources = Array.isArray(settings.resources) ? (settings.resources as ResourceDefinition[]) : [];
        sources.push({
          path: file.path,
          campaignId: typeof id === 'string' ? id : null,
          conditions: settings.conditions as ConditionDefinition[],
          resources,
          initiative: readRules(settings),
          party: readParty(settings.party),
          ...(typeof unitDistance === 'number' && unitDistance > 0 && { unitDistance }),
        });
      } catch {
        // A file being written, or another version's: skipped until it reads.
      }
    }
    this.sources = sources;
    for (const listener of this.listeners) listener();
  }
}

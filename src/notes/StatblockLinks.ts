import { Notice, type App } from 'obsidian';
import type { AtlasAssetResolver } from '../atlas/atlasAssets';
import type { AtlasMapLink } from '../atlas/AtlasMapLink';
import type { Statblocks } from '../atlas/Statblocks';
import { t } from '../i18n';
import type { StageStore } from '../stage/StageStore';
import type { Portrait } from '../stage/types';
import { StatblockPickerModal } from '../ui/StatblockPickerModal';

/**
 * The statblock a portrait fights with: the one the GM linked to it, else the one of its library token in
 * Atlas, else its character's note when that is a statblock itself.
 */
export function statblockOfPortrait(portrait: Portrait, resolver: AtlasAssetResolver, statblocks: Statblocks): string | null {
  if (portrait.statblockPath) return portrait.statblockPath;
  const { assetId, notePath } = portrait;
  const linked = resolver.statblockOf(assetId ? [assetId] : notePath ? resolver.tokensOfNote(notePath) : []);
  return linked ?? (notePath && statblocks.isStatblock(notePath) ? notePath : null);
}

/** Links portraits to statblocks from the panel, as Atlas's own dialog links tokens. */
export class StatblockLinks {
  constructor(private readonly app: App, private readonly store: StageStore, private readonly statblocks: Statblocks, private readonly mapLink: AtlasMapLink) {}

  /** The statblock the portrait takes its health and initiative from, whoever linked it. */
  of(portrait: Portrait): string | null {
    return this.mapLink.statblockOf(portrait);
  }

  /** The GM picks the portrait's statblock. */
  link(portrait: Portrait): void {
    new StatblockPickerModal(this.app, this.statblocks, ({ path, name }) => void this.give(portrait, path, name)).open();
  }

  /** Takes off the statblock linked here; one linked in Atlas is taken off there. */
  unlink(portrait: Portrait): void {
    this.store.setStatblock(portrait.id, null);
    this.mapLink.statblockChanged(portrait, null);
  }

  private async give(portrait: Portrait, path: string, name: string): Promise<void> {
    // Its block is read first: a token on the map takes its values once, now.
    await this.statblocks.load(path);
    this.store.setStatblock(portrait.id, path);
    this.mapLink.statblockChanged(portrait, path);
    const { health, modifier } = this.mapLink.statblockSays(path);
    const says = [
      health ? t('statblock.hp', { n: health.max }) : t('statblock.noHp'),
      ...(modifier === null ? [] : [t('statblock.initiative', { n: modifier < 0 ? `−${-modifier}` : `+${modifier}` })]),
    ];
    new Notice(`${portrait.name}: ${name} (${says.join(', ')})`);
  }
}

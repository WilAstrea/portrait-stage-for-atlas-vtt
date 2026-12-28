import { Notice } from 'obsidian';
import type { AtlasAssetResolver } from './atlas/atlasAssets';
import type { MapLinkOptions } from './atlas/AtlasMapLink';
import type { OriginalFinder } from './atlas/originals';
import type { PluginData } from './data';
import { t } from './i18n';
import type { CharacterLinks } from './notes/CharacterLinks';
import type { CharacterNotes } from './notes/characterNotes';

export interface MapLinkParts {
  readonly data: PluginData;
  readonly characters: CharacterLinks;
  readonly notes: CharacterNotes;
  readonly resolver: AtlasAssetResolver;
  readonly originals: OriginalFinder;
  readonly panelOpen: () => boolean;
  readonly save: () => void;
}

/** What the link with the map asks of the settings, the characters' notes and the vault's pictures. */
export function mapLinkOptions({ data, characters, notes, resolver, originals, panelOpen, save }: MapLinkParts): MapLinkOptions {
  return {
    turnSpotlight: () => data.initiativeLink,
    arranges: () => data.fightArranges,
    panelOpen,
    fightMode: () => data.fightMode,
    setFightMode: (mode) => {
      data.fightMode = mode;
      save();
    },
    noRoom: (n) => void new Notice(t('combat.noRoom', { n })),
    showcaseWho: () => data.look.showcaseWho,
    protagonistTag: () => data.protagonistTag,
    portraitOf: (token) => characters.tokenPortrait(token),
    artOf: (token) => characters.artOf(token),
    tokensOfNote: (path) => resolver.tokensOfNote(path),
    noteOfName: (name) => notes.noteByName(name)?.path ?? null,
    showsPicture: (portraitPath, picture, name) => originals.pathFor({ path: picture, name }) === portraitPath,
  };
}

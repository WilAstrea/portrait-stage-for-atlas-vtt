import { TFile, type App, type TAbstractFile } from 'obsidian';

const IMAGE_EXTENSIONS = new Set(['png', 'webp', 'gif', 'avif', 'jpg', 'jpeg', 'svg', 'bmp']);

export function isImageFile(file: TAbstractFile | null): file is TFile {
  return file instanceof TFile && IMAGE_EXTENSIONS.has(file.extension.toLowerCase());
}

/** A URL any window of this app can load the vault image from. */
export function imageUrl(app: App, path: string): string | null {
  const file = app.vault.getAbstractFileByPath(path);
  return isImageFile(file) ? app.vault.getResourcePath(file) : null;
}

/** The vault image an Obsidian drag carries (a file from the file explorer, or a link), or null. */
export function imageFromDrop(app: App, data: DataTransfer | null): TFile | null {
  if (!data) return null;
  const text = data.getData('text/plain').trim();
  const candidates: string[] = [];
  if (text.startsWith('obsidian://')) {
    try {
      const file = new URL(text).searchParams.get('file');
      if (file) candidates.push(file);
    } catch {
      // Not a URL after all.
    }
  }
  const link = /^!?\[\[([^\]|#]+)/.exec(text)?.[1];
  if (link) candidates.push(link);
  if (candidates.length === 0 && text !== '') candidates.push(text);
  for (const candidate of candidates) {
    const direct = app.vault.getAbstractFileByPath(candidate);
    if (isImageFile(direct)) return direct;
    const linked = app.metadataCache.getFirstLinkpathDest(candidate, '');
    if (isImageFile(linked)) return linked;
  }
  return null;
}

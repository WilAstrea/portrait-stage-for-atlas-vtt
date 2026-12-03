import type { App } from 'obsidian';
import { imageUrl } from '../images';

/** Height of the panel's small copies: twice what a slot shows, for sharp screens. */
const THUMB_PX = 320;
/** Pictures made small at once: big originals take a while to decode, and the panel must stay responsive. */
const AT_ONCE = 2;

interface Made {
  readonly url: string;
  readonly height: number;
}

/** Small copies by the picture's resource URL (which changes when the file does), kept while Obsidian runs. */
const made = new Map<string, Promise<Made | null>>();
const queue: Array<() => void> = [];
let running = 0;

function next(): void {
  if (running >= AT_ONCE) return;
  const job = queue.shift();
  if (!job) return;
  running++;
  job();
}

function load(url: string): Promise<HTMLImageElement> {
  const image = createEl('img', { attr: { src: url, decoding: 'async' } });
  return image.decode().then(() => image);
}

/** A small copy of the picture at `url`, made once: the panel draws itself often, a full-size original each time is slow. */
function smallCopy(url: string): Promise<Made | null> {
  const known = made.get(url);
  if (known) return known;
  const job = new Promise<Made | null>((resolve) => {
    queue.push(() => {
      void load(url)
        .then(async (image) => {
          const height = image.naturalHeight;
          if (height <= THUMB_PX) return { url, height };
          const canvas = createEl('canvas');
          canvas.height = THUMB_PX;
          canvas.width = Math.max(1, Math.round((image.naturalWidth / height) * THUMB_PX));
          canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);
          const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/webp', 0.86));
          return { url: blob ? URL.createObjectURL(blob) : url, height };
        })
        .catch(() => null)
        .then(resolve)
        .finally(() => {
          running--;
          next();
        });
    });
    next();
  });
  made.set(url, job);
  return job;
}

/** Drops every small copy made so far: the next draw makes them again from the files. */
export function forgetThumbnails(): void {
  for (const job of made.values()) void job.then((small) => small?.url.startsWith('blob:') && URL.revokeObjectURL(small.url));
  made.clear();
}

/** Shows the picture at `path` small in `img`, from a copy made once; a failed copy shows the picture itself. */
export function thumbnail(app: App, path: string, img: HTMLImageElement): void {
  const url = imageUrl(app, path);
  if (!url) return;
  void smallCopy(url).then((small) => {
    img.src = small?.url ?? url;
  });
}

/** The full height of the picture at `path` when the panel has already made it small; null when it does not know. */
export async function naturalHeight(app: App, path: string): Promise<number | null> {
  const url = imageUrl(app, path);
  const known = url ? made.get(url) : undefined;
  return known ? ((await known)?.height ?? null) : null;
}

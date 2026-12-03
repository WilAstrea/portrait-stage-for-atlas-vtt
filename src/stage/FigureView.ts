import { CONDITION_ICON_PATHS, CONDITION_ICON_VIEW_BOX } from './conditionIcons';
import { dominant, VFX_KINDS, type LiveCondition, type VfxKind } from './conditions';
import type { Vitals } from './types';

/** Turns a vault path into a URL the player window can load. */
export type ResolveUrl = (path: string) => string | null;

interface ParticleLook {
  readonly glyph: string;
  readonly color: string;
  readonly mode: 'rise' | 'fall' | 'orbit' | 'twinkle';
  readonly count: number;
  /** Seconds one particle lives. */
  readonly life: number;
}

/** The particles some conditions add: hearts for a charm, bubbles for poison, stars around a stunned head… */
const PARTICLES: Partial<Record<VfxKind, ParticleLook>> = {
  charm: { glyph: '♥', color: '#ff6fae', mode: 'rise', count: 6, life: 3.2 },
  poison: { glyph: '●', color: 'rgba(130, 230, 90, .85)', mode: 'rise', count: 9, life: 2.6 },
  sleep: { glyph: 'z', color: '#d6e6ff', mode: 'rise', count: 4, life: 3.6 },
  frozen: { glyph: '❄', color: '#c7ecff', mode: 'twinkle', count: 7, life: 2.4 },
  stun: { glyph: '✦', color: '#ffe066', mode: 'orbit', count: 3, life: 2.2 },
  confused: { glyph: '?', color: '#ffe8a3', mode: 'orbit', count: 2, life: 3 },
  burn: { glyph: '•', color: '#ffa040', mode: 'rise', count: 10, life: 1.8 },
  bleed: { glyph: '•', color: '#d0101e', mode: 'fall', count: 6, life: 2 },
  arcane: { glyph: '✧', color: '#cfa8ff', mode: 'rise', count: 7, life: 3 },
  fear: { glyph: '!', color: '#d8c4ff', mode: 'twinkle', count: 2, life: 1.6 },
};
/** An original that has not loaded by then enters as its small copy. */
const PREVIEW_AFTER_MS = 180;

const wait = (ms: number): Promise<void> => new Promise((resolve) => window.setTimeout(resolve, ms));

/** A figure shows the particles of at most this many of its conditions. */
const MAX_PARTICLE_KINDS = 2;
const HEAL_SPARKS = 8;

/** A hue Atlas's own badges darken their glyph on (`isLightBadgeColor` in Atlas). */
function isLight(hex: string): boolean {
  const n = Number.parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 186;
}

function glowOf(hex: string): string {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, .65)`;
}

/** Same particles for the same seed: a redraw does not reshuffle them. */
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * One figure on stage (a portrait, or the turn portrait): its picture, which keeps its proportions and
 * fades to another, and what the map tells of it: condition badges and effects, its health under it, the
 * blows it takes. Positioning is its owner's.
 */
export class FigureView {
  readonly root: HTMLDivElement;
  readonly light: HTMLDivElement;
  private readonly motion: HTMLDivElement;
  private readonly figure: HTMLDivElement;
  private readonly hit: HTMLDivElement;
  private readonly particles: HTMLDivElement;
  private readonly badges: HTMLDivElement;
  private readonly hpFill: HTMLDivElement;
  private readonly hpText: HTMLDivElement;
  private image: HTMLImageElement;
  private path: string;
  private conditionsKey = '';

  /**
   * `preview` is a small picture of the same figure (Atlas's 400 px copy of its token): shown while a large
   * original takes long to load, from a network drive say, so the figure enters at once and sharpens after.
   */
  constructor(
    parent: HTMLElement,
    className: string,
    path: string,
    private readonly resolveUrl: ResolveUrl,
    private readonly duration: () => number,
    private readonly preview: string | null = null,
  ) {
    // Made in its place, in its own window's document (the player window's), hidden until it can paint.
    this.root = parent.createDiv({ cls: `${className} aps-pending` });
    this.light = this.root.createDiv({ cls: 'aps-light' });
    this.motion = this.light.createDiv({ cls: 'aps-motion' });
    this.figure = this.motion.createDiv({ cls: 'aps-figure' });
    this.path = path;
    this.image = this.makeImage(path);
    // Beside the picture, not in it: the flash keeps its red or green whatever tint a condition gives the picture.
    this.hit = this.motion.createDiv({ cls: 'aps-hit' });
    this.particles = this.motion.createDiv({ cls: 'aps-particles' });
    this.badges = this.root.createDiv({ cls: 'aps-badges' });
    const hp = this.root.createDiv({ cls: 'aps-hp' });
    this.hpFill = hp.createDiv({ cls: 'aps-hp-fill' });
    this.hpText = hp.createDiv({ cls: 'aps-hp-text' });
    this.setMask(path);
  }

  /** Resolves once the picture can paint, with its proportions on the box. */
  async ready(): Promise<void> {
    const full = this.image;
    const loaded = full.decode().then(
      () => true,
      () => false,
    );
    const previewUrl = this.preview && this.preview !== this.path ? this.resolveUrl(this.preview) : null;
    const quick = previewUrl ? await Promise.race([loaded, wait(PREVIEW_AFTER_MS).then(() => null)]) : await loaded;
    // Another picture was asked for meanwhile: it takes over on its own.
    if (this.image !== full) return;
    if (quick !== null || !previewUrl) {
      this.setRatio(full);
      return;
    }
    // The original is slow: the small copy stands in until it has loaded.
    full.classList.add('aps-pending');
    const small = this.makeImage(this.preview as string);
    this.image = small;
    await small.decode().catch(() => undefined);
    if (this.image !== small) return;
    this.setRatio(small);
    void loaded.then((ok) => {
      if (!ok || this.image !== small) return;
      this.image = full;
      this.setRatio(full);
      full.classList.remove('aps-pending');
      this.fadeIn(full);
    });
  }

  get side(): 'left' | 'right' {
    return this.root.dataset.side === 'left' ? 'left' : 'right';
  }

  setFlipped(flipped: boolean): void {
    this.figure.classList.toggle('is-flipped', flipped);
    this.hit.classList.toggle('is-flipped', flipped);
  }

  /** Another picture of the same figure (an expression): the new one fades in over the old. */
  setImage(path: string): void {
    if (path === this.path) return;
    this.path = path;
    // A picture still loading is not wanted any more.
    this.figure.querySelectorAll('img.aps-pending').forEach((img) => img.remove());
    const incoming = this.makeImage(path);
    incoming.classList.add('aps-pending');
    this.image = incoming;
    void incoming.decode().catch(() => undefined).then(() => {
      // Pictures load in any order from a slow drive: a later choice must not end up under an earlier one.
      if (this.image !== incoming) {
        incoming.remove();
        return;
      }
      this.setRatio(incoming);
      this.setMask(path);
      incoming.classList.remove('aps-pending');
      this.fadeIn(incoming);
    });
  }

  /** Shows `image` over the pictures before it, then removes them all: none may stay behind a transparent figure. */
  private fadeIn(image: HTMLImageElement): void {
    const clear = (): void => this.figure.querySelectorAll('img').forEach((img) => {
      if (img !== image) img.remove();
    });
    const fade = image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: this.duration(), easing: 'ease' });
    fade.onfinish = clear;
    fade.oncancel = clear;
  }


  /** Atlas's badges over the figure, and the effect of its conditions on it. */
  setConditions(conditions: readonly LiveCondition[]): void {
    const key = conditions.map((c) => `${c.id}:${c.value ?? ''}:${c.color}:${c.icon ?? ''}`).join('|');
    if (key === this.conditionsKey) return;
    this.conditionsKey = key;
    const first = dominant(conditions);
    for (const kind of VFX_KINDS) this.root.classList.toggle(`vfx-${kind}`, first?.vfx === kind);
    if (first) this.root.style.setProperty('--aps-cond-glow', glowOf(first.color));
    this.badges.empty();
    for (const condition of conditions) this.badge(condition);
    const kinds = [...new Set(conditions.map((c) => c.vfx))].filter((k) => PARTICLES[k]).slice(0, MAX_PARTICLE_KINDS);
    this.particles.empty();
    kinds.forEach((kind, salt) => {
      const look = PARTICLES[kind] as ParticleLook;
      for (let i = 0; i < look.count; i++) this.particle(this.particles, look, i, salt);
    });
  }

  /** The health bar under the figure, while `visible`. */
  setHealth(hp: Vitals | null, visible: boolean): void {
    const shown = visible && hp !== null && hp.max > 0;
    this.root.classList.toggle('has-hp', shown);
    if (!hp || hp.max <= 0) return;
    const share = Math.max(0, Math.min(1, hp.current / hp.max));
    this.hpFill.style.width = `${share * 100}%`;
    this.hpFill.style.setProperty('--aps-hp-color', share > 0.5 ? '#22c55e' : share > 0.25 ? '#eab308' : '#ef4444');
    this.hpText.textContent = hp.temp > 0 ? `${hp.current}/${hp.max} +${hp.temp}` : `${hp.current}/${hp.max}`;
    this.root.classList.toggle('has-temp-hp', hp.temp > 0);
  }

  /** A blow (negative) or healing: the silhouette flashes red or green, the figure jolts or glows, the number rises. */
  hitBy(amount: number, reducedMotion: boolean): void {
    if (amount === 0 || !this.root.isConnected) return;
    const damage = amount < 0;
    this.hit.style.background = damage ? 'rgba(255, 30, 30, .9)' : 'rgba(80, 255, 140, .8)';
    this.hit.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: damage ? 600 : 1100, easing: 'ease-out' });
    if (damage && !reducedMotion) {
      const jolt = [0, -2.4, 2, -1.4, 0.8, 0].map((x) => ({ transform: `translateX(${x}%)` }));
      this.light.animate(jolt, { duration: 420, easing: 'ease-out', composite: 'add' });
    }
    if (!damage) this.sparks();
    const number = this.root.createDiv({ cls: `aps-float ${damage ? 'is-damage' : 'is-heal'}`, text: damage ? `${amount}` : `+${amount}` });
    number.addEventListener('animationend', () => number.remove(), { once: true });
  }

  private sparks(): void {
    const look: ParticleLook = { glyph: '✦', color: '#7dffa8', mode: 'rise', count: HEAL_SPARKS, life: 1.4 };
    for (let i = 0; i < HEAL_SPARKS; i++) {
      const spark = this.particle(this.motion, look, i, 9);
      spark.classList.add('is-once');
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
    }
  }

  private particle(parent: HTMLElement, look: ParticleLook, i: number, salt: number): HTMLElement {
    const el = parent.createSpan({ cls: `aps-particle is-${look.mode}`, text: look.glyph });
    const s = el.style;
    s.setProperty('--aps-particle-color', look.color);
    s.setProperty('--aps-life', `${look.life}s`);
    s.setProperty('--aps-delay', `${((look.life * i) / look.count).toFixed(2)}s`);
    s.setProperty('--aps-x', `${(20 + seeded(i, salt) * 60).toFixed(1)}%`);
    s.setProperty('--aps-y', `${(look.mode === 'fall' ? 30 + seeded(i, salt + 3) * 40 : 30 + seeded(i, salt + 5) * 45).toFixed(1)}%`);
    s.setProperty('--aps-drift', `${((seeded(i, salt + 7) - 0.5) * 6).toFixed(1)}cqh`);
    s.setProperty('--aps-size', `${(1.8 + seeded(i, salt + 11) * 1.6).toFixed(2)}cqh`);
    return el;
  }

  private badge(condition: LiveCondition): void {
    const badge = this.badges.createDiv({ cls: 'aps-badge' });
    badge.classList.toggle('is-light', isLight(condition.color));
    badge.style.setProperty('--aps-badge-color', condition.color);
    badge.setAttribute('aria-label', condition.name);
    if (condition.icon) {
      badge
        .createSvg('svg', { attr: { viewBox: CONDITION_ICON_VIEW_BOX, fill: 'currentColor' } })
        .createSvg('path', { attr: { d: CONDITION_ICON_PATHS[condition.icon] } });
    } else {
      badge.textContent = condition.name.charAt(0).toUpperCase();
    }
    if (condition.value !== undefined) badge.createDiv({ cls: 'aps-badge-value', text: String(condition.value) });
  }

  /** A picture of the figure, in its place under the others. */
  private makeImage(path: string): HTMLImageElement {
    return this.figure.createEl('img', { cls: 'aps-image', attr: { alt: '', draggable: 'false', decoding: 'async', src: this.resolveUrl(path) ?? '' } });
  }

  /** The box takes the picture's proportions. */
  private setRatio(image: HTMLImageElement): void {
    if (image.naturalWidth > 0 && image.naturalHeight > 0) this.root.style.setProperty('--aps-ratio', String(image.naturalWidth / image.naturalHeight));
  }

  /** The blow's flash takes the picture's silhouette. */
  private setMask(path: string): void {
    const url = this.resolveUrl(path);
    if (url) this.hit.style.setProperty('--aps-mask', `url("${url.replace(/"/g, '%22')}")`);
  }
}

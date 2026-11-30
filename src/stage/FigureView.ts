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

  constructor(private readonly doc: Document, className: string, path: string, private readonly resolveUrl: ResolveUrl, private readonly duration: () => number) {
    this.root = this.div(className);
    this.light = this.root.appendChild(this.div('aps-light'));
    this.motion = this.light.appendChild(this.div('aps-motion'));
    this.figure = this.motion.appendChild(this.div('aps-figure'));
    this.path = path;
    this.image = this.figure.appendChild(this.makeImage(path));
    // Beside the picture, not in it: the flash keeps its red or green whatever tint a condition gives the picture.
    this.hit = this.motion.appendChild(this.div('aps-hit'));
    this.particles = this.motion.appendChild(this.div('aps-particles'));
    this.badges = this.root.appendChild(this.div('aps-badges'));
    const hp = this.root.appendChild(this.div('aps-hp'));
    this.hpFill = hp.appendChild(this.div('aps-hp-fill'));
    this.hpText = hp.appendChild(this.div('aps-hp-text'));
    this.setMask(path);
  }

  /** Resolves once the picture can paint, with its proportions on the box. */
  ready(): Promise<void> {
    return this.image.decode().catch(() => undefined).then(() => this.setRatio(this.image));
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
    const old = this.image;
    const incoming = this.makeImage(path);
    incoming.classList.add('aps-pending');
    this.figure.appendChild(incoming);
    this.image = incoming;
    void incoming.decode().catch(() => undefined).then(() => {
      this.setRatio(incoming);
      this.setMask(path);
      incoming.classList.remove('aps-pending');
      const fade = incoming.animate([{ opacity: 0 }, { opacity: 1 }], { duration: this.duration(), easing: 'ease' });
      fade.onfinish = (): void => old.remove();
    });
  }

  /** Atlas's badges over the figure, and the effect of its conditions on it. */
  setConditions(conditions: readonly LiveCondition[]): void {
    const key = conditions.map((c) => `${c.id}:${c.value ?? ''}:${c.color}:${c.icon ?? ''}`).join('|');
    if (key === this.conditionsKey) return;
    this.conditionsKey = key;
    const first = dominant(conditions);
    for (const kind of VFX_KINDS) this.root.classList.toggle(`vfx-${kind}`, first?.vfx === kind);
    if (first) this.root.style.setProperty('--aps-cond-glow', glowOf(first.color));
    this.badges.replaceChildren(...conditions.map((c) => this.badge(c)));
    const kinds = [...new Set(conditions.map((c) => c.vfx))].filter((k) => PARTICLES[k]).slice(0, MAX_PARTICLE_KINDS);
    this.particles.replaceChildren(...kinds.flatMap((k, salt) => this.particleSet(PARTICLES[k] as ParticleLook, salt)));
  }

  /** The health bar under the figure, while `visible`. */
  setHealth(hp: Vitals | null, visible: boolean): void {
    const shown = visible && hp !== null && hp.max > 0;
    this.root.classList.toggle('has-hp', shown);
    if (!hp || hp.max <= 0) return;
    const share = Math.max(0, Math.min(1, hp.current / hp.max));
    this.hpFill.style.width = `${share * 100}%`;
    this.hpFill.style.setProperty('--aps-hp-color', share > 0.5 ? '#22c55e' : share > 0.25 ? '#eab308' : '#ef4444');
    this.hpText.textContent = `${hp.current}/${hp.max}`;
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
    if (!damage) this.motion.append(...this.sparks());
    const number = this.root.appendChild(this.div(`aps-float ${damage ? 'is-damage' : 'is-heal'}`));
    number.textContent = damage ? `${amount}` : `+${amount}`;
    number.addEventListener('animationend', () => number.remove(), { once: true });
  }

  private sparks(): HTMLElement[] {
    return Array.from({ length: HEAL_SPARKS }, (_, i) => {
      const spark = this.particle({ glyph: '✦', color: '#7dffa8', mode: 'rise', count: HEAL_SPARKS, life: 1.4 }, i, 9);
      spark.classList.add('is-once');
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
      return spark;
    });
  }

  private particleSet(look: ParticleLook, salt: number): HTMLElement[] {
    return Array.from({ length: look.count }, (_, i) => this.particle(look, i, salt));
  }

  private particle(look: ParticleLook, i: number, salt: number): HTMLElement {
    const el = this.doc.createElement('span');
    el.className = `aps-particle is-${look.mode}`;
    el.textContent = look.glyph;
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

  private badge(condition: LiveCondition): HTMLElement {
    const badge = this.div('aps-badge');
    badge.classList.toggle('is-light', isLight(condition.color));
    badge.style.setProperty('--aps-badge-color', condition.color);
    badge.setAttribute('aria-label', condition.name);
    if (condition.icon) {
      const svg = this.doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', CONDITION_ICON_VIEW_BOX);
      svg.setAttribute('fill', 'currentColor');
      const path = svg.appendChild(this.doc.createElementNS('http://www.w3.org/2000/svg', 'path'));
      path.setAttribute('d', CONDITION_ICON_PATHS[condition.icon]);
      badge.appendChild(svg);
    } else {
      badge.textContent = condition.name.charAt(0).toUpperCase();
    }
    if (condition.value !== undefined) badge.appendChild(this.div('aps-badge-value')).textContent = String(condition.value);
    return badge;
  }

  private div(className: string): HTMLDivElement {
    const el = this.doc.createElement('div');
    el.className = className;
    return el;
  }

  private makeImage(path: string): HTMLImageElement {
    const image = this.doc.createElement('img');
    image.className = 'aps-image';
    image.alt = '';
    image.draggable = false;
    image.decoding = 'async';
    image.src = this.resolveUrl(path) ?? '';
    return image;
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

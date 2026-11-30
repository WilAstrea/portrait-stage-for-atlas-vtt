import type { VfxKind } from './conditions';

/** One state of a figure's picture: these seven filters, always in this order, so the browser fades between states. */
interface Tint {
  readonly g: number;
  readonly s: number;
  readonly sat: number;
  readonly hue: number;
  readonly b: number;
  readonly c: number;
  readonly glow: string;
  readonly opacity?: number;
  /** A way of moving, named in `MOTIONS`; none stands still. */
  readonly motion?: string;
}

const NO_GLOW = 'rgba(0, 0, 0, 0)';

/** What each condition alludes to: stone is grey and still, poison green and bubbling, fear pale and trembling… */
const TINTS: Record<VfxKind, Tint> = {
  stone: { g: 1, s: 0.25, sat: 1, hue: 0, b: 0.95, c: 1.25, glow: NO_GLOW },
  frozen: { g: 0.2, s: 0.3, sat: 1.3, hue: 170, b: 1.1, c: 1.05, glow: 'rgba(150, 220, 255, .6)' },
  invisible: { g: 0.2, s: 0, sat: 0.8, hue: 0, b: 1.1, c: 1, glow: 'rgba(200, 220, 255, .5)', opacity: 0.35, motion: 'shimmer 2.4s ease-in-out infinite' },
  dying: { g: 0.6, s: 0.2, sat: 0.8, hue: -20, b: 0.7, c: 1, glow: 'rgba(160, 0, 0, .45)', motion: 'heartbeat 1.6s ease-in-out infinite' },
  sleep: { g: 0.4, s: 0.1, sat: 0.7, hue: 0, b: 0.75, c: 1, glow: NO_GLOW, motion: 'lean 6s ease-in-out infinite' },
  prone: { g: 0.1, s: 0, sat: 0.9, hue: 0, b: 0.9, c: 1, glow: NO_GLOW },
  stun: { g: 0.1, s: 0.1, sat: 1, hue: 0, b: 1, c: 1, glow: 'rgba(255, 220, 90, .45)', motion: 'wobble 1.8s ease-in-out infinite' },
  fear: { g: 0.15, s: 0.2, sat: 0.5, hue: 220, b: 1.05, c: 1, glow: 'rgba(170, 120, 255, .4)', motion: 'tremble .2s linear infinite' },
  confused: { g: 0, s: 0.2, sat: 1.2, hue: 60, b: 1, c: 1, glow: 'rgba(255, 220, 120, .35)', motion: 'sway 2.6s ease-in-out infinite' },
  restrain: { g: 0.2, s: 0.1, sat: 0.8, hue: 0, b: 0.85, c: 1.1, glow: NO_GLOW, motion: 'strain 1.1s ease-in-out infinite' },
  poison: { g: 0, s: 0.5, sat: 1.4, hue: 50, b: 0.9, c: 1, glow: 'rgba(110, 220, 80, .5)', motion: 'sway 3.4s ease-in-out infinite' },
  burn: { g: 0, s: 0.4, sat: 1.6, hue: -25, b: 1.1, c: 1, glow: 'rgba(255, 120, 30, .6)', motion: 'tremble .5s linear infinite' },
  bleed: { g: 0, s: 0.5, sat: 1.5, hue: -40, b: 0.9, c: 1, glow: 'rgba(200, 0, 0, .45)', motion: 'heartbeat 2.2s ease-in-out infinite' },
  charm: { g: 0, s: 0.3, sat: 1.4, hue: -45, b: 1.05, c: 1, glow: 'rgba(255, 120, 190, .6)', motion: 'bob 2.8s ease-in-out infinite' },
  blind: { g: 0.3, s: 0, sat: 0.7, hue: 0, b: 0.7, c: 0.9, glow: NO_GLOW, motion: 'sway 4s ease-in-out infinite' },
  deaf: { g: 0.5, s: 0, sat: 0.7, hue: 0, b: 0.95, c: 1, glow: NO_GLOW },
  exhaust: { g: 0.3, s: 0.2, sat: 0.6, hue: 0, b: 0.8, c: 1, glow: NO_GLOW, motion: 'droop 5s ease-in-out infinite' },
  slow: { g: 0.2, s: 0.2, sat: 0.8, hue: 190, b: 0.9, c: 1, glow: 'rgba(90, 150, 255, .3)', motion: 'sway 7s ease-in-out infinite' },
  haste: { g: 0, s: 0.3, sat: 1.3, hue: 10, b: 1.1, c: 1, glow: 'rgba(255, 230, 90, .55)', motion: 'bob .9s ease-in-out infinite' },
  vulnerable: { g: 0, s: 0.3, sat: 1.3, hue: -30, b: 1, c: 1.05, glow: 'rgba(255, 60, 60, .5)', motion: 'heartbeat 1.3s ease-in-out infinite' },
  arcane: { g: 0, s: 0.3, sat: 1.2, hue: 220, b: 1.05, c: 1, glow: 'rgba(170, 120, 255, .6)', motion: 'bob 3.2s ease-in-out infinite' },
  aura: { g: 0, s: 0, sat: 1, hue: 0, b: 1, c: 1, glow: 'var(--aps-cond-glow, rgba(255, 255, 255, .5))', motion: 'heartbeat 2.4s ease-in-out infinite' },
};

const MOTIONS = `
@keyframes aps-shimmer { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
@keyframes aps-heartbeat { 0%, 30%, 100% { transform: none; } 12% { transform: scale(1.025); } 22% { transform: scale(1.012); } }
@keyframes aps-lean { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-2deg) translateY(1.2%); } }
@keyframes aps-wobble { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(2deg); } 75% { transform: rotate(-2deg); } }
@keyframes aps-tremble { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(.5%, -.2%); } 50% { transform: translate(-.4%, .2%); } 75% { transform: translate(.3%, .2%); } }
@keyframes aps-sway { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-1.5deg); } }
@keyframes aps-strain { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(.975) translateX(.3%); } }
@keyframes aps-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.4%); } }
@keyframes aps-droop { 0%, 100% { transform: translateY(1%); } 50% { transform: translateY(2.4%) rotate(-.8deg); } }
@keyframes aps-rise { 0% { opacity: 0; transform: translate(0, 0) scale(.6); } 15% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--aps-drift, 0), -22cqh) scale(1); } }
@keyframes aps-fall { 0% { opacity: 0; transform: translateY(0); } 15% { opacity: 1; } 100% { opacity: 0; transform: translateY(18cqh); } }
@keyframes aps-orbit { from { transform: rotate(0deg) translateX(6cqh) rotate(0deg); } to { transform: rotate(360deg) translateX(6cqh) rotate(-360deg); } }
@keyframes aps-twinkle { 0%, 100% { opacity: 0; transform: scale(.5); } 50% { opacity: 1; transform: scale(1); } }
@keyframes aps-float-up { 0% { opacity: 0; transform: translate(-50%, 2cqh) scale(.7); } 15% { opacity: 1; transform: translate(-50%, 0) scale(1.15); } 30% { transform: translate(-50%, -1cqh) scale(1); } 100% { opacity: 0; transform: translate(-50%, -9cqh); } }
`;

function tintCss(kind: VfxKind, tint: Tint): string {
  const filter = `grayscale(${tint.g}) sepia(${tint.s}) saturate(${tint.sat}) hue-rotate(${tint.hue}deg) brightness(${tint.b}) contrast(${tint.c}) drop-shadow(0 0 16px ${tint.glow})`;
  const motion = tint.motion ? `.vfx-${kind} .aps-motion { animation: aps-${tint.motion}; }` : '';
  const opacity = tint.opacity !== undefined ? `opacity: ${tint.opacity};` : '';
  return `.vfx-${kind} .aps-figure { filter: ${filter}; ${opacity} }\n${motion}`;
}

/**
 * How a figure (a portrait on stage or the turn portrait) shows conditions, health and blows: the tint
 * and movement of its first condition, particles, Atlas's condition badges, the health bar under it, a
 * flash and a number when it is hurt or healed.
 */
export const FIGURE_CSS = `
.aps-motion { width: 100%; height: 100%; transform-origin: 50% 100%; transition: transform var(--aps-duration, 450ms) var(--aps-ease); }
.aps-figure {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform var(--aps-duration, 450ms) var(--aps-ease), filter var(--aps-duration, 450ms) ease, opacity var(--aps-duration, 450ms) ease;
  filter: grayscale(0) sepia(0) saturate(1) hue-rotate(0deg) brightness(1) contrast(1) drop-shadow(0 0 16px ${NO_GLOW});
}
.aps-figure.is-flipped { transform: scaleX(-1); }
${(Object.entries(TINTS) as Array<[VfxKind, Tint]>).map(([kind, tint]) => tintCss(kind, tint)).join('\n')}
.vfx-prone .aps-motion { transform: rotate(-11deg) translateY(9%); }
${MOTIONS}
@media (prefers-reduced-motion: reduce) { .aps-motion, .aps-particle { animation: none !important; } }

.aps-particles { position: absolute; inset: 0; pointer-events: none; overflow: visible; }
.aps-particle {
  position: absolute;
  left: var(--aps-x, 50%);
  bottom: var(--aps-y, 30%);
  font: 700 var(--aps-size, 2.4cqh)/1 var(--font-interface, system-ui, sans-serif);
  color: var(--aps-particle-color, #fff);
  text-shadow: 0 0 .8cqh var(--aps-particle-color, #fff);
  opacity: 0;
  animation: aps-rise var(--aps-life, 3s) ease-out var(--aps-delay, 0s) infinite;
}
.aps-particle.is-once { animation-iteration-count: 1; }
.aps-pending { opacity: 0; }
.aps-particle.is-fall { bottom: auto; top: var(--aps-y, 30%); animation-name: aps-fall; }
.aps-particle.is-twinkle { animation-name: aps-twinkle; }
.aps-particle.is-orbit { left: 50%; bottom: auto; top: 6%; opacity: 1; animation: aps-orbit var(--aps-life, 2.4s) linear var(--aps-delay, 0s) infinite; }

.aps-badges {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 1cqh);
  translate: -50% 0;
  display: flex;
  gap: .6cqh;
  transition: bottom var(--aps-duration, 450ms) var(--aps-ease);
}
.aps-portrait.is-spotlight .aps-badges { bottom: calc(104% + 1cqh); }
.aps-badge {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4.4cqh;
  height: 4.4cqh;
  min-width: 26px;
  min-height: 26px;
  border-radius: 999px;
  background: var(--aps-badge-color, #808080);
  color: #fff;
  border: .3cqh solid rgba(0, 0, 0, .55);
  box-shadow: 0 .3cqh 1cqh rgba(0, 0, 0, .5);
  font: 700 2cqh/1 var(--font-interface, system-ui, sans-serif);
  animation: aps-badge-in var(--aps-duration, 450ms) var(--aps-ease);
}
.aps-badge.is-light { color: #111; }
.aps-badge svg { width: 62%; height: 62%; }
.aps-badge-value {
  position: absolute;
  right: -.6cqh;
  bottom: -.6cqh;
  min-width: 2.2cqh;
  height: 2.2cqh;
  padding: 0 .4cqh;
  border-radius: 999px;
  background: #111;
  color: #fff;
  font-size: 1.5cqh;
  line-height: 2.2cqh;
  text-align: center;
}
@keyframes aps-badge-in { from { opacity: 0; transform: scale(.4); } }

/* Health under the figure: inside the lower film bar when the bars show, over its feet otherwise. */
.aps-hp {
  position: absolute;
  left: 50%;
  top: calc(100% + 1.6cqh);
  translate: -50% 0;
  width: 24cqh;
  height: 3.6cqh;
  min-width: 120px;
  min-height: 22px;
  border-radius: 999px;
  border: .35cqh solid #1a1a1a;
  background: #2a2a2a;
  box-shadow: 0 .4cqh 1.2cqh rgba(0, 0, 0, .5);
  overflow: hidden;
  opacity: 0;
  transform: translateY(1.5cqh);
  transition: opacity var(--aps-duration, 450ms) ease, transform var(--aps-duration, 450ms) var(--aps-ease);
}
.aps-stage:not(.is-cinema) .aps-hp { top: auto; bottom: 3cqh; }
.has-hp > .aps-hp { opacity: 1; transform: none; }
.aps-hp-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--aps-hp-color, #22c55e);
  border-radius: 999px;
  transition: width calc(var(--aps-duration, 450ms) * 1.4) var(--aps-ease), background-color var(--aps-duration, 450ms) ease;
}
.aps-hp-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font: 700 2.3cqh/1 var(--font-interface, system-ui, sans-serif);
  -webkit-text-stroke: .25cqh #000;
  paint-order: stroke fill;
}

/* A blow: the figure's own silhouette flashes (masked by its picture) and a number rises over it. */
.aps-hit {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  -webkit-mask-image: var(--aps-mask);
  mask-image: var(--aps-mask);
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}
.aps-hit.is-flipped { transform: scaleX(-1); }
.aps-float {
  position: absolute;
  left: 50%;
  top: 8%;
  font: 900 7cqh/1 var(--font-interface, system-ui, sans-serif);
  -webkit-text-stroke: .5cqh #000;
  paint-order: stroke fill;
  pointer-events: none;
  animation: aps-float-up 1.4s ease-out forwards;
}
.aps-float.is-damage { color: #ff4d4d; }
.aps-float.is-heal { color: #5dff8a; }
`;

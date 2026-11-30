import { FIGURE_CSS } from './figureCss';

/** Marks the style element the stage adds to a document, so it is added once. */
export const STAGE_STYLE_ID = 'atlas-portrait-stage-style';

/**
 * The stage's look, added to the player window's document by the stage itself: it must not depend on
 * which stylesheets the host copies into its popout.
 */
export const STAGE_CSS = `
.aps-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
  /* Sizes below are in cqh: the stage's own height, whatever room each portrait has to its side. */
  container-type: size;
  --aps-ease: cubic-bezier(.2, .8, .2, 1);
}
.aps-backdrop, .aps-vignette, .aps-cast, .aps-flash { position: absolute; inset: 0; }
/* The map behind the portraits, out of focus. */
.aps-backdrop { z-index: 0; backdrop-filter: blur(0px); transition: backdrop-filter var(--aps-duration, 450ms) ease; }
.aps-stage.is-blur .aps-backdrop { backdrop-filter: blur(var(--aps-blur, 6px)); }
/* Darker edges while someone is on stage, so the portraits stand apart from the map. */
.aps-vignette {
  z-index: 1;
  opacity: 0;
  background:
    radial-gradient(ellipse 75% 70% at 50% 42%, rgba(0, 0, 0, 0) 40%, rgba(0, 0, 0, var(--aps-vignette, .4)) 100%),
    linear-gradient(to top, rgba(0, 0, 0, calc(var(--aps-vignette, .4) * .9)) 0%, rgba(0, 0, 0, 0) 38%);
  transition: opacity calc(var(--aps-duration, 450ms) * 1.6) ease;
}
.aps-stage.has-cast .aps-vignette { opacity: 1; }
.aps-cast { z-index: 3; transition: opacity var(--aps-duration, 450ms) ease; }
.aps-stage.is-hidden .aps-cast { opacity: 0; }
/* Film bars. */
.aps-bar {
  position: absolute;
  left: 0;
  right: 0;
  height: 11%;
  /* Under the figures: their health bars and badges stand on the bars, as captions do. */
  z-index: 2;
  background: #000;
  transition: transform calc(var(--aps-duration, 450ms) * 1.5) var(--aps-ease);
}
.aps-bar.is-top { top: 0; transform: translateY(-101%); }
.aps-bar.is-bottom { bottom: 0; transform: translateY(101%); }
.aps-stage.is-cinema .aps-bar { transform: none; }
.aps-flash { z-index: 50; opacity: 0; }
/* Light rain in front of everyone, slanted by the wind: two layers, the near one faster. */
.aps-rain {
  position: absolute;
  inset: -20%;
  z-index: 30;
  opacity: 0;
  transform: rotate(12deg);
  transition: opacity calc(var(--aps-duration, 450ms) * 2.5) ease;
}
.aps-stage.is-rain .aps-rain { opacity: 1; }
.aps-rain-far, .aps-rain-near { position: absolute; inset: 0; }
.aps-rain-far { background-image: var(--aps-rain-far); background-size: 160px 320px; animation: aps-rain-far .9s linear infinite; }
.aps-rain-near { background-image: var(--aps-rain-near); background-size: 240px 480px; animation: aps-rain-near .55s linear infinite; }
.aps-stage:not(.is-rain) .aps-rain-far, .aps-stage:not(.is-rain) .aps-rain-near { animation-play-state: paused; }
@keyframes aps-rain-far { to { background-position: 0 320px; } }
@keyframes aps-rain-near { to { background-position: 0 480px; } }
@media (prefers-reduced-motion: reduce) { .aps-rain-far, .aps-rain-near { animation-duration: 6s; } }
.aps-portrait {
  --aps-h: calc(var(--aps-height-num, 82) * var(--aps-scale, 1) * var(--aps-frame, 1) * 1cqh);
  position: absolute;
  bottom: calc(var(--aps-bottom, 0%) + var(--aps-frame-bottom, 0%));
  height: var(--aps-h);
  /* Width from the picture's own proportions, never from the room left to the stage's edge. */
  width: calc(var(--aps-h) * var(--aps-ratio, .5));
  translate: -50% 0;
  transition: left var(--aps-duration, 450ms) var(--aps-ease), height calc(var(--aps-duration, 450ms) * 1.5) var(--aps-ease),
    width calc(var(--aps-duration, 450ms) * 1.5) var(--aps-ease), bottom calc(var(--aps-duration, 450ms) * 1.5) var(--aps-ease);
}
/* With the film bars, everyone fits the frame between them: feet on the lower bar, heads under the upper. */
.aps-stage.is-cinema { --aps-frame: .78; --aps-frame-bottom: 11%; }
/* The turn portrait: whoever holds the turn, alone, large and lit between the bars; the stage steps aside. */
.aps-showcase { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
.aps-showcase-shade {
  position: absolute;
  inset: 0;
  opacity: 0;
  background: linear-gradient(to var(--aps-showcase-away, right), rgba(0, 0, 0, .55) 0%, rgba(0, 0, 0, 0) 55%);
  transition: opacity calc(var(--aps-duration, 450ms) * 1.5) ease;
}
.aps-stage.has-showcase .aps-showcase-shade { opacity: 1; }
.aps-stage.has-showcase .aps-cast { opacity: 0; }
.aps-turn {
  --aps-h: calc(78cqh * var(--aps-showcase-height, 1));
  position: absolute;
  bottom: 11%;
  height: var(--aps-h);
  width: calc(var(--aps-h) * var(--aps-ratio, .5));
  transition: left var(--aps-duration, 450ms) var(--aps-ease), right var(--aps-duration, 450ms) var(--aps-ease);
}
/* The turn portrait stands at the window's edge: its health and badges start from that edge, never past it. */
.aps-turn .aps-hp, .aps-turn .aps-badges { translate: 0 0; }
.aps-turn[data-side='left'] .aps-hp, .aps-turn[data-side='left'] .aps-badges { left: 4%; right: auto; }
.aps-turn[data-side='right'] .aps-hp, .aps-turn[data-side='right'] .aps-badges { left: auto; right: 4%; }
.aps-turn .aps-light { filter: drop-shadow(0 0 2.2cqh rgba(255, 236, 190, .55)) drop-shadow(0 .8cqh 1.6cqh rgba(0, 0, 0, .5)); }
/* Every state names the same filters in the same order, so the browser can fade between them
   (into black and white and back, into the spotlight and out) instead of jumping. */
.aps-light {
  width: 100%;
  height: 100%;
  transform-origin: 50% 100%;
  transition: filter var(--aps-duration, 450ms) ease, transform var(--aps-duration, 450ms) var(--aps-ease);
  filter: grayscale(0) brightness(1) saturate(1) drop-shadow(0 0 14px rgba(255, 236, 190, 0)) drop-shadow(0 6px 14px rgba(0, 0, 0, .45));
}
.aps-stage.has-spotlight .aps-portrait:not(.is-spotlight) .aps-light {
  filter: grayscale(0) brightness(var(--aps-dim, .45)) saturate(.7) drop-shadow(0 0 14px rgba(255, 236, 190, 0)) drop-shadow(0 6px 14px rgba(0, 0, 0, .45));
}
.aps-portrait.is-spotlight .aps-light {
  transform: scale(1.04);
  filter: grayscale(0) brightness(1) saturate(1) drop-shadow(0 0 14px rgba(255, 236, 190, .55)) drop-shadow(0 6px 14px rgba(0, 0, 0, .45));
}
.aps-portrait.is-benched .aps-light,
.aps-stage.has-spotlight .aps-portrait.is-benched .aps-light {
  transform: translateY(var(--aps-bench-drop, 8%));
  filter: grayscale(1) brightness(.72) saturate(1) drop-shadow(0 0 14px rgba(255, 236, 190, 0)) drop-shadow(0 6px 14px rgba(0, 0, 0, .45));
}
.aps-stage.has-spotlight .aps-portrait.is-benched .aps-light {
  filter: grayscale(1) brightness(var(--aps-dim, .45)) saturate(1) drop-shadow(0 0 14px rgba(255, 236, 190, 0)) drop-shadow(0 6px 14px rgba(0, 0, 0, .45));
}
/* Whatever the host's own image rules say: the picture fills its box and keeps its proportions. */
.aps-stage .aps-image.aps-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none !important;
  max-height: none !important;
  margin: 0;
  object-fit: contain;
  object-position: 50% 100%;
  user-select: none;
  -webkit-user-drag: none;
}
${FIGURE_CSS}
`;

/** Adds the stage's style to `doc` once. */
export function ensureStageStyle(doc: Document): void {
  if (doc.getElementById(STAGE_STYLE_ID)) return;
  const style = doc.createElement('style');
  style.id = STAGE_STYLE_ID;
  style.textContent = STAGE_CSS;
  doc.head.appendChild(style);
}

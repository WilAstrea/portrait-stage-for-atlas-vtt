/** The drawings the condition effects are made of, on a 24 × 24 board: filled, or drawn as a line. */
interface Shape {
  readonly d: string;
  readonly line?: number;
}

const SHAPES = {
  heart: { d: 'M12 21C5 15.5 2 12 2 8 2 5 4.2 3 6.8 3 9 3 11 4.3 12 6.3 13 4.3 15 3 17.2 3 19.8 3 22 5 22 8 22 12 19 15.5 12 21Z' },
  star: { d: 'M12 1.5l3 6.7 7.3.8-5.4 4.9 1.5 7.2L12 17.5l-6.4 3.6 1.5-7.2L1.7 9l7.3-.8Z' },
  drop: { d: 'M12 1.5C15 8 19 11.6 19 15.6A7 7 0 0 1 5 15.6C5 11.6 9 8 12 1.5Z' },
  bubble: { d: 'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 1.8a7.7 7.7 0 1 1 0 15.4 7.7 7.7 0 0 1 0-15.4ZM8 11.5C7.6 8.8 9.6 6.8 12 6.6c-1.6 1.2-2.8 2.7-4 4.9Z' },
  flame: { d: 'M12.5 1C13 6.5 19.5 9 19.5 15.6A7.4 7.4 0 0 1 4.5 15.6C4.5 12 6.8 10.6 7.8 7.6c1 1.4 1.9 2.4 2.9 2.8C11.2 7.2 11 3.6 12.5 1Z' },
  flake: { d: 'M12 1v22M2.5 6.5l19 11M21.5 6.5l-19 11M12 5l-3-2.4M12 5l3-2.4M12 19l-3 2.4M12 19l3 2.4M5.8 8.4 2.4 9.6M5.8 8.4 5 5M18.2 15.6l3.4-1.2M18.2 15.6 19 19M18.2 8.4 19 5M18.2 8.4l3.4 1.2M5.8 15.6 5 19M5.8 15.6l-3.4-1.2', line: 1.3 },
  bolt: { d: 'M14 .5 8.5 7.5l5 1.4-7 6.6 4.6 1.2L6.5 23.5', line: 1.5 },
  sleep: { d: 'M4.5 3.5h15v3.4L9.8 17.2h9.7v3.3h-15v-3.4L14.2 6.8H4.5Z' },
  spiral: { d: 'M12 12.4c.2-1.7 2.7-1.4 2.8.6.1 2.6-3.4 3.7-5.4 1.9C6.7 12.5 8.3 8.2 12 7.7c4.7-.6 7.8 3.8 6.5 8-1.6 5-8.4 6.4-12.4 2.7C1.3 13.9 3.3 6 9.5 3.6', line: 1.9 },
  sound: { d: 'M5 7.5c2.8 2.6 2.8 6.4 0 9M9.5 4.5c4.7 4.3 4.7 10.7 0 15M14 1.8c6.6 6 6.6 14.4 0 20.4', line: 1.7 },
  ask: { d: 'M7 7.800C7 4.6 9.2 2.5 12.2 2.500s5.3 2 5.3 4.900c0 4.3-4.9 4.3-4.9 8.300M12.5 20.300v1', line: 2.9 },
  shield: { d: 'M12 1.5 21 5v6.500c0 5.3-3.7 9.2-9 11-5.3-1.8-9-5.7-9-11V5ZM13.5 4.5 9.8 11l3.6 1.6-2.8 6.2', line: 1.5 },
  /* Without a drawing: a soft round glow, drawn by the styles. */
  puff: { d: '' },
} satisfies Record<string, Shape>;

export type ShapeName = keyof typeof SHAPES;

/** Draws a shape into `parent`, in the colour of its text. */
export function drawShape(parent: HTMLElement, name: ShapeName): void {
  const shape: Shape = SHAPES[name];
  if (!shape.d) return;
  drawPaths(parent, '0 0 24 24', [{ d: shape.d, width: shape.line }]);
}

export interface Stroke {
  readonly d: string;
  /** A line this wide; filled without one. */
  readonly width?: number;
  readonly color?: string;
}

export function drawPaths(parent: HTMLElement, viewBox: string, strokes: readonly Stroke[], cls = ''): SVGElement {
  const svg = parent.createSvg('svg', { cls, attr: { viewBox, preserveAspectRatio: 'none' } });
  for (const { d, width, color = 'currentColor' } of strokes) {
    const paint: Record<string, string | number> = width ? { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } : { fill: color, 'fill-rule': 'evenodd' };
    svg.createSvg('path', { attr: { d, ...paint } });
  }
  return svg;
}

/** The links of a chain from one point to another: every other one seen from its side. */
function chain(x1: number, y1: number, x2: number, y2: number, link: number): string {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
  let d = '';
  for (let at = 0, i = 0; at < length; at += link * 0.78, i++) {
    const half = i % 2 === 0 ? link * 0.3 : link * 0.09;
    const [ax, ay] = [x1 + ux * at, y1 + uy * at];
    const [bx, by] = [ax + ux * link, ay + uy * link];
    const [nx, ny] = [-uy * half, ux * half];
    const p = (x: number, y: number): string => `${x.toFixed(1)} ${y.toFixed(1)}`;
    d += `M${p(ax + nx, ay + ny)}L${p(bx + nx, by + ny)}Q${p(bx + ux * half + nx, by + uy * half + ny)} ${p(bx + ux * half, by + uy * half)}Q${p(bx + ux * half - nx, by + uy * half - ny)} ${p(bx - nx, by - ny)}`
      + `L${p(ax - nx, ay - ny)}Q${p(ax - ux * half - nx, ay - uy * half - ny)} ${p(ax - ux * half, ay - uy * half)}Q${p(ax - ux * half + nx, ay - uy * half + ny)} ${p(ax + nx, ay + ny)}Z`;
  }
  return d;
}

const outlined = (d: string, width: number, dark: string, mid: string, light: string): Stroke[] => [
  { d, width: width * 1.9, color: dark },
  { d, width, color: mid },
  { d, width: width * 0.35, color: light },
];

/** Drawings over the whole figure, on a board of its width by its height in percent: chains, arms that hold it, cracks. */
export const WRAPS = {
  chains: [
    ...[chain(-4, 26, 104, 47, 9), chain(104, 28, -4, 52, 9), chain(-4, 63, 104, 70, 9)].flatMap((d) => outlined(d, 1.5, 'rgba(8, 10, 16, .75)', '#9aa3b2', '#eef2f8')),
  ],
  arms: ['M-6 44C20 34 44 56 70 46S98 40 108 50', 'M108 60C82 52 60 72 34 62S6 58-6 68', 'M-6 82C24 72 50 92 108 78'].flatMap((d) => outlined(d, 5, 'rgba(10, 4, 18, .8)', '#4b2f66', 'rgba(196, 160, 235, .55)')),
  cracks: [
    ...['M42 6l5 7-6 6 9 8-4 9 8 7-7 10', 'M61 30l-7 5 6 9-9 7 7 11-8 9 5 12', 'M33 48l7 6-5 8 8 9-6 10 5 9', 'M50 27l12-4 5 5M46 53l-10 1M52 62l12 4 3 8M43 71l-9 4'].flatMap((d) => [
      { d, width: 1.3, color: 'rgba(14, 13, 12, .8)' },
      { d: d.replace('M', 'M.6 .5m'), width: 0.4, color: 'rgba(240, 236, 226, .5)' },
    ]),
  ],
  veins: ['M50 100C47 88 55 80 49 70S56 55 50 46 45 34 52 26', 'M38 100c-2-10 6-15 3-25s5-14 2-22', 'M63 100c3-9-5-16-1-26s-4-13-1-20', 'M49 70c-7-3-9-8-14-9M52 57c6-2 8-7 13-8M50 46c-5-2-7-6-11-7'].map((d) => ({ d, width: 0.9, color: 'rgba(96, 255, 60, .75)' })),
} satisfies Record<string, Stroke[]>;

export type WrapName = keyof typeof WRAPS;

/** A circle of runes, drawn flat; the styles lay it on the floor. */
export const RUNES: readonly Stroke[] = [
  { d: 'M50 3a47 47 0 1 0 0 94 47 47 0 0 0 0-94', width: 1.4 },
  { d: 'M50 11a39 39 0 1 0 0 78 39 39 0 0 0 0-78', width: 0.7 },
  { d: 'M50 12 83 69H17ZM50 88 17 31h66Z', width: 0.9 },
  { d: 'M50 32a18 18 0 1 0 0 36 18 18 0 0 0 0-36', width: 0.8 },
  { d: 'M48 5v5l4-3v5M91 38l3 5-5 1 3 4M88 72l-5 1 2 4-5 0M52 95v-5l-4 3v-5M9 62l-3-5 5-1-3-4M12 28l5-1-2-4 5 0', width: 1.1 },
];

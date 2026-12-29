import { enforce } from '#src/core/enforce';
import { CELL_H, CELL_W, GLYPHS, WORDMARK_FILL, wordWidth } from '#src/ui/wordmark';

/**
 * How the intro moves (docs/intro.md): text as cells (the fonts' own pixels), and the Beam style, where letters are
 * struck by light and cool. Everything is a function of time in seconds, so any moment can be drawn on its own.
 * Positions and sizes are canvas pixels.
 */

export const INK = WORDMARK_FILL;
export const DIM = '#8b8598';
export const AMBER = '#ffb000';
export const VIOLET = '#c58bff';

export type Box = readonly [x: number, y: number, w: number, h: number];
export type Ctx = CanvasRenderingContext2D;

/* ---------- time ---------- */
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** How far `t` is from a to b, 0..1. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mixBox = (a: Box, b: Box, k: number): Box => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k), mix(a[3], b[3], k)];
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const out = (t: number) => 1 - (1 - clamp(t)) ** 4;

/** Released toward 1: overshoots a little and settles. `hz`: how quick; `ring`: 0 dead to 1 bouncy. */
export function spring(t: number, hz = 4, ring = 0.45): number {
  if (t <= 0) return 0;
  const z = 1 - 0.75 * ring;
  const w = hz * 2 * Math.PI;
  const d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t));
}

/** 0..1 with a small pull-back first, then a springy arrival, over `dur` seconds: a move is prepared. */
export function heave(t: number, dur: number): number {
  const p = t / dur;
  if (p <= 0) return 0;
  if (p < 0.2) return -0.05 * smooth(p / 0.2);
  return mix(-0.05, 1, spring((p - 0.2) * dur, 1.35 / dur, 0.35));
}

/** A repeatable random number, 0..1. */
export function hash(a: number, b = 0): number {
  const s = Math.sin(a * 127.1 + b * 311.7 + 7.3) * 43758.5453;
  return s - Math.floor(s);
}

/* ---------- colour ---------- */
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export function blend(a: string, b: string, k: number): string {
  const [A, B, t] = [rgb(a), rgb(b), clamp(k)];
  return `rgb(${A.map((v, i) => Math.round(mix(v, B[i]!, t))).join(',')})`;
}
/** Struck white, then amber, then its own colour. */
function cooling(col: string, age: number): string {
  const h = Math.exp(-age / 0.13);
  return h > 0.5 ? blend(AMBER, '#ffffff', (h - 0.5) * 2) : blend(col, AMBER, h * 2);
}

/* ---------- letters as cells ---------- */
/** `title` is the wordmark's face, `code` the body font. */
export type Face = 'code' | 'title';
export interface Letter {
  face: Face;
  ch: string;
  x: number;
  /** Its baseline. */
  y: number;
  /** The size of one cell. */
  s: number;
  col: string;
}
type Cell = readonly [col: number, row: number, edge: boolean];

/** VT323 rasterised at 20 px has one-pixel cells, an 8 px advance and its baseline on row 15. */
const CODE = { w: 8, h: 20, base: 15, font: '20px VT323' };
/** Drawn by hand: the font's grid is a little finer than this one, and the gaps inside these two would fill in. */
const HAND: Readonly<Record<string, readonly string[]>> = {
  m: ['######.', '##.#.##', '##.#.##', '##.#.##', '##.#.##', '##.#.##', '##.#.##', '##.#.##'],
  w: ['##.#.##', '##.#.##', '##.#.##', '##.#.##', '##.#.##', '##.#.##', '#######', '.##.##.'],
};
const widthOf = (face: Face) => (face === 'code' ? CODE.w : CELL_W);
const cellCache = new Map<string, readonly Cell[]>();

/** The cells of one letter, rows counted from the baseline; `edge` marks the title face's white top edge. */
function cellsOf(face: Face, ch: string): readonly Cell[] {
  const key = face + ch;
  const had = cellCache.get(key);
  if (had) return had;
  const cells: Cell[] = [];
  if (ch.trim() && face === 'title') {
    const rows = GLYPHS[ch];
    enforce(rows, `intro: the title face has no ${JSON.stringify(ch)}`);
    rows.forEach((row, r) => {
      for (let c = 0; c < CELL_W; c++) if (row[c] === '#') cells.push([c, r - (CELL_H - 1), rows[r - 1]?.[c] !== '#']);
    });
  } else if (HAND[ch]) {
    const rows = HAND[ch];
    rows.forEach((row, r) => [...row].forEach((v, c) => v === '#' && cells.push([c + 1, r - rows.length, false])));
  } else if (ch.trim()) {
    const cv = document.createElement('canvas');
    cv.width = CODE.w;
    cv.height = CODE.h;
    const g = cv.getContext('2d', { willReadFrequently: true });
    enforce(g, 'intro: 2D canvas unavailable');
    g.font = CODE.font;
    g.textBaseline = 'alphabetic';
    g.fillText(ch, 0, CODE.base);
    const px = g.getImageData(0, 0, CODE.w, CODE.h).data;
    for (let y = 0; y < CODE.h; y++) for (let x = 0; x < CODE.w; x++) if (px[(y * CODE.w + x) * 4 + 3]! > 127) cells.push([x, y - CODE.base, false]);
    enforce(cells.length, `intro: no pixels for ${JSON.stringify(ch)} (is VT323 loaded?)`);
  }
  cellCache.set(key, cells);
  return cells;
}

/** Lays text out, one entry per letter. */
export function lay(face: Face, text: string, x: number, y: number, s: number, col = INK): Letter[] {
  const chars = [...text];
  return chars.map((ch, k) => {
    const dx = face === 'code' ? k * CODE.w : ch === ' ' ? 0 : wordWidth(chars.slice(0, k + 1).join('')) - CELL_W;
    return { face, ch, x: x + dx * s, y, s, col };
  });
}
/** Body-face text centred on cx. */
export const centred = (text: string, cx: number, y: number, s: number, col = INK) => lay('code', text, Math.round(cx - ([...text].length * CODE.w * s) / 2), y, s, col);

/** A rectangle on whole pixels, never thinner than one. */
export function dot(c: Ctx, x: number, y: number, w: number, h = w) {
  const X = Math.round(x);
  const Y = Math.round(y);
  c.fillRect(X, Y, Math.max(1, Math.round(x + w) - X), Math.max(1, Math.round(y + h) - Y));
}
/** Draws at `alpha`; not at all when it is 0. */
export function faint(c: Ctx, alpha: number, draw: () => void) {
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha = Math.min(1, alpha);
  draw();
  c.restore();
}

export interface Pose {
  dx?: number;
  dy?: number;
  /** Below 1: flattened onto its baseline. */
  tall?: number;
  wide?: number;
  col?: string;
  /** Extra pixels around every cell. */
  grow?: number;
}
/** A letter at rest, or posed. */
export function put(c: Ctx, L: Letter, { dx = 0, dy = 0, tall = 1, wide = 1, col = L.col, grow = 0 }: Pose = {}) {
  const mid = L.x + (widthOf(L.face) * L.s) / 2;
  for (const [cx, cy, edge] of cellsOf(L.face, L.ch)) {
    const x = L.x + cx * L.s;
    c.fillStyle = edge && L.col === INK ? '#ffffff' : col;
    dot(c, mid + (x - mid) * wide + dx - grow, L.y + cy * L.s * tall + dy - grow, L.s * wide + 2 * grow, Math.max(1, L.s * tall) + 2 * grow);
  }
}
export const puts = (c: Ctx, letters: readonly Letter[], pose?: Pose) => letters.forEach((L) => put(c, L, pose));

/* ---------- Beam: a letter arrives, leaves, or becomes another ---------- */
/** Struck by light `age` seconds ago: it stands up out of its baseline, white-hot, and cools. */
export function arrive(c: Ctx, L: Letter, age: number) {
  if (age < 0 || !L.ch.trim()) return;
  const tall = spring(age, 7, 0.5);
  const glow = Math.exp(-age / 0.16);
  if (glow > 0.04) faint(c, 0.16 * glow, () => put(c, L, { tall, col: AMBER, grow: L.s * 1.6 * glow + 1 }));
  put(c, L, { tall: Math.max(0.04, tall), wide: 1 + 0.5 * Math.exp(-age / 0.03), col: cooling(L.col, age) });
}
/** Switched off `age` seconds ago: it collapses to a line, then a point. */
export function leave(c: Ctx, L: Letter, age: number) {
  if (age <= 0) return put(c, L);
  if (age > 0.2) return;
  const tall = 1 - out(age / 0.09);
  put(c, L, { tall: Math.max(0.05, tall), wide: 1 - seg(age, 0.08, 0.2) ** 2, col: blend(L.col, '#ffffff', seg(age, 0, 0.07)) });
}
export function become(c: Ctx, from: Letter, to: Letter, age: number) {
  if (age < 0.15) leave(c, from, age);
  else arrive(c, to, age - 0.15);
}

/* ---------- one shape pouring into another ---------- */
type Grain = readonly [x: number, y: number, s: number, col: string];
const grainsOf = (L: Letter): Grain[] => cellsOf(L.face, L.ch).map(([x, y, edge]) => [L.x + x * L.s, L.y + y * L.s, L.s, edge && L.col === INK ? '#ffffff' : L.col]);
/** `from` reordered so each cell of `to` grows out of the nearest one in shape: the letter stays whole on the way. */
function matched(from: Grain[], to: Grain[]): Grain[] {
  const unit = (q: Grain[]) => {
    const xs = q.map((g) => g[0]);
    const ys = q.map((g) => g[1]);
    const [x, y] = [Math.min(...xs), Math.min(...ys)];
    const [w, h] = [Math.max(...xs) - x || 1, Math.max(...ys) - y || 1];
    return q.map((g) => [(g[0] - x) / w, (g[1] - y) / h] as const);
  };
  const F = unit(from);
  return unit(to).map(([x, y]) => {
    let best = 0;
    F.forEach(([u, v], i) => {
      if (Math.hypot(u - x, v - y) < Math.hypot(F[best]![0] - x, F[best]![1] - y)) best = i;
    });
    return from[best]!;
  });
}
/** A painter for letter A turning into letter B: call it with 0..1 (over- and undershoot welcome). */
export function pour(A: Letter, B: Letter, bow = 0.08): (c: Ctx, p: number) => void {
  const to = grainsOf(B);
  const from = matched(grainsOf(A), to);
  return (c, p) => {
    const m = (1 - Math.abs(1 - 2 * clamp(p))) * bow;
    to.forEach((b, i) => {
      const a = from[i]!;
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      c.fillStyle = p >= 1 ? b[3] : blend(a[3], b[3], p);
      dot(c, a[0] + dx * p - dy * m, a[1] + dy * p + dx * m, mix(a[2], b[2], clamp(p)));
    });
  };
}

/* ---------- moving boxes: the caret and the cursor's brackets ---------- */
/** From box a to b in `dur` seconds along a bowed path. */
export function travel(a: Box, b: Box, t: number, dur: number, bow = 0.12): Box {
  const p = heave(t, dur);
  const m = 4 * clamp(p) * (1 - clamp(p)) * bow;
  const r = mixBox(a, b, p);
  return [r[0] + (b[1] - a[1]) * m, r[1] - (b[0] - a[0]) * m, Math.max(1, r[2]), Math.max(1, r[3])];
}
/** Which of `boxes` it is at: it jumps to boxes[k] at times[k - 1], quickly but not instantly. */
export function hop(boxes: readonly Box[], times: readonly number[], t: number, dur = 0.07): Box {
  let k = 0;
  while (k < times.length && t >= times[k]!) k++;
  return k === 0 ? boxes[0]! : mixBox(boxes[k - 1]!, boxes[k]!, out((t - times[k - 1]!) / dur));
}
/** The caret at `where(t)` with the light trail it leaves. `idle`: seconds it has waited; it blinks while waiting. */
export function caret(c: Ctx, where: (t: number) => Box, t: number, idle = 0) {
  const now = where(t);
  const prev = where(t - 1 / 60);
  if (Math.hypot(now[0] - prev[0], now[1] - prev[1]) > 1) {
    const span = 0.16;
    const was = where(t - span);
    const n = Math.max(6, Math.min(48, Math.ceil(Math.hypot(now[0] - was[0], now[1] - was[1]) / (now[2] * 0.7))));
    for (let i = n; i > 0; i--) {
      if (i % 2 === 0) continue;
      const b = where(t - (i / n) * span);
      const f = 1 - i / (n + 1);
      const w = b[2] * (0.35 + 0.5 * f);
      faint(c, 0.7 * f * f, () => {
        c.fillStyle = f > 0.6 ? AMBER : f > 0.3 ? '#d4568a' : '#6a3fb0';
        dot(c, b[0] + (b[2] - w) / 2, b[1] + b[3] * 0.15, w, b[3] * 0.7);
      });
    }
  }
  if (idle > 0 && idle % 0.92 >= 0.46) return;
  c.fillStyle = AMBER;
  dot(c, ...now);
}
/** The cursor's four corner brackets around a box, `s` thick. Around the cursor itself they are the game's own (5 of 18 px), so the two meet exactly. */
export function corners(c: Ctx, [x, y, w, h]: Box, s: number) {
  c.fillStyle = AMBER;
  const l = Math.max(s, Math.min(s * 5, Math.min(w, h) * (5 / 18)));
  for (const [a, b, u, v] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]] as const) {
    c.fillRect(Math.min(a, a + u * l), Math.min(b, b + v * s), l, s);
    c.fillRect(Math.min(a, a + u * s), Math.min(b, b + v * l), s, l);
  }
}

/* ---------- panels and the dark ---------- */
/** How tall a panel (the prompt, the button) stands `age` seconds after it starts to open: 0 shut, 1 open. */
export const panelTall = (age: number) => (age <= 0 ? 0 : age > 1 ? 1 : Math.max(0, spring(age - 0.09, 3.6, 0.4)));
/** The light of a panel opening at `box`: a line runs out from its middle, then parts with its edges. */
export function panelLight(c: Ctx, [x, y, w, h]: Box, age: number) {
  if (age <= 0 || age > 1) return;
  const mid = y + h / 2;
  const run = out(age / 0.12);
  const tall = panelTall(age);
  const hot = Math.exp(-Math.max(0, age - 0.1) / 0.1);
  const line = Math.max(2, h * 0.03);
  const left = x + (w / 2) * (1 - run);
  faint(c, hot, () => {
    c.fillStyle = AMBER;
    dot(c, left, mid - (h / 2) * tall - line, w * run, line);
    dot(c, left, mid + (h / 2) * tall, w * run, line);
  });
  faint(c, hot * 0.45, () => {
    c.fillStyle = '#fff6dc';
    dot(c, left, mid - (h / 2) * tall, w * run, h * tall);
  });
}
/**
 * The dark over a W × H screen opening from (cx, cy), t = 0 shut to 1 gone: a line of light runs out, then it parts.
 * `hole` shows through the dark first, `k` of the way (0..1).
 */
export function parting(c: Ctx, W: number, H: number, px: number, cx: number, cy: number, t: number, hole?: { box: Box; k: number }) {
  if (t >= 1) return;
  const run = out(t / 0.28);
  const gap = spring(t - 0.24, 1.25, 0.1) * Math.max(cy, H - cy) * 1.04;
  const hot = 1 - seg(t, 0.3, 0.85);
  const line = Math.max(2, px * 1.4);
  const L = cx - run * cx;
  const w = run * W;
  c.fillStyle = '#000';
  c.fillRect(0, 0, W, Math.max(0, cy - gap));
  c.fillRect(0, cy + gap, W, H);
  if (gap < line) {
    c.fillRect(0, cy - line, L, line * 2);
    c.fillRect(cx + run * (W - cx), cy - line, W, line * 2);
    c.fillRect(0, 0, W, cy - 1);
    c.fillRect(0, cy + 1, W, H);
  }
  if (hole) {
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.globalAlpha = hole.k;
    c.fillStyle = '#000';
    dot(c, ...hole.box);
    c.restore();
  }
  if (hot <= 0) return;
  for (const e of gap > line ? [cy - gap, cy + gap] : [cy]) {
    for (const [k, a, col] of [[9, 0.1, VIOLET], [5, 0.22, AMBER], [2, 0.6, AMBER], [1, 1, '#ffffff']] as const) {
      faint(c, a * hot, () => {
        c.fillStyle = col;
        c.fillRect(L, e - (line * k) / 2, w, line * k);
      });
    }
  }
  faint(c, 0.2 * hot * seg(t, 0.24, 0.3), () => {
    c.fillStyle = '#fff6dc';
    c.fillRect(0, cy - gap, W, gap * 2);
  });
}

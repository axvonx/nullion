import { enforce } from '../core/enforce';
import type { TierId } from '../core/tiers';
import { reducedMotion } from '../looks';

/**
 * Rarity icons: each tier is its bug, acted out (the achievements design session, 2026-12-03).
 * Off-by-one is an index stepping one past the end, Works on my machine a smug desktop with a sheen,
 * Null pointer a list walking into an explicit 0 and SIGSEGV, Memory leak a dripping RAM stick,
 * Race condition a cursor splitting in two, Heisenbug a bug that is never under the glass, and
 * Bit Flip a 1 striking a row of memory cells. Timeouts and skips get an hourglass running out.
 *
 * Three cuts per tier:
 * - `tierIcon`: 32×32, the still frame; `playTierIcon` runs the full animation on it (once or looping).
 * - `tierIconSmall`: a hand-drawn 16×16 cut for dense places (the top-bar slots, tape backtraces).
 * Every pixel is auto-outlined in black, like the game's other sprites. The share text keeps its emoji
 * (it has to paste anywhere); everything on screen uses these. The cursor and its forms in the world stay.
 */

export type IconId = TierId | 'timeout';

/** Tier colours, as in style.css (--t-*). */
export const TIER_INK: Record<TierId, string> = {
  'off-by-one': '#c9c4b4',
  womm: '#ff9f43',
  npe: '#8fb7ff',
  leak: '#5fd3e0',
  race: '#c58bff',
  heisenbug: '#ff6ad5',
  bitflip: '#ffe25a',
};

const TIMEOUT_INK = '#8b8598';
const N = 32;
const SMALL_N = 16;

/** A colour; a leading `~` marks a pixel that doesn't grow an outline (thin details, glyphs). */
type Px = string | null;

/** A square pixel buffer with the few primitives the icons use. */
class Buf {
  readonly b: Px[][];
  constructor(readonly S = N) {
    this.b = Array.from({ length: S }, () => Array<Px>(S).fill(null));
  }
  px(x: number, y: number, c: Px) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.S && y < this.S) this.b[y]![x] = c;
  }
  get(x: number, y: number): Px {
    return x >= 0 && y >= 0 && x < this.S && y < this.S ? this.b[y]![x]! : null;
  }
  rect(x: number, y: number, w: number, h: number, c: Px) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c);
  }
  line(x0: number, y0: number, x1: number, y1: number, c: Px, t = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let e = dx + dy;
    for (;;) {
      this.rect(x0, y0, t, t, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * e;
      if (e2 >= dy) {
        e += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        e += dx;
        y0 += sy;
      }
    }
  }
  disc(cx: number, cy: number, rx: number, ry: number, c: Px) {
    for (let y = -ry; y <= ry; y++)
      for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + 0.5) + (y * y) / (ry * ry + 0.5) <= 1) this.px(cx + x, cy + y, c);
  }
  ring(cx: number, cy: number, r: number, c: Px, t = 1) {
    for (let y = -r - 1; y <= r + 1; y++)
      for (let x = -r - 1; x <= r + 1; x++) {
        const d = Math.sqrt(x * x + y * y);
        if (d <= r + 0.5 && d > r - t + 0.5) this.px(cx + x, cy + y, c);
      }
  }
  /** Black outline around every pixel that isn't black or `~`-marked. */
  outline() {
    const S = this.S;
    const o = this.b.map((r) => r.slice());
    for (let y = 0; y < S; y++)
      for (let x = 0; x < S; x++) {
        if (this.b[y]![x]) continue;
        let hit = false;
        for (let j = -1; j <= 1 && !hit; j++)
          for (let i = -1; i <= 1; i++) {
            const v = this.get(x + i, y + j);
            if (v && v !== '#000' && !v.startsWith('~')) {
              hit = true;
              break;
            }
          }
        if (hit) o[y]![x] = '#000';
      }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) this.b[y]![x] = o[y]![x]!;
  }
  paint(cx: CanvasRenderingContext2D) {
    for (let y = 0; y < this.S; y++)
      for (let x = 0; x < this.S; x++) {
        let c = this.b[y]![x];
        if (!c) continue;
        if (c.startsWith('~')) c = c.slice(1);
        cx.fillStyle = c;
        cx.fillRect(x, y, 1, 1);
      }
  }
}

/** Lighten (f > 1) or darken (f < 1) a #rrggbb colour. */
function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const m = (c: number) => Math.max(0, Math.min(255, Math.round(f < 1 ? c * f : c + (255 - c) * (f - 1))));
  return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
}
const L = (ink: string) => shade(ink, 1.5);
const D = (ink: string) => shade(ink, 0.5);
const DD = (ink: string) => shade(ink, 0.3);
const WH = '#ffffff';
const GREY = '#8b8598';
const DGREY = '#3a3546';
const MGREY = '#585068';
const FAULT = '#ff5f7a';
const SCREEN = '#1a1626';
const PIT = '#14111a';

const ARROW = ['X         ', 'XX        ', 'X.X       ', 'X..X      ', 'X...X     ', 'X....X    ', 'X.....X   ', 'X......X  ', 'X.......X ', 'X....XXXXX', 'X..X..X   ', 'X.X X..X  ', 'XX  X..X  ', '     XX   '];
function arrow(B: Buf, x: number, y: number, fill: string) {
  ARROW.forEach((r, j) => [...r].forEach((ch, i) => ch !== ' ' && B.px(x + i, y + j, ch === 'X' ? '~#000' : fill)));
}

/** 3×5 glyphs. */
const G5: Record<string, string[]> = {
  '0': ['###', '#.#', '#.#', '#.#', '###'],
  '1': ['.#.', '##.', '.#.', '.#.', '###'],
  '2': ['##.', '..#', '.#.', '#..', '###'],
  '3': ['##.', '..#', '.#.', '..#', '##.'],
  '?': ['##.', '..#', '.#.', '...', '.#.'],
  S: ['###', '#..', '###', '..#', '###'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  G: ['###', '#..', '#.#', '#.#', '###'],
  E: ['###', '#..', '##.', '#..', '###'],
  V: ['#.#', '#.#', '#.#', '#.#', '.#.'],
};
function glyph(B: Buf, s: string, x: number, y: number, c: string) {
  [...s].forEach((ch, k) => {
    const g = G5[ch];
    enforce(g, `tier icon: no glyph '${ch}'`);
    g.forEach((r, j) => [...r].forEach((q, i) => q === '#' && B.px(x + k * 4 + i, y + j, c)));
  });
}

// --- pieces shared between frames

function sheen(B: Buf, s: number, x0: number, y0: number, w: number, h: number) {
  for (let y = y0; y < y0 + h; y++)
    for (let x = x0; x < x0 + w; x++) {
      const d = x - x0 + (y - y0) * 0.6 - s;
      const v = B.get(x, y);
      if (!v || v === '#000' || v === '~#000') continue;
      if (d >= 0 && d < 1.5) B.px(x, y, WH);
      else if (d >= 1.5 && d < 3) B.px(x, y, '#d9d3e8');
    }
}

const BIG0 = [' ### ', '#   #', '#  ##', '# # #', '##  #', '#   #', ' ### '];
function big0(B: Buf, x: number, y: number, c: string) {
  BIG0.forEach((r, j) => [...r].forEach((q, i) => q === '#' && B.px(x + i, y + j, c)));
}
/** One valid node → its pointer → an explicit 0; `dy` drops each part, `hot` lights the 0. */
function npeScene(B: Buf, ink: string, dy: readonly [number, number, number], hot: boolean) {
  const [n, a, z] = dy;
  B.rect(2, 11 + n, 11, 9, D(ink));
  B.rect(3, 12 + n, 6, 7, ink);
  B.rect(3, 12 + n, 6, 1, L(ink));
  B.rect(10, 12 + n, 2, 7, SCREEN);
  B.px(10, 15 + n, WH);
  B.px(11, 15 + n, WH);
  B.rect(12, 15 + a, 6, 1, WH);
  B.px(16, 14 + a, WH);
  B.px(16, 16 + a, WH);
  B.px(15, 13 + a, WH);
  B.px(15, 17 + a, WH);
  B.rect(19, 10 + z, 11, 11, hot ? FAULT : GREY);
  B.rect(20, 11 + z, 9, 9, PIT);
  big0(B, 22, 12 + z, hot ? FAULT : shade(ink, 0.85));
}
/** SIGSEGV writes in a letter a frame, holds, then each letter falls. */
function sigsegvAt(B: Buf, k: number) {
  [...'SIGSEGV'].forEach((ch, i) => {
    if (k < i) return;
    const t = Math.max(0, k - 12 - i * 0.7);
    const y = 13 + t * t * 0.45;
    if (y < N) glyph(B, ch, 3 + i * 4, y, FAULT);
  });
}
/** A beetle, head up; `phase` null = legs at rest. */
function beetle(B: Buf, bx: number, by: number, ink: string, phase: number | null) {
  B.disc(bx, by, 4, 5, ink);
  B.rect(bx, by - 5, 1, 10, D(ink));
  B.disc(bx, by - 6, 2, 1, D(ink));
  B.line(bx - 1, by - 7, bx - 3, by - 10, D(ink));
  B.line(bx + 1, by - 7, bx + 3, by - 10, D(ink));
  for (const [yy, k] of [[-3, 0], [0, 1], [3, 0]] as const) {
    const o = phase === null ? 0 : (k + phase) % 2 ? 1 : -1;
    B.line(bx - 4, by + yy, bx - 7, by + yy + o, D(ink));
    B.line(bx + 4, by + yy, bx + 7, by + yy - o, D(ink));
  }
  B.px(bx - 2, by - 3, L(ink));
  B.px(bx - 2, by - 2, L(ink));
}
/** The lens is always blank: it never sees the bug. */
function lensClear(B: Buf, gx: number, gy: number) {
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) if (x * x + y * y <= 20) B.px(gx + x, gy + y, null);
}
function glass(B: Buf, gx: number, gy: number) {
  B.ring(gx, gy, 6, '#c9c4b4', 2);
  B.line(gx + 5, gy + 5, gx + 10, gy + 12, MGREY, 2);
  B.line(gx + 5, gy + 6, gx + 9, gy + 12, GREY, 1);
  B.px(gx - 3, gy - 3, '~#ffffff');
  B.px(gx - 2, gy - 4, '~#ffffff');
}
const HEIS_REST = { bx: 11, by: 19, gx: 19, gy: 13 };
/** Eight memory cells, all 0, centred; `flip` inverts the third of the top row to a 1. */
function memCells(B: Buf, ink: string, flip: boolean) {
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 4; c++) {
      const x = 4 + c * 7;
      const y = 9 + r * 10;
      const on = flip && r === 0 && c === 2;
      B.rect(x, y, 5, 8, on ? ink : DGREY);
      B.rect(x, y, 5, 1, on ? L(ink) : MGREY);
      glyph(B, on ? '1' : '0', x + 1, y + 2, on ? '~#000' : '~#6b6580');
    }
}

interface Anim {
  /** Frames in one run. */
  n: number;
  fps: number;
  /** The frame shown at rest. */
  still: number;
  draw(B: Buf, ink: string, f: number): void;
  /** A rest pose that isn't any one frame (the Heisenbug's legs at rest under an empty lens). */
  rest?(B: Buf, ink: string): void;
}

const ANIMS: Record<IconId, Anim> = {
  // An index walks an array and steps onto the slot after the last one.
  'off-by-one': {
    n: 24,
    fps: 8,
    still: 15,
    draw(B, ink, f) {
      [2, 9, 16].forEach((x, i) => {
        B.rect(x, 15, 6, 7, DGREY);
        B.rect(x + 1, 16, 4, 5, ink);
        B.rect(x + 1, 16, 4, 1, L(ink));
        glyph(B, String(i), x + 1, 24, '~' + GREY);
      });
      const pos = Math.min(3, Math.floor(f / 4));
      const past = pos === 3;
      const dc = past && f % 2 ? FAULT : GREY;
      for (let k = 0; k < 6; k += 2) {
        B.px(23 + k, 15, dc);
        B.px(24 + k, 21, dc);
      }
      for (let k = 0; k < 7; k += 2) {
        B.px(23, 15 + k, dc);
        B.px(28, 16 + k, dc);
      }
      glyph(B, '3', 24, 24, '~' + (past ? FAULT : DGREY));
      const mx = [2, 9, 16, 23][pos]!;
      const bob = f % 4 === 0 ? 1 : 0;
      const col = past ? FAULT : WH;
      B.rect(mx + 1, 6 + bob, 4, 2, col);
      B.rect(mx + 2, 8 + bob, 2, 2, col);
      B.px(mx + 2, 10 + bob, col);
      B.px(mx + 3, 10 + bob, col);
      if (past && f >= 14) glyph(B, '?', 24, 16, '~' + FAULT);
    },
  },
  // A desktop with a big check; a sheen sweeps the screen like a polished demo machine.
  womm: {
    n: 22,
    fps: 12,
    still: 0,
    draw(B, ink, f) {
      B.rect(3, 4, 26, 18, DGREY);
      B.rect(4, 5, 24, 16, MGREY);
      B.rect(5, 6, 22, 14, SCREEN);
      B.line(9, 13, 13, 17, ink, 2);
      B.line(13, 17, 22, 8, ink, 2);
      B.px(23, 8, L(ink));
      B.rect(13, 22, 6, 3, DGREY);
      B.rect(9, 25, 14, 2, MGREY);
      if (f < 12) sheen(B, f * 3 - 6, 4, 5, 24, 16);
      if (f >= 12 && f < 15) {
        B.rect(26, 2, 1, 3, L(ink));
        B.rect(25, 3, 3, 1, L(ink));
      }
    },
  },
  // A cursor reads the one valid node, follows its pointer to an explicit 0, which lights up; the list
  // falls away, SIGSEGV takes its place and falls in turn, then the list drops back in.
  npe: {
    n: 52,
    fps: 10,
    still: 8,
    draw(B, ink, f) {
      let dy: [number, number, number] = [0, 0, 0];
      let hot = false;
      let tx: number | null = null;
      if (f < 5) tx = 5;
      else if (f < 9) tx = 5 + (f - 4) * 5;
      else if (f < 12) {
        tx = 24;
        hot = true;
      }
      if (f >= 12 && f < 20) {
        const t = f - 12;
        dy = [t * t * 0.5, Math.max(0, t - 1) ** 2 * 0.5, Math.max(0, t - 2) ** 2 * 0.5];
        hot = true;
      }
      if (f >= 20 && f < 42) {
        dy = [99, 99, 99];
        sigsegvAt(B, f - 20);
      }
      if (f >= 42) {
        const t = Math.max(0, 51 - f);
        dy = f === 51 ? [0, 0, 0] : [-t * 3.2, -Math.max(0, t - 1) * 3.2, -Math.max(0, t - 2) * 3.2];
      }
      if (dy[0] < 40) npeScene(B, ink, [Math.round(dy[0]), Math.round(dy[1]), Math.round(dy[2])], hot);
      if (tx !== null) {
        B.rect(tx, 6, 3, 2, WH);
        B.px(tx + 1, 8, WH);
      }
    },
  },
  // A RAM stick drips steadily into a puddle that grows and never gets cleaned up.
  leak: {
    n: 30,
    fps: 10,
    still: 7,
    draw(B, ink, f) {
      B.rect(2, 4, 28, 10, '#1f5a4e');
      B.rect(2, 4, 28, 1, '#2f7a68');
      for (let i = 0; i < 4; i++) {
        B.rect(4 + i * 7, 6, 5, 5, PIT);
        B.rect(4 + i * 7, 6, 5, 1, DGREY);
      }
      B.rect(3, 14, 26, 1, '#c9952a');
      for (let i = 0; i < 13; i++) B.px(3 + i * 2, 14, '#f2cf6a');
      const pw = 6 + Math.floor((f / 30) * 12);
      B.disc(16, 27, pw, 2, ink);
      B.rect(16 - pw + 3, 27, Math.max(2, pw - 2), 1, L(ink));
      for (const [x, ph] of [[8, 0], [20, 11], [14, 20]] as const) {
        const k = (f + ph) % 30;
        B.rect(x, 15, 2, 2, ink);
        if (k < 9) {
          const y = 17 + k * 1.1;
          B.rect(x, y, 2, 2, ink);
          B.px(x, y, L(ink));
        } else if (k < 11) {
          B.px(x - 1, 25, L(ink));
          B.px(x + 2, 25, L(ink));
        }
      }
    },
  },
  // One cursor jitters faster and faster, splits into two that fight out of step, then snaps back.
  race: {
    n: 30,
    fps: 22,
    still: 14,
    draw(B, ink, f) {
      const j = [0, 1, 0, -1, 1, 0, -1, 1, -1, 1][f % 10]!;
      const split = f >= 10 && f < 24 ? Math.min(5, f - 10) : 0;
      if (split === 0) {
        const amp = f < 10 && f > 5 ? 1 : 0;
        arrow(B, 11 + j * amp, 9 + (f % 3 === 0 && amp ? 1 : 0), WH);
        if (f > 6 && f < 10) for (let k = 0; k < 3; k++) B.px(8, 11 + k * 4, ink);
      } else {
        const a = [0, 1, -1, 0][f % 4]!;
        const b = [1, 0, 0, -1][f % 4]!;
        arrow(B, 11 - split + a, 9 + b, ink);
        arrow(B, 11 + split + b, 9 - a, WH);
      }
    },
  },
  // The glass slides over the bug, which scuttles off; the glass searches an empty spot, drifts back,
  // and the bug crawls up into place again. The lens is always blank.
  heisenbug: {
    n: 46,
    fps: 10,
    still: 0,
    rest(B, ink) {
      const r = HEIS_REST;
      beetle(B, r.bx, r.by, ink, null);
      lensClear(B, r.gx, r.gy);
      glass(B, r.gx, r.gy);
    },
    draw(B, ink, f) {
      const r = HEIS_REST;
      let gx = r.gx;
      let gy = r.gy;
      let by = r.by;
      let ph: number | null = null;
      let show = true;
      if (f < 7) {
        const t = f / 7;
        gx = Math.round(r.gx + (r.bx + 1 - r.gx) * t);
        gy = Math.round(r.gy + (r.by - 1 - r.gy) * t);
      } else if (f < 13) {
        gx = r.bx + 1;
        gy = r.by - 1;
      } else if (f < 21) {
        gx = r.bx + 1;
        gy = r.by - 1;
        by = r.by + (f - 12) * 2.2;
        ph = f;
      } else if (f < 28) {
        gx = r.bx + 1 + [0, 1, 0, -1][f % 4]!;
        gy = r.by - 1;
        show = false;
      } else if (f < 35) {
        const t = (f - 28) / 7;
        gx = Math.round(r.bx + 1 + (r.gx - r.bx - 1) * t);
        gy = Math.round(r.by - 1 + (r.gy - r.by + 1) * t);
        show = false;
      } else {
        by = r.by + Math.max(0, 45 - f) * 1.6;
        ph = f < 45 ? f : null;
      }
      if (show) beetle(B, r.bx, Math.round(by), ink, ph);
      lensClear(B, gx, gy);
      glass(B, gx, gy);
    },
  },
  // Flat memory cells, all 0; a 1 flies in like a comet, hits one and flips it.
  bitflip: {
    n: 30,
    fps: 12,
    still: 16,
    draw(B, ink, f) {
      memCells(B, ink, f >= 9);
      if (f < 9) {
        const t = f / 9;
        const x = -2 + t * 20;
        const y = -8 + t * 13;
        for (let k = 1; k < 6; k++) B.px(x - k * 1.6 + 1, y - k * 1.1 + 2, k < 3 ? '~' + L(ink) : '~' + D(ink));
        glyph(B, '1', x, y, ink);
      }
      if (f >= 9 && f < 13) {
        const r = f - 8;
        for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, 1], [1, -1], [-1, 1]] as const) B.px(20 + a * (r + 3), 13 + b * (r + 3), '~' + WH);
      }
      if (f >= 13 && f < 18) for (let k = 0; k < 4; k++) B.px(15 - k * 2, 8 - k * 1.4, '~' + DD(ink));
    },
  },
  // A round that pushed nothing: the hourglass, running out.
  timeout: {
    n: 20,
    fps: 8,
    still: 19,
    draw(B, _ink, f) {
      const H = ['XXXXXXXXXXXXX', 'X...........X', ' X.........X ', '  X.......X  ', '   X.....X   ', '    X...X    ', '     X.X     ', '      X      ', '     X X     ', '    X . X    ', '   X ... X   ', '  X ..... X  ', ' X ....... X ', 'X...........X', 'XXXXXXXXXXXXX'];
      const lvl = Math.floor(f / 2);
      H.forEach((r, j) =>
        [...r].forEach((ch, i) => {
          if (ch === ' ') return;
          let c = ch === 'X' ? '~#000' : '#2a2636';
          if (ch !== 'X') {
            if (j < 7 && j >= 1 + lvl) c = '#6b6580';
            if (j > 7 && j >= 14 - lvl) c = '#6b6580';
          }
          B.px(9 + i, 8 + j, c);
        }),
      );
      B.rect(8, 6, 15, 2, MGREY);
      B.rect(8, 23, 15, 2, MGREY);
      if (f < 14 && f % 2 === 0) B.px(15, 16, '#6b6580');
    },
  },
};

/** The hand-drawn 16 px cuts: same story, fewer pixels (a naive halving turns to mush). */
const SMALL: Record<IconId, (B: Buf, ink: string) => void> = {
  'off-by-one'(B, ink) {
    for (const x of [1, 5, 9]) B.rect(x, 8, 3, 4, ink);
    for (const [x, y] of [[13, 8], [15, 8], [13, 10], [15, 11], [14, 11]] as const) B.px(x, y, FAULT);
    B.rect(13, 2, 3, 2, FAULT);
    B.px(14, 4, FAULT);
  },
  womm(B, ink) {
    B.rect(1, 2, 14, 9, DGREY);
    B.rect(2, 3, 12, 7, SCREEN);
    B.line(4, 6, 6, 8, ink);
    B.line(6, 8, 11, 3, ink);
    B.rect(6, 11, 4, 2, DGREY);
    B.rect(4, 13, 8, 1, MGREY);
  },
  npe(B, ink) {
    B.rect(1, 5, 5, 6, ink);
    B.px(3, 7, WH);
    B.rect(6, 7, 3, 1, WH);
    B.px(8, 6, WH);
    B.px(8, 8, WH);
    B.rect(10, 4, 5, 8, GREY);
    B.rect(11, 5, 3, 6, PIT);
    const z = shade(ink, 0.85);
    B.rect(11, 5, 1, 6, z);
    B.rect(13, 5, 1, 6, z);
    B.px(12, 5, z);
    B.px(12, 10, z);
  },
  leak(B, ink) {
    B.rect(1, 2, 14, 4, '#1f5a4e');
    for (const x of [3, 7, 11]) B.rect(x, 3, 2, 2, PIT);
    B.rect(2, 6, 12, 1, '#c9952a');
    B.px(5, 8, ink);
    B.rect(10, 8, 1, 2, ink);
    B.px(10, 11, ink);
    B.rect(3, 13, 10, 1, ink);
    B.rect(5, 12, 6, 1, ink);
  },
  race(B, ink) {
    const A = ['X    ', 'XX   ', 'X.X  ', 'X..X ', 'X...X', 'X.XXX', 'XX   '];
    const put = (x: number, y: number, c: string) => A.forEach((r, j) => [...r].forEach((q, i) => q !== ' ' && B.px(x + i, y + j, q === 'X' ? '~#000' : c)));
    put(3, 4, ink);
    put(8, 5, WH);
  },
  heisenbug(B, ink) {
    B.disc(6, 9, 3, 3, ink);
    B.rect(6, 6, 1, 7, D(ink));
    for (const [x, y] of [[5, 5], [7, 5], [4, 4], [8, 4], [2, 8], [10, 8], [2, 11], [10, 11]] as const) B.px(x, y, D(ink));
    for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 6) B.px(11 + x, 6 + y, null);
    B.ring(11, 6, 3, '#c9c4b4', 1);
    B.line(13, 8, 15, 11, MGREY);
  },
  bitflip(B, ink) {
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 3; c++) {
        const on = r === 0 && c === 2;
        B.rect(2 + c * 4, 7 + r * 4, 3, 3, on ? ink : DGREY);
      }
    B.px(11, 8, '~#000');
    B.px(9, 5, L(ink));
    B.px(7, 4, D(ink));
    B.px(5, 3, DD(ink));
  },
  timeout(B) {
    const H = ['XXXXXXXXX', 'X.......X', ' X.....X ', '  X...X  ', '   X.X   ', '    X    ', '   X.X   ', '  X...X  ', ' X..o..X ', 'X..ooo..X', 'XXXXXXXXX'];
    H.forEach((r, j) => [...r].forEach((ch, i) => ch !== ' ' && B.px(3 + i, 2 + j, ch === 'X' ? '~#000' : ch === 'o' ? '#6b6580' : '#2a2636')));
    B.rect(2, 1, 11, 1, MGREY);
    B.rect(2, 13, 11, 1, MGREY);
  },
};

const ink = (id: IconId) => (id === 'timeout' ? TIMEOUT_INK : TIER_INK[id]);

const urls = new Map<string, string>();
function render(key: string, size: number, draw: (B: Buf) => void): string {
  let u = urls.get(key);
  if (u) return u;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const cx = c.getContext('2d');
  enforce(cx, 'tier icon: no 2D context');
  const B = new Buf(size);
  draw(B);
  B.outline();
  B.paint(cx);
  u = c.toDataURL();
  urls.set(key, u);
  return u;
}
/** Frame `f` of a tier's animation, or its rest pose (null). */
function frameUrl(id: IconId, f: number | null): string {
  const a = ANIMS[id];
  return render(`${id}:${f ?? 'rest'}`, N, (B) => (f === null && a.rest ? a.rest(B, ink(id)) : a.draw(B, ink(id), f ?? a.still)));
}

function img(src: string, px: number, cls: string, id: IconId): HTMLImageElement {
  const el = document.createElement('img');
  el.className = cls;
  el.src = src;
  el.width = px;
  el.height = px;
  el.alt = '';
  el.dataset.icon = id;
  el.setAttribute('aria-hidden', 'true');
  return el;
}

/** A tier's 32×32 icon at its still frame (32 × scale CSS px). Decorative: the tier is named beside it. */
export function tierIcon(id: IconId, scale = 1): HTMLImageElement {
  return img(frameUrl(id, null), N * scale, 'tier-icon', id);
}

/** The hand-drawn 16×16 cut, for dense places (16 × scale CSS px). It never animates. */
export function tierIconSmall(id: IconId, scale = 1): HTMLImageElement {
  return img(render(`${id}:small`, SMALL_N, (B) => SMALL[id](B, ink(id))), SMALL_N * scale, 'tier-icon tier-icon--small', id);
}

// --- playing: one shared ticker swaps each running icon's frames

interface Run {
  id: IconId;
  f: number;
  last: number;
  loop: boolean;
}
const running = new Map<HTMLImageElement, Run>();
let raf = 0;

function tick(t: number) {
  for (const [el, r] of running) {
    const a = ANIMS[r.id];
    if (t - r.last < 1000 / a.fps) continue;
    r.last = t;
    r.f++;
    if (r.f >= a.n) {
      if (!r.loop) {
        stopTierIcon(el);
        continue;
      }
      r.f = 0;
    }
    el.src = frameUrl(r.id, r.f);
  }
  raf = running.size ? requestAnimationFrame(tick) : 0;
}

/**
 * Act out a `tierIcon`'s bug: once (then back to rest), or on a loop until `stopTierIcon`.
 * Under reduced motion it stays at rest.
 */
export function playTierIcon(el: HTMLImageElement, opts: { loop?: boolean } = {}) {
  const id = el.dataset.icon as IconId | undefined;
  enforce(id && id in ANIMS && !el.classList.contains('tier-icon--small'), 'playTierIcon: not a full-size tier icon');
  if (reducedMotion()) return;
  running.set(el, { id, f: 0, last: 0, loop: !!opts.loop });
  el.src = frameUrl(id, 0);
  if (!raf) raf = requestAnimationFrame(tick);
}

/** Stop a playing icon and put it back at rest. */
export function stopTierIcon(el: HTMLImageElement) {
  const r = running.get(el);
  if (!r) return;
  running.delete(el);
  el.src = frameUrl(r.id, null);
}

/** Play on hover and keyboard focus of `host` (once per entry), stop on leave. */
export function playOnHover(host: HTMLElement, el: HTMLImageElement) {
  const go = () => playTierIcon(el, { loop: true });
  const stop = () => stopTierIcon(el);
  host.addEventListener('pointerenter', go);
  host.addEventListener('focusin', go);
  host.addEventListener('pointerleave', stop);
  host.addEventListener('focusout', stop);
}

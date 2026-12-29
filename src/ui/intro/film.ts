import { AMBER, VIOLET } from '#src/palette';
import { enforce } from '#src/core/enforce';
import type { IntroBeat } from '#src/audio/intro-sounds';
import { CELL_W, wordWidth } from '#src/pixel/wordmark';
import { DIM, INK, arrive, become, blend, caret, centred, corners, dot, faint, hop, lay, leave, mixBox, parting, panelLight, pour, put, puts, travel, type Box, type Ctx, type Letter , scatter } from './cells';
import { easeOutQuart, heave, spring } from '#src/math/ease';
import { clamp01, lerp, ramp, smoothstep } from '#src/math/scalar';

/**
 * The first-run intro's shots (docs/intro.md). This file only draws the intro's own layer: the black, the words, the
 * light and the brackets, on a canvas above the game. Where a shot shows the world it leaves the canvas clear, and the
 * real game shows through; it knows nothing about how the world is drawn, only where the cursor and the prompt are
 * (`Stage`). intro.ts runs the clock, the player's keys and the game underneath.
 */

/** The intro's words, from writing/intro.md. */
export interface Words {
  hint: string;
  prompts: string;
  kinds: string;
  rarer: string;
  ready: string;
}

/** Where the game's own things are right now, in canvas px. */
export interface Stage {
  /** The room kept for the cursor at rest: the two 7 lines stand on it. */
  cursor: Box;
  /** The cursor's brackets exactly as the game draws them now: the intro's own leave from them and land on them. */
  mark: Box;
  prompt: Box;
  button: Box;
  /** The button with the slices stacked under it, which the brackets go around. */
  buttonStack: Box;
  /** How far the world has slid up since the fall began. */
  sunk: number;
}

/* ---------- layout ---------- */
export interface Layout {
  W: number;
  H: number;
  narrow: boolean;
  /** A phone on its side: the prompt and the tier list fill the height. */
  short: boolean;
  /** Canvas px per scene px: the brackets' unit. */
  px: number;
  /** How much larger the name is before the pull-back. */
  zoom: number;
  /** Cell sizes: the code, the name in it, a line's 7 and its words, the last line, the hint. */
  code: number;
  name: number;
  seven: number;
  line: number;
  last: number;
  hint: number;
  /** Baselines: the code, the last line. */
  codeY: number;
  lastY: number;
  /** Baselines of the two 7 lines, above the cursor. */
  lineY(cursor: Box): [number, number];
}

/** Below this many CSS px across, the last line breaks in two. */
const NARROW = 700;

/** `ratio`: canvas px per screen px. `scenePx`: screen px per scene px. Designed at 1280 × 720 and 390 × 844. */
export function layoutFor(screenW: number, screenH: number, ratio: number, scenePx: number): Layout {
  const narrow = screenW < NARROW;
  const u = (narrow ? Math.min(screenW / 390, screenH / 600) : Math.min(screenW / 1280, screenH / 720)) * ratio;
  const cell = (n: number) => Math.max(1, Math.round(n * u)); // whole pixels, so every cell is the same size
  const [W, H] = [Math.round(screenW * ratio), Math.round(screenH * ratio)];
  const [above, apart] = narrow ? [76, 62] : [60, 68];
  return {
    W, H, narrow,
    short: screenH < 500,
    px: scenePx * ratio,
    zoom: narrow ? 1.9 : 3.1,
    code: cell(narrow ? 1.8 : 3),
    name: cell(narrow ? 2.4 : 4),
    seven: cell(narrow ? 4 : 5),
    line: cell(narrow ? 2 : 3),
    last: cell(narrow ? 2.6 : 3),
    hint: cell(narrow ? 1.2 : 1.6),
    codeY: Math.round(H * (narrow ? 0.39 : 0.417)),
    lastY: Math.round(H * (narrow ? 0.474 : 0.472)),
    lineY: (cursor) => {
      const y2 = Math.round(cursor[1] - above * u);
      return [Math.round(y2 - apart * u), y2];
    },
  };
}
/** Where the Ready button's top edge goes, in canvas px. */
export const buttonTop = (A: Layout) => A.lastY + A.last * 17;

/* ---------- the shots ---------- */
export interface Film {
  c: Ctx;
  A: Layout;
  words: Words;
  at: Stage;
  /** When each letter of the name was typed, in seconds into the first shot. */
  typed: readonly number[];
}
export interface Shot {
  id: string;
  /** Seconds. Infinity: it ends when the player does something. */
  sec: number;
  /** True while nothing of the world can show, so the game doesn't draw it. */
  black: boolean;
  /** Sounds: [seconds in, which, how many of it came before]. */
  cues: readonly (readonly [number, IntroBeat, number])[];
  draw(f: Film, t: number): void;
}

// Only the call: with the printf around it, people read strlen and nothing else (owner, 2026-12-25).
const CALL = 'strlen("';
export const NAME = 'nullion';
const REST = '")';

const each = (times: readonly number[], beat: IntroBeat) => times.map((t, i) => [t, beat, i] as const);
/** n moments after `from`, the last at `to`. */
const spread = (n: number, from: number, to: number) => Array.from({ length: n }, (_, k) => from + ((k + 1) / n) * (to - from));

/** The caret's box after body-face text with cells of s ending at x on baseline y. */
const after = (x: number, y: number, s: number): Box => [x + 0.8 * s, y - 11.2 * s, 6.8 * s, 12.4 * s];
const middle = ([x, y, w, h]: Box) => [x + w / 2, y + h / 2] as const;
/** The brackets' box around something, in scene px like the cursor's own. */
const around = (A: Layout, [x, y, w, h]: Box, gap = 4): Box => [x - gap * A.px, y - gap * A.px, w + 2 * gap * A.px, h + 2 * gap * A.px];
const thick = (A: Layout) => 2 * A.px;
/** Brackets this near the cursor's own sit exactly on them: a wind-up or a bounce there would show as doubled corners. */
const seated = (A: Layout, box: Box, mark: Box): Box => {
  const off = [box[0] - mark[0], box[1] - mark[1], box[0] + box[2] - mark[0] - mark[2], box[1] + box[3] - mark[1] - mark[3]];
  return off.every((d) => Math.abs(d) <= 14 * A.px) ? mark : box;
};

function black({ c, A }: Film) {
  c.fillStyle = '#000';
  c.fillRect(0, 0, A.W, A.H);
}
/** Text that sits in the world: a black edge, then the letters. On black the edge doesn't show. */
function edged(c: Ctx, letters: readonly Letter[]) {
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1], [2, 2]] as const) {
    for (const L of letters) put(c, { ...L, col: '#000000' }, { dx: dx * L.s, dy: dy * L.s });
  }
  puts(c, letters);
}

/* the line of code */
/** Its letters and caret places. zoom: 1 = where it settles. p: 0 centres the name, 1 the whole line. */
function codeAt(A: Layout, zoom: number, p: number) {
  const s = A.code * zoom;
  const nm = A.name * zoom;
  const y = A.codeY;
  const pad = 2.4 * s;
  const pre = CALL.length * 8 * s;
  const mid = wordWidth(NAME) * nm + 2 * pad;
  const post = REST.length * 8 * s;
  const x0 = Math.round(A.W / 2 - lerp(pre + mid / 2, (pre + mid + post) / 2, p));
  const x = x0 + pre + pad;
  return {
    x0,
    name: lay('title', NAME, x, y, nm),
    left: lay('code', CALL, x0, y, s, DIM),
    right: lay('code', REST, x0 + pre + mid, y, s, DIM),
    /** The caret after n letters of the name. */
    typed: (n: number): Box => [x + (n ? wordWidth(NAME.slice(0, n)) + 2 : 0) * nm, y - 8 * nm, 5 * nm, 8 * nm],
    atEnd: after(x0 + pre + mid + post, y, s),
  };
}
const PULL = 0.55;
/** The pull-back at t: size runs on a ratio, with a small push in first. */
function pulled(A: Layout, t: number) {
  const p = heave(t, PULL);
  return codeAt(A, Math.exp(Math.log(A.zoom) * (1 - p)), clamp01(p));
}

/* the 7 lines */
/** The letters of a "7 …" line, centred on baseline y, and the caret's place after n of them. */
function sevenLine(A: Layout, text: string, y: number, col = INK) {
  const w = (CELL_W * A.seven) + (text.length - 1) * 8 * A.line;
  const x = Math.round(A.W / 2 - w / 2);
  const letters = [...lay('title', text[0]!, x, y, A.seven, col), ...lay('code', text.slice(1), x + CELL_W * A.seven, y, A.line, col)];
  const end = (n: number): Box => {
    const L = letters[Math.min(n, letters.length) - 1]!;
    return after(L.x + (L.face === 'title' ? (CELL_W + 1) * L.s : 8 * L.s), y, A.line);
  };
  return { letters, end };
}
/** Both lines, padded to the same length so each letter has one to become. */
function bothLines({ A, words, at }: Film) {
  const n = Math.max(words.prompts.length, words.kinds.length);
  const [y1, y2] = A.lineY(at.cursor);
  const [one, two] = [words.prompts.padEnd(n), words.kinds.padEnd(n)];
  return { n, y2, top: sevenLine(A, one, y1), copy: sevenLine(A, one, y2, VIOLET), low: sevenLine(A, two, y2) };
}
/** Both lines, fixed to the world: they slide up with it. */
function worldLines(f: Film) {
  const { top, low } = bothLines(f);
  const up = f.at.sunk;
  const slid = [...top.letters, ...low.letters].map((L) => ({ ...L, y: L.y - up }));
  if (slid.some((L) => L.y > -20)) edged(f.c, slid);
}

/* the last line and the question it becomes */
/** Rows of `[before, after]`, the same length letter for letter (a space flips to black): one row, or two when narrow. */
export function rowsOf(rarer: string, ready: string, narrow: boolean): [string, string][] {
  const centre = (s: string, n: number) => s.padStart(Math.floor((n + s.length) / 2)).padEnd(n);
  const pair = (a: string, b: string): [string, string] => {
    const n = Math.max(a.length, b.length);
    return [centre(a, n), centre(b, n)];
  };
  if (!narrow) return [pair(rarer, ready)];
  // Break at the space nearest the middle.
  const spaces = [...rarer].flatMap((ch, i) => (ch === ' ' ? [i] : []));
  enforce(spaces.length, `intro: "${rarer}" has no space to break at on a phone`);
  const cut = spaces.reduce((a, b) => (Math.abs(b - rarer.length / 2) < Math.abs(a - rarer.length / 2) ? b : a));
  return [pair(rarer.slice(0, cut), ''), pair(rarer.slice(cut + 1), ready)];
}
/** Every letter of the last line, paired with the one it turns into, plus the caret's place before and after each. */
function lastLine({ A, words }: Film) {
  const rows = rowsOf(words.rarer, words.ready, A.narrow);
  const pairs: [Letter, Letter][] = [];
  const places: Box[] = [];
  rows.forEach(([from, to], r) => {
    const y = A.lastY - (rows.length - 1 - r) * 20 * A.last;
    const a = centred(from, A.W / 2, y, A.last);
    const b = lay('code', to, a[0]!.x, y, A.last);
    a.forEach((L, i) => {
      if (pairs.length === 0) places.push(after(L.x, y, A.last));
      pairs.push([L, b[i]!]);
      places.push(after(L.x + 8 * A.last, y, A.last));
    });
  });
  return { pairs, places };
}
/** The typed characters of the last line at each moment: the same for one row or two, give or take the break. */
const LASTLY = [0.31, 0.97] as const;
const FLIP_SPAN = 1.3;

/* timings inside a shot, in seconds */
const WORDS = spread(14, 0, 0.59);
const OVER = [0.58, 1.06] as const;
const ANSWER = [1.0, 1.2, 1.4, 1.6];

export const SHOTS = {
  /** Black. The caret blinks until the first key or tap; each types the next letter of the name, and after a pause the rest types itself. */
  type: {
    sec: Infinity, black: true, cues: [],
    draw(f, t) {
      const { c, A, typed } = f;
      black(f);
      const { name, typed: place } = codeAt(A, A.zoom, 0);
      typed.forEach((at, i) => arrive(c, name[i]!, t - at));
      caret(c, (q) => hop([place(0), ...typed.map((_, i) => place(i + 1))], typed, q), t, typed.length ? 0 : t);
      const gone = typed.length ? ramp(typed[0]!, typed[0]! + 0.1, t) : 0;
      faint(c, ramp(0.15, 0.4, t) * (1 - gone), () => puts(c, centred(f.words.hint, A.W / 2, A.codeY + A.name * A.zoom * 6, A.hint, DIM)));
    },
  },
  /** A small push in, then a fast pull back: it was a line of code all along. The caret runs to its end and waits. */
  zoom: {
    sec: 1.5, black: true, cues: [[0, 'pull', 0], ...each(spread(6, 0.18, 0.63), 'code')],
    draw(f, t) {
      const { c, A } = f;
      black(f);
      const at = pulled(A, t);
      const now = heave(t, PULL);
      const strung = (q: number) => at.name.map((_, i) => pulled(A, q - (6 - i) * 0.008).name[i]!); // each letter follows the one in front
      if (now > 0 && now < 0.97) [0.05, 0.034, 0.017].forEach((d, i) => faint(c, 0.12 + i * 0.1, () => puts(c, strung(t - d).map((L) => ({ ...L, col: AMBER })))));
      puts(c, strung(t));
      at.left.forEach((L, i) => arrive(c, L, t - 0.3 - (at.left.length - 1 - i) * 0.016));
      at.right.forEach((L, i) => arrive(c, L, t - 0.3 - i * 0.05));
      caret(c, (q) => {
        const g = pulled(A, q);
        return mixBox(g.typed(7), g.atEnd, heave(q - 0.12, 0.5));
      }, t, Math.max(0, t - 0.75));
    },
  },
  /** Enter: it answers 7. The code collapses toward it, and the 7 rises into the title face. */
  run: {
    sec: 1.5, black: true, cues: [[0, 'enter', 0], [0.2, 'print', 0], [0.51, 'wipe', 0], [0.84, 'rise', 0], [1.38, 'land', 0]],
    draw(f, t) {
      const { c, A } = f;
      black(f);
      const g = codeAt(A, 1, 1);
      const all = [...g.left, ...g.name, ...g.right];
      const y = A.codeY + A.code * 26; // the answer
      const top = bothLines(f).top;
      const from = lay('code', NAME.length.toString(), g.x0, y, A.code)[0]!;
      const [clear, up, dur] = [0.51, 0.84, 0.54];
      all.forEach((L, i) => leave(c, L, t - clear - (all.length - 1 - i) * 0.006));
      if (t >= up) {
        const p = (q: number) => heave(q - up, dur);
        const shape = pour(from, top.letters[0]!);
        if (Math.abs(p(t) - p(t - 1 / 60)) > 0.004) for (let k = 6; k > 0; k--) faint(c, 0.32 * (1 - k / 7), () => shape(c, p(t - k * 0.02)));
        shape(c, p(t));
      } else if (t >= 0.2) arrive(c, from, t - 0.2);
      const [below, next, beside] = [after(g.x0, y, A.code), after(g.x0, y + 24 * A.code, A.code), top.end(2)];
      caret(c, (q) => (q < 0.2 ? travel(g.atEnd, below, q, 0.16, 0) : q < up + 0.07 ? mixBox(below, next, easeOutQuart((q - 0.2) / 0.1)) : travel(next, beside, q - up - 0.07, dur, 0.16)), t);
    },
  },
  /** The rest of the line types out after the 7. */
  prompts: {
    sec: 1.3, black: true, cues: each(WORDS, 'key'),
    draw(f, t) {
      const { c } = f;
      black(f);
      const { letters, end } = bothLines(f).top;
      const T = spread(letters.length - 1, 0, 0.59);
      put(c, letters[0]!);
      letters.slice(1).forEach((L, i) => arrive(c, L, t - T[i]!));
      caret(c, (q) => hop([end(2), ...T.map((_, i) => end(i + 2))], T, q, 0.05), t, Math.max(0, t - 0.69));
    },
  },
  /** The line's violet copy appears below, each letter racing the others; the caret runs back and writes over it. */
  race: {
    sec: 1.6, black: true, cues: [[0, 'split', 0], [0.38, 'settle', 0], ...each(spread(15, ...OVER), 'over')],
    draw(f, t) {
      const { c, A } = f;
      black(f);
      const { n, y2, top, copy, low } = bothLines(f);
      const T = spread(n, ...OVER);
      // The stepped jitter of the game's own glitches: 15 times a second.
      const dx = [3, -4, 2, -2][Math.floor(t * 15) % 4]! * Math.max(0, 1 - t / 0.3) * A.line;
      copy.letters.forEach((L, i) => {
        const wrote = t - T[i]!;
        if (wrote > 0) become(c, L, low.letters[i]!, wrote);
        else arrive(c, { ...L, x: L.x + dx * (i % 2 ? 1 : -0.6) }, t - 0.04 - scatter(i, 12) * 0.16);
      });
      puts(c, top.letters, { dx: -dx * 0.4 });
      const [back, start] = [0.42, after(low.letters[0]!.x - 9 * A.line, y2, A.line)];
      caret(c, (q) => (q < back ? travel(top.end(n), low.end(n), q - 0.04, 0.24, 0) : q < T[0]! ? travel(low.end(n), start, q - back, T[0]! - back, 0.05) : hop([start, ...T.map((_, i) => low.end(i + 1))], T, q, 0.04)), t, Math.max(0, t - T.at(-1)! - 0.1));
    },
  },
  /** The caret hops, drops and opens into the game's cursor, and the light comes from it: the world was there all along. */
  light: {
    sec: 1.2, black: false, cues: [[0, 'jump', 0], [0.34, 'light', 0]],
    draw(f, t) {
      const { c, A, at } = f;
      const go = 0.36;
      const { n, low } = bothLines(f);
      const end = low.end(n);
      const lit = ramp(go - 0.06, go + 0.06, t);
      parting(c, A.W, A.H, A.px, ...middle(at.mark), clamp01((t - go) / 0.74), { box: around(A, at.mark, 2), k: lit }); // the cursor itself shows first
      worldLines(f);
      if (lit >= 1) return;
      const where = (q: number): Box => {
        const r = travel(end, at.mark, q, 0.34, 0.5);
        return clamp01(q / 0.3) < 0.55 ? [r[0], r[1], end[2], end[3]] : r;
      };
      const hollow = ramp(0.16, 0.3, t);
      faint(c, 1 - hollow, () => caret(c, where, t));
      faint(c, hollow * (1 - lit), () => corners(c, seated(A, where(t), at.mark), lerp(thick(A) / 3, thick(A), clamp01(spring(t - 0.12, 2.6, 0.5)))));
    },
  },
  /** The real prompt opens, the brackets stretch out to it, and a rare answer is typed in. */
  prompt: {
    sec: 2, black: false, cues: [[0, 'up', 0], [0.28, 'settle', 0], ...each(ANSWER, 'key')],
    draw(f, t) {
      const { c, A, at } = f;
      worldLines(f);
      panelLight(c, at.prompt, t - 0.02);
      const last = ANSWER.filter((k) => t >= k).at(-1);
      const thump = last === undefined ? 0 : A.px * Math.exp(-(t - last) / 0.05); // the brackets feel each key
      const [x, y, w, h] = seated(A, travel(at.mark, around(A, at.prompt), t - 0.08, 0.5, 0.1), at.mark);
      corners(c, [x - thump, y - thump, w + 2 * thump, h + 2 * thump], thick(A));
    },
  },
  /** The answer lands and the cursor dives. The screen dims on the way down until only the cursor is lit. */
  fall: {
    sec: 2.3, black: false, cues: [[0, 'enter', 0]],
    draw(f, t) {
      const { c, A, at } = f;
      worldLines(f);
      faint(c, 1 - ramp(0.3, 0.42, t), () => corners(c, seated(A, travel(around(A, at.prompt), at.mark, t, 0.32, 0.1), at.mark), thick(A)));
      const dim = smoothstep(ramp(DIM_AT, 2.25, t));
      if (!dim) return;
      const [x, y] = middle(at.mark);
      const g = c.createRadialGradient(x, y, 0, x, y, Math.max(A.W, A.H) * lerp(0.9, 0.12, dim));
      g.addColorStop(0, `rgba(0,0,0,${dim ** 4})`);
      g.addColorStop(1, `rgba(0,0,0,${dim})`);
      c.fillStyle = g;
      c.fillRect(0, 0, A.W, A.H);
      faint(c, ramp(2, 2.25, t), () => corners(c, at.mark, thick(A)));
    },
  },
  /** Out of the black, the brackets close into the caret, which types the line and waits. */
  rarer: {
    sec: 2.2, black: true, cues: [[0, 'jump', 0], ...each(spread(14, ...LASTLY), 'key')],
    draw(f, t) {
      const { c, A, at } = f;
      black(f);
      const { pairs, places } = lastLine(f);
      const T = spread(pairs.length, ...LASTLY);
      pairs.forEach(([L], i) => arrive(c, L, t - T[i]!));
      const where = (q: number) => (q < T[0]! ? travel(at.mark, places[0]!, q, 0.3, 0.3) : hop(places, T, q, 0.04));
      const shut = ramp(0.04, 0.18, t);
      faint(c, 1 - shut, () => corners(c, where(t), lerp(thick(A), thick(A) / 3, shut)));
      faint(c, shut, () => caret(c, where, t, Math.max(0, t - T.at(-1)! - 0.1)));
    },
  },
  /** The letters turn over one after another: some to black, the rest into the question. */
  flip: {
    sec: 2.1, black: true, cues: each(spread(20, 0, 1.76), 'flip'),
    draw(f, t) {
      const { c } = f;
      black(f);
      const { pairs, places } = lastLine(f);
      pairs.forEach(([a, b], i) => become(c, a, b, t - 0.04 - (i / pairs.length) * FLIP_SPAN));
      faint(c, 1 - ramp(1.26, 1.51, t), () => caret(c, () => places.at(-1)!, t));
    },
  },
  /** The button opens, the brackets close around it, and it waits for the player. */
  ready: {
    sec: Infinity, black: true, cues: [[0.05, 'button', 0]],
    draw(f, t) {
      const { c, A, at } = f;
      black(f);
      puts(c, lastLine(f).pairs.map(([, b]) => b));
      panelLight(c, at.button, t - 0.04);
      const near = around(A, at.buttonStack);
      const [x, y, w, h] = near;
      faint(c, ramp(0.14, 0.24, t), () => corners(c, mixBox([x - w * 0.25, y - h * 0.5, w * 1.5, h * 2], near, spring(t - 0.14, 2.6, 0.15)), thick(A)));
    },
  },
  /** Light breaks out from the words and uncovers the real game, already on the day's first prompt. */
  start: {
    sec: 1.8, black: false, cues: [[0, 'press', 0], [0.02, 'open', 0], [1.12, 'arrive', 0]],
    draw(f, t) {
      const { c, A, at } = f;
      parting(c, A.W, A.H, A.px, A.W / 2, A.lastY - 5 * A.last, t / 1.3);
      if (t < 0.2) {
        const [x, y, w, h] = at.button;
        const tall = 1 - easeOutQuart(t / 0.2) * 0.96;
        faint(c, 1 - ramp(0.1, 0.2, t), () => {
          c.fillStyle = blend(AMBER, '#ffffff', t / 0.1);
          dot(c, x, y + (h / 2) * (1 - tall), w, h * tall);
        });
      }
      if (t < 0.6) for (const [, L] of lastLine(f).pairs) leave(c, L, t - (Math.abs(L.x + 4 * L.s - A.W / 2) / A.W) * 0.25);
      faint(c, 1 - ramp(0.6, 0.75, t), () => corners(c, seated(A, travel(around(A, at.buttonStack), at.mark, t - 0.05, 0.6, 0.25), at.mark), thick(A)));
    },
  },
  /** Skipped: the dark opens on the title screen, without the words. */
  skipped: {
    sec: 0.7, black: false, cues: [],
    draw: ({ c, A }, t) => parting(c, A.W, A.H, A.px, A.W / 2, A.H * 0.42, 0.24 + (t / 0.7) * 0.76),
  },
  /** Reduced motion: everything the intro says, on one still page, until the player presses Ready. */
  still: {
    sec: Infinity, black: true, cues: [],
    draw(f) {
      const { c, A, words } = f;
      black(f);
      const rows = rowsOf(words.rarer, words.ready, A.narrow);
      const step = 16 * A.last;
      const y = A.lastY - (rows.length + 3) * step; // the lines, then a gap, then the question
      puts(c, sevenLine(A, words.prompts, y).letters);
      puts(c, sevenLine(A, words.kinds, y + step).letters);
      rows.forEach(([line], r) => puts(c, centred(line, A.W / 2, y + (r + 2) * step, A.last)));
      puts(c, centred(words.ready, A.W / 2, A.lastY, A.last, AMBER));
    },
  },
} satisfies Record<string, Omit<Shot, 'id'>>;
export type ShotId = keyof typeof SHOTS;

/** Seconds into `fall` at which the screen begins to dim; the film stands here while the dive has further to go (intro.ts). */
export const DIM_AT = 1.2;
/** The film in order; `skipped` and `still` stand apart. */
export const ORDER: readonly ShotId[] = ['type', 'zoom', 'run', 'prompts', 'race', 'light', 'prompt', 'fall', 'rarer', 'flip', 'ready', 'start'];
/** When each letter of the example answer goes in, seconds into `prompt`. */
export const ANSWER_AT: readonly number[] = ANSWER;

import { enforce } from '../core/enforce';
import { clamp01 } from '../core/math';
import { TIERS, TIER_INK, type TierId } from '../core/tiers';
import { LINE_TAIL, type LineLayout, type LineRow } from './reveal-layout';
import type { Shade } from '../render/scene';
import { tierIconSmall } from './tier-icons';
import './reveal-line.css';

/**
 * The hanging line (look `rarity: line`, the default): on a reveal a rope drops from the day's scores through the
 * rarities the answer beat, a bead for each, and ends loose above the answer's own. Where everything goes is `lineLayout`'s (reveal-layout.ts); this draws it.
 */

/** CSS px per drawn pixel, as in the badges and the pixel type. */
const PX = 2;
/** The canvas's width in drawn pixels: the rope is 3 wide, the rest is room for its end to swing. */
const COLS = 41;
const DROP_MS = 420;
/** The end swings hard as it lands and settles over about this long. */
const SETTLE_MS = 1300;
/** Once it hangs, the rope is redrawn this often: it only sways. */
const IDLE_MS = 90;

/** On a narrow screen the rows drop the word their icon and colour already say. */
const SHORT: Partial<Record<TierId, string>> = { npe: 'Null pointer', race: 'Race' };

type Rgb = readonly [number, number, number];
const rgb = (hex: string): Rgb => {
  enforce(/^#[0-9a-f]{6}$/i.test(hex), `reveal line: ${hex} is not a #rrggbb colour`);
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as unknown as Rgb;
};
const mix = (a: Rgb, b: Rgb, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i]! - v) * t)).join(',')})`;

/** The four strands the end has come apart into: where each lies at its tip, how long it is, and its shade. */
const STRANDS = [
  { x: -4.4, len: 7, shade: 0 },
  { x: -1.6, len: 10, shade: 1 },
  { x: 1.4, len: 9, shade: 2 },
  { x: 4.4, len: 6, shade: 1 },
] as const;
const FRAY = Math.max(...STRANDS.map((s) => s.len));

/**
 * One picture of the rope: `len` of its pixels are out, the last `loose` of them hang free, swinging by `swing`
 * pixels at the end, `t` seconds in. Drawn as pixels: a black edge first, then the twist, then the frayed end.
 */
function drawRope(ctx: CanvasRenderingContext2D, ink: Rgb, len: number, loose: number, swing: number, t: number) {
  const mid = (COLS - 1) / 2;
  const shades = [mix(ink, [255, 255, 255], 0.35), mix(ink, [0, 0, 0], 0), mix(ink, [0, 0, 0], 0.42)] as const;
  const from = len - loose;
  const body = Math.max(0, len - FRAY);
  // The loose part bows to one side and is back under itself where it frays, so the strands fall straight down. Only
  // this part sways; the rest hangs still.
  const bow = Math.min(4, Math.max(0, loose - FRAY) * 0.22);
  const spine = (at: number) => {
    const y = Math.min(at, body);
    const s = clamp01((y - from) / Math.max(1, body - from));
    return ((1 - Math.cos(s * Math.PI * 2)) / 2) * -bow + s * s * Math.sin(t * 1.9 - s * 1.7) * swing;
  };
  const cells: { x: number; y: number; c: string }[] = [];
  for (let y = 0; y < body; y++) {
    const x0 = Math.round(mid + spine(y));
    for (let dx = -1; dx <= 1; dx++) {
      const k = (y + dx + 400) % 5;
      cells.push({ x: x0 + dx, y, c: shades[k === 0 ? 2 : k === 3 ? 0 : 1] });
    }
  }
  STRANDS.forEach((s, i) => {
    for (let j = 0; j < Math.min(s.len, len - body); j++) {
      const f = j / FRAY;
      const y = body + j;
      const own = Math.sin(t * 2.6 + i * 1.8) * 0.8 * f;
      cells.push({ x: Math.round(mid + spine(y) + (i - 1.5) * 0.7 + (s.x - (i - 1.5) * 0.7) * f + own), y, c: shades[s.shade] });
    }
  });
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#000';
  for (const { x, y } of cells) ctx.fillRect(x - 1, y - (y > 0 ? 1 : 0), 3, y > 0 ? 3 : 2);
  for (const { x, y, c } of cells) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, 1, 1);
  }
}

/** PROTOTYPE: three strengths to choose from (?shade=). */
function shadesFor(lay: LineLayout, rows: readonly HTMLElement[]): Shade[] {
  const kind = new URLSearchParams(location.search).get('shade') ?? 'halo';
  const w = (r: HTMLElement, sel: string) => r.querySelector<HTMLElement>(sel)?.offsetWidth ?? 0;
  const L = (r: HTMLElement) => -(w(r, '.rh-name') + 14);
  const R = (r: HTMLElement) => w(r, '.rh-frames') + 14;
  const { rope, beaten } = lay;
  if (!rope || kind === 'none') return [];
  if (kind === 'column') return [{ left: Math.min(...rows.map(L)), right: Math.max(...rows.map(R)), top: beaten[0]!.y - 6, bottom: rope.bottom, feather: 90, strength: 0.9 }];
  return rows.map((r, i) => ({ left: L(r) + 10, right: R(r) - 6, top: beaten[i]!.y - 5, bottom: beaten[i]!.y + 5, feather: 44, strength: 0.86 }));
}

export class RevealLine {
  readonly el: HTMLElement;
  private raf = 0;
  private shadeList: Shade[] = [];
  /** What hangs now, and since when, so it can be laid again without dropping again. */
  private hung: { tier: TierId; framesOf: (t: TierId) => number; still: boolean; t0: number } | undefined;

  constructor() {
    this.el = document.createElement('div');
    this.el.className = 'rv-hang';
    // The tier and its frames are said beside it; this only places them among the others.
    this.el.setAttribute('aria-hidden', 'true');
    this.el.hidden = true;
  }

  /** Hang the line for `tier`. `framesOf` gives what each tier would have pushed here. `still`: it is just there. */
  show(tier: TierId, lay: LineLayout, framesOf: (t: TierId) => number, still: boolean) {
    this.hung = { tier, framesOf, still, t0: performance.now() };
    this.draw(lay);
  }

  /** The screen has changed under it: the same line in its new place, as far into its drop as it was. */
  relay(lay: LineLayout) {
    enforce(this.hung, 'reveal line: nothing hangs to lay again');
    this.draw(lay);
  }

  private draw(lay: LineLayout) {
    const { tier, framesOf, still, t0 } = this.hung!;
    this.wipe();
    const ago = performance.now() - t0;
    this.el.hidden = false;
    this.el.classList.toggle('is-still', still);
    const { rope } = lay;
    if (rope) {
      const span = rope.bottom - rope.top;
      this.rope(tier, rope.top, span, rope.bottom - lay.looseFrom, still, t0); // first: the beads lie over it
      if (lay.beaten.length) {
        // Its length runs out as the square of the time, so a bead is passed at the root of how far down it is.
        const rows = lay.beaten.map((r) => this.row(r, framesOf(r.tier), DROP_MS * Math.sqrt(Math.max(0, r.y - rope.top) / span) - ago, lay.named));
        if (lay.named) this.shadeList = shadesFor(lay, rows);
      }
    }
  }

  clear() {
    this.hung = undefined;
    this.wipe();
    this.el.hidden = true;
  }

  private wipe() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.shadeList = [];
    this.el.replaceChildren();
  }

  private rope(tier: TierId, top: number, span: number, loosePx: number, still: boolean, t0: number) {
    const c = document.createElement('canvas');
    c.className = 'rh-rope';
    const rows = Math.round(span / PX);
    c.width = COLS;
    c.height = rows + 1;
    c.style.width = `${COLS * PX}px`;
    c.style.height = `${(rows + 1) * PX}px`;
    c.style.top = `${top}px`;
    this.el.append(c);
    const ctx = c.getContext('2d');
    enforce(ctx, 'reveal line: no 2D context for the rope');
    const ink = rgb(TIER_INK[tier]);
    // However long the rope is, only its last stretch swings: the rest is held straight by its own weight.
    const loose = Math.min(rows, Math.min(loosePx, LINE_TAIL * 2.5) / PX);
    if (still) {
      drawRope(ctx, ink, rows, loose, 0, 0);
      return;
    }
    let drawn = -Infinity;
    const step = (now: number) => {
      this.raf = requestAnimationFrame(step);
      const ms = now - t0;
      const settled = ms > DROP_MS + SETTLE_MS;
      if (settled && now - drawn < IDLE_MS) return;
      drawn = now;
      const p = Math.min(1, ms / DROP_MS);
      const kick = Math.max(0, 1 - Math.max(0, ms - DROP_MS) / SETTLE_MS);
      drawRope(ctx, ink, Math.max(1, Math.round(rows * p * p)), loose, 1.6 + 6 * kick * kick, (ms / 1000) * (1 + 3 * kick));
    };
    step(performance.now());
  }

  /** A rarity on the line: its name and picture left of it, what it pushes right of it, and its bead. */
  private row(r: LineRow, frames: number, delay: number, named: boolean): HTMLElement {
    const row = document.createElement('div');
    row.className = 'rh-row';
    row.dataset.tier = r.tier;
    row.style.top = `${r.y}px`;
    row.style.setProperty('--d', `${Math.round(delay)}ms`);
    const bead = document.createElement('i');
    bead.className = 'rh-bead';
    row.append(bead);
    if (named) {
      const name = document.createElement('span');
      name.className = 'rh-name';
      const full = document.createElement('span');
      full.className = SHORT[r.tier] ? 'rh-full' : '';
      full.textContent = TIERS[r.tier].name;
      name.append(full);
      const short = SHORT[r.tier];
      if (short) {
        const s = document.createElement('span');
        s.className = 'rh-short';
        s.textContent = short;
        name.append(s);
      }
      name.append(tierIconSmall(r.tier));
      const n = document.createElement('span');
      n.className = 'rh-frames';
      n.textContent = `+${frames}`;
      row.append(name, n);
    }
    this.el.append(row);
    return row;
  }

  /** The dither the scene lays behind the line, in CSS px, `left` and `right` from the screen's middle. */
  shades(): Shade[] {
    return this.shadeList;
  }
}

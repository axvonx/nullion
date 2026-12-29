import type { Framing } from '#src/render/world3d/files';
import { DRAWN, drawnScale, type Picture } from '#src/render/world3d/picture';

/**
 * A room that draws itself: blueprint lines, then clay, then colour, then light, thing by thing. The pictures are taken
 * from the room's own 3D shapes (scripts/loading/) and laid out as its camera sees them on this very screen (`fit`), so each step
 * lies exactly on the finished room.
 */
const BASE = `${import.meta.env.BASE_URL}loading/`;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
/** How long one step takes to cross one thing. */
const WIPE_MS = [450, 320, 320, 320] as const;

const PAPER = [16, 42, 92, 255] as const;
const FOLD = [24, 56, 112, 255] as const;

interface Thing { /** Its number in the drawing. */ id: number; px: number[]; top: number; left: number; high: number; wide: number; done: [number, number, number, number]; /** Which part of each step of the load it stands for. */ from: number[]; to: number[] }

/** What one pixel of a canvas shows of a drawing, along one way: `at` lies in its middle (-1: nothing does), and it reaches from `lo` to `hi`. `first` to `last` have their own middle in it, or there is only `at`. */
interface Seen { at: number; lo: number; hi: number; first: number; last: number }

/** That for each of `n` pixels: `mid` on the canvas lies on `c` of the drawing, which is `size` long, and `k` pixels show one of the drawing's. */
function spread(n: number, mid: number, k: number, c: number, size: number): Seen[] {
  return Array.from({ length: n }, (_, i) => {
    const lo = c + (i - mid) / k;
    const hi = lo + 1 / k;
    const at = Math.floor((lo + hi) / 2);
    if (at < 0 || at >= size) return { at: -1, lo, hi, first: 0, last: -1 };
    const first = Math.max(0, Math.ceil(lo - 0.5));
    const last = Math.min(size - 1, Math.ceil(hi - 0.5) - 1);
    const line = last < first ? { first: at, last: at } : { first, last };
    return k < 1 ? { at, lo, hi, ...line } : { at, lo: at, hi: at + 1, ...line }; // enlarged, each pixel stays one colour: no blur
  });
}

/** A picture as the canvas shows it: made smaller, of all that falls into a pixel its share, or thin things, letters above all, would lose whole rows. */
function laid({ data, width: w, height: h }: ImageData, across: readonly Seen[], down: readonly Seen[]): Uint8ClampedArray {
  const W = across.length;
  const out = new Uint8ClampedArray(W * down.length * 4);
  for (const [Y, v] of down.entries()) {
    if (v.at < 0) continue;
    for (let X = 0; X < W; X++) {
      const u = across[X]!;
      if (u.at < 0) continue;
      let r = 0;
      let g = 0;
      let b = 0;
      let all = 0;
      for (let y = Math.max(0, Math.floor(v.lo)); y < v.hi && y < h; y++) {
        const high = Math.min(v.hi, y + 1) - Math.max(v.lo, y);
        for (let x = Math.max(0, Math.floor(u.lo)); x < u.hi && x < w; x++) {
          const part = high * (Math.min(u.hi, x + 1) - Math.max(u.lo, x));
          const q = (y * w + x) * 4;
          r += data[q]! * part;
          g += data[q + 1]! * part;
          b += data[q + 2]! * part;
          all += part;
        }
      }
      const p = (Y * W + X) * 4;
      out[p] = r / all;
      out[p + 1] = g / all;
      out[p + 2] = b / all;
    }
  }
  return out;
}

async function pixels(name: string): Promise<ImageData> {
  const i = new Image();
  i.src = BASE + name;
  await i.decode();
  const c = document.createElement('canvas');
  c.width = i.naturalWidth;
  c.height = i.naturalHeight;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(i, 0, 0);
  return g.getImageData(0, 0, c.width, c.height);
}

export class Drawing {
  readonly canvas = document.createElement('canvas');
  private things: Thing[] = [];
  private map: ImageData | undefined;
  /** What the canvas's columns and rows show of it, and in which of its pixels a line is. */
  private across: readonly Seen[] = [];
  private down: readonly Seen[] = [];
  private line = new Uint8Array(0);
  /** The canvas's pixel the room's picture has its corner on, and what it was made for. */
  private x = 0;
  private y = 0;
  private fitted = '';
  /** Its clay, colours and light (1 to 3) as they came, and as the canvas shows them. */
  private readonly pics: (ImageData | undefined)[] = [];
  private readonly looks: (Uint8ClampedArray | undefined)[] = [];
  private image: ImageData | undefined;
  private g: CanvasRenderingContext2D | undefined;
  /** Resolves when its lines have arrived; `there`: they have. */
  readonly begun: Promise<void>;
  there = false;
  /** Everything in it is lit. */
  finished = false;
  /** One of its pictures did not come: it can't be finished, and nothing waits for it. */
  broken = false;

  constructor(room: string, readonly framing: Framing) {
    const name = (k: string) => `${room}-${framing}-${k}.webp`;
    const failed = (e: unknown) => {
      this.broken = true;
      console.error(e);
    };
    this.begun = pixels(name('map')).then((m) => {
      this.map = m;
      this.there = true;
    });
    for (const [k, n] of ['clay', 'flat', 'light'].entries()) {
      // the lines first: they are what the player waits for
      this.begun.then(() => pixels(name(n))).then((p) => {
        this.pics[k + 1] = p;
        if (this.image) this.looks[k + 1] = laid(p, this.across, this.down);
      }).catch(failed);
    }
  }

  /**
   * Make it for a canvas `W` x `H` on which the room's picture `pic` has its corner at (`x`, `y`): each of its pixels is one of the
   * canvas's, and shows what the room's own camera has there (`DRAWN`, `drawnScale`), or the `still` picture in its place. What was drawn stays drawn. Whether anything
   * changed; not while its lines have not come, nor for a picture of the other shape, which has drawings of its own.
   */
  fit(pic: Picture, W: number, H: number, { x, y }: { x: number; y: number }, still = false): boolean {
    if (!this.map || pic.framing !== this.framing || W <= 0) return false; // (a page not yet laid out has no width)
    const now = [pic.w, pic.h, pic.view, W, H, x, y, still].join();
    if (now === this.fitted) return false;
    this.fitted = now;
    this.x = x;
    this.y = y;
    const { width: w, data } = this.map;
    const { cx, cy } = DRAWN[this.framing];
    const k = drawnScale(pic, still);
    const across = (this.across = spread(W, x + pic.w / 2, k, cx, w));
    const down = (this.down = spread(H, y + pic.view / 2, k, cy, this.map.height));
    for (const [k, p] of this.pics.entries()) if (p) this.looks[k] = laid(p, across, down);
    this.canvas.width = W;
    this.canvas.height = H;
    this.g = this.canvas.getContext('2d')!;
    this.image = this.g.createImageData(W, H);
    const line = (this.line = new Uint8Array(W * H));
    const box: { t: number; b: number; l: number; r: number; px: number[] }[] = [];
    for (let Y = 0; Y < H; Y++) {
      const v = down[Y]!;
      for (let X = 0; X < W; X++) {
        const u = across[X]!;
        const i = Y * W + X;
        const p = i * 4;
        if (u.at < 0 || v.at < 0) {
          this.image.data.set(X % 24 === 0 || Y % 24 === 0 ? FOLD : PAPER, p); // past the drawing's edge the paper goes on
          continue;
        }
        const q = v.at * w + u.at;
        // a thin line that falls between two of the canvas's pixels is not lost
        for (let b = v.first; b <= v.last; b++) for (let a = u.first; a <= u.last; a++) if (data[(b * w + a) * 4 + 1]! > 90) line[i] = 1;
        const one = (box[data[q * 4]! + 256 * data[q * 4 + 2]!] ??= { t: H, b: 0, l: W, r: 0, px: [] });
        one.px.push(i);
        one.t = Math.min(one.t, Y);
        one.b = Math.max(one.b, Y);
        one.l = Math.min(one.l, X);
        one.r = Math.max(one.r, X);
      }
    }
    const had = new Map(this.things.map((t) => [t.id, t.done]));
    this.things = [];
    box.forEach((b, id) => this.things.push({ id, px: b.px, top: b.t, left: b.l, high: Math.max(1, b.b - b.t), wide: Math.max(1, b.r - b.l), done: had.get(id) ?? [0, 0, 0, 0], from: [], to: [] }));
    // a thing takes the share of a step that it takes of the picture (small ones a little more), so the drawing moves as long as the load does
    for (let k = 0; k < 4; k++) {
      const size = this.things.map((t) => 2 + Math.sqrt(k === 0 ? t.px.reduce((n, i) => n + line[i]!, 0) : t.px.length));
      const all = size.reduce((a, b) => a + b, 0);
      let sum = 0;
      for (const [i, t] of this.things.entries()) {
        t.from[k] = (sum / all) * 0.92;
        t.to[k] = Math.min(1, (sum + size[i]! * 2.5) / all);
        sum += size[i]!;
      }
    }
    for (const t of this.things) this.color(t);
    this.g.putImageData(this.image, 0, 0);
    return true;
  }

  /** Go on for `dt` ms, up to where the load has come: the share of each of the four steps. Whether anything changed. */
  advance(steps: readonly [number, number, number, number], dt: number, still: boolean): boolean {
    if (!this.image) return false;
    let moved = false;
    let all = true;
    for (const t of this.things) {
      let on = false;
      for (let k = 0; k < 4; k++) {
        if (t.done[k]! >= 1) continue;
        all = false;
        const upTo = Math.min(1, (steps[k]! - t.from[k]!) / (t.to[k]! - t.from[k]!));
        if (upTo <= t.done[k]! || (still && upTo < 1) || (k > 0 && (t.done[k - 1]! < 1 || !this.looks[k]))) break;
        t.done[k] = still ? 1 : Math.min(upTo, t.done[k]! + dt / WIPE_MS[k]!);
        on = true;
      }
      if (on) this.color(t);
      moved ||= on;
    }
    if (moved) this.g!.putImageData(this.image, 0, 0);
    this.finished = all;
    return moved;
  }

  private color(t: Thing) {
    const { width: w } = this.image!;
    const D = this.image!.data;
    const { line } = this;
    const v = t.done;
    for (const i of t.px) {
      const x = i % w;
      const y = (i / w) | 0;
      const p = i * 4;
      const by = BAYER[(y & 3) * 4 + (x & 3)]!;
      const up = 1 - (y - t.top) / t.high;
      const across = (x - t.left) / t.wide;
      const paper = x % 24 === 0 || y % 24 === 0 ? FOLD : PAPER;
      let r: number = paper[0];
      let g: number = paper[1];
      let b: number = paper[2];
      if (v[0] > 0 && line[i] && across * 0.85 + by * 0.15 < v[0]) {
        const wet = v[0] < 1 && across > v[0] - 0.12;
        r = wet ? 255 : 214;
        g = wet ? 255 : 232;
        b = 255;
      }
      for (let k = 1; k < 4 && v[k]! > 0; k++) {
        const S = this.looks[k]!;
        const f = v[k]! * 1.25 - (k === 3 ? across : up);
        if (f > by * 0.25) {
          r = S[p]!;
          g = S[p + 1]!;
          b = S[p + 2]!;
        } else if (f > 0 && k < 3) {
          r = 255;
          g = k === 1 ? 244 : 226;
          b = k === 1 ? 214 : 90;
        } else break;
      }
      D[p] = r;
      D[p + 1] = g;
      D[p + 2] = b;
      D[p + 3] = 255;
    }
  }

  /** Draw it, the corner of the room's picture at (`x`, `y`). */
  paint(g: CanvasRenderingContext2D, x: number, y: number) {
    if (this.image) g.drawImage(this.canvas, x - this.x, y - this.y);
  }
}

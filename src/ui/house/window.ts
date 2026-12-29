import type { Box } from '#src/math/box';
import { blocks, sheet, type Block, type Pen } from './canvas';
import type { RoomView } from './little';
import { hashPair } from '#src/math/hash';
import { clamp, clamp01, lerp, softstep } from '#src/math/scalar';
import { AMBER, CREAM, NIGHT_1 } from '#src/palette';

/**
 * Endless's little house (owner, 2026-12-28: "One window"). At rest its one window shows the room you are in, over a
 * sign with the layer's number out of them all; pointed at, it grows into a slightly larger house whose floors scroll.
 * Sizes are in art pixels, two screen pixels each; it draws on a sheet two pixels to one.
 */
const OUTLINE = NIGHT_1;
/** The sheet, in its own pixels. */
export const SHEET = { w: 240, h: 420 } as const;
const MID = SHEET.w / 4;
/** Closed: the window's wall and the rock under it. Open: half its width, the height seen, the rock, a room, from one floor to the next, the stairwell. */
const SHUT = { hw: 15, roof: 14, body: 27, rock: 20 };
/** How tall it is closed, and how much of that goes up into the roof: the window's wall. */
export const SHUT_HEIGHT = SHUT.roof + 2 + SHUT.body + SHUT.rock;
export const SHUT_FOLD = SHUT.body;
const OPEN = { hw: 51, roof: 11, body: 92, rock: 14, rw: 43, rh: 26, step: 17, shaft: 10 };
/** How quickly it opens, per second; how a scroll dies away. */
const SPEED = 5;
const DRAG = 7;

interface Size {
  k: number;
  hw: number;
  roof: number;
  body: number;
  rock: number;
}

/** The part of a picture with the shape `a` (width to height), a little above its middle. */
function cut(g: Pen, im: HTMLCanvasElement, a: number, { x, y, w, h }: Box) {
  const iw = Math.min(im.width, im.height * a);
  const ih = iw / a;
  g.drawImage(im, (im.width - iw) / 2, (im.height - ih) * 0.32, iw, ih, x, y, w, h);
}

/** The scrolling part: rooms zigzag down a stair, timber above the kernel and rock below. */
function floors(rooms: readonly RoomView[], ground: number) {
  const o = OPEN;
  const N = rooms.length;
  const w = o.hw * 2;
  const h = 4 + (N - 1) * o.step + o.rh + 17;
  const grass = ground >= N ? h : 4 + ground * o.step - 3;
  const [c, g] = sheet(w * 2, h * 2);
  const r = blocks(g, 2);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (y < grass) {
        const p = y % 6;
        r(x, y, 1, 1, p === 0 ? '#5a3a28' : p === 1 ? '#a8764c' : hashPair(x >> 3, (y / 6) | 0) > 0.6 ? '#855a3a' : '#7a5134');
      } else {
        const v = (y + x * 0.4 + 3 * Math.sin(x / 9)) / 13;
        const b = Math.floor(v);
        const u = hashPair(b, 9);
        r(x, y, 1, 1, v - b < 0.1 ? '#5a4a56' : u > 0.55 ? '#3a303a' : u > 0.3 ? '#332a34' : '#2b232e');
      }
    }
  if (grass < h)
    for (let x = 0; x < w; x++) {
      const tall = hashPair(x, 5) > 0.6 ? 2 : 1;
      r(x, grass - tall, 1, tall + 1, hashPair(x, 6) > 0.5 ? '#6f8a42' : '#4f6634');
    }
  const sx = o.hw - o.shaft / 2;
  r(sx, 0, o.shaft, h - 3, OUTLINE);
  for (let y = 0; y < h - 4; y++) {
    const f = y % 16;
    const x = f < 8 ? f : 15 - f;
    r(sx + 1 + x, y, 1, 1, '#c08a54');
    r(sx + 1 + x, y + 1, 1, 1, '#4a2f22');
  }
  const at = rooms.map(({ tint, picture }, i) => {
    const x = i % 2 ? sx + o.shaft + 1 : sx - 1 - o.rw;
    const y = 4 + i * o.step;
    r(x - 1, y - 1, o.rw + 2, o.rh + 2, OUTLINE);
    g.fillStyle = tint;
    g.fillRect(x * 2 - 1, y * 2 - 1, o.rw * 2 + 2, o.rh * 2 + 2);
    if (picture) {
      g.imageSmoothingEnabled = true;
      cut(g, picture, o.rw / o.rh, { x: x * 2, y: y * 2, w: o.rw * 2, h: o.rh * 2 });
      g.imageSmoothingEnabled = false;
    }
    r(i % 2 ? sx + o.shaft - 1 : sx, y + o.rh - 8, 1, 8, '#ffd98a');
    return { x, y };
  });
  return { c, h, at };
}

export class WindowHouse {
  /** The picture, `SHEET` big. */
  readonly c: HTMLCanvasElement;
  private readonly g: Pen;
  private readonly shellC: HTMLCanvasElement;
  private readonly shellG: Pen;
  private shellKey = '';
  private readonly strip: ReturnType<typeof floors>;
  /** 0 closed, 1 open; and which it is going to. */
  private k = 0;
  private opening = false;
  /** How many rows of its wall are up in the roof while it is closed: from none to `SHUT_FOLD`. */
  up = 0;
  /** How far its floors are scrolled, in art pixels, and how fast they go. */
  private y = 0;
  private v = 0;
  private held = false;
  /** The number on the sign, on its way to the room you are in. */
  private shown = 0;

  /** `total`: how many layers the whole stack has. */
  constructor(
    private readonly rooms: readonly (RoomView & { readonly name: string })[],
    ground: number,
    private readonly total: number,
    private readonly still: () => boolean,
  ) {
    this.strip = floors(rooms, ground);
    [this.c, this.g] = sheet(SHEET.w, SHEET.h);
    [this.shellC, this.shellG] = sheet(SHEET.w, SHEET.h);
  }

  get isOpen() {
    return this.opening;
  }
  /** How far open, eased. */
  get openness() {
    return softstep(this.k);
  }
  private size(): Size {
    const k = this.openness;
    const s = (a: number, b: number) => Math.round(lerp(a, b, k));
    return { k, hw: s(SHUT.hw, OPEN.hw), roof: s(SHUT.roof, OPEN.roof), body: s(SHUT.body - this.up, OPEN.body), rock: s(SHUT.rock, OPEN.rock) };
  }
  get height() {
    const d = this.size();
    return d.roof + 2 + d.body + d.rock;
  }
  get halfWidth() {
    return this.size().hw;
  }
  private get most() {
    return Math.max(0, this.strip.h - OPEN.body);
  }
  private centre(i: number) {
    return clamp(this.strip.at[i]!.y + OPEN.rh / 2 - OPEN.body / 2, 0, this.most);
  }

  /** `here`: the room to open at. */
  open(on: boolean, here: number) {
    if (on && !this.opening) {
      const to = this.centre(here);
      this.y = this.still() ? to : Math.max(0, to - 40);
      this.v = this.still() ? 0 : (to - this.y) * DRAG;
    }
    this.opening = on;
  }

  /** A room under a point, from the house's top middle, in screen pixels. */
  roomAt(x: number, y: number): number | undefined {
    const d = this.size();
    const X = x / 2 + OPEN.hw;
    const Y = y / 2 - d.roof - 2;
    if (d.k < 0.9 || Y < 0 || Y > d.body) return undefined;
    const i = this.strip.at.findIndex((a) => X >= a.x && X < a.x + OPEN.rw && Y + this.y >= a.y && Y + this.y < a.y + OPEN.rh);
    return i < 0 ? undefined : i;
  }
  /** The arrow under a point: -1 up, 1 down, 0 none. */
  arrowAt(x: number, y: number): -1 | 0 | 1 {
    const d = this.size();
    const Y = y / 2 - d.roof - 2;
    if (d.k < 0.9 || Math.abs(x) > 18) return 0;
    if (Y >= 0 && Y < 14 && this.y > 1) return -1;
    return Y > d.body - 17 && Y <= d.body - 3 && this.y < this.most - 1 ? 1 : 0;
  }
  /** Scrolled by a wheel or an arrow: `by` in art pixels a second. */
  push(by: number) {
    this.v += by;
  }
  /** Under a finger: moved by `dy` art pixels. */
  drag(dy: number) {
    this.held = true;
    this.y = clamp(this.y - dy, 0, this.most);
    this.v = lerp(this.v, -dy * 60, 0.5);
  }
  release() {
    this.held = false;
  }

  step(dt: number, here: number) {
    const s = dt * SPEED;
    this.k = this.still() ? Number(this.opening) : clamp01(this.k + (this.opening ? s : -s));
    if (!this.held) {
      this.y += this.v * dt;
      this.v *= Math.exp(-dt * DRAG);
    }
    this.y = clamp(this.y, 0, this.most);
    this.shown = this.still() || !this.shown ? here + 1 : this.shown + (here + 1 - this.shown) * Math.min(1, dt * DRAG);
  }

  /** The house round its window or its floors. */
  private shell(d: Size, hot: boolean): HTMLCanvasElement {
    const { hw, roof, body, rock, k } = d;
    const lit = hot && k < 0.5;
    const key = [lit, hw, roof, body, rock, k < 0.5].join();
    if (key === this.shellKey) return this.shellC;
    this.shellKey = key;
    const g = this.shellG;
    g.clearRect(0, 0, SHEET.w, SHEET.h);
    const r = blocks(g, 2);
    const edge = lit ? AMBER : OUTLINE;
    const top = roof + 2;
    const foot = top + body;
    const widest = Math.round(lerp(20, OPEN.hw + 1, k));
    for (let y = foot; y < foot + rock; y++) {
      const f = (y - foot) / rock;
      const w = Math.max(1, Math.round(widest * Math.pow(1 - f, lerp(0.42, 0.55, k)) + (hashPair(y >> 1, 3) - 0.5) * 3));
      r(MID - w - 1, y, w * 2 + 2, 1, edge);
      for (let x = -w; x < w; x++) {
        const u = hashPair((x + 80) >> 1, (y + ((x + 80) % 5)) >> 2);
        r(MID + x, y, 1, 1, x < -w + 2 ? '#6b5560' : x > w - 3 ? '#221a24' : u > 0.75 ? '#574550' : u < 0.25 ? '#2e2430' : '#40323d');
      }
    }
    if (k < 0.5)
      for (let x = -20; x < 20; x++) {
        const tall = hashPair(x + 50, 5) > 0.6 ? 2 : 1;
        r(MID + x, foot - tall + 1, 1, tall + 1, hashPair(x + 50, 6) > 0.5 ? '#6f8a42' : '#4f6634');
      }
    // the front
    r(MID - hw - 1, top - 2, hw * 2 + 2, body + 3, edge);
    r(MID - hw, top - 1, hw * 2, body + 1, '#8d6340');
    for (let y = top + 3; y < foot; y += 4) r(MID - hw, y, hw * 2, 1, '#7a5134');
    r(MID - hw, top - 1, 1, body + 1, '#c79a62');
    r(MID + hw - 1, top - 1, 1, body + 1, '#5a3a28');
    // the roof: tiles while it is small, plain courses once it is wide
    const eaves = hw + Math.round(lerp(4, 2, k));
    for (let y = 0; y < roof; y++) {
      const w = Math.round(lerp(2, eaves, y / roof));
      const row = (y / 3) | 0;
      r(MID - w - 1, y, w * 2 + 2, 1, edge);
      for (let x = -w; x < w; x++) {
        const along = x + 120 + (row % 2) * 2;
        const u = hashPair(Math.floor(along / 4), row);
        r(
          MID + x, y, 1, 1,
          k > 0.5
            ? y % 3 === 2 ? '#5e3834' : x < 0 ? '#8f5742' : '#7d4a3a'
            : y % 3 === 2 ? '#4a2a2a' : along % 4 === 3 ? '#5e3834' : x < 0 ? (u > 0.6 ? '#b4704e' : '#9a5c44') : u > 0.6 ? '#86503e' : '#744236',
        );
      }
      r(MID - w, y, 1, 1, '#e0b070');
    }
    r(MID - eaves - 1, roof - 1, eaves * 2 + 2, 4, edge);
    r(MID - eaves, roof, eaves * 2, 1, '#e0b070');
    r(MID - eaves, roof + 1, eaves * 2, 1, '#9f6f42');
    r(MID - 2, roof - 7, 4, 4, '#4a2a2a');
    r(MID - 1, roof - 7, 2, 3, '#ffd070');
    return this.shellC;
  }

  /**
   * Draw it. `at`: the room the player stands in; `here`: the one the sign speaks of (the same, or the room passed in the
   * big house); `hover`: the one pointed at; `blink`: the cursor's on.
   */
  paint(o: { at: number; here: number; hot: boolean; hover: number | undefined; blink: boolean }) {
    const { g } = this;
    const d = this.size();
    const { k } = d;
    const top = d.roof + 2;
    const foot = top + d.body;
    g.clearRect(0, 0, SHEET.w, SHEET.h);
    g.drawImage(this.shell(d, o.hot), 0, 0);
    if (k < 0.45) {
      g.globalAlpha = 1 - k / 0.45;
      g.save();
      g.beginPath();
      g.rect(0, top * 2, SHEET.w, SHEET.h);
      g.clip();
      this.window(blocks(g, 2), top - this.up, o.here);
      g.restore();
      this.sign(blocks(g, 2), foot);
      g.globalAlpha = 1;
    }
    if (k > 0.15) this.inside(d, top, foot, o);
    if (k > 0.9) this.name(foot, o);
  }

  private window(r: Block, top: number, here: number) {
    const { g } = this;
    const y = top + 2;
    r(MID - 14, y - 1, 28, 23, OUTLINE);
    r(MID - 13, y, 26, 21, '#d8b45a');
    r(MID - 12, y + 1, 24, 19, OUTLINE);
    const { picture, tint } = this.rooms[here]!;
    if (picture) {
      // twice, the second time as light: a lit window from outside
      const a = g.globalAlpha;
      g.imageSmoothingEnabled = true;
      cut(g, picture, 1.3, { x: (MID - 12) * 2, y: (y + 1) * 2, w: 48, h: 38 });
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = a * 0.45;
      cut(g, picture, 1.3, { x: (MID - 12) * 2, y: (y + 1) * 2, w: 48, h: 38 });
      g.globalAlpha = a;
      g.globalCompositeOperation = 'source-over';
      g.imageSmoothingEnabled = false;
    } else r(MID - 12, y + 1, 24, 19, tint);
    r(MID - 15, y + 21, 30, 2, '#c79a62');
    r(MID - 15, y + 23, 30, 1, '#5a3a28');
  }

  private sign(r: Block, foot: number) {
    const { g } = this;
    const s = `${Math.round(this.shown)}/${this.total}`;
    g.font = '16px Silkscreen';
    const w = Math.ceil(g.measureText(s).width / 4) + 3;
    r(MID - w - 1, foot + 1, w * 2 + 2, 12, OUTLINE);
    r(MID - w, foot + 2, w * 2, 10, '#d8a868');
    r(MID - w, foot + 2, w * 2, 1, '#ffe2a0');
    r(MID - w, foot + 11, w * 2, 1, '#8a5c34');
    this.say(s, MID * 2 + 1, (foot + 9) * 2 + 1);
  }

  private inside(d: Size, top: number, foot: number, o: { at: number; hover: number | undefined; blink: boolean }) {
    const { g, strip } = this;
    const { k, hw, body } = d;
    const r = blocks(g, 2);
    const x0 = (MID - hw + 1) * 2;
    const w = (hw - 1) * 4;
    const scrolled = Math.round(this.y * 2);
    g.globalAlpha = clamp01((k - 0.15) / 0.4);
    g.save();
    g.beginPath();
    g.rect(x0, top * 2, w, body * 2);
    g.clip();
    g.drawImage(strip.c, (MID - OPEN.hw) * 2, top * 2 - scrolled);
    const ring = (i: number, c: string, e: number) => {
      const a = strip.at[i]!;
      const X = (MID - OPEN.hw + a.x) * 2;
      const Y = top * 2 - scrolled + a.y * 2;
      const [rw, rh] = [OPEN.rw * 2, OPEN.rh * 2];
      g.fillStyle = c;
      g.fillRect(X - e, Y - e, rw + 2 * e, e);
      g.fillRect(X - e, Y + rh, rw + 2 * e, e);
      g.fillRect(X - e, Y, e, rh);
      g.fillRect(X + rw, Y, e, rh);
      return [X, Y] as const;
    };
    const [mx, my] = ring(o.at, AMBER, 2);
    if (o.blink) {
      g.fillStyle = '#000';
      g.fillRect(mx + 36, my + 16, 14, 20);
      g.fillStyle = CREAM;
      g.fillRect(mx + 40, my + 19, 6, 14);
    }
    if (o.hover !== undefined) ring(o.hover, '#ffe2a0', 4);
    const up = this.y > 1;
    const down = this.y < this.most - 1;
    g.fillStyle = OUTLINE;
    for (let i = 0; i < 6; i++) {
      g.globalAlpha = 0.75 - i * 0.12;
      if (up) g.fillRect(x0, top * 2 + i * 2, w, 2);
      if (down) g.fillRect(x0, foot * 2 - 2 - i * 2, w, 2);
    }
    g.globalAlpha = clamp01((k - 0.6) * 3);
    const bob = !this.still() && o.blink ? 1 : 0;
    const arrow = (Y: number, tip: (q: number) => number) => {
      r(MID - 8, Y, 16, 10, OUTLINE);
      r(MID - 7, Y + 1, 14, 8, AMBER);
      for (let q = 0; q < 4; q++) r(MID - 1 - q, tip(q), 2 + q * 2, 1, '#241510');
    };
    if (up) arrow(top + 2 - bob, (q) => top + 5 - bob + q);
    if (down) arrow(foot - 15 + bob, (q) => foot - 9 + bob - q);
    g.restore();
    g.globalAlpha = 1;
  }

  /** The name on the open house's sill: of the room pointed at, else of the one you are in, or the one in the middle where that is out of sight. */
  private name(foot: number, o: { at: number; hover: number | undefined }) {
    const { g } = this;
    const mine = this.strip.at[o.at]!.y - this.y;
    const whose = o.hover ?? (mine >= 0 && mine + OPEN.rh <= OPEN.body + 6 ? o.at : this.middle());
    const { name } = this.rooms[whose]!;
    g.font = '16px Silkscreen';
    const wide = (t: string) => g.measureText(t).width;
    const at = name.lastIndexOf(' ');
    const lines = wide(name) > 206 && at > 0 ? [name.slice(0, at), name.slice(at + 1)] : [name];
    const w = Math.round(Math.max(...lines.map(wide)) / 2) * 2 + 14;
    const h = 4 + lines.length * 16;
    const y = foot * 2 + 14 - h;
    g.fillStyle = OUTLINE;
    g.fillRect(MID * 2 - w / 2 - 2, y - 2, w + 4, h + 4);
    g.fillStyle = '#d8a868';
    g.fillRect(MID * 2 - w / 2, y, w, h);
    g.fillStyle = '#ffe2a0';
    g.fillRect(MID * 2 - w / 2, y, w, 2);
    lines.forEach((t, q) => this.say(t, MID * 2, y + 15 + q * 16));
  }
  private middle(): number {
    const c = this.y + OPEN.body / 2 - OPEN.rh / 2;
    return this.strip.at.reduce((b, a, i) => (Math.abs(a.y - c) < Math.abs(this.strip.at[b]!.y - c) ? i : b), 0);
  }
  private say(s: string, x: number, y: number) {
    this.g.textAlign = 'center';
    this.g.fillStyle = '#241510';
    this.g.fillText(s, Math.round(x), Math.round(y));
  }
}

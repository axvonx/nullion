import type { LayerId } from '../core/layers';
import { layerIndexAt, layersFor } from '../core/modes';
import { enforce } from '../core/enforce';
import type { Game } from '../game/game';
import type { Backdrop, Scene } from '../render/scene';
import { CROSSINGS, type CrossingName } from './world3d-crossings';

/**
 * A trial of the dive through the 3D rooms (`?world=3d`, dev server only; owner, 2026-12-24), to judge its feel in the
 * real game. Scaffolding, not how it would ship: each finished layer's own page (.lavish/fidelity/layer-<id>.html,
 * built there and not in git) runs in a hidden frame, and hands over its picture at the scene's own pixel size.
 *
 * Where the camera is: `at` counts layers. Its whole part is the layer; from .0 to .5 the camera sinks a little into
 * that room, one step per frame of depth, and from .5 to 1 the room dissolves into the next. Whole frames of depth
 * always rest at .5 or less, so nothing ever stops half dissolved.
 */

const PAGE = (id: LayerId) => `/.lavish/fidelity/layer-${id}.html`;
/** Drawn pixels of the approved pictures (three/kit.js). */
const PIC_W = 300;
const PIC_H = 170;
/** The rooms were approved at this many pictures a second (the layers page's setting). */
const FPS = 24;
/** While the camera moves. */
const MOVING_FPS = 40;
/** Small moves only (owner's yes, 2026-12-24): metres from the approved place of the eye. */
const MOVE = { sink: 0.28, push: 0.55, arrive: 0.5, leave: 0.45 };
/** How far the picture itself slides up while two rooms change places, as a share of the screen's height. */
const SLIDE = 0.3;
/** `?rooms=N`: how many rooms to load, from the top (0: the 2D world, the recorder's baseline). Each costs memory: ten at once push a 16 GB Mac into swapping. */
const ROOMS = 6;
const WARM_ROUNDS = 9;
/** Upright phones, three ways to compare (`?phone=`): crop, with the critters inside it; the whole picture, small; a crop that pans. */
type Phone = 'crop' | 'whole' | 'pan';
const PHONE_AREA = 0.74;
const PHONE_DARK = '#07070b';
const PAN_S = 16;
/** Where critters stand in the upright crop: feet on the 300 x 170 picture, and the room they may fill. A first try, one set for all layers. */
const PHONE_SPOTS = [
  { id: 'p1', px: [118, 146], w: 32, h: 27 },
  { id: 'p2', px: [181, 143], w: 32, h: 27 },
];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

interface Nudge { x: number; y: number; z: number }
interface RoomWindow extends Window {
  SP_READY?: boolean;
  SP_FULL_ON?: boolean;
  SP_NUDGE?: Nudge | undefined;
  SP_FINE?: unknown;
  SP_ERRORS: string[];
  SP_BUILD_ALL(): number;
  SP_FULL: { get(): Record<string, unknown> };
  SP_PLAYER: { showDay(n: number, move?: boolean): void; S: { out: { k: string; spot?: string }[] }; L: { pairs: Record<string, unknown>; spots: unknown[]; walk?: { who: Record<string, unknown> } } };
  SP_LAYERS: Record<string, { paintHi(t: number, w: number, o: Record<string, unknown>): { canvas: HTMLCanvasElement; fx: HTMLCanvasElement | null } }>;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => { const k = clamp01(v); return k * k * (3 - 2 * k); };

class Room {
  readonly win: RoomWindow;
  ready = false;
  warm = false;
  /** The room as last drawn, at the size asked for. */
  readonly pic = document.createElement('canvas');
  private readonly g = this.pic.getContext('2d', { willReadFrequently: true })!;
  private drawnAt = -Infinity;
  private key = '';

  constructor(readonly id: LayerId, day: number, inCrop: boolean) {
    const el = document.createElement('iframe');
    el.src = PAGE(id);
    el.title = id;
    el.tabIndex = -1;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;left:0;top:0;width:640px;height:400px;border:0;opacity:0;pointer-events:none;z-index:-1';
    document.body.append(el);
    enforce(el.contentWindow, `world3d: no window for ${id}`);
    this.win = el.contentWindow as RoomWindow;
    void this.open(day, inCrop);
  }

  private async open(day: number, inCrop: boolean) {
    const until = async (what: string, ok: () => unknown) => {
      for (let i = 0; !ok(); i++) {
        if (i > 1200) throw new Error(`world3d: ${this.id}: ${what} took over a minute`);
        await new Promise((r) => setTimeout(r, 50));
      }
    };
    await until('loading', () => this.win.SP_READY);
    this.win.SP_FULL_ON = true; // its own page stops drawing: the game asks for what it needs
    this.win.SP_BUILD_ALL();
    await until('its critters', () => this.win.SP_FINE);
    this.win.SP_PLAYER.showDay(day, false);
    if (inCrop) {
      const { S, L } = this.win.SP_PLAYER;
      L.spots.push(...PHONE_SPOTS);
      const free = S.out.filter((e) => e.spot && !L.walk?.who[e.k]);
      S.out = free.slice(0, PHONE_SPOTS.length).map((e, i) => ({ ...e, spot: PHONE_SPOTS[i]!.id }));
    }
    this.ready = true;
  }

  /** Someone arrives: whoever wakes up today is asleep again, and does it in sight. */
  enter() {
    const { S, L } = this.win.SP_PLAYER;
    const t = this.win.performance.now() / 1000;
    for (const e of S.out) if (L.pairs[e.k]) Object.assign(e, { asleep: true, ev: null, restAt: null, wakeAt: t + 2.2 });
  }

  /** Draw the room `w` pixels wide with the eye moved by `n`; at most FPS times a second unless something about it changed. */
  draw(w: number, n: Nudge, now: number, hold: boolean, keepUp: boolean) {
    const key = `${w} ${n.x.toFixed(3)} ${n.y.toFixed(3)} ${n.z.toFixed(3)}`;
    const due = now - this.drawnAt >= 1000 / (keepUp ? MOVING_FPS : FPS) - 1;
    if (this.key && this.pic.width === w && (hold || !due)) return;
    this.win.SP_NUDGE = n.x || n.y || n.z ? n : undefined;
    try {
      const layer = this.win.SP_LAYERS[this.id];
      enforce(layer, `world3d: ${this.id} is not on its page: ${this.win.SP_ERRORS.join(' | ')}`);
      const r = layer.paintHi(this.win.performance.now() / 1000, w, { ...this.win.SP_FULL.get(), px: 4, outline: 1 });
      const h = Math.round((PIC_H * w) / PIC_W);
      if (this.pic.width !== w || this.pic.height !== h) {
        this.pic.width = w;
        this.pic.height = h;
      }
      this.g.imageSmoothingEnabled = false;
      this.g.drawImage(r.canvas, 0, 0, w, h);
      if (r.fx) this.g.drawImage(r.fx, 0, 0, w, h);
    } finally {
      this.win.SP_NUDGE = undefined;
    }
    this.drawnAt = Math.min(now, performance.now());
    this.key = key;
  }
}

export interface World3d extends Backdrop {
  /** For the recorder: which rooms are ready, where the camera is, and each frame's drawing time in ms. */
  readonly rooms: Map<LayerId, Room>;
  readonly at: number;
  readonly times: number[];
  /** Load every room of the daily stack now. */
  loadAll(): Promise<void>;
}

class Dive implements World3d {
  readonly rooms = new Map<LayerId, Room>();
  readonly times: number[] = [];
  at = -1;
  loaded = false;
  /** How rooms change places: `dither` is the first try, the others are world3d-crossings.ts; `own` plays each pair's own where it has one. */
  style: CrossingName | 'dither' | 'own' = 'dither';
  /** Where the camera stood when this dive set off. */
  private setOff = 0;
  private shown = -1;
  private wide = 0;
  private readonly mixA = document.createElement('canvas');
  private readonly mixB = document.createElement('canvas');

  private readonly small = document.createElement('canvas');

  constructor(private readonly day: number, private readonly phone: Phone, private readonly count: number, private readonly rounds: number, private readonly goal: () => number) {}

  private room(id: LayerId): Room {
    let r = this.rooms.get(id);
    if (!r) this.rooms.set(id, (r = new Room(id, this.day, this.phone === 'crop' && innerHeight > innerWidth * 1.1)));
    return r;
  }

  async loadAll() {
    for (const l of layersFor('daily').slice(0, this.count)) {
      const r = this.room(l.id);
      while (!r.ready) await new Promise((k) => setTimeout(k, 50)); // one at a time: each builds its shaders and its day
      while (!this.wide) await new Promise((k) => setTimeout(k, 50));
      for (const y of [0, 0.01]) r.draw(this.wide, { x: 0, y, z: 0 }, performance.now() + y * 1e6, false, true); // the first drawing of a room takes up to a second: not in the middle of a dive
    }
    // again at several moments of its loops, with the arrival rehearsed: whoever comes out late or wakes up takes long the first time too
    for (const r of this.rooms.values()) r.enter();
    for (let round = 0; round < this.rounds; round++) {
      await new Promise((k) => setTimeout(k, 700));
      for (const r of this.rooms.values()) {
        if (r.id === layersFor('daily')[this.shown]?.id) continue; // the one in sight draws itself
        r.draw(this.wide, { x: 0, y: 0.02 + round / 1000, z: 0 }, performance.now(), false, true);
        await new Promise((k) => setTimeout(k, 20));
      }
    }
    for (const r of this.rooms.values()) r.warm = true;
    this.loaded = true;
  }

  /** Where the camera belongs at this depth. */
  private place(depth: number): number {
    const stack = layersFor('daily');
    const i = layerIndexAt(Math.max(0, depth), 'daily');
    const from = stack[i]!.from;
    const next = stack[i + 1]?.from;
    if (next === undefined) return i + 0.5 * (1 - Math.exp(-(depth - from) / 8));
    const rest = next - 1 - from;
    if (depth <= next - 1) return i + (rest > 0 ? (0.5 * (depth - from)) / rest : 0);
    return i + 0.5 + 0.5 * (depth - (next - 1));
  }

  draw(ctx: CanvasRenderingContext2D, f: Parameters<Backdrop['draw']>[1]): boolean {
    if (f.mode !== 'daily' || this.count === 0) return false;
    if (f.H <= f.W * 1.1) return this.paint(ctx, f, f.H);
    if (this.phone !== 'whole') {
      // an upright screen: the picture fills what is above the answer box and fades out behind it
      const area = Math.round(f.H * PHONE_AREA);
      if (!this.paint(ctx, f, area)) return false;
      const fade = Math.round(area * 0.14);
      ctx.fillStyle = PHONE_DARK;
      ctx.fillRect(0, area, f.W, f.H - area);
      for (let r = 0; r < fade; r++) for (let c = 0; c < f.W; c++) if (BAYER[(r & 3) * 4 + (c & 3)]! < (r + 1) / fade) ctx.fillRect(c, area - fade + r, 1, 1);
      return true;
    }
    // the whole picture, small, the cursor's lane still in its middle
    this.small.width = PIC_W;
    this.small.height = PIC_H;
    if (!this.paint(this.small.getContext('2d', { willReadFrequently: true })!, { ...f, W: PIC_W, H: PIC_H }, PIC_H)) return false;
    const h = Math.round((f.W * PIC_H) / PIC_W);
    ctx.fillStyle = PHONE_DARK;
    ctx.fillRect(0, 0, f.W, f.H);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.small, 0, Math.round(f.H * 0.37 - h * 0.45), f.W, h);
    return true;
  }

  /** The world in the top `area` rows of the canvas. */
  private paint(ctx: CanvasRenderingContext2D, f: Parameters<Backdrop['draw']>[1], area: number): boolean {
    const stack = layersFor('daily');
    const want = this.place(f.depth);
    if (this.at < 0) this.at = want;
    const here = Math.floor(this.at);
    const ahead = [here, Math.floor(want), here + 1].filter((i) => i < stack.length);
    // everything between here and there must be in before the camera sets off; until then the 2D world shows
    for (const i of ahead) this.room(stack[i]!.id);
    if (!this.room(stack[here]!.id).ready) return false;
    const t0 = performance.now();

    // the camera follows, quicker the further it has to go, so one layer is a clear step and three are a fall
    const gap = want - this.at;
    if (gap === 0) this.setOff = this.at;
    const crossing = f.reduced ? undefined : this.crossingFor(Math.floor(this.at));
    if (f.reduced) this.at = want;
    else if (!f.frozen) {
      const most = Math.max(0.95, Math.abs(gap) * 1.5) * (crossing?.pace ?? 1) * f.dt;
      const step = gap * (1 - Math.exp(-f.dt * 9));
      const to = this.at + Math.max(-most, Math.min(most, step));
      this.at = Math.abs(want - to) < 0.0015 ? want : to;
    }
    const nextRoom = Math.floor(this.at) + 1;
    if (this.at % 1 > 0.5 && nextRoom < stack.length && !this.room(stack[nextRoom]!.id).ready) this.at = Math.floor(this.at) + 0.5;

    const i = Math.floor(this.at);
    const local = this.at - i;
    const p = smooth((local - 0.54) / 0.44); // how far into the next room
    const w = Math.max(PIC_W, f.W, Math.ceil((area * PIC_W) / PIC_H));
    this.wide = w;
    const h = Math.round((PIC_H * w) / PIC_W);
    // `pan`: the crop wanders from side to side, so everything is seen in time
    const sway = this.phone === 'pan' && f.H > f.W && !f.reduced ? Math.sin((performance.now() / 1000) * ((2 * Math.PI) / PAN_S)) * 0.92 : 0;
    const x = Math.round(((f.W - w) / 2) * (1 + sway));
    const y = Math.round((area - h) / 2);
    const now = performance.now();
    const room = this.room(stack[i]!.id);
    const q = f.reduced ? 0 : clamp01(local * 2);
    const main = p > 0.5 ? i + 1 : i;
    if (main !== this.shown) {
      this.shown = main;
      if (main !== i || p === 0) this.room(stack[main]!.id).enter();
    }
    const end = Math.floor(this.place(this.goal()));
    if (crossing && end > i && this.at > this.setOff) {
      const l0 = Math.floor(this.setOff) === i ? this.setOff % 1 : 0;
      const next = this.room(stack[i + 1]!.id);
      next.draw(w, { x: 0, y: 0, z: 0 }, now, f.frozen, true);
      if (room.pic.width !== w) room.draw(w, { x: 0, y: 0, z: 0 }, now, false, true);
      crossing.draw({ ctx, a: room.pic, b: next.pic, x, y, w, h, W: f.W, H: area, t: clamp01((local - l0) / (1 - l0)), first: Math.floor(this.setOff) === i, last: end === i + 1 });
      this.times.push(performance.now() - t0);
      return true;
    }
    const inRoom: Nudge = { x: 0, y: -MOVE.sink * q, z: MOVE.push * q };
    if (p <= 0) {
      room.draw(w, inRoom, now, f.frozen, gap !== 0);
      ctx.drawImage(room.pic, x, y);
    } else {
      // the room being left is a still from here on (one room is drawn at a time); both slide up as the eye falls
      const next = this.room(stack[i + 1]!.id);
      next.draw(w, f.reduced ? { x: 0, y: 0, z: 0 } : { x: 0, y: MOVE.arrive * (1 - p), z: -MOVE.leave * (1 - p) }, now, f.frozen, true);
      if (!room.pic.width || room.pic.width !== w) room.draw(w, inRoom, now, false, true);
      this.dissolve(ctx, room.pic, next.pic, p, x, y, f);
    }
    this.times.push(performance.now() - t0);
    if (this.times.length > 2000) this.times.shift();
    return true;
  }

  /** The way out of room i, or undefined for the first try's dissolve. */
  private crossingFor(i: number) {
    if (this.style === 'dither') return undefined;
    const stack = layersFor('daily');
    const joins = (c: { pair?: readonly [LayerId, LayerId] }) => c.pair?.[0] === stack[i]?.id && c.pair?.[1] === stack[i + 1]?.id;
    if (this.style === 'own') return Object.values(CROSSINGS).find(joins) ?? CROSSINGS.drop;
    const c = CROSSINGS[this.style];
    return 'pair' in c && !joins(c) ? CROSSINGS.drop : c;
  }

  /** The next room comes through the old one in the game's dither, from below first, while both rise. */
  private dissolve(ctx: CanvasRenderingContext2D, a: HTMLCanvasElement, b: HTMLCanvasElement, p: number, x: number, y: number, f: { W: number; H: number; reduced: boolean }) {
    const { W, H } = f;
    const slide = f.reduced ? 0 : Math.round(H * SLIDE);
    const read = (c: HTMLCanvasElement, pic: HTMLCanvasElement, dy: number) => {
      if (c.width !== W || c.height !== H) {
        c.width = W;
        c.height = H;
      }
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.clearRect(0, 0, W, H);
      g.drawImage(pic, x, y + dy);
      return g.getImageData(0, 0, W, H);
    };
    const up = Math.round(slide * p);
    const down = slide - up;
    const A = read(this.mixA, a, -up);
    const B = read(this.mixB, b, down);
    const da = new Uint32Array(A.data.buffer);
    const db = new Uint32Array(B.data.buffer);
    const soft = f.reduced ? 1 : 0.55; // how much of the screen's height the dithered edge takes up
    for (let r = 0; r < H; r++) {
      // 0 at the bottom row, 1 at the top: the row's own progress
      const k = clamp01((p * (1 + soft) - (1 - (r + 0.5) / H)) / soft);
      const share = f.reduced ? p : k;
      const row = r * W;
      for (let c = 0; c < W; c++) {
        const q = row + c;
        // where one of them has slid off the row, the other shows
        if (db[q] !== 0 && (da[q] === 0 || BAYER[(r & 3) * 4 + (c & 3)]! < share)) da[q] = db[q]!;
      }
    }
    ctx.putImageData(A, 0, 0);
  }
}

export function mountWorld3d(live: { scene: Scene; game: () => Game }): World3d {
  const q = new URLSearchParams(location.search);
  const day = Number(q.get('day3d') ?? 1);
  enforce(Number.isInteger(day) && day > 0, `world3d: ?day3d=${day}`);
  const phone = q.get('phone') ?? 'crop';
  enforce(phone === 'crop' || phone === 'whole' || phone === 'pan', `world3d: ?phone=${phone}`);
  const num = (name: string, fallback: number, max: number) => {
    const v = Number(q.get(name) ?? fallback);
    enforce(Number.isInteger(v) && v >= 0 && v <= max, `world3d: ?${name}=${v}`);
    return v;
  };
  const w = new Dive(day, phone, num('rooms', ROOMS, layersFor('daily').length), num('warm', WARM_ROUNDS, 50), () => live.scene.goal);
  const style = q.get('dive') ?? 'dither';
  enforce(style === 'dither' || style === 'own' || style in CROSSINGS, `world3d: ?dive=${style}`);
  w.style = style as Dive['style'];
  (window as unknown as { world3d: unknown }).world3d = Object.assign(w, live); // the recorder plays the real game through these
  void w.loadAll();
  return w;
}

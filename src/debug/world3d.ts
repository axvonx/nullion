import type { LayerId } from '../core/layers';
import { layerIndexAt, layersFor } from '../core/modes';
import { enforce } from '../core/enforce';
import type { Game } from '../game/game';
import type { Backdrop, Scene } from '../render/scene';
import { clock } from './world3d-clock';
import { CROSSINGS, type Crossing } from './world3d-crossings';
import { mountViewer } from './world3d-viewer';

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
/** Small moves of the eye itself (owner's yes, 2026-12-24), in metres, by the time it stands at the bottom of a room. */
const MOVE = { sink: 0.22, push: 0.2 };
/**
 * Rooms are taller than their approved picture (owner, 2026-12-24): one arrives at the approved picture, and each frame
 * of depth slides the lens down into the room's own floor, `zone` picture rows by its last frame. All ten rooms were
 * already built that far (tall.mjs). Deep layers have more frames, so more room.
 */
const ZONE: Partial<Record<LayerId, number>> = { 'ring-1': 84, 'ring-2': 72 };
const ZONE_USUAL = 60;
/** Early frames move the lens further than late ones, or layers of 16 or 33 frames would hardly move at all. */
const EASE_FRAMES = 7;
/** Rows both rooms slide while one gives way to the next: the old one to its bare floor, the new one down from its ceiling. */
const REACH = 124;
/** Rows of the picture under the bottom view that are kept ready, and how much of them the view already shows. */
const LAP = 40;
/** The fall's top speed: picture rows a second, and how much the distance still to go adds. */
const FALL = { least: 190, more: 1.9 };
/** The change between two rooms goes slower than the fall around it, or it is over before it is seen. */
const BLEND_PACE = 0.55;
/** `?rooms=N`: how many rooms to load, from the top (0: the 2D world, the recorder's baseline). Each costs memory: ten at once push a 16 GB Mac into swapping. */
const ROOMS = 6;
/** Most rooms kept once others are asked for: the ones not used for longest go. */
const KEEP = 7;
const WARM_ROUNDS = 9;
/** Upright phones (`?phone=`): shot, each room's own upright framing (phone.js; owner's pick, 2026-12-24); the tries before it: crop, with the critters inside it; the whole picture, small; a crop that pans. */
type Phone = 'shot' | 'crop' | 'whole' | 'pan';
const PHONE_AREA = 0.74;
const PHONE_DARK = '#07070b';
const PAN_S = 16;
/** Where critters stand in the upright crop: feet on the 300 x 170 picture, and the room they may fill. A first try, one set for all layers. */
const PHONE_SPOTS = [
  { id: 'p1', px: [118, 146], w: 32, h: 27 },
  { id: 'p2', px: [181, 143], w: 32, h: 27 },
];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

interface Painted { canvas: HTMLCanvasElement; fx: HTMLCanvasElement | null }
interface Nudge { x: number; y: number; z: number }
interface RoomWindow extends Window {
  SP_READY?: boolean;
  SP_FULL_ON?: boolean;
  SP_NUDGE?: Nudge | undefined;
  /** Picture rows the lens has slid down (three/kit.js). */
  SP_DOWN?: number;
  /** A way down (dive/descents.js), while a dive takes it, and how many of the picture's 170 rows the old room has risen. */
  SP_DESCENT?: { name: string; t: number } | undefined;
  SP_GONE?: number;
  SP_WAYS?: unknown;
  SP_FINE?: unknown;
  SP_ERRORS: string[];
  SP_BUILD_ALL(): number;
  SP_FULL: { get(): Record<string, unknown> };
  SP_PLAYER: { showDay(n: number, move?: boolean): void; S: { out: { k: string; spot?: string }[] }; L: { pairs: Record<string, unknown>; spots: unknown[]; walk?: { who: Record<string, unknown> } } };
  SP_LAYERS: Record<string, { paintHi(t: number, w: number, o: Record<string, unknown>): Painted; paintPhone(t: number, w: number, h: number, o: Record<string, unknown>): Painted }>;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => { const k = clamp01(v); return k * k * (3 - 2 * k); };

class Room {
  readonly win: RoomWindow;
  ready = false;
  warm = false;
  /** The room as last drawn, at the size asked for. */
  readonly pic = document.createElement('canvas');
  private drawnAt = -Infinity;
  /** When it was last asked for. */
  used = performance.now();
  private readonly el: HTMLIFrameElement;

  constructor(readonly id: LayerId, day: number, private readonly framing: 'wide' | 'crop' | 'shot') {
    const el = (this.el = document.createElement('iframe'));
    el.src = PAGE(id);
    el.title = id;
    el.tabIndex = -1;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;left:0;top:0;width:640px;height:400px;border:0;opacity:0;pointer-events:none;z-index:-1';
    document.body.append(el);
    enforce(el.contentWindow, `world3d: no window for ${id}`);
    this.win = el.contentWindow as RoomWindow;
    el.addEventListener('load', () => clock.rule(this.win));
    void this.open(day);
  }

  /** Give its memory back. */
  close() {
    this.el.remove();
  }

  private async open(day: number) {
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
    // the ways down into it (three/kit.js asks them before it draws)
    const files = ['descents', ...(CROSSINGS.some((c) => c.pair[1] === this.id) ? [`ways/${this.id}`] : [])];
    for (const f of files) {
      await new Promise<void>((ok, no) => {
        const s = this.win.document.createElement('script');
        s.src = `/.lavish/fidelity/dive/${f}.js`;
        s.onload = () => ok();
        s.onerror = () => no(new Error(`world3d: ${this.id}: dive/${f}.js did not load`));
        this.win.document.head.append(s);
      });
    }
    if (this.framing === 'crop') {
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

  /** Which row of the whole tall room the top of `pic` shows, in its pixels. */
  picTop = 0;
  /** The way down being taken into this room. */
  way: { name: string; t: number } | undefined;
  /** The floor under the bottom view, drawn once: where a fall leaves the room. */
  below: { pic: HTMLCanvasElement; top: number } | undefined;

  private render(w: number, h: number, n: Nudge, top: number, into: HTMLCanvasElement) {
    const { win } = this;
    win.SP_NUDGE = n.x || n.y || n.z ? n : undefined;
    win.SP_DOWN = (top * PIC_H) / h;
    win.SP_DESCENT = this.way;
    try {
      const layer = win.SP_LAYERS[this.id];
      enforce(layer, `world3d: ${this.id} is not on its page: ${win.SP_ERRORS.join(' | ')}`);
      const t = win.performance.now() / 1000;
      const o = { ...win.SP_FULL.get(), px: 4, outline: 1 };
      const r = this.framing === 'shot' ? layer.paintPhone(t, w, h, o) : layer.paintHi(t, w, o);
      if (into.width !== w || into.height !== h) {
        into.width = w;
        into.height = h;
      }
      const g = into.getContext('2d', { willReadFrequently: true })!;
      g.imageSmoothingEnabled = false;
      g.drawImage(r.canvas, 0, 0, w, h);
      if (r.fx) g.drawImage(r.fx, 0, 0, w, h);
    } finally {
      win.SP_NUDGE = undefined;
      win.SP_DOWN = 0;
      win.SP_DESCENT = undefined;
    }
  }

  /** Draw the room `w` pixels wide, `top` pixels down from the approved view; at most FPS times a second unless the camera moves. */
  draw(w: number, h: number, n: Nudge, top: number, now: number, hold: boolean, keepUp: boolean) {
    this.used = performance.now();
    const due = now - this.drawnAt >= 1000 / (keepUp ? MOVING_FPS : FPS) - 1;
    if (this.pic.width === w && this.pic.height === h && this.drawnAt > -Infinity && (hold || !due)) return;
    this.render(w, h, n, top, this.pic);
    this.picTop = top;
    this.drawnAt = Math.min(now, performance.now());
  }

  /** Get the floor under the bottom view ready. */
  drawBelow(w: number, h: number) {
    const top = Math.round(((zoneOf(this.id) + PIC_H - LAP) * h) / PIC_H);
    this.below ??= { pic: document.createElement('canvas'), top };
    this.below.top = top;
    this.render(w, h, { x: 0, y: -MOVE.sink, z: MOVE.push }, top, this.below.pic);
  }
}

const zoneOf = (id: LayerId) => ZONE[id] ?? ZONE_USUAL;

export interface World3d extends Backdrop {
  /** For the recorder: which rooms are ready, where the camera is, and each frame's drawing time in ms. */
  readonly rooms: Map<LayerId, Room>;
  readonly at: number;
  readonly times: number[];
  /** Load every room of the daily stack now. */
  loadAll(): Promise<void>;
  /** Have the rooms between two depths ready. */
  have(from: number, to: number): Promise<void>;
}

class Dive implements World3d {
  readonly rooms = new Map<LayerId, Room>();
  readonly times: number[] = [];
  at = -1;
  loaded = false;
  /** How rooms change places: `own` plays a pair's one-off where it has one (world3d-crossings.ts), `fall` the usual one everywhere. */
  style: 'fall' | 'own' = 'own';
  /** The variant to play where its pair has several (its id). */
  picked = '';
  private shown = -1;
  /** The size rooms are drawn at. */
  private wide = 0;
  private high = 0;
  private readonly mixA = document.createElement('canvas');
  private readonly mixB = document.createElement('canvas');

  private readonly small = document.createElement('canvas');

  constructor(private readonly day: number, private readonly phone: Phone, private readonly count: number, private readonly rounds: number, private readonly goal: () => number) {}

  /** Stand where the cursor is, at once. */
  park() {
    this.at = -1;
  }

  private room(id: LayerId): Room {
    let r = this.rooms.get(id);
    if (!r) this.rooms.set(id, (r = new Room(id, this.day, innerHeight <= innerWidth * 1.1 || this.phone === 'pan' || this.phone === 'whole' ? 'wide' : this.phone)));
    return r;
  }

  async loadAll() {
    await this.load(layersFor('daily').slice(0, this.count).map((l) => l.id));
    this.loaded = true;
  }

  /** Have the rooms from one depth to another ready and warm, letting go of others when there are too many. */
  async have(from: number, to: number) {
    const a = layerIndexAt(from, 'daily');
    const ids = layersFor('daily').slice(a, layerIndexAt(to, 'daily') + 1).map((l) => l.id);
    const fresh = ids.filter((id) => !this.rooms.get(id)?.warm);
    const here = layersFor('daily')[this.shown]?.id;
    const idle = [...this.rooms.values()].filter((r) => r.warm && !ids.includes(r.id) && r.id !== here).sort((p, q) => p.used - q.used);
    while (this.rooms.size + fresh.filter((id) => !this.rooms.has(id)).length > KEEP && idle.length) {
      const r = idle.shift()!;
      r.close();
      this.rooms.delete(r.id);
    }
    if (fresh.length) await this.load(fresh);
  }

  private async load(ids: readonly LayerId[]) {
    const mine: Room[] = [];
    for (const id of ids) {
      const r = this.room(id);
      mine.push(r);
      while (!r.ready) await new Promise((k) => setTimeout(k, 50)); // one at a time: each builds its shaders and its day
      while (!this.wide) await new Promise((k) => setTimeout(k, 50));
      for (const y of [0, 0.01]) r.draw(this.wide, this.high, { x: 0, y, z: 0 }, 0, performance.now() + y * 1e6, false, true); // the first drawing of a room takes up to a second: not in the middle of a dive
    }
    // again at several moments of its loops, with the arrival rehearsed: whoever comes out late or wakes up takes long the first time too
    for (const r of mine) r.enter();
    for (let round = 0; round < this.rounds; round++) {
      await new Promise((k) => setTimeout(k, 700));
      for (const r of mine) {
        if (r.id === layersFor('daily')[this.shown]?.id) continue; // the one in sight draws itself
        r.draw(this.wide, this.high, { x: 0, y: 0, z: 0 }, round * 4, performance.now(), false, true);
        if (!r.below) r.drawBelow(this.wide, this.high);
        // the one-offs into it too, a moment of each: more lamps, so every shader once more
        for (const c of CROSSINGS) {
          if (c.pair[1] !== r.id) continue;
          r.way = c.pose((round + 0.5) / this.rounds).way;
          r.draw(this.wide, this.high, { x: 0, y: 0, z: 0 }, 0, Infinity, false, true);
          r.way = undefined;
          await new Promise((k) => setTimeout(k, 20));
        }
        await new Promise((k) => setTimeout(k, 20));
      }
    }
    for (const r of mine) r.warm = true;
  }

  /** Where the camera belongs at this depth. */
  private place(depth: number): number {
    const stack = layersFor('daily');
    const i = layerIndexAt(Math.max(0, depth), 'daily');
    const from = stack[i]!.from;
    const next = stack[i + 1]?.from;
    const ease = (d: number) => 1 - Math.exp(-d / EASE_FRAMES);
    if (next === undefined) return i + 0.5 * ease(depth - from);
    const last = next - 1 - from;
    if (depth <= next - 1) return i + (last > 0 ? (0.5 * ease(depth - from)) / ease(last) : 0);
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
    const crossing = f.reduced ? undefined : this.crossingFor(Math.floor(this.at));
    if (f.reduced) this.at = want;
    else if (!f.frozen && gap !== 0) {
      // in picture rows, so a fall keeps one speed through rooms and between them
      const rows = Math.abs(this.rows(want) - this.rows(this.at));
      const local = this.at % 1;
      const perLayer = 2 * (local < 0.5 ? zoneOf(stack[here]!.id) : REACH);
      const rate = local >= 0.5 && crossing ? 0.5 / crossing.seconds : ((FALL.least + rows * FALL.more) / perLayer) * (local >= 0.5 ? BLEND_PACE : 1);
      const most = rate * f.dt;
      const step = gap * (1 - Math.exp(-f.dt * 10));
      const to = this.at + Math.max(-most, Math.min(most, step));
      this.at = Math.abs(want - to) < 0.0008 ? want : to;
    }
    const nextRoom = Math.floor(this.at) + 1;
    if (this.at % 1 > 0.5 && nextRoom < stack.length && !this.room(stack[nextRoom]!.id).ready) this.at = Math.floor(this.at) + 0.5;

    const i = Math.floor(this.at);
    const local = this.at - i;
    const own = this.phone === 'shot' && f.H > f.W * 1.1; // the phone's own framing fills its area exactly
    const w = own ? f.W : Math.max(PIC_W, f.W, Math.ceil((area * PIC_W) / PIC_H));
    const h = own ? area : Math.round((PIC_H * w) / PIC_W);
    this.wide = w;
    this.high = h;
    const px = h / PIC_H; // drawn pixels to a picture row
    // `pan`: the crop wanders from side to side, so everything is seen in time
    const sway = this.phone === 'pan' && f.H > f.W && !f.reduced ? Math.sin((performance.now() / 1000) * ((2 * Math.PI) / PAN_S)) * 0.92 : 0;
    const x = Math.round(((f.W - w) / 2) * (1 + sway));
    const y = Math.round((area - h) / 2);
    const now = performance.now();
    const room = this.room(stack[i]!.id);
    const t = clamp01(local * 2 - 1); // through the crossing
    const main = t > 0.5 ? i + 1 : i;
    if (main !== this.shown) {
      this.shown = main;
      if (main !== i || t === 0) this.room(stack[main]!.id).enter();
    }
    if (t <= 0) {
      const q = clamp01(local * 2);
      room.draw(w, h, { x: 0, y: -MOVE.sink * q, z: MOVE.push * q }, Math.round(zoneOf(room.id) * q * px), now, f.frozen, gap !== 0);
      ctx.drawImage(room.pic, x, y);
    } else {
      const next = this.room(stack[i + 1]!.id);
      const rise = Math.round(REACH * (1 - t) * px);
      if (crossing) {
        const pose = crossing.pose(t);
        const low = Math.round(zoneOf(room.id) * px);
        if (room.picTop !== low) room.draw(w, h, { x: 0, y: -MOVE.sink, z: MOVE.push }, low, now, false, true);
        next.way = pose.way;
        next.draw(w, h, { x: 0, y: 0, z: 0 }, 0, now, f.frozen, true);
        next.way = undefined;
        ctx.drawImage(next.pic, x, y);
        // the old room rests on the one below: its floor ends where that one's top begins (in the picture as last drawn)
        const gone = Math.round(((next.win.SP_GONE ?? 0) * h) / PIC_H);
        if (gone < h) ctx.drawImage(room.pic, 0, 0, w, h, x, y - gone, w, h);
      } else {
        next.draw(w, h, { x: 0, y: 0, z: 0 }, -rise, now, f.frozen, true);
        const top = Math.round((zoneOf(room.id) + REACH * t) * px); // the row of the old room at the top of the screen
        this.blend(ctx, room, top, next, -rise, t, x, y, f.W, area, w, h);
      }
    }
    this.times.push(performance.now() - t0);
    if (this.times.length > 2000) this.times.shift();
    return true;
  }

  /** Picture rows from the top of the stack to a camera place. */
  private rows(at: number): number {
    const stack = layersFor('daily');
    let sum = 0;
    for (let i = 0; i < Math.floor(at); i++) sum += zoneOf(stack[i]!.id) + REACH;
    const l = at % 1;
    return sum + (l < 0.5 ? l * 2 * zoneOf(stack[Math.floor(at)]!.id) : zoneOf(stack[Math.floor(at)]!.id) + (l * 2 - 1) * REACH);
  }

  /** The one-off out of room i, if there is one: only as the last crossing of a fall (owner, 2026-12-24), the usual fall before it. */
  private crossingFor(i: number): Crossing | undefined {
    if (this.style === 'fall') return undefined;
    const stack = layersFor('daily');
    if (Math.floor(this.place(this.goal())) !== i + 1) return undefined;
    const mine = CROSSINGS.filter((c) => c.pair[0] === stack[i]?.id && c.pair[1] === stack[i + 1]?.id);
    return mine.find((c) => c.id === this.picked) ?? mine[0];
  }

  /**
   * One room gives way to the next while both slide up past the eye. By now the old one shows only its floor and the new
   * one its ceiling, so nobody is caught half see-through. The light turns first: each room's colours drift to the
   * other's. Then the new one comes through from below along a wide, uneven front, softened between the dither's steps.
   */
  private blend(ctx: CanvasRenderingContext2D, a: Room, topA: number, b: Room, topB: number, t: number, x: number, y: number, W: number, H: number, w: number, h: number) {
    const read = (c: HTMLCanvasElement, paint: (g: CanvasRenderingContext2D) => void) => {
      if (c.width !== W || c.height !== H) {
        c.width = W;
        c.height = H;
      }
      const g = c.getContext('2d', { willReadFrequently: true })!;
      paint(g);
      return g.getImageData(0, 0, W, H);
    };
    if (!a.below || a.below.pic.width !== w || a.below.pic.height !== h) a.drawBelow(w, h);
    const { below } = a;
    const A = read(this.mixA, (g) => {
      g.drawImage(below!.pic, x, y + below!.top - topA);
      g.drawImage(a.pic, x, y + a.picTop - topA);
    });
    const B = read(this.mixB, (g) => g.drawImage(b.pic, x, y + b.picTop - topB));
    const da = A.data;
    const db = B.data;
    const mood = (d: Uint8ClampedArray) => {
      const s = [0, 0, 0];
      let n = 0;
      for (let i = 0; i < d.length; i += 4 * 37, n++) for (let k = 0; k < 3; k++) s[k]! += d[i + k]!;
      return s.map((v) => v / n + 10);
    };
    const ma = mood(da);
    const mb = mood(db);
    const turn = smooth(t / 0.7) * 0.75;
    const back = (1 - smooth((t - 0.3) / 0.7)) * 0.75;
    const ga = ma.map((v, k) => 1 + (Math.min(2.2, Math.max(0.4, mb[k]! / v)) - 1) * turn);
    const gb = mb.map((v, k) => 1 + (Math.min(2.2, Math.max(0.4, ma[k]! / v)) - 1) * back);
    if (this.front.length !== W * H) this.front = uneven(W, H);
    const front = this.front;
    const soft = 0.75;
    const late = 0.5; // the new room's lit things (its sign, its lamps) come once the place around them is there, never as ghosts on the old floor
    const p = smooth((t - 0.04) / 0.92) * (1 + soft + late);
    for (let r = 0, i = 0; r < H; r++) {
      for (let c = 0; c < W; c++, i++) {
        const o = i * 4;
        const lit = clamp01((Math.max(db[o]!, db[o + 1]!, db[o + 2]!) - 70) / 110);
        const k = clamp01((p - front[i]! - late * lit) / soft);
        const m = clamp01((k * k * (3 - 2 * k) * 1.42 - 0.21 - BAYER[(r & 3) * 4 + (c & 3)]!) * 2.4 + 0.5);
        for (let q = 0; q < 3; q++) {
          const va = da[o + q]! * ga[q]!;
          da[o + q] = va + (db[o + q]! * gb[q]! - va) * m;
        }
      }
    }
    ctx.putImageData(A, 0, 0);
  }

  private front: Float32Array = new Float32Array(0);
}

/** When each pixel turns, 0 to 1: the bottom first, in slow swells instead of a straight line. */
function uneven(W: number, H: number): Float32Array {
  const lattice = (x: number, y: number, seed: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const noise = (x: number, y: number, seed: number) => {
    const X = Math.floor(x);
    const Y = Math.floor(y);
    const u = smooth(x - X);
    const v = smooth(y - Y);
    const top = lattice(X, Y, seed) * (1 - u) + lattice(X + 1, Y, seed) * u;
    const low = lattice(X, Y + 1, seed) * (1 - u) + lattice(X + 1, Y + 1, seed) * u;
    return top * (1 - v) + low * v;
  };
  const f = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = noise(x / 90, y / 60, 1) * 0.6 + noise(x / 34, y / 24, 2) * 0.28 + noise(x / 13, y / 10, 3) * 0.12;
    f[y * W + x] = clamp01(0.62 * (1 - y / H) + 0.38 * n);
  }
  return f;
}

export function mountWorld3d(live: { scene: Scene; game: () => Game }): World3d {
  const q = new URLSearchParams(location.search);
  const day = Number(q.get('day3d') ?? 1);
  enforce(Number.isInteger(day) && day > 0, `world3d: ?day3d=${day}`);
  const phone = q.get('phone') ?? 'shot';
  enforce(phone === 'shot' || phone === 'crop' || phone === 'whole' || phone === 'pan', `world3d: ?phone=${phone}`);
  const num = (name: string, fallback: number, max: number) => {
    const v = Number(q.get(name) ?? fallback);
    enforce(Number.isInteger(v) && v >= 0 && v <= max, `world3d: ?${name}=${v}`);
    return v;
  };
  const w = new Dive(day, phone, num('rooms', ROOMS, layersFor('daily').length), num('warm', WARM_ROUNDS, 50), () => live.scene.goal);
  const style = q.get('dive') ?? 'own';
  enforce(style === 'fall' || style === 'own', `world3d: ?dive=${style}`);
  w.style = style as Dive['style'];
  (window as unknown as { world3d: unknown }).world3d = Object.assign(w, live); // the recorder plays the real game through these
  clock.rule(window);
  if (!q.has('noviewer')) mountViewer(live.scene, w);
  Object.assign(w, { clock });
  void w.loadAll();
  return w;
}

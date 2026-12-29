import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { layerIndexAt, layersFor, rulesFor } from '#src/core/modes';
import type { Layer, StackMode } from '#src/core/layers';
import type { Box } from '#src/math/box';
import type { Rarity } from '#src/game/catalog';
import type { HoleSpot, HoleWake } from '#src/render/black-hole';
import type { RoomReaction } from '#src/render/reaction-fx';
import type { Backdrop, BackdropHit, Cheer, Passage } from '#src/render/backdrop';
import { crossingInto, type Crossing } from './crossings';
import type { Framing } from './files';
import type { Drawing } from '#src/loading/drawing';
export { pictureFor, type Picture } from './picture';
import { cornerOf, leanOf, PIC_H, pictureFor, type Picture } from './picture';
import { Room, STAGE_KEY, STILL, StillRoom, type Living, type Nudge, type Pace, type RoomHooks, type RoomWant } from './room';
import { BAYER01 } from '#src/math/noise';
import { clamp01, softstep } from '#src/math/scalar';
import { hashSin } from '#src/math/hash';

/**
 * A stack's world in 3D: one room per layer, and the camera going down through them (owner, 2026-12-24; Endless too, 2026-12-25).
 *
 * Where the camera is: `at` counts layers. Its whole part is the layer; from .0 to .5 the camera sinks into that room,
 * one step per frame of depth, and from .5 to 1 the room gives way to the next. Whole frames of depth always rest at .5
 * or less, so nothing ever stops half dissolved.
 *
 * Every room has a still picture of its whole height (StillRoom). It is what shows until the room itself stands, under
 * the living picture where that one has gaps, and all there is on a machine that can't draw the rooms.
 */

/**
 * Sinking within a room (owner, 2026-12-25): instead of scrolling the lens down past the layer's name sign, the eye
 * physically drops straight down onto the floor (default 0.15 m clearance, up to 5.0 m, no forward zoom) while gently
 * tilting up (`pitch`, ~5–14°) just enough to keep the name sign pinned near the top of the frame. Because the eye
 * drop produces much stronger parallax on the near floor than on the far sign, the floor and critters visibly rise up
 * into a low, flat-on-the-ground looking-up view as the cursor drops.
 */
interface SinkPose { minEye?: number; maxSink?: number; pitch?: number; shiftX?: number; topDown?: boolean; space?: boolean }
const SINK_USUAL = { minEye: 0.38, maxSink: 3.8, pitch: 0.08 };
const SINK: Partial<Record<LayerId, SinkPose>> = {
  application: { minEye: 0.42, maxSink: 3.4, pitch: 0.06 },
  runtime: { minEye: 0.85, maxSink: 0.75, pitch: 0.1, shiftX: 0.35 },
  libraries: { minEye: 0.38, maxSink: 3.5, pitch: 0.06 },
  userspace: { minEye: 0.5, maxSink: 1.9, pitch: 0.07 },
  kernel: { minEye: 0.4, maxSink: 3.5, pitch: 0.07 },
  drivers: { minEye: 0.55, maxSink: 1.75, pitch: 0.22 },
  firmware: { minEye: 0.28, maxSink: 0.72, pitch: 0.21 },
  'ring-1': { minEye: 0.8, maxSink: 5.4, pitch: 0.17 },
  'ring-2': { minEye: 0.4, maxSink: 2.6, pitch: 0.08 },
  'ring-3': { minEye: 0.5, maxSink: 2.0, pitch: 0.07 },
  jit: { maxSink: 0.45, pitch: 0.11 },
  'kernel-mm': { maxSink: 0.55, pitch: 0.12 },
  vmm: { maxSink: 0.5, pitch: 0.11 },
  ept: { maxSink: 1.6, pitch: 0.12 },
  smram: { minEye: 0.55, maxSink: 0.55, pitch: 0.09 },
  'me-minix-user': { maxSink: 1.2, pitch: 0.08 },
  'me-minix-kern': { maxSink: 1.2, pitch: 0.08 },
  microcode: { maxSink: 0.85, pitch: 0.1 },
  rtl: { topDown: true },
  landauer: { space: true },
};
export function poseOf(id: LayerId, q: number): Nudge {
  if (q <= 0) return STILL;
  const o = SINK[id];
  if (o?.topDown) return { x: 0, y: 0, z: 5.5 * q }; // Logic gates is seen straight from above: glide closer, stay centred
  if (o?.space) return { x: 0, y: 0, z: 0.35 * q }; // Landauer floats before its black hole: keep it centred for the finale
  return {
    x: (o?.shiftX ?? 0) * q,
    y: 0,
    z: 0,
    pitch: (o?.pitch ?? SINK_USUAL.pitch) * q,
    sink: q,
    minEye: o?.minEye ?? SINK_USUAL.minEye,
    maxSink: o?.maxSink ?? SINK_USUAL.maxSink,
    room: id,
  };
}
/**
 * Weight of sinking through a room when pacing a dive (`plan`, `rows`), in picture rows. Deep layers have more frames,
 * so a longer glide; Landauer stays brief so its hole settles quickly.
 */
const ZONE: Partial<Record<LayerId, number>> = { 'ring-1': 84, 'ring-2': 72, landauer: 8 };
const ZONE_USUAL = 60;
const zoneOf = (id: LayerId) => ZONE[id] ?? ZONE_USUAL;
/** Early frames move the lens further than late ones, or layers of 16 or 33 frames would hardly move at all. */
const EASE_FRAMES = 7;
/** Endless's layers are 55 frames and more, and an answer pushes dozens: there the lens eases over this share of the layer. */
const EASE_SHARE = 0.4;
/** Rows both rooms slide while one gives way to the next: the old one to its bare floor, the new one down from its ceiling. */
const REACH = 124;
/** Rows of the picture under the bottom view that are kept ready, and how much of them the view already shows. */
const LAP = 40;
/** The fall's top speed: picture rows a second, and how much the distance still to go adds. */
const FALL = { least: 190, more: 1.9 };
/** Seconds until a fall has its full speed: it starts from a stand. */
const GATHER = 0.4;
/** The change between two rooms goes slower than the fall around it, or it is over before it is seen. */
const BLEND_PACE = 0.55;
/**
 * Seconds a dive takes, at least, to go down a whole room of the usual zone it sees level first, softly from one end to the other (owner, 2026-12-27).
 * It went at the fall's own speed, 0.2 to 0.35 s, from when that was a slide of 60 rows: the eye drops up to 3.5 m
 * and tilts up in it since, which looked like a jump.
 */
const GO_DOWN = 0.7;
/** Seconds in which a dive gathers speed, and comes to rest. */
const SET_OFF = 0.22;
const SETTLE = 0.3;
/** Seconds in which the camera goes down from the still picture's view, always the level one, in a room that stands only after the camera came. */
const TAKE_OVER = 0.5;
/** The largest share of the picture a thing may cover and still be shaken or copied by a reaction. */
const MOST_OF = 0.12;
/** Upright phones: the share of the screen the approved shot is framed in; the answer box stands before the rest, where the room's floor goes on. */
const PHONE_DARK = '#07070b';
/** The shape of the upright stills' approved view, height to width (scripts/world/stills.mjs). */
const STILL_TALL = 312 / 195;
/** Rooms that stand at once: this one, those ahead, and as many behind as fit. Each costs memory, tens of MB (docs/performance.md). */
const KEEP = { wide: 5, phone: 4 };
/** Rooms kept ready ahead, however little the next answer could pass. */
const AHEAD = { wide: 3, phone: 2 };
/**
 * And at most, where the next answer could go further (`reach`): a way down plays only into a room that stands, and a dive
 * plays the way into every room it passes (owner, 2026-12-26), waiting for those that don't stand yet (`plan`). A room may
 * draw with two graphics contexts, and a browser takes the oldest away past 16, past 8 on Android: so six rooms on a
 * computer, and on an upright phone and a tablet what KEEP already allows them.
 */
const MOST_AHEAD = { wide: 5, touch: KEEP.wide - 1, phone: KEEP.phone - 1 };
/** Rooms a machine that keeps losing them is left with: the one in view and the next, which a dive waits for each time. */
const FEWEST = 2;
/** A page that was out of sight loses its graphics on a phone, and says so as it comes back: that is no sign of too many rooms. */
const BACK_MS = 3000;
/** Still pictures on their way ahead of a fall, at least. */
const STILLS_AHEAD = 4;
/** A picture that takes this long, on and on, means the machine can't carry the rooms: stills from then on. */
const TOO_SLOW_MS = 100;
/** Rooms that failed before the stills take over for good. */
const MOST_FAILED = 2;

/** The hole of a room's still picture at its approved view, as the room measures its own (SP_HOLE): shares of its width, height, height. The living room says for itself. */
export const STILL_HOLE: Partial<Record<LayerId, Record<Framing, { x: number; y: number; r: number }>>> = {
  landauer: { wide: { x: 0.5, y: 93 / 170, r: 50 / 170 }, phone: { x: 0.497, y: 0.493, r: 0.16 } },
};

/** When the page was last out of sight. */
let away = -Infinity;
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => (away = performance.now()));

/** Reactions that belong to the room they began in; the others are found done in the room the camera falls to. */
const STAYS: ReadonlySet<RoomReaction> = new Set(['leak', 'watch']);
/** Those that go on while the world stands frozen (Works on my machine). */
const THROUGH_FREEZE: ReadonlySet<RoomReaction> = new Set(['tip']);

/** The Audio Driver's music after an arrival: let out for this long, and gone back behind the prompt over the last of it (seconds). */
const BLOOM_S = 9;
const BLOOM_FADE_S = 4;
/** How far it stays let out under the reveal, for the first seconds after landing. */
const LANDED_OPEN = 0.6;
/** A critter's tune begins so many seconds before its room is there, and so comes up from below. */
const TUNE_AHEAD = 1.2;
/** So near is a stage that goes on but can't be heard: StageMusic stops at 0.001. */
const UNHEARD = 0.002;


/** How long after a landing no room is built: the reveal opens then, and half its frames were lost to it on a phone (2026-12-25). */
const LANDED_MS = 1500;
/** What a frame may take before the next step of building a room waits for the one after it. */
const FRAME_MS = 16;
/**
 * What building may have, in ms, of a frame that is over that already, when the world's own picture took `own`: half as long again, and 8 at
 * least. With 8 always, rooms stood later on a computer slowed four times (Libraries at 10.6 s against 9.2, one run each, 2026-12-26)
 * and the longest frame was no shorter; larger shares than this brought them no sooner.
 */
export const buildingShare = (own: number) => Math.max(8, own / 2);
/**
 * How long a step of building may be, in ms, while the player waits for a room: a dive stands still for it, or the loading screen is up.
 * What counts then is how soon it is there. As long as the longest step was before rooms were built in small ones.
 */
export const WAITED_FOR_MS = 300;
/** The next frame, or 100 ms: a page that just went out of sight has no frames. */
const nextFrame = () =>
  new Promise<void>((done) => {
    requestAnimationFrame(() => setTimeout(done, 0)); // once it is on its way to the screen
    setTimeout(done, 100);
  });

/** One layer's place in the stack: its still picture, and its living room when it stands. */
class Place {
  readonly still: StillRoom;
  live: Living | undefined;
  /** The loading screen's drawing of it, while the player who skipped watches it get finished. */
  sketch: Drawing | undefined;
  /** How far the camera has gone from the still picture's view to its own place: 0 while the still is all there is to see. */
  taken = 1;

  constructor(readonly id: LayerId, framing: Framing) {
    this.still = new StillRoom(id, framing);
  }

  /** The room, if it can be drawn. */
  get room(): Living | undefined {
    return this.live?.ready && !this.live.failed ? this.live : undefined;
  }

  /** Paint it with row `top` of the tall room (in drawn pixels, 0 the approved view's first) at `y`. */
  paint(g: CanvasRenderingContext2D, x: number, y: number, top: number, { w, h, view }: Picture) {
    this.still.paint(g, x, y - top, w, view);
    const r = this.room;
    if (r) {
      // of another size only until the next one is there (the page has just changed its own): stretched, as the still is seen from elsewhere
      const put = (pic: HTMLCanvasElement, from: number) => g.drawImage(pic, x, y + Math.round((from * h) / pic.height) - top, w, h);
      if (r.below) put(r.below.pic, r.below.top);
      put(r.pic, r.picTop);
    }
    this.sketch?.paint(g, x, y - top);
  }
}

/** One stretch of a dive: through a room, or (`out`) from that room to the next, by a way down of its own or the usual fall. */
interface Leg {
  from: number;
  to: number;
  /** How far the picture moves, in rows; none for a way down, which has a time instead. */
  rows: number;
  out: number | undefined;
  way: Crossing | undefined;
  /** Down a living room from its top, where it is seen level: slow and soft (GO_DOWN). A still picture has no such move, and nobody waits for it. */
  down: boolean;
}

/**
 * How long each stretch of a dive takes, in seconds. A way down takes the time it was made for, a living room it goes down from the top at least its share of GO_DOWN. The rest has a speed that
 * grows with how far there is to go, but only as far as the next room: a dive through many rooms passes each at the pace of a
 * dive that ends there (owner, 2026-12-26: "make sure to not speed up the animations artificially, let them play out at regular
 * speed, same for the time spent in the layers").
 */
function pace(legs: readonly Leg[]): number[] {
  const speed = (rows: number) => (rows * FALL.more) / Math.log(1 + (rows * FALL.more) / FALL.least);
  // each change of rooms with the rooms on either side of it, as if it were a dive of its own
  const own = new Map(legs.flatMap((l, k) => (l.out === undefined ? [] : [[k, (legs[k - 1]?.rows ?? 0) + l.rows + (legs[k + 1]?.rows ?? 0)] as const])));
  return legs.map((l, k) => {
    if (l.way) return l.way.seconds * (l.to - l.from) * 2;
    if (l.out !== undefined) return l.rows / speed(own.get(k)!);
    const beside = [own.get(k - 1), own.get(k + 1)].filter((n) => n !== undefined);
    return Math.max(l.down ? (GO_DOWN * l.rows) / ZONE_USUAL : 0, l.rows / speed(beside.length ? Math.min(...beside) : l.rows));
  });
}

/** A dive worked out in advance: its stretches in order, each at one speed, eased at both ends. */
interface Route extends Passage {
  readonly end: number;
  /** The ways down it plays, by the room each leads out of. */
  readonly own: ReadonlyMap<number, Crossing>;
  /** Where the camera is, `p` of the way through. */
  at(p: number): number;
}

export interface DiveOptions extends RoomHooks {
  /** Whose stack of layers this is the world of. */
  mode: StackMode;
  /** Which day's critters are about. */
  day: number;
  /** Where the cursor is going (Scene.goal). */
  goal(): number;
  /** Stills only: no 3D graphics here, or it was too slow last time. */
  stillOnly: boolean;
  /** A phone or tablet, whose browser closes a page that takes much memory. */
  touch?: boolean;
  /** A prompt is up or under way: before the first and after the last nobody plays the day's tune. */
  playing?(): boolean;
  /** The player is typing, or was a moment ago. */
  typing?(): boolean;
  /** The loading screen has not let the player in yet. */
  loading?(): boolean;
  /** How high the loading screen's upright picture stands at this width, 0 for none: the room behind it stands as high, or it would jump. */
  shown?(W: number): number;
  /** Makes a room in a worker (apart.ts); without it rooms are frames on the game's own thread. */
  apart?(id: LayerId, day: number, framing: Framing, hooks: RoomHooks): Living;
  /** The rooms were given up on this machine, and why. */
  onGiveUp(why: string, slow: boolean): void;
}

export class Dive implements Backdrop {
  at = -1;
  /** How rooms change places: `own` plays a pair's one-off where it has one (crossings.ts), `fall` the usual one everywhere. */
  style: 'fall' | 'own' = 'own';
  /** Each frame's own time, in ms (for measuring). */
  readonly times: number[] = [];
  private readonly places = new Map<LayerId, Place>();
  private framing: Framing = 'wide';
  private shown = -1;
  private wide = 0;
  private high = 0;
  /** Its rows, from the top, that hold the approved view, and the drawn pixels to one of the 170 rows that view was made in. */
  private view = 0;
  private px = 1;
  private origin = { x: 0, y: 0 };
  private failures = 0;
  /** What the world is shown with: living rooms, each in a worker or in a frame of the page, or `stills`, when no room will ever stand. */
  private shownWith: 'workers' | 'frames' | 'stills';
  /** Why the still pictures took over, if they did (the debug build shows it). */
  private why = '';
  /** How many rooms this machine has shown it can hold; lowered when it takes one's graphics away. */
  private most = Infinity;
  /** Rooms whose graphics were taken away so far. */
  private lost = 0;
  /** Rooms further on whose files have been asked for. */
  private readonly sentFor = new Set<LayerId>();
  /**
   * `moving`: a reaction or a dive is playing, or the camera is on its way: rooms wait with their long steps until it is over, and the reveal has
   * opened. `waiting`: a dive stands still until the next room is there: the moment to build it, reaction or not.
   */
  private goes: 'still' | 'moving' | 'waiting' = 'still';
  /** What Endless's finale asks of the hole in view. */
  private woken: HoleWake | undefined;
  /** The view's own slide down (Scene.setViewShift), and whether it is moving. */
  private shift = 0;
  private sliding = false;
  /** The row of the tall room at the picture's top, as last painted. */
  private topShown = 0;
  private busy = false;
  /** When the last picture was begun, how long building has worked since, and from when its step is counted. */
  private frameAt = 0;
  private worked = 0;
  private share = buildingShare(0);
  private wentOn = 0;
  /** The camera is on its way. */
  private falling = false;
  private movedAt = -Infinity;
  held = false;
  entering = false;
  /** The planned dive under way. */
  private route: Route | undefined;
  /** Seconds this fall has been under way. */
  private fell = 0;
  /** Asked for by `have`: kept standing whatever else is wanted. */
  private pinned: LayerId[] = [];
  private readonly mixA = document.createElement('canvas');
  private readonly mixB = document.createElement('canvas');
  private readonly stack: readonly Layer[];

  constructor(private readonly opts: DiveOptions) {
    this.shownWith = opts.stillOnly ? 'stills' : opts.apart ? 'workers' : 'frames';
    if (opts.stillOnly) this.why = 'no 3D graphics here, or too slow before';
    this.stack = layersFor(opts.mode);
  }

  /** Rooms that stand now. */
  get rooms(): Map<LayerId, Living> {
    return new Map([...this.places.values()].flatMap((p) => (p.room ? [[p.id, p.room] as const] : [])));
  }

  /** Show a room as far as the loading screen has drawn it, until that drawing is finished. */
  sketched(id: LayerId, drawing: Drawing | undefined) {
    this.place(this.stack.findIndex((l) => l.id === id)).sketch = drawing;
    if (!drawing) this.atTop = false;
  }

  /** The loading screen shows a room from its top: the camera waits there until the drawing is gone, then goes to where the run stands. */
  atTop = false;

  /** Still pictures are all this machine gets: no room will ever stand. */
  get stills(): boolean {
    return this.shownWith === 'stills';
  }

  /** The camera is in another room than `id`, or on its way out of it. */
  awayFrom(id: LayerId): boolean {
    return this.at >= 0 && (this.stack[Math.floor(this.at)]!.id !== id || this.at % 1 > 0.5);
  }

  /** How far the camera has sunk into the current room (0 at top, 1 at floor; eases back to 0 across a crossing). */
  sink(): number {
    if (this.at < 0) return 0;
    const i = Math.floor(this.at);
    const local = this.at - i;
    const o = SINK[this.stack[i]!.id];
    const s = o?.topDown || o?.space ? 0 : 1;
    return local <= 0.5 ? s * clamp01(local * 2) : s * (1 - softstep(local * 2 - 1));
  }

  /** Stand where the cursor is, at once. */
  park() {
    this.at = -1;
  }

  private place(i: number): Place {
    const { id } = this.stack[i]!;
    let p = this.places.get(id);
    if (!p) this.places.set(id, (p = new Place(id, this.framing)));
    return p;
  }

  /** Let everything go; the next frame starts again (another day, another shape of screen). */
  private clear() {
    for (const p of this.places.values()) p.live?.close();
    this.places.clear();
    this.shown = -1;
  }

  /** The whole world gone: the scene draws something else from now on. */
  dispose() {
    this.opts.stage?.follow(null);
    this.shownWith = 'stills';
    this.clear();
  }

  /** A room's picture is here (debug: the pace meter). */
  onPicture: RoomHooks['timed'] | undefined;

  /** How the rooms are doing, in a line (the debug build's inspector). */
  get health(): string {
    if (this.stills) return `stills: ${this.why}`;
    const ready = [...this.places.values()].filter((p) => p.live?.warm).length;
    const lost = this.lost ? `, ${this.lost} lost` : '';
    const where = this.shownWith === 'workers' ? ', in workers' : this.opts.apart ? ', in frames: a worker broke' : ', in frames';
    return `rooms ${ready}/${this.keep}${lost}${where}`;
  }

  /** Which rooms should stand, the most needed first. */
  private wanted(): LayerId[] {
    const n = this.stack.length;
    const here = Math.max(0, Math.floor(this.at));
    const to = Math.floor(this.spot(this.opts.goal()));
    const ids: number[] = [];
    for (let i = here; i <= to; i++) ids.push(i); // a dive that waits has those before the last still to come
    for (let k = to < here ? 0 : 1; k <= this.ahead; k++) ids.push(to + k);
    return [...new Set([...this.pinned, ...ids.filter((i) => i >= 0 && i < n).map((i) => this.stack[i]!.id)])].slice(0, Math.max(this.keep, this.pinned.length));
  }

  /** How many rooms on the rarest answer would go from where the cursor is, or is going. */
  private get reach(): number {
    const { mode } = this.opts;
    const goal = Math.max(0, this.opts.goal());
    return layerIndexAt(goal + rulesFor(mode).framesFor('bitflip', goal), mode) - layerIndexAt(goal, mode);
  }

  /** How many rooms to have standing ahead: every one the next answer could pass, as far as the machine's memory goes. */
  private get ahead(): number {
    const { framing } = this;
    return Math.max(AHEAD[framing], Math.min(this.reach, MOST_AHEAD[framing === 'wide' && this.opts.touch ? 'touch' : framing]));
  }

  /** How many rooms may stand at once. */
  private get keep(): number {
    return Math.min(this.most, Math.max(KEEP[this.framing], 1 + this.ahead));
  }

  /** What the next fall would otherwise stop for: the front one room gives way along, and the floor of the room it leaves. One a frame, at rest. */
  private prepare(W: number, H: number) {
    if (this.goes === 'moving' || this.at < 0) return;
    if (front.w !== W || front.h !== H) {
      frontFor(W, H);
      return;
    }
    const i = Math.floor(this.at);
    const old = this.place(i);
    if (i === this.stack.length - 1 || !old.room?.warm) return;
    const under = this.under();
    if (old.room.belowFrom(this.wide, this.high) !== under) old.room.drawBelow(this.wide, this.high, under, poseOf(old.id, 1));
  }

  /** The same floor of a room that has just been built: a long dive leaves it again without a rest in it. */
  private async floorOf(room: Living) {
    if (!room.warm || room.id === this.stack.at(-1)!.id) return;
    await room.prepareBelow(this.wide, this.high, this.under(), poseOf(room.id, 1));
  }

  /** The row a room's floor picture begins at, under its bottom view. */
  private under(): number {
    return Math.round(-LAP * this.px) + this.high;
  }

  /** Go on building while the world is covered and not drawn (the intro's black, Endless's last screen). Its music stops, unless it is still `heard` (the card catalog). */
  unseen(heard = false) {
    if (!heard) this.opts.stage?.follow(null);
    if (this.goes === 'moving') this.goes = 'still'; // as last drawn, it may have been in the middle of a fall
    this.tend();
    this.setPace();
  }

  /** Build the next room that is missing, one at a time, and let go of what is over the limit. */
  private tend() {
    // the stills a fall could pass through, on their way before it starts
    const here = Math.max(0, Math.floor(this.at));
    for (let i = here; i <= Math.min(here + Math.max(STILLS_AHEAD, this.reach), this.stack.length - 1); i++) this.place(i);
    if (this.stills || this.busy || !this.wide) return;
    const want = this.wanted();
    this.takenAway();
    for (const p of this.places.values()) if (p.live?.failed) this.fail(p, p.live.failed);
    if (this.stills) return;
    const slow = [...this.rooms.values()].find((r) => r.weighed && r.cost > TOO_SLOW_MS);
    if (slow) return this.giveUp(`${slow.id} takes ${Math.round(slow.cost)} ms a picture`, true);
    // nothing is built or thrown away during a reaction or a fall, not even the room it ends in: its still picture is there, and the reveal covers the wait
    if (!this.settled) return;
    const next = want.find((id) => !this.places.get(id)?.live);
    const standing = [...this.places.values()].filter((p) => p.live);
    const spare = standing.filter((p) => !want.includes(p.id)).sort((a, b) => a.live!.used - b.live!.used);
    for (let over = standing.length + (next ? 1 : 0) - this.keep; over > 0 && spare.length; over--) {
      const p = spare.shift()!;
      p.live!.close();
      p.live = undefined;
    }
    if (!next) return this.sendFor(want);
    const p = this.place(this.stack.findIndex((l) => l.id === next));
    const hooks: RoomHooks = { ...this.opts, quiet: () => this.quiet(), turn: () => (this.waitedFor ? WAITED_FOR_MS : undefined), timed: (way, spent) => this.onPicture?.(way, spent) };
    const { apart } = this.opts;
    const room = (p.live = apart && this.shownWith === 'workers' ? apart(next, this.opts.day, this.framing, hooks) : new Room(next, this.opts.day, this.framing, hooks));
    room.framed = this.view / this.high;
    this.busy = true;
    room.open(() => ({ w: this.wide, h: this.high }))
      .then(() => this.floorOf(room))
      .catch((e: unknown) => {
        if (p.live === room) this.fail(p, e instanceof Error ? e : new Error(String(e)));
      })
      .finally(() => (this.busy = false));
  }

  /** Have the files of the rooms a dive could go on to in the browser's cache: it waits for the building, not for the line too. */
  private sendFor(want: readonly LayerId[]) {
    const from = this.stack.findIndex((l) => l.id === want.at(-1)) + 1;
    const to = Math.floor(this.spot(this.opts.goal())) + this.reach;
    const id = this.stack.slice(from, to + 1).find((l) => !this.sentFor.has(l.id))?.id;
    if (!id) return;
    this.sentFor.add(id);
    this.opts.source.fetch(id).catch(() => this.sentFor.delete(id)); // the building asks again, and says what is wrong
  }

  /** Nothing plays, and what a landing sets off (the reveal opening, its badges flying to the stack) is over; or a dive waits for the next room. */
  private get settled() {
    return !this.held && (this.goes === 'waiting' || (this.goes === 'still' && performance.now() - this.movedAt >= LANDED_MS));
  }

  /** The player can do nothing but wait for a room: a dive stands still for the next, or the game is not let go yet. */
  private get waitedFor(): boolean {
    return this.goes === 'waiting' || this.opts.loading?.() === true;
  }

  /** How rooms in workers go about their building now. */
  private get pace(): Pace {
    if (this.waitedFor) return 'hurry';
    if (this.settled) return 'steady';
    if (this.held || this.at < 0) return 'hold';
    // a fall or a reaction is on the screen: only what this dive still has to come through goes on meanwhile
    const to = Math.floor(this.spot(this.opts.goal()));
    return this.stack.slice(Math.floor(this.at), to + 1).some((l) => !this.places.get(l.id)?.live?.warm) ? 'steady' : 'hold';
  }

  private setPace() {
    if (!this.opts.apart) return;
    const p = this.pace;
    for (const { live } of this.places.values()) live?.pace?.(p);
  }

  /** A moment when a long step is not seen: nobody types and nothing plays. */
  private async quiet() {
    this.worked += performance.now() - this.wentOn; // since the last one was let go: a wait in between counts too, which only makes it wait for a frame
    await this.opts.quiet();
    while (!this.settled && !this.stills) await new Promise((r) => setTimeout(r, 60));
    // (A dive that waits for this room is watched standing still, and behind the loading screen nobody plays yet: the sooner it is built the better, and nothing waits for a frame.)
    // Some steps a frame at least, more only while the frame has room: a row of short steps would hold it up as one long one does.
    if (!this.waitedFor && this.worked >= this.share && performance.now() - this.frameAt > FRAME_MS && !document.hidden) {
      const { frameAt } = this;
      await nextFrame();
      if (this.frameAt === frameAt) this.frameAt = performance.now(); // the world was not drawn: the frame is all ours
      this.worked = 0;
    }
    this.wentOn = performance.now();
  }

  /**
   * Rooms whose graphics the browser took away are built again when they are next needed: a phone does it to a page out of
   * sight, and to any page with too many. Then one room fewer stands from now on; only a machine that can't hold two gets stills.
   */
  private takenAway() {
    const gone = [...this.places.values()].filter((p) => p.live?.lost);
    if (!gone.length) return;
    const stood = [...this.places.values()].filter((p) => p.live).length;
    for (const p of gone) {
      console.warn(p.live!.failed?.message);
      p.live!.close();
      p.live = undefined;
    }
    this.lost += gone.length;
    if (document.hidden || performance.now() - away < BACK_MS) return;
    if (this.most <= FEWEST) {
      if (++this.failures >= MOST_FAILED) this.giveUp('its graphics are taken away again and again', false);
    } else this.most = Math.max(FEWEST, Math.min(this.most, stood) - 1);
  }

  /** A room could not be built: its still stays, and after a few the stills are all there is. One that broke in a worker is first tried in a frame, as are all after it. */
  private fail(p: Place, e: Error) {
    if (p.live?.lost) return this.takenAway();
    console.error(e);
    const broke = p.live !== undefined && 'apart' in p.live && p.live.failed !== undefined;
    p.live?.close();
    p.live = undefined;
    if (broke && this.shownWith === 'workers') {
      this.shownWith = 'frames';
      console.warn(`world: ${p.id} broke in its worker: rooms are built in frames from here on`);
      return;
    }
    if (++this.failures >= MOST_FAILED) this.giveUp(e.message, false);
  }

  private giveUp(why: string, slow: boolean) {
    this.heardIn = undefined; // no room is coming back
    if (this.stills) return;
    this.shownWith = 'stills';
    this.why = why;
    for (const p of this.places.values()) {
      p.live?.close();
      p.live = undefined;
    }
    this.opts.onGiveUp(why, slow);
  }

  /** Have the rooms from one depth to another standing and warm (the debug viewer and the recorder). */
  async have(from: number, to: number): Promise<void> {
    const a = layerIndexAt(from, this.opts.mode);
    this.pinned = this.stack.slice(a, layerIndexAt(to, this.opts.mode) + 1).map((l) => l.id);
    while (!this.stills && !this.pinned.every((id) => this.places.get(id)?.live?.warm)) await new Promise((r) => setTimeout(r, 100));
  }

  /** Where the camera belongs at this depth: linear across each layer's frames so every dive descends strongly right onto the floor. */
  private spot(depth: number): number {
    const { stack } = this;
    const i = layerIndexAt(Math.max(0, depth), this.opts.mode);
    const from = stack[i]!.from;
    const next = stack[i + 1]?.from;
    if (next === undefined) return i + 0.5 * (1 - Math.exp(-(depth - from) / this.easeOver(i)));
    const last = next - 1 - from;
    if (depth <= next - 1) return i + (last > 0 ? (0.5 * (depth - from)) / last : 0);
    return i + 0.5 + 0.5 * (depth - (next - 1));
  }

  /** Frames over which the lens eases past the start of the final open-ended layer. */
  private easeOver(i: number): number {
    if (this.opts.mode === 'daily') return EASE_FRAMES;
    const next = this.stack[i + 1]?.from ?? rulesFor(this.opts.mode).singularityDepth;
    return next === null ? EASE_FRAMES : (next - this.stack[i]!.from) * EASE_SHARE;
  }

  /** `spot` the other way round. Through a change of rooms the next layer's first frame is reached half way: from there its room is the one in view. */
  private depthAt(at: number): number {
    const { stack } = this;
    const i = Math.min(Math.floor(at), stack.length - 1);
    const from = stack[i]!.from;
    const next = stack[i + 1]?.from;
    const l = at - i;
    if (next === undefined) return from + (l <= 0 ? 0 : -this.easeOver(i) * Math.log(1 - Math.min(0.999, l * 2)));
    if (l > 0.5) return next - 1 + Math.min(1, (l - 0.5) / 0.25);
    const last = next - 1 - from;
    return last > 0 ? from + Math.min(last, l * 2 * last) : from;
  }

  get arrived(): boolean {
    if (this.falling || this.at < 0) return false;
    const r = this.place(Math.floor(this.at)).room;
    return !r || r.shows(this.restTop, this.restPose);
  }
  /** The row and camera pose the picture belongs at while the camera stands. */
  private restTop = 0;
  private restPose: Nudge = STILL;

  plan(to: number, least: number): Passage;
  plan(to: number, least: number, patient: boolean): Passage | undefined;
  plan(goal: number, least: number, patient = false): Passage | undefined {
    const { stack } = this;
    const a = this.at < 0 ? this.spot(0) : this.at;
    let to = goal;
    if (patient && !this.stills && !this.held && this.style === 'own') {
      // as far as the ways down can play: the dive rests in the last room that has none to the next, which is built meanwhile
      const here = Math.floor(a);
      const stop = stack.findIndex((_, i) => i >= here && i < Math.floor(this.spot(goal)) && !this.place(i + 1).room?.warm);
      if (stop === here) return undefined;
      if (stop > here) to = stack[stop]!.from;
    }
    const end = this.spot(to);
    enforce(end >= a - 1e-6, `world: a dive goes down, not from ${a} to ${end}`);
    // the way in order: a stretch through each room, and between two of them the change, by its own way down where it can play
    const own = new Map<number, Crossing>();
    const legs: Leg[] = [];
    for (let i = Math.floor(a); i <= Math.floor(end); i++) {
      const top = Math.max(a, i);
      const mid = Math.min(end, i + 0.5);
      if (mid > top) legs.push({ from: top, to: mid, rows: (mid - top) * 2 * zoneOf(stack[i]!.id), out: undefined, way: undefined, down: top === i && this.place(i).room !== undefined });
      const from = Math.max(a, i + 0.5);
      const upTo = Math.min(end, i + 1);
      if (upTo <= from) continue;
      const way = this.oneOff(i);
      if (way) own.set(i, way);
      legs.push({ from, to: upTo, rows: way ? 0 : ((upTo - from) * 2 * REACH) / BLEND_PACE, out: i, way, down: false });
    }
    const secs = pace(legs);
    const sum = secs.reduce((n, s) => n + s, 0);
    // usual falls too short for their answer take longer; a way down has its own time, and the rooms beside it theirs
    const T = Math.max(sum + (SET_OFF + SETTLE) / 2, own.size ? 0 : least / 1000);
    // the share of the way covered after `t` seconds: gathering speed, steady, coming to rest
    const top = 1 / (T - (SET_OFF + SETTLE) / 2);
    const done = (t: number) => (t < SET_OFF ? (top * t * t) / (2 * SET_OFF) : t > T - SETTLE ? 1 - (top * (T - t) ** 2) / (2 * SETTLE) : top * (t - SET_OFF / 2));
    const at = (p: number): number => {
      if (p >= 1 || sum === 0) return end;
      let left = done(clamp01(p) * T) * sum;
      for (const [k, l] of legs.entries()) {
        const share = left / secs[k]!;
        if (share <= 1) return l.from + (l.to - l.from) * (l.down ? softstep(share) : share);
        left -= secs[k]!;
      }
      return end;
    };
    /** When the camera gets to a place, in ms. */
    const when = (place: number): number => {
      let a = 0;
      let b = 1;
      for (let k = 0; k < 24; k++) {
        const m = (a + b) / 2;
        if (at(m) < place) a = m;
        else b = m;
      }
      return a * T * 1000;
    };
    const crossings = legs.flatMap(({ out, way }) => (out === undefined ? [] : [{ into: stack[out + 1]!.id, id: way?.id, begins: when(out + 0.5), mid: when(out + 0.75), ends: when(out + 1) }]));
    const route: Route = { ms: T * 1000, to, end, crossings, own, at, depth: (p) => (p >= 1 ? to : Math.min(to, this.depthAt(at(p)))) };
    this.route = route;
    const into = crossings.find((c) => this.places.get(c.into)?.room?.stage);
    if (into) {
      const key = this.places.get(into.into)!.room!.stage!.key;
      if (key) this.opts.stage?.cue(Math.max(0, into.ends / 1000 - TUNE_AHEAD), key);
      else this.opts.stage?.cue(into.ends / 1000); // the drop falls as the room arrives
    }
    return route;
  }

  draw(ctx: CanvasRenderingContext2D, f: { W: number; H: number; depth: number; dt: number; frozen: boolean; reduced: boolean; mode: StackMode; react?: RoomReaction | undefined; dive?: { way: Passage; p: number } | undefined; busy?: boolean; waiting?: boolean; covered?: boolean; shift?: number }): boolean {
    if (f.mode !== this.opts.mode) return false;
    this.frameAt = performance.now();
    this.worked = 0;
    const pic = pictureFor(f.W, f.H, Math.max(this.framing === 'phone' && this.wide === f.W ? this.high : 0, this.opts.shown?.(f.W) ?? 0));
    if (pic.framing !== this.framing) {
      this.clear();
      this.framing = pic.framing;
    }
    ctx.fillStyle = PHONE_DARK;
    ctx.fillRect(0, 0, f.W, f.H);
    this.act(f.reduced ? undefined : f.react);
    this.sliding = (f.shift ?? 0) !== this.shift;
    this.shift = f.shift ?? 0;
    this.paint(ctx, f, pic);
    this.wentOn = performance.now(); // the picture's own time is not building's
    this.share = buildingShare(this.wentOn - this.frameAt);
    this.goes = f.waiting === true && !this.falling ? 'waiting' : this.falling || f.busy === true || this.shift !== 0 || this.woken !== undefined ? 'moving' : 'still';
    for (const room of this.rooms.values()) room.sounds(room === this.facing && this.goes === 'still' && !f.frozen, f.reduced);
    if (this.goes !== 'still') this.movedAt = performance.now();
    this.hearStage(f);
    this.prepare(f.W, f.H);
    this.tend();
    this.setPace();
    return true;
  }

  /** Seconds left of the stage being let out after an arrival, and how far it is now. */
  private bloom = 0;
  private open = 0;
  private near = 0;
  private pointedAtStage = false;
  private rested = 0;
  private stageX = 0.8;
  /** The player's own room, while music comes from it. */
  private heardIn: { id: LayerId; key: string | undefined } | undefined;

  /**
   * The Audio Driver's music, from where its stage is (owner, 2026-12-26: "so it comes and goes directionally in the player's head phones
   * as the layers pass and transitions happen"). It comes up from below while the camera nears its room and goes away overhead. On
   * arrival it is let out for a while, then stands back behind the prompt; pointing at the stage lets it out again.
   * A critter's tune comes and goes the same way, but is held back only while the player types or an answer is shown (owner, 2026-12-27).
   */
  private hearStage(f: { dt: number; covered?: boolean; frozen: boolean }) {
    const { stage } = this.opts;
    if (!stage) return;
    const i = this.stack.findIndex((l) => this.places.get(l.id)?.room?.stage);
    const standsIn = this.stack[Math.max(0, Math.floor(this.at))]!.id;
    if (i < 0 && this.heardIn?.id === standsIn && this.at >= 0) {
      // its room is being built again (the phone was turned, its graphics were taken away): the music goes on unheard, to be joined where it is
      stage.follow({ x: this.stageX * 2 - 1, up: 0, near: UNHEARD, open: this.open }, this.heardIn.key);
      return;
    }
    this.heardIn = undefined;
    if (i < 0 || this.at < 0) {
      stage.follow(null);
      return;
    }
    const at = this.places.get(this.stack[i]!.id)!.room!.stage!;
    const { key } = at;
    if (key && !(this.opts.playing?.() ?? true)) {
      stage.follow({ x: this.stageX * 2 - 1, up: 0, near: 0, open: this.open }, key); // it dies away
      return;
    }
    if (this.stack[i]!.id === standsIn) this.heardIn = { id: standsIn, key };
    const d = this.at - i;
    const falling = this.falling;
    // a dive hears it a whole room ahead and behind; a player at rest only in its own room, where it can be seen
    const reach = d < 0 ? softstep((d + 1.1) / 1.1) : 1 - softstep((d - 0.5) / 0.9);
    const here = d >= 0 && d <= 0.5;
    if (falling || here) this.near = reach;
    else this.near = this.near < 0.01 ? 0 : this.near * Math.exp(-f.dt * 2.5); // a fall ended in the next room: the last of it dies away
    this.rested = falling ? 0 : this.rested + f.dt;
    if (falling) this.bloom = BLOOM_S;
    else if (here && !f.covered) this.bloom = Math.max(0, this.bloom - f.dt);
    // under the reveal it steps back, but not before the drop it landed on has been heard
    const under = LANDED_OPEN * (1 - softstep((this.rested - 1.5) / 2.5));
    const want = falling ? 1 : f.covered ? under : this.pointedAtStage ? 1 : clamp01(this.bloom / BLOOM_FADE_S);
    const held = !falling && (f.covered || (this.opts.typing?.() ?? false));
    if (key) this.open += ((held ? 0 : 1) - this.open) * (1 - Math.exp(-f.dt * (held ? 5 : 2)));
    else this.open += (want - this.open) * (1 - Math.exp(-f.dt * 5));
    this.stageX += (at.x - this.stageX) * (1 - Math.exp(-f.dt * 4));
    const up = d < 0 ? -clamp01(-d / 0.5) : d <= 0.5 ? (0.5 - at.y) * 0.4 : clamp01((d - 0.5) / 0.4);
    stage.follow({ x: this.stageX * 2 - 1, up, near: this.near, open: this.open }, key);
  }

  /** Tell the rooms which reaction to act out: a leak where the camera stands, a flip also in the room it is falling to, which is found turned over. */
  private act(react: RoomReaction | undefined) {
    const here = Math.max(0, Math.floor(this.at));
    let ahead = false; // one room a frame
    for (const [id, room] of this.rooms) {
      const i = this.stack.findIndex((l) => l.id === id);
      const on = react;
      const was = room.want;
      room.through = on !== undefined && THROUGH_FREEZE.has(on);
      const now = on === undefined ? undefined : STAYS.has(on) ? (i === here && (!this.falling || was[on]) ? on : undefined) : i === here || (this.falling && i > here) ? on : undefined;
      const before = (Object.keys(was) as (keyof RoomWant)[]).find((k) => k !== 'done');
      // the room below is about to double all its props: they are made while the cursor has not set off
      if (react === 'race' && !this.falling && i > here && i <= Math.floor(this.spot(this.opts.goal())) && !ahead) ahead = room.ahead();
      if (before !== now) room.want = now ? { [now]: true, done: !STAYS.has(now) && (this.falling || i !== here) } : {};
    }
  }

  acts(what: RoomReaction | undefined): boolean {
    const id = this.at < 0 ? undefined : this.stack[Math.floor(this.at)]!.id;
    return what !== undefined && id !== undefined && this.places.get(id)?.room !== undefined;
  }

  hole(): HoleSpot | undefined {
    if (this.at < 0 || this.at % 1 > 0.5) return undefined;
    const p = this.place(Math.floor(this.at));
    const { x, y } = this.origin;
    const own = p.room?.hole;
    if (own) return { x: x + own.x * this.wide, y: y + own.y * this.high + p.room!.picTop - this.topShown, r: own.r * this.high, by: 'room' };
    const at = STILL_HOLE[p.id]?.[this.framing];
    const high = this.framing === 'phone' ? this.wide * STILL_TALL : this.high; // its approved view as drawn, in the middle of ours
    return at && { x: x + at.x * this.wide, y: y + (this.view - high) / 2 + at.y * high - this.topShown, r: at.r * high, by: 'still' };
  }

  wake(w: HoleWake | undefined) {
    this.woken = w;
    for (const [id, room] of this.rooms) room.wake = STILL_HOLE[id] && w;
  }

  /** The room in view, while nothing is falling. */
  private get facing(): Living | undefined {
    return this.at < 0 || this.at % 1 > 0.5 ? undefined : this.places.get(this.stack[Math.floor(this.at)]!.id)?.room;
  }

  seen(): BackdropHit[] {
    const room = this.facing;
    return (room?.seen ?? []).map((s) => ({ key: s.key, nth: s.nth, layer: room!.id, x: s.x + this.origin.x, y: s.y + this.origin.y, w: s.w, h: s.h }));
  }

  point(at: BackdropHit | undefined, logged: boolean) {
    this.pointedAtStage = at?.key === STAGE_KEY;
    for (const [id, room] of this.rooms) room.point(at?.layer === id ? { key: at.key, nth: at.nth, logged } : undefined);
  }

  get cheering(): boolean {
    return this.facing?.cheering ?? false;
  }

  cheer(at: BackdropHit, what: Cheer, rarity: Rarity, done?: () => void) {
    const room = this.rooms.get(at.layer);
    if (room) room.cheer(at.key, what, rarity, done, at.nth);
    else done?.();
  }

  /** The world, over the whole canvas. */
  private paint(ctx: CanvasRenderingContext2D, f: { W: number; H: number; depth: number; dt: number; frozen: boolean; reduced: boolean; dive?: { way: Passage; p: number } | undefined }, pic: Picture) {
    const { stack } = this;
    const t0 = performance.now();
    const { route } = this;
    const riding = route !== undefined && f.dive?.way === route;
    // a planned dive that has landed: exactly there, in the frame the cursor lands
    if (route && !riding) {
      if (this.at >= 0 && this.spot(f.depth) === route.end) this.at = route.end;
      this.route = undefined;
    }
    // under reduced motion the camera cuts to where the cursor is going
    const arriving = [...this.places.values()].find((p) => p.sketch);
    arriving?.sketch!.fit(pic, f.W, f.H, cornerOf(pic, f.W, f.H, leanOf(arriving.id)), this.stills);
    if (arriving?.sketch!.finished || arriving?.sketch!.broken) this.sketched(arriving!.id, undefined); // the living room from here on
    const spot = this.spot(f.reduced ? this.opts.goal() : f.depth);
    const want = riding ? route.end : this.atTop ? Math.floor(spot) : spot;
    if (this.at < 0) this.at = want;
    if (riding) this.at = route.at(f.dive!.p);
    const here = Math.floor(this.at);

    // the camera follows, quicker the further it has to go, so one layer is a clear step and three are a fall
    const gap = want - this.at;
    this.falling = gap !== 0;
    this.fell = gap === 0 ? 0 : this.fell + f.dt;
    const crossing = f.reduced ? undefined : riding ? route.own.get(here) : this.crossingFor(here);
    this.entering = crossing !== undefined && gap !== 0;
    if (f.reduced) this.at = want;
    else if (gap !== 0 && !riding) {
      // (also while a reaction holds the world still: a fall that stopped would leave two rooms half dissolved)
      // in picture rows, so a fall keeps one speed through rooms and between them
      const rows = Math.abs(this.rows(want) - this.rows(this.at));
      const local = this.at % 1;
      const perLayer = 2 * (local < 0.5 ? zoneOf(stack[here]!.id) : REACH);
      const rate = local >= 0.5 && crossing ? 0.5 / crossing.seconds : ((FALL.least + rows * FALL.more) / perLayer) * (local >= 0.5 ? BLEND_PACE : 1);
      const most = rate * f.dt * Math.max(0.05, softstep(this.fell / GATHER));
      const step = gap * (1 - Math.exp(-f.dt * 10));
      let to = this.at + Math.max(-most, Math.min(most, step));
      // out of the room each stretch has a pace of its own: a quick one doesn't carry over into the first frame of a slow one
      const edge = here + 0.5;
      if (crossing && this.at < edge && to > edge) to = edge + 1e-4;
      this.at = Math.abs(want - to) < 0.0008 ? want : to;
    }

    const i = Math.floor(this.at);
    const local = this.at - i;
    const { w, h, view } = pic;
    this.wide = w;
    this.high = h;
    this.view = view;
    const px = (this.px = view / PIC_H);
    for (const room of this.rooms.values()) room.framed = view / h;
    const lean = (k: number) => leanOf(stack[k]?.id ?? stack[i]!.id);
    const { x, y } = cornerOf(pic, f.W, f.H, lean(i) + (lean(i + 1) - lean(i)) * softstep(local * 2 - 1));
    this.origin = { x, y };
    const now = performance.now();
    const old = this.place(i);
    const t = clamp01(local * 2 - 1); // through the crossing
    const main = t > 0.5 ? i + 1 : i;
    if (main !== this.shown) {
      this.shown = main;
      if (main !== i || t === 0) this.place(main).room?.enter();
    }
    if (!old.room) old.taken = 0;
    else if (t <= 0) old.taken = f.reduced ? 1 : Math.min(1, old.taken + f.dt / TAKE_OVER);
    if (t <= 0) {
      const q = clamp01(local * 2) * softstep(old.taken);
      const top = -Math.round(this.shift);
      const pose = poseOf(old.id, q);
      this.restTop = top;
      this.restPose = pose;
      if (old.room) old.room.waited = this.goes === 'waiting';
      old.room?.draw(w, h, pose, top, now, f.frozen, gap !== 0 || old.taken < 1 || this.sliding || this.woken !== undefined);
      // the living picture is a moment behind the lens: at rest it is exactly there
      this.topShown = gap === 0 && !this.sliding && old.room ? old.room.picTop : top;
      old.paint(ctx, x, y, this.topShown, pic);
    } else {
      const next = this.place(i + 1);
      const own = crossing && next.room?.warm ? { crossing, room: next.room } : undefined;
      const bottom = poseOf(old.id, 1);
      const under = this.under();
      if (old.room && old.room.belowFrom(w, h) !== under) old.room.drawBelow(w, h, under, bottom);
      if (own) {
        const { room } = own;
        room.way = own.crossing.pose(t).way;
        if (this.crossed !== i) room.gone = 0;
        this.crossed = i;
        room.draw(w, h, STILL, 0, now, f.frozen, true);
        room.way = undefined;
        // (a room that stood only now stays where its still was seen from)
        const last = poseOf(old.id, softstep(old.taken));
        if (old.room && (!old.room.shows(0, last) || old.room.pic.width !== w || old.room.pic.height !== h)) old.room.draw(w, h, last, 0, now, false, true);
        // the old room rests on the one below: its floor ends where that one's top begins (in the picture as last drawn)
        const gone = Math.round((room.gone * h) / PIC_H);
        if (room.gone > 0) ctx.drawImage(room.pic, x, y);
        if (gone < h) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(x, y - gone, w, h);
          ctx.clip();
          old.paint(ctx, x, y - gone, 0, pic);
          ctx.restore();
        }
      } else {
        const rise = Math.round(REACH * (1 - t) * px);
        next.room?.draw(w, h, STILL, -rise, now, f.frozen, true);
        this.blend(ctx, old, Math.round(REACH * t * px), next, -rise, t, x, y, f.W, f.H, pic);
      }
    }
    if (t <= 0) this.crossed = undefined;
    this.times.push(performance.now() - t0);
    if (this.times.length > 2000) this.times.shift();
  }

  /** The room a one-off on its way leads out of: the last picture of the room below belongs to it. */
  private crossed: number | undefined;

  /** Who or what is at a point of the canvas, critters before props, the last drawn first. */
  hit(sx: number, sy: number): BackdropHit | undefined {
    const l = this.at % 1;
    if (this.at < 0 || l > 0.5) return undefined; // nobody is caught mid-fall
    const p = this.places.get(this.stack[Math.floor(this.at)]!.id);
    const seen = p?.room?.seen;
    if (!seen) return undefined;
    const x = sx - this.origin.x;
    const y = sy - this.origin.y;
    const at = (critter: boolean) => seen.filter((s) => s.critter === critter && x >= s.x - 2 && x <= s.x + s.w + 2 && y >= s.y - 2 && y <= s.y + s.h + 2).at(-1);
    const s = at(true) ?? at(false);
    return s && { key: s.key, nth: s.nth, layer: p.id, x: s.x + this.origin.x, y: s.y + this.origin.y, w: s.w, h: s.h };
  }

  /** What a reaction can act on: everyone and everything in view that is not most of the picture. None while rooms change. */
  things(): Box[] {
    if (this.at < 0 || this.at % 1 > 0.5) return [];
    const seen = this.places.get(this.stack[Math.floor(this.at)]!.id)?.room?.seen ?? [];
    return seen.filter((s) => s.w * s.h < this.wide * this.high * MOST_OF).map((s) => ({ x: Math.round(s.x + this.origin.x), y: Math.round(s.y + this.origin.y), w: Math.round(s.w), h: Math.round(s.h) }));
  }

  /** Picture rows from the top of the stack to a camera place. */
  private rows(at: number): number {
    const { stack } = this;
    let sum = 0;
    for (let i = 0; i < Math.floor(at); i++) sum += zoneOf(stack[i]!.id) + REACH;
    const l = at % 1;
    return sum + (l < 0.5 ? l * 2 * zoneOf(stack[Math.floor(at)]!.id) : zoneOf(stack[Math.floor(at)]!.id) + (l * 2 - 1) * REACH);
  }

  /** The one-off out of room i for a camera that only follows the cursor (scrolling, the debug menu): into the room it is going to, the usual fall before it. A dive is planned, and plays every one. */
  private crossingFor(i: number): Crossing | undefined {
    return Math.floor(this.spot(this.opts.goal())) === i + 1 ? this.oneOff(i) : undefined;
  }

  /** The one-off from room i to the next, if it can play. */
  private oneOff(i: number): Crossing | undefined {
    if (this.style === 'fall') return undefined;
    const to = this.stack[i + 1]?.id;
    return to && this.place(i + 1).room?.warm ? crossingInto(to) : undefined;
  }

  /**
   * One room gives way to the next while both slide up past the eye. By now the old one shows only its floor and the new
   * one its ceiling, so nobody is caught half see-through. The light turns first: each room's colours drift to the
   * other's. Then the new one comes through from below along a wide, uneven front, softened between the dither's steps.
   */
  private blend(ctx: CanvasRenderingContext2D, a: Place, topA: number, b: Place, topB: number, t: number, x: number, y: number, W: number, H: number, pic: Picture) {
    const read = (c: HTMLCanvasElement, paint: (g: CanvasRenderingContext2D) => void) => {
      if (c.width !== W || c.height !== H) {
        c.width = W;
        c.height = H;
      }
      const g = c.getContext('2d', { willReadFrequently: true })!;
      paint(g);
      return g.getImageData(0, 0, W, H);
    };
    const A = read(this.mixA, (g) => a.paint(g, x, y, topA, pic));
    const B = read(this.mixB, (g) => b.paint(g, x, y, topB, pic));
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
    const turn = softstep(t / 0.7) * 0.75;
    const back = (1 - softstep((t - 0.3) / 0.7)) * 0.75;
    const ga = ma.map((v, k) => 1 + (Math.min(2.2, Math.max(0.4, mb[k]! / v)) - 1) * turn);
    const gb = mb.map((v, k) => 1 + (Math.min(2.2, Math.max(0.4, ma[k]! / v)) - 1) * back);
    const front = frontFor(W, H);
    const soft = 0.75;
    const late = 0.5; // the new room's lit things (its sign, its lamps) come once the place around them is there, never as ghosts on the old floor
    const p = softstep((t - 0.04) / 0.92) * (1 + soft + late);
    for (let r = 0, i = 0; r < H; r++) {
      for (let c = 0; c < W; c++, i++) {
        const o = i * 4;
        const lit = clamp01((Math.max(db[o]!, db[o + 1]!, db[o + 2]!) - 70) / 110);
        const k = clamp01((p - front[i]! - late * lit) / soft);
        const m = clamp01((k * k * (3 - 2 * k) * 1.42 - 0.21 - BAYER01[(r & 3) * 4 + (c & 3)]!) * 2.4 + 0.5);
        for (let q = 0; q < 3; q++) {
          const va = da[o + q]! * ga[q]!;
          da[o + q] = va + (db[o + q]! * gb[q]! - va) * m;
        }
      }
    }
    ctx.putImageData(A, 0, 0);
  }
}

/** The last front worked out: it depends on the size alone. */
let front: { w: number; h: number; at: Float32Array } = { w: 0, h: 0, at: new Float32Array(0) };
function frontFor(w: number, h: number): Float32Array {
  if (front.w !== w || front.h !== h) front = { w, h, at: uneven(w, h) };
  return front.at;
}

/** When each pixel turns, 0 to 1: the bottom first, in slow swells instead of a straight line. */
function uneven(W: number, H: number): Float32Array {
  const lattice = (x: number, y: number, seed: number) => hashSin(x * 127.1 + y * 311.7 + seed * 74.7);
  const noise = (x: number, y: number, seed: number) => {
    const X = Math.floor(x);
    const Y = Math.floor(y);
    const u = softstep(x - X);
    const v = softstep(y - Y);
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

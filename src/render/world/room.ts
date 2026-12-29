import type { Box } from '#src/math/box';
import { type ActPlayer, type Actor, Acts, coming, HEARD } from './acts';
import type { RoomReaction } from '#src/render/reaction-fx';
import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import type { Rarity } from '#src/game/catalog';
import type { HoleWake } from '#src/render/black-hole';
import type { Cheer } from '#src/render/backdrop';
import { crossingInto } from './crossings';
import { still, type Framing, type RoomSource } from './files';
import type { StageAt } from '#src/audio/stage-music';
import { inPhrase, type Turn } from '#src/audio/tracks';
import { PIC_H, PIC_W } from './picture';
import { progress } from '#src/loading/progress';

/** Rows a still picture shows above the approved view: the ceiling a fall comes in through. The rest is floor. */
export const STILL_TOP = 124;
/** All its rows: down to where a fall leaves the room (stills.mjs). */
const STILL_ROWS = STILL_TOP + 470;
/** The rooms were approved at this many pictures a second (the layers page's setting). */
const FPS = 24;
/** While the camera moves: every frame of a usual screen, or every second or third, so the steps stay even. */
const MOVING_FPS = [60, 30, 20];
/** The share of the time a room's drawing may take before it is drawn less often, and how rarely it may get. */
const SHARE = 0.4;
const LEAST_FPS = 8;
/**
 * The same while a dive stands still for a room that is being built: the machine is needed there. On a computer slowed four times the room
 * at rest then shows some 5 pictures a second in place of 8, and the wait is no longer than when rooms were built in long steps (2026-12-26).
 */
const WAITED_SHARE = 0.2;
const WAITED_LEAST_FPS = 6;
/** How much more of the machine it may take while the camera moves. */
const MOVING_SHARE = 1.8;
/** Pictures of which one long first one is no longer the middle. */
const ENOUGH_TO_JUDGE = 3;
/** Shadows are drawn again at most this often, in seconds: every other picture at rest, one in five of a fall. */
const SHADOW_EVERY = 1 / 12;
/** Moments of its loops a room is drawn at before anyone sees it, so that what takes long the first time is over. */
const WARM_AT = [0.17, 0.5, 0.83];

/** The room's own marks and moments (the workshop's props3t-fx.js), as the owner settled them (2026-12-22), each a run of its effects. */
const CHEERS: Record<Cheer, readonly (readonly [trigger: string, option: string])[]> = {
  found: [['caught', 'shutter'], ['rarity', 'pillar'], ['photo', 'card']],
  'new-layer': [['newlayer', 'blink']],
  again: [['again', 'wobble']],
  hint: [['hint', 'glint']],
};
const POINTED = { new: ['unseen', 'sheenline'], logged: ['hover', 'brackets'] } as const;

/** The camera's move within a room: metres (x, y, z), upward tilt in radians (`pitch`), and floor-bounded sink (`sink` 0..1, down toward `minEye` capped by `maxSink`). */
export interface Nudge {
  x: number;
  y: number;
  z: number;
  pitch?: number;
  sink?: number;
  minEye?: number;
  maxSink?: number;
  room?: LayerId;
}
export const STILL: Nudge = { x: 0, y: 0, z: 0 };
export const poseKey = (n: Nudge) => `${n.x.toFixed(3)}:${n.y.toFixed(3)}:${n.z.toFixed(3)}:${(n.pitch ?? 0).toFixed(4)}:${(n.sink ?? 0).toFixed(4)}`;
/** What a room's props should be acting out (props3t-react.js); `done`: it happened before anyone looked. */
export type RoomWant = { [K in RoomReaction]?: boolean } & { done?: boolean };
export interface Way { name: string; t: number }
interface Painted { canvas: HTMLCanvasElement; fx: HTMLCanvasElement | null }
/** A picture under way. `part` finishes some of it once it is ready, and says whether nothing long is left for `finish`. */
interface Begun { ready(): boolean; part(): boolean; finish(): Painted }
interface Out { k: string; px?: Box; spot?: string; asleep?: boolean; ev?: string | null }
export interface RoomWindow extends Window {
  SP_READY?: boolean;
  SP_FULL_ON?: boolean;
  SP_NUDGE?: Nudge | undefined;
  /** Picture rows the lens has slid down (three/kit.js). */
  SP_DOWN?: number;
  /** Seconds between two drawings of the shadows, when something that casts one has moved (three/kit.js). */
  SP_SHADOW_EVERY?: number;
  /** Critters drawn as flat pictures keep the one they have (props3t-critters.js). */
  SP_HOLD?: boolean;
  /** Upright shots: the share of the picture's height, from its top, the approved shot is framed in (phone.js). */
  SP_FRAMED?: number;
  /** A way down (dive/descents.js), while a dive takes it, and how many of the picture's 170 rows the old room has risen. */
  SP_DESCENT?: Way | undefined;
  SP_GONE?: number;
  /** Where the room's black hole is in the picture just drawn (Landauer, z5-3t.js): shares of its width, height, height. */
  SP_HOLE?: { x: number; y: number; r: number } | undefined;
  /** What the finale asks of it. */
  SP_WAKE?: HoleWake | undefined;
  SP_FINE?: unknown;
  SP_ERRORS?: string[];
  /** What went wrong while it was built turn after turn (files.ts): nothing more will come. */
  SP_BROKEN?: string;
  /** The Audio Driver's music (props3t/dj.js): where in its track what is heard now is, in seconds; and no strobe. */
  SP_SONG?: () => number | undefined;
  SP_CALM?: boolean;
  /** Long sums its files leave to be worked off before it is built (landauer/z5-3t.js, ways/ept.js); a room without any has none. */
  SP_AHEAD?: Iterator<unknown>[];
  /** Resolves when its next building step may run (page.js, warm). */
  SP_REST?: () => Promise<void>;
  /** How long such a step may take now, in ms (page.js, `STEP`). */
  SP_TURN?: () => number | undefined;
  SP_BUILD_ALL(): number;
  /** The kit (three/kit.js). `gather`: a few ms of putting together what stands still, to be drawn as one; whether it is done. */
  SP_T3: { gather(ms: number): boolean };
  SP_FULL: { get(): Record<string, unknown> };
  /** The day's tune, set before its page's code runs. */
  SP_MUSIC?: DayMusic | undefined;
  SP_PLAYER: {
    showDay(n: number, move?: boolean): void;
    /** Who of this room plays the day's tune. */
    musician(): string | null;
    S: { out: (Out & Actor)[]; props: Record<string, string> };
    L: { pairs: Record<string, unknown>; walk?: { who?: Record<string, { pace?: number }> } };
  };
  /** How long one round of each critter's act takes. */
  SP_SKETCH?: Record<string, { secs: number }>;
  SP_LAYERS: Record<string, {
    paintHi(t: number, w: number, o: Record<string, unknown>): Painted;
    paintPhone(t: number, w: number, h: number, o: Record<string, unknown>): Painted;
    begin(kind: 'hi' | 'phone', t: number, w: number, h: number, o: Record<string, unknown>): Begun;
    /** Have all a picture from here needs built and compiled, in short steps. */
    warm(kind: 'hi' | 'phone', t: number, w: number, h: number, o: Record<string, unknown>): Promise<unknown>;
  }>;
  /** What its props should be acting out (props3t-react.js); `done`: it happened before anyone looked. */
  P3R: { want: RoomWant; ahead(): boolean };
  P3FX: {
    active: Record<string, unknown>;
    rarity: string;
    play(layer: string, trigger: string, option: string, key: string, nth?: number): void;
    stop(layer: string): void;
    /** A sound mark comes out of `key`: a small solid thing in the room; still under reduced motion. */
    sound(layer: string, key: string, kind: string, still?: boolean): void;
    hushed(layer: string): void;
  };
  P3: { sets: Record<string, { items: Record<string, unknown> }>; boxes: Record<string, Record<string, { box: [number, number, number, number]; behind: boolean; critter: boolean; each: { nth: number; box: [number, number, number, number]; behind: boolean }[] }>> };
}

/** Somebody or something to click, in pixels of the room's picture. */
/** `nth`: which one it is, of a species with several out. */
export interface Seen { key: string; nth?: number; critter: boolean; x: number; y: number; w: number; h: number }

type Boxes = RoomWindow['P3']['boxes'][string];
/** Who stands where in a picture, `k` of its pixels to one of the room's and `top` down: each of a species with several out by itself. */
export function standing(boxes: Boxes, critters: RoomWindow['SP_PLAYER']['S']['out'], k: number, top: number): Seen[] {
  const out: Seen[] = [];
  for (const [key, b] of Object.entries(boxes)) {
    for (const { nth, box, behind } of b.each) {
      if (behind) continue;
      const [x0, y0, x1, y1] = box;
      out.push({ key, nth, critter: b.critter, x: x0 * k, y: y0 * k - top, w: (x1 - x0) * k, h: (y1 - y0) * k });
    }
  }
  for (const e of critters) {
    if ((boxes[e.k]?.each.length ?? 0) > 1) continue; // its place is one round all of them, with the empty space between
    if (e.px && e.ev !== 'leave') out.push({ key: e.k, critter: true, x: (e.px.x - e.px.w / 2) * k, y: (e.px.y - e.px.h) * k - top, w: e.px.w * k, h: e.px.h * k });
  }
  return out;
}

/**
 * How a room in a worker is built. `hurry`: the player waits for it, so nothing else counts. `steady`: beside the game, never more than a few steps on the
 * graphics chip at once. `hold`: not now, a fall or a reaction is on the screen.
 */
export type Pace = 'hurry' | 'steady' | 'hold';

/** Whom the pointer is on. */
export interface Pointed { key: string; nth?: number; logged: boolean }

/** What a picture took, in ms: handing its drawing over, waiting for the graphics chip to be done, and fetching it back. */
export interface Spent {
  draw: number;
  chip: number;
  back: number;
}

export interface RoomHooks {
  source: RoomSource;
  /** The page its code runs in, where there is one already (a worker, apart-host.ts); none: a hidden frame of its own. */
  page?: RoomWindow;
  /** `pic` has just been drawn again. */
  drawn?(): void;
  /** A picture of a room in a worker is here, on a way down or not, and what it took (debug: the pace meter). */
  timed?(way: boolean, spent: Spent): void;
  /** Another clock for its frame (debug: slow motion). */
  onWindow?(win: Window): void;
  /** Plays what its critters and props do. */
  acts?: ActPlayer;
  /** The music from the Audio Driver's stage, or a critter's tune. */
  stage?: StagePlayer;
  /** The day's tune, if it has one (src/game/music.ts). */
  music?: DayMusic | undefined;
  /** Resolves at a moment when a long step will not be felt (nobody is typing, nothing plays). */
  quiet(): Promise<void>;
  /** How long a step of building may take now, in ms; none: the page's own few (`STEP` in page.js). */
  turn?(): number | undefined;
}

/**
 * What the world asks of the sound for music that comes from one place (src/audio/stage-music.ts): the Audio Driver's stage, or `key`, the
 * critter that plays the day's tune.
 */
export interface StagePlayer {
  want(key?: string): void;
  cue(secs: number, key?: string): void;
  follow(at: StageAt | null, key?: string): void;
  now(): number | undefined;
}
/** The day's tune as each critter that could play it would, by its key; the room says who does. `who`: always this one (debug). */
export interface DayMusic {
  turns: Readonly<Record<string, readonly Turn[]>>;
  secs: Readonly<Record<string, number>>;
  who?: string | undefined;
}
/** Whose stage it is, by its key in the room. */
export const STAGE_KEY = 'audio-driver-drivers';

const middle = (ms: readonly number[]) => [...ms].sort((a, b) => a - b)[ms.length >> 1] ?? 0;

/**
 * Pictures a second, from what the last ones took (ms): as approved, fewer where a picture would take too much of the
 * machine. A fall goes at full pace until there are enough to have a middle: a room's first picture comes as the way down
 * into it begins and takes several times as long, and judged by that one alone the fall stood still for a quarter of a second.
 */
export function pictureRate(took: readonly number[], moving: boolean, waited = false): number {
  if (moving && took.length < ENOUGH_TO_JUDGE) return MOVING_FPS[0]!;
  if (waited && !moving) return Math.max(WAITED_LEAST_FPS, Math.min(FPS, (WAITED_SHARE * 1000) / Math.max(1, middle(took))));
  const can = (SHARE * 1000) / Math.max(1, middle(took));
  if (moving) return MOVING_FPS.find((r) => r <= can * MOVING_SHARE) ?? LEAST_FPS;
  return Math.max(LEAST_FPS, Math.min(FPS, can));
}

/** Pictures a second of a fall drawn in a worker: every frame of a usual screen, or every second to sixth. */
const APART_FPS = [60, 30, 20, 15, 12, 10];
/** The share of the graphics chip's time such a fall may take: the page needs the same chip for everything else on the screen. */
const CHIP_SHARE = 0.8;
/**
 * The same for a room in a worker. Nothing waits for its thread, so how long its own work takes (`took`) holds nobody up: a rule made for rooms on the
 * game's thread, `pictureRate`, showed a fall at 7 pictures a second on a page slowed three times that could draw 15 (2026-12-28). What it shares is
 * the graphics chip: `chip`, the ms the last pictures were on it. It begins no picture before the last one is there anyway.
 */
export function apartRate(chip: readonly number[]): number {
  if (chip.length < ENOUGH_TO_JUDGE) return APART_FPS[0]!;
  const can = (CHIP_SHARE * 1000) / Math.max(1, middle(chip));
  return APART_FPS.find((r) => r <= can) ?? LEAST_FPS;
}

/** How long a step of gathering what stands still may take. */
const GATHER_MS = 4;
/** How long a room works on its sums before the page has its turn again. */
const STEP_MS = 6;
/**
 * What stands still in a picture of a fall on a phone (owner, 2026-12-25): the critters drawn as flat pictures, and the
 * shadows, up to a third of its time each. Never in the finale; and on a one-off way down the shadows go on, as some of
 * its own moving parts cast them. What comes or goes gets its shadow and its picture at once all the same.
 */
export function heldIn(framing: Framing, moving: boolean, way: boolean, finale: boolean): { flat: boolean; shadowEvery: number } {
  const held = framing === 'phone' && moving && !finale;
  return { flat: held, shadowEvery: held && !way ? Infinity : SHADOW_EVERY };
}

/** Longer than this no one step of building waits for the graphics chip, and how often it looks, in ms. */
const DRAINED_MS = 1000;
const DRAIN_LOOK_MS = 2;

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Work sums off for `STEP_MS` at a time, each time when nobody would feel it. */
export async function workOff(sums: Iterator<unknown>[], quiet: () => Promise<void>, stopped: () => boolean): Promise<void> {
  for (await quiet(); sums.length && !stopped(); await wait(0), await quiet()) {
    for (const until = performance.now() + STEP_MS; sums.length && performance.now() < until; ) if (sums[0]!.next().done) sums.shift();
  }
}

/**
 * How far a room has come. `new`: nothing of it is begun. `ready`: drawn at least once. `warm`: nothing it can be asked for takes long any more.
 * What has gone wrong with it is told by `failed`.
 */
export type Stands = 'new' | 'building' | 'ready' | 'warm' | 'closed';

/** The browser took a room's graphics away: it could be built again. */
export class GraphicsLost extends Error {}

/** One finished layer's room: its page in a hidden frame, asked for a picture at the scene's own pixel size. */
export class Room {
  private stands: Stands = 'new';
  failed: Error | undefined;
  /** The room as last drawn, at the size asked for, and the row of the whole tall room at its top, in its pixels. */
  readonly pic = document.createElement('canvas');
  picTop = 0;
  /** What the picture is of: the camera's pose (`poseKey`), and whether on a way down into the room, not of the room. */
  shownAs = { pose: poseKey(STILL), way: false };
  /** The floor under the bottom view, drawn once: where a fall leaves the room. */
  below: { pic: HTMLCanvasElement; top: number } | undefined;
  /** The way down being taken into this room, and the share of a picture the room above has risen on it. */
  way: Way | undefined;
  gone = 0;
  /** Where its black hole is in `pic`, if it has one (`SP_HOLE`), and what the finale asks of it. */
  hole: { x: number; y: number; r: number } | undefined;
  wake: HoleWake | undefined;
  /** Its drawing in the page's own time, in ms, smoothed. A way down is not the room: it takes longer, for a few seconds. */
  cost = 0;
  /** When it was last looked at. */
  used = performance.now();
  seen: Seen[] = [];
  /** What its props act out. */
  want: RoomWant = {};
  /** The world stands frozen but the props' own act goes on: pictures are taken, all at the one moment. */
  through = false;
  private stoodAt = 0;
  /** What the pointer is on, the moment being played, and the mark now on for the pointer. */
  private pointed: Pointed | undefined;
  private moment: { key: string; nth: number | undefined; left: (readonly [string, string])[]; done: (() => void) | undefined } | undefined;
  private marked = '';
  /** Its page, once open. */
  win: RoomWindow | undefined;
  private readonly el: HTMLIFrameElement;
  private drawnAt = -Infinity;
  /** The picture being made, and where it goes; `ms`: what beginning it took, if it says how fast the machine is. */
  private begun: { job: Begun; top: number; pose: string; way: boolean; ms?: number; w: number; h: number; hole: Room['hole']; into: HTMLCanvasElement; since: number } | undefined;
  /** Resolves when it is closed: its frame is gone then, and whatever is waited for in there never comes. */
  private over!: () => void;
  private readonly shut = new Promise<void>((r) => (this.over = r));
  private still = false;
  private readonly acts: Acts | undefined;

  constructor(readonly id: LayerId, private readonly day: number, readonly framing: Framing, private readonly hooks: RoomHooks) {
    if (HEARD.has(id)) this.acts = new Acts(hooks.acts, (key, kind) => this.win!.P3FX.sound(id, key, kind, this.still));
    const el = (this.el = document.createElement('iframe'));
    el.title = id;
    el.tabIndex = -1;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;left:0;top:0;width:640px;height:400px;border:0;opacity:0;pointer-events:none;z-index:-1';
  }

  get ready(): boolean {
    return this.stands === 'ready' || this.stands === 'warm';
  }
  get warm(): boolean {
    return this.stands === 'warm';
  }
  private get closed(): boolean {
    return this.stands === 'closed';
  }
  get lost(): boolean {
    return this.failed instanceof GraphicsLost;
  }

  /** Give its memory back, its graphics at once: a browser keeps only so many (8 on Android), and would take a standing room's for the next. */
  close() {
    this.stands = 'closed';
    for (const g of this.graphics.splice(0)) g.getExtension('WEBGL_lose_context')?.loseContext();
    this.el.remove();
    this.over();
  }

  /** Build it and draw it `w` x `h` until nothing takes long any more, or it is closed or its graphics are taken away (`lost`). Throws if it can't stand. */
  open(size: () => { w: number; h: number }): Promise<void> {
    return Promise.race([this.stand(size), this.shut]);
  }

  /** Open its hidden frame. */
  private async frame(source: RoomSource): Promise<RoomWindow> {
    this.el.src = source.page(this.id);
    await new Promise<void>((ok) => {
      this.el.addEventListener('load', () => ok(), { once: true });
      document.body.append(this.el);
    });
    enforce(this.el.contentWindow, `world: no window for ${this.id}`);
    return this.el.contentWindow as RoomWindow;
  }

  private async stand(size: () => { w: number; h: number }): Promise<void> {
    const { source } = this.hooks;
    let resting = 0;
    const quiet = async () => {
      resting++;
      try {
        await this.hooks.quiet();
      } finally {
        resting--;
      }
    };
    this.stands = 'building';
    await source.fetch(this.id);
    await quiet();
    if (this.closed) return;
    const win = (this.win = this.hooks.page ?? (await this.frame(source)));
    this.watch(win);
    this.hooks.onWindow?.(win);
    win.SP_REST = quiet;
    win.SP_TURN = () => this.hooks.turn?.();
    const { stage } = this.hooks;
    if (stage) {
      win.SP_SONG = () => this.song();
      win.SP_MUSIC = this.hooks.music;
    }
    await quiet();
    if (this.closed) return;
    progress.step(this.id, 'build', 0);
    await source.build(this.id, win);
    const until = async (what: string, ok: () => unknown) => {
      // a minute of its own: the time it is made to wait (somebody types and types) is not counted
      for (let i = 0; !ok(); i += resting ? 0 : 1) {
        if (this.closed || this.failed) return;
        if (win.SP_BROKEN) throw new Error(`world: ${what}: ${win.SP_BROKEN}`);
        if (i > 1200) throw new Error(`world: ${this.id}: ${what} took over a minute: ${win.SP_ERRORS?.join(' | ') ?? ''}`);
        await wait(50);
      }
    };
    await until('loading', () => win.SP_READY && win.SP_FINE); // its last piece has run: it runs in steps (files.ts)
    if (this.closed) return;
    if (this.failed) throw this.failed;
    await quiet();
    await source.ways(this.id, win);
    await workOff(win.SP_AHEAD ?? [], quiet, () => this.closed);
    if (this.closed) return;
    win.SP_SHADOW_EVERY = SHADOW_EVERY;
    win.SP_FULL_ON = true; // its own page stops drawing: the game asks for what it needs
    win.SP_BUILD_ALL();
    await until('its critters', () => win.SP_FINE);
    if (this.closed) return;
    if (this.failed) throw this.failed;
    win.SP_PLAYER.showDay(this.day, false);
    const now = () => win.performance.now();
    progress.step(this.id, 'build', 1);
    progress.step(this.id, 'light', 0);
    await quiet();
    const ahead = async (top: number, way?: Way) => {
      const { w, h } = size();
      this.way = way;
      let done;
      try {
        done = this.posed(h, STILL, top, () => this.layer.warm(this.kind, now() / 1000, w, h, this.opts())); // it reads the camera as it is called
      } finally {
        this.way = undefined;
      }
      await done;
    };
    await ahead(0);
    if (this.closed) return;
    if (this.failed) throw this.failed;
    // the marks have materials of their own: one of each kind now, not at the first touch
    const some = Object.entries(win.P3.boxes[this.id] ?? {}).find(([, b]) => !b.behind && !b.critter)?.[0];
    for (const [trigger, option] of some ? [CHEERS.found[1]!, POINTED.logged] : []) {
      win.P3FX.play(this.id, trigger, option, some!);
      await ahead(0);
      if (this.closed) return;
    }
    win.P3FX.stop(this.id);
    await this.unhurried(size(), STILL, 0, undefined, this.pic);
    if (this.closed) return;
    if (this.failed) throw this.failed;
    this.drawnAt = now();
    this.enter();
    this.stands = 'ready';
    progress.step(this.id, 'light', 1);
    // its floor, and the one-off into it at several moments (more lamps, so every shader once more)
    const ways = [crossingInto(this.id)].flatMap((c) => (c ? WARM_AT.map((t) => c.pose(t).way) : []));
    for (const way of [undefined, ...ways]) {
      await quiet();
      if (this.closed) return;
      await ahead(way ? 0 : size().h / 3, way);
      await quiet();
      if (this.closed) return;
      if (this.failed) throw this.failed;
      // one picture nobody sees: compiled is not yet drawn, and the first real one of a kind takes several times as long
      await this.unhurried(size(), STILL, way ? 0 : Math.round(size().h / 3), way, document.createElement('canvas'));
      if (this.closed) return;
      if (this.failed) throw this.failed;
    }
    // what has stood still in all of these pictures is drawn together from now on
    do {
      await quiet();
      if (this.closed) return;
      if (this.failed) throw this.failed;
    } while (!win.SP_T3.gather(this.hooks.turn?.() ?? GATHER_MS));
    this.stands = 'warm';
    if (this.stage) this.hooks.stage?.want(this.stage.key);
    if (this.acts) this.hooks.acts?.want([...win.SP_PLAYER.S.out.map((e) => e.k), ...Object.values(win.SP_PLAYER.S.props)]);
  }

  /**
   * Music comes from here today, and from about there in the picture (shares of its width and height): the Audio Driver's stage, or the
   * critter `key` with the day's tune. Undefined: neither.
   */
  get stage(): { x: number; y: number; key?: string } | undefined {
    const star = this.warm ? this.win!.SP_PLAYER.musician() : null;
    const key = star ?? STAGE_KEY;
    const e = this.warm ? this.win!.SP_PLAYER.S.out.find((q) => q.k === key && q.ev !== 'leave') : undefined;
    if (!e) return undefined;
    const at = this.seen.find((q) => q.key === key);
    if (at) this.stood = { ...(star ? { key: star } : {}), x: (at.x + at.w / 2) / this.pic.width, y: (at.y + at.h / 2) / this.pic.height };
    return star && !this.stood.key ? { ...this.stood, key: star } : this.stood;
  }
  /** Where it was last seen: a fall may carry it out of the picture before it is out of hearing. */
  private stood: { x: number; y: number; key?: string } = { x: 0.8, y: 0.6 };
  /** The turn of the tune that was last marked as begun. */
  private begunTurn = -1;

  /** What its critters and props do is heard and seen while the player stands in it (`live`). */
  /**
   * Where in the music the picture is: where the sound is, or for a critter's tune without one, where the page's clock is. While the
   * room is drawn at one held moment the music's is held too.
   */
  private song(): number | undefined {
    if (this.standing) return this.stoodSong;
    const win = this.win!;
    const star = win.SP_PLAYER?.musician(); // (the room's code may ask while it is still being built)
    return (this.stoodSong = this.hooks.stage?.now() ?? (star ? (win.performance.now() / 1000) % this.hooks.music!.secs[star]! : undefined));
  }
  private standing = false;
  private stoodSong: number | undefined;

  sounds(live: boolean, reduced: boolean) {
    const { win } = this;
    if (win) win.SP_CALM = reduced;
    if (!this.acts || !win || !this.warm || this.failed) return;
    this.still = reduced;
    const now = win.performance.now() / 1000;
    const { S, L } = win.SP_PLAYER;
    const round = (key: string) => {
      const secs = win.SP_SKETCH?.[key]?.secs;
      return secs === undefined ? undefined : secs / (L.walk?.who?.[key]?.pace ?? 1);
    };
    const on = (key: string) => this.seen.find((s) => s.key === key || s.key.split('@')[0] === key); // 'crit-beetle@drivers' is itself a key
    const pan = (key: string) => {
      const at = on(key);
      return at ? Math.max(-0.9, Math.min(0.9, ((at.x + at.w / 2) / this.pic.width - 0.5) * 1.8)) : 0;
    };
    // who plays the day's tune has no other sound, and a mark comes out of it as each phrase begins
    const star = win.SP_PLAYER.musician();
    const turns = star ? this.hooks.music!.turns[star]! : [];
    const song = star ? this.song() : undefined;
    const phrase = song !== undefined && inPhrase(turns, song);
    const turn = phrase ? turns.findIndex((t) => song < t.b) : -1;
    if (live && phrase && turn !== this.begunTurn && on(star!)) win.P3FX.sound(this.id, star!, 'critter', reduced);
    if (live || !phrase) this.begunTurn = turn;
    this.acts.tick(now, live, () => coming(now, S.out, Object.values(S.props), round).filter((c) => c.key !== star && on(c.key)), pan, phrase);
  }

  /**
   * A whole picture as `now` gives it, but in parts with the page's turn between them, each when nobody would feel it: drawing it
   * and finishing it are the longest steps left of building a room. It waits its turn if the room is in view and has one under way.
   */
  private async unhurried({ w, h }: { w: number; h: number }, n: Nudge, top: number, way: Way | undefined, into: HTMLCanvasElement): Promise<void> {
    const { quiet } = this.hooks;
    await quiet();
    while (this.begun && !this.closed && !this.failed) {
      if (this.begun.job.ready()) this.settle(this.begun.w, this.begun.h);
      else await wait(4);
    }
    if (this.closed || this.failed) return;
    this.way = way;
    let mine: Begun;
    try {
      mine = this.posed(h, n, top, () => this.layer.begin(this.kind, this.win!.performance.now() / 1000, w, h, this.opts()));
    } finally {
      this.way = undefined;
    }
    const b = (this.begun = { job: mine, top, pose: poseKey(n), way: way !== undefined, w, h, hole: this.win!.SP_HOLE, into, since: performance.now() });
    // whoever wants the next picture may have finished it already (settle)
    while (this.begun === b && !this.closed && !this.failed) {
      if (mine.ready()) {
        await quiet();
        if (this.begun === b && !this.closed && !this.failed && mine.part()) this.settle(w, h);
      } else await wait(4);
    }
  }

  /** Make some of what Race condition will show in here (props3t-react.js); whether there was any left to make. */
  ahead(): boolean {
    return this.warm && !this.win!.P3R.ahead();
  }

  /** Whether the picture is of the room itself from row `top` and camera pose `n`. */
  shows(top: number, n: Nudge = STILL): boolean {
    return !this.shownAs.way && this.picTop === top && this.shownAs.pose === poseKey(n);
  }

  private get kind() {
    return this.framing === 'phone' ? ('phone' as const) : ('hi' as const);
  }

  /** A browser may take the graphics away (memory, a sleeping laptop): the room is gone then, and says so. */
  private watch(win: RoomWindow) {
    const P = (win as unknown as { HTMLCanvasElement: typeof HTMLCanvasElement }).HTMLCanvasElement.prototype;
    const real = P.getContext as (this: HTMLCanvasElement, ...a: unknown[]) => unknown;
    const lost = () => {
      if (this.closed) return;
      this.failed ??= new GraphicsLost(`world: ${this.id}: the browser took its graphics away`);
      this.over(); // if it was still being built: what it waits for may never come now
    };
    const { graphics } = this;
    P.getContext = function (this: HTMLCanvasElement, ...a: unknown[]) {
      const g = real.apply(this, a);
      if (g && a[0] === 'webgl2' && !graphics.includes(g as WebGL2RenderingContext)) {
        graphics.push(g as WebGL2RenderingContext);
        this.addEventListener('webglcontextlost', lost, { once: true });
      }
      return g;
    } as typeof P.getContext;
  }

  private readonly took: number[] = [];
  /** How long the last ones were on the graphics chip, until they were seen to be there. */
  private readonly chip: number[] = [];
  /** The same for the room alone, without its way down. */
  private readonly atHome: number[] = [];
  /** What its page draws with: one for the room, and one more where a critter is drawn as a flat picture. */
  private readonly graphics: WebGL2RenderingContext[] = [];

  /** Resolves once the graphics chip has done all this room has asked of it so far, with how long that took, in ms. */
  async drained(): Promise<number> {
    const since = performance.now();
    const left = this.graphics.flatMap((g) => {
      const fence = g.isContextLost() ? null : g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (fence) g.flush();
      return fence ? [{ g, fence }] : [];
    });
    for (const { g, fence } of left) {
      while (!this.closed && !g.isContextLost() && g.getSyncParameter(fence, g.SYNC_STATUS) !== g.SIGNALED && performance.now() - since < DRAINED_MS) await wait(DRAIN_LOOK_MS);
      g.deleteSync(fence);
    }
    return performance.now() - since;
  }

  /** Someone arrives: whoever wakes up today is asleep again, and does it in sight. */
  enter() {
    if (!this.win?.SP_PLAYER) return;
    const { S, L } = this.win.SP_PLAYER;
    const t = this.win.performance.now() / 1000;
    for (const e of S.out) if (L.pairs[e.k]) Object.assign(e, { asleep: true, ev: null, restAt: null, wakeAt: t + 2.2 });
  }

  private get layer() {
    const l = this.win!.SP_LAYERS[this.id];
    enforce(l, `world: ${this.id} is not on its page: ${this.win!.SP_ERRORS?.join(' | ')}`);
    return l;
  }

  /** Run `f` with the page's camera where the picture wants it. */
  private posed<T>(h: number, n: Nudge, top: number, f: () => T): T {
    const win = this.win!;
    win.SP_NUDGE = n.x || n.y || n.z || n.pitch || n.sink ? n : undefined;
    win.SP_DOWN = (top * PIC_H) / h;
    win.SP_DESCENT = this.way;
    win.SP_FRAMED = this.framed;
    win.SP_WAKE = this.wake;
    win.SP_HOLE = undefined;
    try {
      return f();
    } finally {
      win.SP_NUDGE = undefined;
      win.SP_DOWN = 0;
      win.SP_DESCENT = undefined;
      win.SP_WAKE = undefined;
    }
  }

  /** A dive stands still in it, waiting for the next room to be built. */
  waited = false;

  /** Upright phones: the share of the picture, from its top, that holds the approved shot; under it the floor goes on. */
  framed = 1;

  private opts() {
    return { ...this.win!.SP_FULL.get(), px: 4, outline: 1 };
  }

  private take(r: Painted, w: number, h: number, into: HTMLCanvasElement) {
    if (into.width !== w || into.height !== h) {
      into.width = w;
      into.height = h;
    }
    const g = into.getContext('2d', { willReadFrequently: true })!;
    g.imageSmoothingEnabled = false;
    g.drawImage(r.canvas, 0, 0, w, h);
    if (r.fx) g.drawImage(r.fx, 0, 0, w, h);
  }

  /** A whole picture at once. */
  private now(w: number, h: number, n: Nudge, top: number, into: HTMLCanvasElement) {
    this.posed(h, n, top, () => {
      const t = this.win!.performance.now() / 1000;
      this.take(this.framing === 'phone' ? this.layer.paintPhone(t, w, h, this.opts()) : this.layer.paintHi(t, w, this.opts()), w, h, into);
    });
    if (into === this.pic) this.hole = this.win!.SP_HOLE;
    if (this.way) this.gone = this.win!.SP_GONE ?? 0;
  }

  /**
   * Keep `pic` up to date, `top` pixels down from the approved view: a picture is begun, and taken when it is there, so
   * the page never waits for the graphics chip. `now` is the frame's own time.
   */
  draw(w: number, h: number, n: Nudge, top: number, now: number, hold: boolean, moving: boolean) {
    this.used = performance.now();
    if (!this.ready || this.failed) return;
    const clock = performance.now.bind(performance);
    if (this.begun) {
      if (!this.begun.job.ready()) return;
      this.settle(w, h);
    }
    const same = this.pic.width === w && this.pic.height === h;
    // a held world still gets the picture of where the camera came to rest
    const pose = poseKey(n);
    const old = this.picTop !== top || this.shownAs.pose !== pose || this.shownAs.way !== !!this.way;
    const still = hold && this.through;
    this.standing = still;
    if (same && ((hold && !moving && !old && !still) || now - this.drawnAt < 1000 / this.rate(moving) - 1)) return;
    this.drawnAt = now;
    this.mark();
    this.win!.P3R.want = this.want;
    const held = heldIn(this.framing, moving, this.way !== undefined, this.wake !== undefined);
    this.win!.SP_HOLD = held.flat;
    this.win!.SP_SHADOW_EVERY = held.shadowEvery;
    const layer = this.layer;
    if (!still) this.stoodAt = this.win!.performance.now() / 1000;
    const t0 = clock();
    if (!same) {
      this.now(w, h, n, top, this.pic);
      this.picTop = top;
      this.shownAs = { pose, way: !!this.way };
      this.look(w, h, top);
      this.weigh(clock() - t0, this.shownAs.way);
      return;
    }
    const way = !!this.way;
    const job = this.posed(h, n, top, () => layer.begin(this.kind, this.stoodAt, w, h, this.opts()));
    this.begun = { job, top, pose, way, ms: clock() - t0, w, h, hole: this.win!.SP_HOLE, into: this.pic, since: clock() };
  }

  /** Take the picture under way if it is there, without waiting for the next frame to ask; whether one is still to come. */
  collect(w: number, h: number): boolean {
    if (this.begun?.job.ready()) this.settle(w, h);
    return this.begun !== undefined;
  }

  point(at: Pointed | undefined) {
    this.pointed = at;
  }

  get cheering(): boolean {
    return this.moment !== undefined;
  }

  cheer(key: string, what: Cheer, rarity: Rarity, done?: () => void, nth?: number) {
    if (what === 'hint' && (this.moment || this.pointed)) return; // never over something the player asked for
    this.moment?.done?.();
    this.win!.P3FX.stop(this.id);
    this.win!.P3FX.rarity = rarity;
    this.moment = { key, nth, left: [...CHEERS[what]], done };
  }

  /** Put the right mark on for the next picture: the moment's next part once the last is over, else the pointer's. */
  private mark() {
    const { P3FX, P3 } = this.win!;
    const there = (key: string) => key in (P3.sets[this.id]?.items ?? {}); // it may have left
    const m = this.moment;
    if (m) {
      this.marked = '';
      if (P3FX.active[this.id]) return;
      const next = there(m.key) ? m.left.shift() : undefined;
      if (next) return P3FX.play(this.id, next[0], next[1], m.key, m.nth);
      this.moment = undefined;
      m.done?.();
    }
    const p = this.pointed && there(this.pointed.key) ? this.pointed : undefined;
    const mark = p ? `${p.key}|${p.nth}|${p.logged}` : '';
    if (mark === this.marked) return;
    this.marked = mark;
    if (p) {
      const [trigger, option] = POINTED[p.logged ? 'logged' : 'new'];
      P3FX.play(this.id, trigger, option, p.key, p.nth);
    }
    else P3FX.stop(this.id);
  }

  /** What the last picture took that was begun and fetched later. */
  spent: Spent | undefined;

  /** Take the picture that was begun: always, or the room's next one would come out of order. */
  private settle(w: number, h: number) {
    const b = this.begun;
    if (!b) return;
    const t0 = performance.now();
    if (b.ms !== undefined) {
      this.chip.push(t0 - b.since);
      if (this.chip.length > 9) this.chip.shift();
    }
    const r = b.job.finish();
    if (b.ms !== undefined) this.spent = { draw: b.ms, chip: t0 - b.since, back: performance.now() - t0 };
    this.begun = undefined;
    if (b.into !== this.pic) return this.take(r, b.w, b.h, b.into);
    if (b.w === w && b.h === h) {
      this.take(r, w, h, this.pic);
      this.picTop = b.top;
      this.shownAs = { pose: b.pose, way: b.way };
      this.hole = b.hole;
      if (b.way) this.gone = this.win!.SP_GONE ?? 0;
      this.look(w, h, b.top);
    }
    if (b.ms !== undefined) this.weigh(b.ms + performance.now() - t0, b.way);
  }

  /** What a picture takes: the middle one of the last nine, so one long first drawing doesn't count. */
  private weigh(ms: number, way: boolean) {
    for (const list of way ? [this.took] : [this.took, this.atHome]) {
      list.push(ms);
      if (list.length > 9) list.shift();
    }
    this.cost = middle(this.atHome);
  }

  /** Enough pictures drawn since it stood to judge the machine by. */
  get weighed() {
    return this.atHome.length === 9;
  }

  private rate(moving: boolean): number {
    if (moving && this.hooks.page) return apartRate(this.chip);
    return pictureRate(this.took, moving, this.waited);
  }

  /** Who stands where in the picture just drawn. */
  private look(w: number, h: number, top: number) {
    const k = this.framing === 'phone' ? 1 : w / PIC_W;
    const out = standing(this.win!.P3.boxes[this.id] ?? {}, this.win!.SP_PLAYER.S.out, k, top);
    this.seen = out.filter((s) => s.y < h && s.x < w && s.x + s.w > 0 && s.y + s.h > 0);
    this.hooks.drawn?.();
  }

  /** From which row on there is a floor picture for a view `w` x `h`; none: undefined. */
  belowFrom(w: number, h: number): number | undefined {
    return this.below && this.below.pic.width === w && this.below.pic.height === h ? this.below.top : undefined;
  }

  /** The same floor, got ready without hurry. */
  async prepareBelow(w: number, h: number, top: number, n: Nudge): Promise<void> {
    const pic = document.createElement('canvas');
    await this.unhurried({ w, h }, n, top, undefined, pic);
    if (!this.closed && !this.failed) this.below = { pic, top };
  }

  /** Get the floor under the bottom view ready. */
  drawBelow(w: number, h: number, top: number, n: Nudge) {
    this.below ??= { pic: document.createElement('canvas'), top };
    this.below.top = top;
    this.settle(w, h);
    this.now(w, h, n, top, this.below.pic);
  }
}

/** What the world asks of a room, wherever its code runs: `Room` itself, or `ApartRoom` for one in a worker. */
export type Living = Pick<Room, Exclude<keyof Room, 'collect' | 'shownAs' | 'spent' | 'win' | 'drained'>> & {
  /** How a room in a worker is to go about its building from now on; one in a frame asks for itself (`RoomHooks.quiet`). */
  pace?(p: Pace): void;
};

/** A room's whole height as one still picture: under the living one, and in its place until it is there. */
export class StillRoom {
  private readonly img = new Image();
  private ok = false;

  constructor(readonly id: LayerId, framing: Framing) {
    this.img.onload = () => (this.ok = true);
    this.img.src = still(id, framing);
  }

  get ready() {
    return this.ok;
  }

  /** Draw it `w` wide with its approved view, `view` rows high, starting at row `y` of the canvas. The still keeps its own shape, so on another one its middle stays in the middle. */
  paint(g: CanvasRenderingContext2D, x: number, y: number, w: number, view: number) {
    if (!this.ok) return;
    const tall = (this.img.naturalHeight * w) / this.img.naturalWidth;
    const k = tall / STILL_ROWS;
    g.imageSmoothingEnabled = false;
    g.drawImage(this.img, x, Math.round(y + (view - PIC_H * k) / 2 - STILL_TOP * k), w, Math.round(tall));
  }
}

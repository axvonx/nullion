import { unreachable } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import type { Rarity } from '#src/game/catalog';
import type { RoomStep } from '#src/loading/progress';
import { progress } from '#src/loading/progress';
import type { HoleWake } from '#src/render/black-hole';
import type { Cheer } from '#src/render/backdrop';
import type { Framing } from './files';
import { GraphicsLost, poseKey, STILL, type DayMusic, type Living, type Nudge, type Pace, type Pointed, type RoomHooks, type RoomWant, type Seen, type Spent, type Stands, type Way } from './room';

/**
 * A room whose code runs in a worker, so that nothing it does can hold the game up: neither its building nor its drawing. The worker
 * runs the very `Room` a frame would (apart-host.ts); this is its face on the game's side. What the world asks of it goes over as
 * messages, and every picture comes back with all that belongs to it.
 */

interface Size { w: number; h: number }
/** What the world wants to see: as `Room.draw` is asked, with what the world has set on the room by then. */
export interface Look extends Size {
  n: Nudge;
  top: number;
  now: number;
  hold: boolean;
  moving: boolean;
  way: Way | undefined;
  wake: HoleWake | undefined;
  want: RoomWant;
  through: boolean;
  waited: boolean;
  framed: number;
  song: number | undefined;
}
/** What the game says to the room. */
export type Ask =
  | { do: 'open'; id: LayerId; day: number; framing: Framing; framed: number; base: string; heard: boolean; staged: boolean; music: DayMusic | undefined; size: Size; pace: Pace }
  | { do: 'pace'; pace: Pace }
  | { do: 'size'; size: Size }
  | { do: 'look'; look: Look }
  | { do: 'sounds'; live: boolean; reduced: boolean }
  | { do: 'point'; at: Pointed | undefined }
  | { do: 'cheer'; n: number; key: string; nth: number | undefined; what: Cheer; rarity: Rarity }
  | { do: 'below'; n?: number; size: Size; top: number; pose: Nudge }
  | { do: 'enter' }
  | { do: 'ahead' }
  | { do: 'close' };
/** A picture on its way over, and what is true of it. */
export interface Shown {
  pic: ImageBitmap;
  top: number;
  /** The camera's, as `poseKey` writes it. */
  pose: string;
  way: boolean;
  gone: number;
  hole: { x: number; y: number; r: number } | undefined;
  seen: Seen[];
  spent: Spent | undefined;
}
/** What the room answers. */
export type Tell =
  | { is: 'shown'; shown: Shown }
  | { is: 'looked'; cost: number; weighed: boolean }
  | { is: 'ready' | 'warm' }
  | { is: 'stage'; at: { x: number; y: number; key?: string } | undefined }
  | { is: 'below'; n: number | undefined; pic: ImageBitmap | undefined; top: number }
  | { is: 'cheered'; n: number }
  | { is: 'opened' }
  | { is: 'failed'; why: string; lost: boolean }
  | { is: 'step'; step: RoomStep; share: 0 | 1 }
  | { is: 'acts'; what: 'want'; keys: readonly string[] }
  | { is: 'acts'; what: 'play'; key: string; at: { wait: number; from: number; len: number; pan: number } }
  | { is: 'acts'; what: 'level'; gain: number }
  | { is: 'acts'; what: 'hush' }
  | { is: 'stage-wanted'; key: string | undefined };

/** The worker, as far as this needs one. */
export interface Line {
  postMessage(m: Ask): void;
  terminate(): void;
  onmessage: ((e: MessageEvent<Tell>) => void) | null;
  onerror: ((e: ErrorEvent) => void) | null;
}

/** How long a closed room has to give its graphics back before its worker is ended regardless, in ms. */
const LAST_WORDS_MS = 3000;

/** Put a picture that came over into a canvas of ours. */
function keep(into: HTMLCanvasElement, pic: ImageBitmap) {
  if (into.width !== pic.width || into.height !== pic.height) {
    into.width = pic.width;
    into.height = pic.height;
  }
  const g = into.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingEnabled = false;
  g.drawImage(pic, 0, 0);
  pic.close();
}

export class ApartRoom implements Living {
  /** Where it stands (Dive.health). */
  readonly apart = true;
  private stands: Stands = 'new';
  failed: Error | undefined;
  readonly pic = document.createElement('canvas');
  picTop = 0;
  below: { pic: HTMLCanvasElement; top: number } | undefined;
  way: Way | undefined;
  gone = 0;
  hole: { x: number; y: number; r: number } | undefined;
  wake: HoleWake | undefined;
  cost = 0;
  weighed = false;
  used = performance.now();
  seen: Seen[] = [];
  want: RoomWant = {};
  through = false;
  waited = false;
  framed = 1;
  stage: { x: number; y: number; key?: string } | undefined;
  private shownAs = { pose: poseKey(STILL), way: false };
  /** Resolves when it is closed, or its worker is beyond answering. */
  private over!: () => void;
  private readonly shut = new Promise<void>((r) => (this.over = r));
  private opened: { ok(): void; no(e: Error): void } | undefined;
  /** The worker has not yet begun on the last view it was asked for; the newest one since waits here, and older ones are forgotten. */
  private asked = false;
  private paced: Pace = 'steady';
  private next: Look | undefined;
  private pointed: Pointed | undefined;
  /** As it was last told to sound. */
  private heard = { live: false, reduced: false };
  /** What to do when a moment is over, by its number. */
  private readonly moments = new Map<number, (() => void) | undefined>();
  private floors = new Map<number, () => void>();
  private floorAsked = '';
  private count = 0;
  private size: Size = { w: 0, h: 0 };

  constructor(readonly id: LayerId, private readonly day: number, readonly framing: Framing, private readonly hooks: RoomHooks, private readonly line: Line) {
    line.onmessage = (e) => this.hear(e.data);
    line.onerror = (e) => this.fail(`its worker broke: ${e.message}`, false);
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

  async open(size: () => Size): Promise<void> {
    await Promise.race([this.hooks.source.fetch(this.id), this.shut]); // into the browser's cache, and the loading screen hears of it
    if (this.closed) return;
    this.size = size();
    const done = new Promise<void>((ok, no) => (this.opened = { ok, no }));
    this.stands = 'building';
    this.say({ do: 'open', id: this.id, day: this.day, framing: this.framing, framed: this.framed, base: document.baseURI, heard: this.hooks.acts !== undefined, staged: this.hooks.stage !== undefined, music: this.hooks.music, size: this.size, pace: this.paced });
    // the shape of the picture may change while it is built
    const watch = setInterval(() => {
      const { w, h } = size();
      if (w !== this.size.w || h !== this.size.h) this.say({ do: 'size', size: (this.size = { w, h }) });
    }, 200);
    try {
      await Promise.race([done, this.shut]);
    } finally {
      clearInterval(watch);
    }
  }

  close() {
    if (this.closed) return;
    this.say({ do: 'close' });
    this.stands = 'closed';
    this.over();
    for (const go of this.floors.values()) go();
    setTimeout(() => this.line.terminate(), LAST_WORDS_MS);
  }

  private say(m: Ask) {
    if (!this.closed) this.line.postMessage(m);
  }

  private fail(why: string, lost: boolean) {
    if (this.closed || this.failed) return;
    this.failed = lost ? new GraphicsLost(why) : new Error(why);
    this.opened?.no(this.failed);
    for (const go of this.floors.values()) go();
  }

  private hear(m: Tell) {
    if (this.closed) {
      if (m.is === 'shown') m.shown.pic.close();
      return;
    }
    const { acts, stage } = this.hooks;
    switch (m.is) {
      case 'shown': {
        const { pic, top, pose, way, gone, hole, seen, spent } = m.shown;
        keep(this.pic, pic);
        this.picTop = top;
        this.shownAs = { pose, way };
        this.hole = hole;
        this.seen = seen;
        if (way) this.gone = gone;
        if (spent) this.hooks.timed?.(way, spent);
        return;
      }
      case 'looked':
        this.cost = m.cost;
        this.weighed = m.weighed;
        this.asked = false;
        if (this.next) this.look(this.next);
        return;
      case 'ready':
        this.stands = 'ready';
        return;
      case 'warm':
        this.stands = 'warm';
        return;
      case 'stage':
        this.stage = m.at;
        return;
      case 'below': {
        this.floorAsked = '';
        if (m.pic) {
          this.below ??= { pic: document.createElement('canvas'), top: m.top };
          this.below.top = m.top;
          keep(this.below.pic, m.pic);
        }
        if (m.n === undefined) return;
        this.floors.get(m.n)?.();
        this.floors.delete(m.n);
        return;
      }
      case 'cheered': {
        const done = this.moments.get(m.n);
        this.moments.delete(m.n);
        return done?.();
      }
      case 'opened':
        return this.opened?.ok();
      case 'failed':
        return this.fail(m.why, m.lost);
      case 'step':
        return progress.step(this.id, m.step, m.share);
      case 'stage-wanted':
        return stage?.want(m.key);
      case 'acts':
        if (m.what === 'want') acts?.want(m.keys);
        else if (m.what === 'play') acts?.play(m.key, m.at);
        else if (m.what === 'level') acts?.level(m.gain);
        else acts?.hush();
        return;
      default:
        return unreachable(m, 'world: what a room tells');
    }
  }

  pace(p: Pace) {
    if (p === this.paced) return;
    this.paced = p;
    if (this.stands !== 'new') this.say({ do: 'pace', pace: p }); // else it opens with it
  }

  private look(look: Look) {
    this.next = undefined;
    this.asked = true;
    this.say({ do: 'look', look });
  }

  draw(w: number, h: number, n: Nudge, top: number, now: number, hold: boolean, moving: boolean) {
    this.used = performance.now();
    if (!this.ready || this.failed) return;
    const { way, wake, want, through, waited, framed } = this;
    const look: Look = { w, h, n, top, now, hold, moving, way, wake, want, through, waited, framed, song: this.hooks.stage?.now() };
    if (this.asked) this.next = look;
    else this.look(look);
  }

  shows(top: number, n: Nudge = STILL): boolean {
    return !this.shownAs.way && this.picTop === top && this.shownAs.pose === poseKey(n);
  }

  belowFrom(w: number, h: number): number | undefined {
    return this.below && this.below.pic.width === w && this.below.pic.height === h ? this.below.top : undefined;
  }

  /** Unlike a room in a frame it can't be had at once: until it is here, the still picture's floor is shown. */
  drawBelow(w: number, h: number, top: number, n: Nudge) {
    const key = `${w}x${h}@${top}`;
    if (this.floorAsked === key || !this.ready || this.failed) return;
    this.floorAsked = key;
    this.say({ do: 'below', size: { w, h }, top, pose: n });
  }

  async prepareBelow(w: number, h: number, top: number, n: Nudge): Promise<void> {
    if (this.closed || this.failed) return;
    const k = ++this.count;
    await new Promise<void>((done) => {
      this.floors.set(k, done);
      this.say({ do: 'below', n: k, size: { w, h }, top, pose: n });
    });
  }

  sounds(live: boolean, reduced: boolean) {
    // while it is stood in the room follows its critters frame by frame; else it only needs to know that this is over
    if (!this.warm || this.failed || (!live && !this.heard.live && reduced === this.heard.reduced)) return;
    this.heard = { live, reduced };
    this.say({ do: 'sounds', live, reduced });
  }

  enter() {
    this.say({ do: 'enter' });
  }

  /** The worker makes all of it, at no cost to anyone: nothing is ever left to ask for. */
  ahead(): boolean {
    if (this.warm) this.say({ do: 'ahead' });
    return false;
  }

  point(at: Pointed | undefined) {
    if (at?.key === this.pointed?.key && at?.nth === this.pointed?.nth && at?.logged === this.pointed?.logged) return;
    this.pointed = at;
    this.say({ do: 'point', at });
  }

  get cheering(): boolean {
    return this.moments.size > 0;
  }

  cheer(key: string, what: Cheer, rarity: Rarity, done?: () => void, nth?: number) {
    if (what === 'hint' && (this.cheering || this.pointed)) return; // as in Room: never over something the player asked for
    this.moments.set(++this.count, done);
    this.say({ do: 'cheer', n: this.count, key, nth, what, rarity });
  }
}

/** Whether this browser can run a room in a worker. */
export function canStandApart(): boolean {
  if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return false;
  const g = new OffscreenCanvas(1, 1).getContext('webgl2');
  g?.getExtension('WEBGL_lose_context')?.loseContext(); // only asked: a browser keeps few of them
  return g !== null;
}

/** A room in a worker of its own, where `canStandApart`. */
export function roomApart(id: LayerId, day: number, framing: Framing, hooks: RoomHooks, address: string): ApartRoom {
  // `game`, as the frames' address says it: the room's page draws only when asked
  return new ApartRoom(id, day, framing, hooks, new Worker(`${address}${address.includes('?') ? '&' : '?'}game`, { type: 'module', name: `room ${id}` }));
}

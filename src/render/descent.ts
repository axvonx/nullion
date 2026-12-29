import { sound } from '#src/audio/sound';
import type { StackMode } from '#src/core/layers';
import { layerAt, layerIndexAt } from '#src/core/modes';
import type { LayerId } from '#src/core/layers';
import type { TierId } from '#src/core/tiers';
import { reducedMotion } from '#src/looks';
import { easeOutBack, easeOutCubic } from '#src/math/ease';
import type { Backdrop, Passage } from './backdrop';
import { DiveSounds } from './dive-sounds';
import { LEAD_MS } from './reaction-fx';

/** How long a dive of `frames` takes: bigger tiers dive farther, faster and for longer. */
export function diveMs(frames: number, fast = false): number {
  return fast ? 260 + 120 * Math.sqrt(frames) : 650 + 330 * Math.sqrt(frames);
}

/**
 * A dive through several layers waits this long at most, in the layer it has reached, for the 3D room of the next one to be
 * built; then it goes on by the usual falls. A phone builds a room in some seconds and holds only a few at once.
 * 14 s: the owner, 2026-12-26 ("up to 14 I'd say"). It was 8 until 0.41.0; rooms are built in short turns since, and a wait starts with more left to build.
 */
export const ROOM_WAIT_MS = 14_000;

/** A stop on a dive sequence (the end-of-day replay). */
export interface DiveStop {
  depth: number;
  tier: TierId;
  label: string;
}

/** How long a tier's notable part plays before its dive starts. */
export function diveLeadMs(tier: TierId): number {
  return LEAD_MS[tier];
}

/** A way from one depth to another, and how far along it is. */
export interface Dive {
  from: number;
  to: number;
  start: number;
  dur: number;
  /**
   * `lead`: the tier's notable part plays where the cursor is, before it sinks. `moving`: it sinks. `waiting`: on the way it stands still, in the
   * layer it has reached, for the room of the next one to be built.
   */
  phase: { is: 'lead' } | { is: 'moving' } | { is: 'waiting'; since: number };
  /** Tier reaction to fire on landing. */
  react?: TierId;
  /** Runs once when the dive lands: the demos' tier reveal. */
  onLand?: () => void;
  /** The backdrop's camera sets this dive's length and pace. */
  way?: Passage;
  /** The shortest it takes, whatever sets its length. */
  least: number;
  /** It may wait for rooms on the way. */
  patient: boolean;
  /** What is heard of it on the way, once it moves. */
  sounds?: DiveSounds;
  pop?: { text: string; tier: TierId };
}

/** What the descent goes by, and whom it tells. */
interface Shaft {
  readonly mode: StackMode;
  /** The world, if it is shown: it sets how long a dive takes and may make it wait. */
  readonly world: Backdrop | undefined;
  /** A dive is over. */
  landed(d: Dive, now: number): void;
}

/** Where the player is in the stack, and the way there: a glide, a dive, or the end-of-day replay's row of them. */
export class Descent {
  /** The depth the cursor is on its way to. */
  target = 0;
  /** The cursor's depth. */
  depth = 0;
  /** The camera's depth: follows the cursor with a slight lag, so a dive visibly leads. */
  cam = 0;
  dive: Dive | undefined;
  private queue: Dive[] = [];
  private queueAt = 0;
  private onQueueDone: (() => void) | undefined;
  /** Works on my machine's forced scroll is rigid: the camera sticks to the cursor until the reaction is let go. */
  private rigid = false;

  constructor(private readonly shaft: Shaft) {}

  /** Glide to a depth (scroll mode, debug). Cancels any dive or sequence in progress. */
  setTarget(depth: number, immediate = false) {
    if (this.dive?.sounds?.heard.size) sound.stopReactions();
    this.dive = undefined;
    this.queue = [];
    this.onQueueDone = undefined;
    this.target = Math.max(0, depth);
    if (immediate) {
      this.depth = this.target;
      this.cam = this.target;
    }
  }

  /** The title's plunge: a dip into the first layer, and back. */
  dip() {
    this.depth = 0.7;
    this.cam = 0;
    this.target = 0;
  }

  /** The camera is no longer bound to the cursor. */
  loosen() {
    this.rigid = false;
  }

  /** The way into this layer has a recording of its own. */
  heard(id: LayerId): boolean {
    return this.dive?.sounds?.heard.has(id) ?? false;
  }

  /** To `to`, as an accepted answer's dive (`frames` of it, `react`: with its tier's reaction) or without one. */
  diveTo(to: number, frames: number, d: Pick<Dive, 'react' | 'pop' | 'onLand'>) {
    this.queue = [];
    this.onQueueDone = undefined;
    this.begin({ ...d, from: this.depth, to, start: performance.now() + (d.react ? diveLeadMs(d.react) : 0), ...unhurried(diveMs(frames)) });
  }

  /**
   * The end-of-day replay: from the top, a fast dive through each stop, each popping its label as the cursor
   * passes. `done` runs after the last stop lands (or at once on skip).
   */
  playSequence(stops: DiveStop[], done: () => void) {
    this.setTarget(0, true);
    let from = 0;
    this.queue = stops.map((s) => {
      const d: Dive = { from, to: s.depth, start: 0, ...unhurried(diveMs(Math.max(1, s.depth - from), true)), pop: { text: s.label, tier: s.tier } };
      from = s.depth;
      return d;
    });
    this.queueAt = performance.now() + 350;
    this.onQueueDone = done;
    if (!this.queue.length) this.finishQueue();
  }

  /** True while a dive (or a replay sequence) is still moving the cursor. */
  get diving() {
    return this.dive !== undefined || this.queue.length > 0;
  }

  /** Milliseconds until the dive under way lands (0: none is). Known for sure once the cursor has set off, unless it has a room to wait for (Infinity). */
  get left(): number {
    const d = this.dive;
    if (d && (d.phase.is === 'waiting' || (d.way && d.way.to < d.to))) return Infinity;
    return d ? Math.max(0, d.start + d.dur - performance.now()) : 0;
  }

  get sequencePlaying() {
    return this.onQueueDone !== undefined;
  }

  /** Jump to the end of a running sequence. */
  skipSequence() {
    const last = this.queue[this.queue.length - 1] ?? this.dive;
    if (!last) return;
    this.dive = undefined;
    this.queue = [];
    this.depth = this.cam = this.target = last.to;
    this.finishQueue();
  }

  private finishQueue() {
    const done = this.onQueueDone;
    this.onQueueDone = undefined;
    done?.();
  }

  private begin(d: Dive) {
    this.dive = d;
    this.target = d.to;
  }

  private leave(d: Dive) {
    d.phase = { is: 'moving' };
    // one layer on is an everyday answer: that dive never keeps anyone
    d.patient = layerIndexAt(d.to, this.shaft.mode) - layerIndexAt(this.depth, this.shaft.mode) > 1;
    this.rigid = d.react === 'womm';
    this.setOff(d);
  }

  /** Go down as far as the rooms on the way stand, or wait here for the next one. */
  private setOff(d: Dive) {
    const { world, mode } = this.shaft;
    if (world && !reducedMotion()) {
      d.way = world.plan(d.to, d.least, d.patient);
      if (!d.way) {
        if (d.phase.is !== 'waiting') d.phase = { is: 'waiting', since: performance.now() };
        return;
      }
      d.dur = d.way.ms;
    }
    if (d.phase.is === 'waiting') d.start = performance.now() - (d.way ? 0 : d.dur); // with no world to go down any more, it is there
    d.phase = { is: 'moving' };
    if (d.react) {
      const from = layerAt(this.depth, mode).id;
      // from when the dive was due, which a slow frame may have passed already
      d.sounds = new DiveSounds(sound, d.way?.crossings ?? [], { frames: Math.round(d.to - d.from), tier: d.react, from, dur: d.dur }, performance.now() - d.start);
    }
  }

  private land(d: Dive, now: number) {
    this.dive = undefined;
    this.depth = d.to;
    this.shaft.landed(d, now);
    if (this.queue.length) this.queueAt = now + 140;
    else if (this.onQueueDone) this.finishQueue();
  }

  /** Move the cursor: a dive (eased, with a small overshoot), or a glide toward the target; the camera follows. */
  move(now: number, dt: number, reduced: boolean): Dive | undefined {
    if (!this.dive && this.queue.length && now >= this.queueAt) this.begin({ ...this.queue.shift()!, start: now });
    const dv = this.dive;
    if (dv && now < dv.start) {
      // The lead: the tier's notable part plays where the cursor is, before it sinks.
    } else if (dv) {
      if (dv.phase.is === 'lead') this.leave(dv);
      else if (dv.phase.is === 'waiting') {
        if (performance.now() - dv.phase.since > ROOM_WAIT_MS) dv.patient = false; // and no more waiting on this dive
        this.setOff(dv);
      } else dv.sounds?.tick(performance.now() - dv.start);
    }
    if (dv && now >= dv.start && dv.phase.is !== 'waiting') {
      const p = Math.max(0, Math.min(1, (now - dv.start) / dv.dur));
      // WOMM forces a rigid linear-ish scroll with no playful overshoot.
      const ease = dv.react === 'womm' || reduced ? easeOutCubic(p) : easeOutBack(p);
      this.depth = dv.way ? dv.way.depth(p) : Math.max(0, dv.from + (dv.to - dv.from) * ease);
      if (p >= 1 && dv.way && dv.way.to < dv.to) {
        this.depth = dv.way.to;
        dv.way = undefined;
        dv.phase = { is: 'waiting', since: performance.now() };
      } else if (p >= 1) this.land(dv, now);
    } else if (!dv) {
      this.depth += (this.target - this.depth) * (1 - Math.exp(-dt * 2.5));
      if (Math.abs(this.target - this.depth) < 0.002) this.depth = this.target;
    }
    // The camera follows with a slight lag (none under reduced motion or during WOMM's rigid forced scroll).
    if (reduced || this.rigid) this.cam = this.depth;
    else {
      this.cam += (this.depth - this.cam) * (1 - Math.exp(-dt * 5));
      if (Math.abs(this.depth - this.cam) < 0.002) this.cam = this.depth;
    }
    return dv;
  }
}

/** Not yet under way: `ms` long, or longer if the world says so. */
const unhurried = (ms: number): Pick<Dive, 'dur' | 'least' | 'patient' | 'phase'> => ({ dur: ms, least: ms, patient: false, phase: { is: 'lead' } });

import type { LayerId } from '../../core/layers';
import { ACT_SOUNDS, type ActSound } from '../../audio/acts';

/** Rooms whose critters and props are heard: a room joins once its sounds are made and the owner has heard them. */
export const HEARD: ReadonlySet<LayerId> = new Set<LayerId>(['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-3', 'internet', 'browser', 'bytecode', 'jit', 'linker', 'kernel-entry', 'kernel-vfs', 'kernel-mm', 'kernel-block', 'kernel-sched', 'kernel-arch', 'bus-fabric', 'vmm', 'ept', 'smram', 'me-minix-user', 'me-minix-kern', 'microcode', 'uarch', 'rtl', 'cmos', 'litho', 'bandgap', 'landauer']);
/** How often a room sounds (owner, 2026-12-26: "give backoff settings so they don't always play"). Seconds, but for the first and the two shares. */
export interface Often {
  /** So many are heard at once, */
  most: number;
  /** and it is about this long until the place of one that sounded is given away. */
  gap: number;
  /** One that was heard stays silent for this long, */
  rest: number;
  /** each further time this much longer than the last, up to `LONGEST`. */
  grow: number;
  /** How often one that may sound does. */
  chance: number;
  /** After so much silence the rests are cut short. */
  quiet: number;
}
const OFTEN: Often = { most: 3, gap: 2, rest: 10, grow: 1.2, chance: 0.85, quiet: 4 }; // the owner's own settings for every room, 2026-12-26
/** The longest rest, and how long until one that was heard counts as new again. */
const LONGEST = 120;
const FORGOTTEN = 180;
/** The volume cap: however many sound, together they are no louder than this many would be. */
const LOUDEST = 2;
/** An act is decided on this long before it begins, and its picture comes this much after its moment. */
const AHEAD = 0.5;
const PICTURE_LAG = 0.05;

/** Somebody's act: it begins at `start` (the room's clock, seconds) and comes round every `secs`. `round` tells one from the next. */
export interface Coming {
  key: string;
  round: string;
  start: number;
  secs: number;
}
/** A critter of a room as its page keeps it. */
export interface Actor {
  k: string;
  at: number;
  ev?: string | null;
  asleep?: boolean;
  restAt?: number | null;
}

/** A stretch of `key`'s recording to play in `wait` seconds. */
export interface Heard {
  key: string;
  part: readonly [number, number];
  wait: number;
}

/** Which acts are heard: a few at once, whoever has waited longest first, and nobody again before a rest. */
export function director(sounds: Readonly<Record<string, Pick<ActSound, 'parts'>>>, { most, gap, rest, grow, chance, quiet }: Often, random: () => number = Math.random) {
  interface Place {
    from: number;
    to: number;
  }
  let start = 0;
  /** So many at once just now. */
  let only = most;
  let booked: Place[] = [];
  let last: string | undefined;
  /** When the last of them fell quiet. */
  let ends = 0;
  const heard: Record<string, Place & { times: number }> = {};
  let next: Record<string, number> = {};
  const turn: Record<string, number> = {};
  // only the moment that sounds is taken, never the quiet before it: an hourglass that turns after twenty seconds leaves
  // those to the others (owner, 2026-12-26: "the sound seems to go mute after a while")
  const free = (from: number, to: number, taken: readonly Place[] = booked) => {
    if (from < start) return false;
    const near = taken.filter((b) => to + gap > b.from && from < b.to);
    // the places taken only grow where one of them begins
    return [from, ...near.map((b) => Math.max(from, b.from - gap))].every((t) => near.filter((b) => b.from - gap <= t && b.to > t).length < only);
  };
  const overdue = (from: number) => from - ends > quiet;
  // cut short, one that was just heard still rests once: nobody plays twice running unless they are the only one about
  const rested = (key: string, from: number) => {
    const h = heard[key];
    if (!h) return true;
    const full = Math.min(Math.max(LONGEST, rest), rest * grow ** (h.times - 1));
    const short = key === last ? rest : Math.min(full, rest / 2);
    return from - h.to >= (overdue(from) ? short : full);
  };
  return {
    /** Somebody came in, or an answer is over: the places are free, the rests go on. */
    reset(now: number) {
      start = now + 0.8;
      booked = [];
      next = {};
      ends = now;
    },
    /** An act begins in `wait` seconds: what to play of it, or nothing, and it goes by silently. */
    offer({ key, wait, now, secs, few }: { key: string; wait: number; now: number; secs: number; few?: boolean }): Heard | undefined {
      only = few ? 1 : most;
      const s = sounds[key];
      if (!s) return undefined;
      const begins = now + wait;
      next[key] = begins + secs;
      booked = booked.filter((b) => b.to > now);
      const n = (turn[key] ?? -1) + 1;
      const part = s.parts.map((_, i) => s.parts[(n + i) % s.parts.length]!).find(([a, b]) => free(begins + a, begins + b) && rested(key, begins + a));
      if (!part) return undefined;
      const from = begins + part[0];
      const to = begins + part[1];
      if (!overdue(from) && random() >= chance) return undefined;
      const then = [...booked, { from, to: to + gap * (0.7 + 0.6 * random()) }];
      // somebody who was last heard well before this one, and whose place this would take: hold still for them
      const mine = heard[key]?.from ?? -1e9;
      for (const [k, at] of Object.entries(next)) {
        if (k === key || at <= now || !((heard[k]?.from ?? -1e9) < mine - 4)) continue;
        const [a, b] = sounds[k]!.parts[0]!;
        if (rested(k, at + a) && free(at + a, at + b) && !free(at + a, at + b, then)) return undefined;
      }
      turn[key] = s.parts.indexOf(part);
      const before = heard[key];
      heard[key] = { from, to, times: before && from - before.to < FORGOTTEN ? before.times + 1 : 1 };
      last = key;
      ends = Math.max(ends, to);
      booked = then;
      return { key, part, wait: wait + part[0] };
    },
  };
}

/** How loud each of `n` that sound at once is, so that together they stay under the cap. */
export const stepBack = (n: number) => Math.min(1, Math.sqrt(LOUDEST / Math.max(1, n)));

/** The next act of everybody in a room who has a sound, at `t`. */
export function coming(t: number, out: readonly Actor[], props: readonly string[], roundOf: (key: string) => number | undefined): Coming[] {
  const list: Coming[] = [];
  for (const e of out) {
    const a = ACT_SOUNDS[e.k];
    if (!a || a.every || e.asleep || e.ev === 'leave' || e.ev === 'sleep') continue;
    const secs = roundOf(e.k);
    if (secs === undefined) continue;
    const n = Math.max(0, Math.ceil((t - e.at) / secs));
    const rounds = a.rounds ?? 1;
    const start = e.at + n * secs;
    if (n % rounds || (e.restAt && start >= e.restAt - 0.3)) continue;
    list.push({ key: e.k, round: `${n}@${e.at.toFixed(2)}`, start, secs: secs * rounds });
  }
  for (const key of new Set([...props, ...out.map((e) => e.k)])) {
    const every = ACT_SOUNDS[key]?.every;
    if (!every) continue;
    const [secs, first] = every;
    const n = Math.ceil((t - first) / secs);
    list.push({ key, round: `${n}`, start: first + n * secs, secs });
  }
  return list;
}

/** What a room asks of the sound: `play` a stretch from `from`, `len` seconds long, in `wait` seconds. */
export interface ActPlayer {
  want(keys: readonly string[]): void;
  play(key: string, o: { wait: number; from: number; len: number; pan: number }): void;
  /** All of them this loud, 1 for as recorded. */
  level(gain: number): void;
  hush(): void;
}

/** A room's acts, heard and seen: call `tick` every frame. Marks come out whether or not anything can be heard. */
export class Acts {
  private readonly heard = director(ACT_SOUNDS, OFTEN);
  private readonly told = new Map<string, string>();
  private marks: { key: string; kind: ActSound['kind']; at: number }[] = [];
  private sounding: { from: number; to: number }[] = [];
  private loud = 1;
  private on = false;

  constructor(private readonly play: ActPlayer | undefined, private readonly mark: (key: string, kind: ActSound['kind']) => void) {}

  /**
   * `live`: the player stands in this room and nothing else is going on. `next` says who acts next, `pan` where they stand (-1 to 1).
   * `few`: somebody plays the day's tune, so only one other is heard at a time.
   */
  tick(now: number, live: boolean, next: () => readonly Coming[], pan: (key: string) => number, few = false) {
    if (live !== this.on) {
      this.on = live;
      this.marks = [];
      this.sounding = [];
      this.told.clear();
      if (live) this.heard.reset(now);
      else this.play?.hush();
    }
    if (!live) return;
    for (const c of next()) {
      if (c.start - now > AHEAD || this.told.get(c.key) === c.round) continue;
      this.told.set(c.key, c.round);
      const got = this.heard.offer({ key: c.key, wait: c.start - now + PICTURE_LAG, now, secs: c.secs, few });
      if (!got) continue;
      const [from, to] = got.part;
      this.play?.play(got.key, { wait: got.wait, from, len: to - from + 0.1, pan: pan(got.key) });
      this.sounding.push({ from: now + got.wait, to: now + got.wait + to - from });
      const { kind, cues } = ACT_SOUNDS[got.key]!;
      for (const t of cues) if (t >= from - 0.05 && t <= to + 0.1) this.marks.push({ key: got.key, kind, at: c.start + t });
    }
    this.sounding = this.sounding.filter((s) => s.to > now);
    // a moment ahead: those already heard have stepped back when the next begins
    const loud = stepBack(this.sounding.filter((s) => s.from <= now + 0.1).length);
    if (loud !== this.loud) this.play?.level((this.loud = loud));
    const due = this.marks.filter((m) => m.at <= now);
    if (due.length) this.marks = this.marks.filter((m) => m.at > now);
    for (const m of due) this.mark(m.key, m.kind);
  }
}

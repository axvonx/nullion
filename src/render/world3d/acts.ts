import type { LayerId } from '../../core/layers';
import { ACT_SOUNDS, type ActSound } from '../../audio/acts';

/** Rooms whose critters and props are heard: a room joins once its sounds are made and the owner has heard them. */
export const HEARD: ReadonlySet<LayerId> = new Set<LayerId>(['application']);
/** Seconds between two sounds, about: "small enough that a run through the same layer never feels noisy" (docs/sound-direction.md). */
const GAP = 3;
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

/** Which acts are heard: one at a time, real gaps, and whoever has waited longest first. */
export function director(sounds: Readonly<Record<string, Pick<ActSound, 'parts'>>>, gap: number, random: () => number = Math.random) {
  let start = 0;
  let booked: { from: number; to: number }[] = [];
  let heard: Record<string, number> = {};
  let next: Record<string, number> = {};
  const turn: Record<string, number> = {};
  // only the moment that sounds is taken, never the quiet before it: an hourglass that turns after twenty seconds leaves
  // those to the others (owner, 2026-12-26: "the sound seems to go mute after a while")
  const free = (from: number, to: number) => from >= start && booked.every((b) => to + gap <= b.from || from >= b.to);
  return {
    /** Everybody starts afresh: somebody came in. */
    reset(now: number) {
      start = now + 0.8;
      booked = [];
      heard = {};
      next = {};
    },
    /** An act begins in `wait` seconds: what to play of it, or nothing, and it goes by silently. */
    offer({ key, wait, now, secs }: { key: string; wait: number; now: number; secs: number }): Heard | undefined {
      const s = sounds[key];
      if (!s) return undefined;
      const begins = now + wait;
      next[key] = begins + secs;
      booked = booked.filter((b) => b.to > now);
      const n = (turn[key] ?? -1) + 1;
      const part = s.parts.map((_, i) => s.parts[(n + i) % s.parts.length]!).find(([a, b]) => free(begins + a, begins + b));
      if (!part) return undefined;
      // somebody who was last heard well before this one, and whose moment this would cover: hold still for them
      const from = begins + part[0];
      const to = begins + part[1];
      const mine = heard[key] ?? -Infinity;
      for (const [k, at] of Object.entries(next)) {
        if (k === key || at <= now || !((heard[k] ?? -1e9) < mine - 4)) continue;
        const [a, b] = sounds[k]!.parts[0]!;
        if (free(at + a, at + b) && at + a < to + gap && at + b + gap > from) return undefined;
      }
      turn[key] = s.parts.indexOf(part);
      heard[key] = from;
      booked.push({ from, to: to + gap * (0.7 + 0.6 * random()) });
      return { key, part, wait: wait + part[0] };
    },
  };
}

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
  hush(): void;
}

/** A room's acts, heard and seen: call `tick` every frame. Marks come out whether or not anything can be heard. */
export class Acts {
  private readonly heard = director(ACT_SOUNDS, GAP);
  private readonly told = new Map<string, string>();
  private marks: { key: string; kind: ActSound['kind']; at: number }[] = [];
  private on = false;

  constructor(private readonly play: ActPlayer | undefined, private readonly mark: (key: string, kind: ActSound['kind']) => void) {}

  /** `live`: the player stands in this room and nothing else is going on. `next` says who acts next, `pan` where they stand (-1 to 1). */
  tick(now: number, live: boolean, next: () => readonly Coming[], pan: (key: string) => number) {
    if (live !== this.on) {
      this.on = live;
      this.marks = [];
      this.told.clear();
      if (live) this.heard.reset(now);
      else this.play?.hush();
    }
    if (!live) return;
    for (const c of next()) {
      if (c.start - now > AHEAD || this.told.get(c.key) === c.round) continue;
      this.told.set(c.key, c.round);
      const got = this.heard.offer({ key: c.key, wait: c.start - now + PICTURE_LAG, now, secs: c.secs });
      if (!got) continue;
      const [from, to] = got.part;
      this.play?.play(got.key, { wait: got.wait, from, len: to - from + 0.1, pan: pan(got.key) });
      const { kind, cues } = ACT_SOUNDS[got.key]!;
      for (const t of cues) if (t >= from - 0.05 && t <= to + 0.1) this.marks.push({ key: got.key, kind, at: c.start + t });
    }
    const due = this.marks.filter((m) => m.at <= now);
    if (due.length) this.marks = this.marks.filter((m) => m.at > now);
    for (const m of due) this.mark(m.key, m.kind);
  }
}

import { enforce } from '#src/core/enforce';

/**
 * How a drum with notches turns under a hand: it follows the finger exactly, coasts when flung, decides at once where it
 * would stop, and springs to the nearest notch there. No DOM and no clock: distances are CSS px along the drum, growing the
 * way the notches count, and times come in with each call. The numbers are those of the prototype the owner approved.
 */

/** Past an end it gives at most this much, in notches, and this much of the first px. */
const GIVE = 0.9, SOFT = 0.6;
/** A finger that moved less than this, in px, tapped. */
const TAP = 7;
/** A flick is as fast as the last TRAIL ms, unless it stood for PAUSE ms or took under BLINK; at most FASTEST notches a second. */
const TRAIL = 90, PAUSE = 80, BLINK = 8, FASTEST = 70;
/** How stiff the spring is, per second: when sent to a notch, how much stiffer it grows each second, and at most. */
const SENT = 13, STIFFENS = 9, STIFFEST = 60;
/** Near enough to its notch, and slow enough, to be there: in the spring's last moment, and before it is let go. */
const THERE = 0.015, SLOW = 0.2, HAIR = 0.002, CREEP = 0.02;
/** A scroll of CLICK or more at once is a click of a mouse wheel; a trackpad scrolls RUN to a notch. */
const CLICK = 80, RUN = 36;
/** A frame later than this, in ms, counts as this: a page left and come back to goes on where it was. */
const LATE = 40;

/** How round a drum looks: its radius for its length. */
export const ROUND = 0.56;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Where on the screen a point of the drum lies, in px from the middle, `notches` on from there; at most at the rim. */
export function across(notches: number, pitch: number, length: number): number {
  const r = length * ROUND;
  return r * Math.sin(clamp((notches * pitch) / r, -Math.PI / 2, Math.PI / 2));
}

/** The other way: how far along the surface a point of the screen is from the middle, in px. */
export function unroll(px: number, length: number): number {
  const r = length * ROUND;
  return r * Math.asin(clamp(px / r, -1, 1));
}

export interface DrumOptions {
  /** How many notches it has, and px between two. */
  count: number;
  pitch: number;
  at?: number;
  /** Reduced motion: it is where it is going at once. */
  still?: boolean;
  /** It passed a notch, or came to rest on another than the last it rested on. */
  onNotch?(i: number): void;
  onRest?(i: number): void;
}

export class Drum {
  /** Reduced motion, as it is now. */
  still: boolean;
  private count = 1;
  private readonly pitch: number;
  /** In notches: where it is, and where it is going. */
  private place = 0;
  private goal = 0;
  /** Notches a second. */
  private speed = 0;
  private stiff = SENT;
  /** The finger on it: where that and the drum were, how far it got, where it was of late, and whether it caught the drum turning. */
  private hand: { px: number; place: number; far: number; trail: { t: number; px: number }[]; caught: boolean } | null = null;
  /** What a trackpad scrolled towards the next notch. */
  private run = 0;
  /** The last notch told of, and the last rested on. */
  private told = 0;
  private rested = 0;

  constructor(private readonly o: DrumOptions) {
    enforce(o.pitch > 0, `drum: a pitch of ${o.pitch}`);
    this.pitch = o.pitch;
    this.still = o.still ?? false;
    this.reset(o.count, o.at ?? 0);
  }

  /** Where it is, in notches; between two, or a little past an end. */
  get pos(): number {
    return this.place;
  }

  /** The notch nearest. */
  get at(): number {
    return clamp(Math.round(this.place), 0, this.count - 1);
  }

  /** Whether it turns or is held. */
  get moving(): boolean {
    return this.hand !== null || Math.abs(this.goal - this.place) > HAIR || Math.abs(this.speed) > CREEP;
  }

  down(px: number, t: number): void {
    this.hand = { px, place: this.place, far: 0, trail: [{ t, px }], caught: this.moving };
    this.speed = 0;
  }

  drag(px: number, t: number): void {
    const { hand } = this;
    if (!hand) return; // a reset took the drum out of the hand
    hand.far = Math.max(hand.far, Math.abs(px - hand.px));
    const to = hand.place - (px - hand.px) / this.pitch, end = clamp(to, 0, this.count - 1), past = to - end;
    this.place = this.goal = end + Math.sign(past) * GIVE * (1 - 1 / (1 + Math.abs(past) * SOFT));
    hand.trail.push({ t, px });
    while (hand.trail.length > 2 && t - hand.trail[0]!.t > TRAIL) hand.trail.shift();
    this.tell();
  }

  /** Let go: a flick coasts, a tap goes to what was tapped, `offCentrePx` from the middle along the drum's surface (`unroll`). */
  up(t: number, offCentrePx = 0): void {
    const { hand } = this;
    if (!hand) return;
    this.hand = null;
    if (hand.far < TAP) {
      const tapped = hand.caught ? 0 : Math.round(offCentrePx / this.pitch);
      this.send(Math.round(hand.place) + tapped);
      return;
    }
    const first = hand.trail[0]!, last = hand.trail.at(-1)!, ms = last.t - first.t;
    const flung = t - last.t <= PAUSE && ms >= BLINK;
    const v = flung ? clamp((-(last.px - first.px) / this.pitch / ms) * 1000, -FASTEST, FASTEST) : 0;
    const coast = 0.17 + Math.min(0.28, Math.abs(v) / 110); // seconds
    this.head(this.place + v * coast);
    this.speed = v;
    this.stiff = Math.max(v ? 1.35 / coast : SENT, Math.abs(v) / (Math.abs(this.goal - this.place) + 0.4));
    this.settle();
  }

  /** A mouse wheel, a notch a click, or a trackpad, which runs. False at an end: the page may scroll. */
  scroll(delta: number): boolean {
    if ((delta > 0 && this.goal >= this.count - 1) || (delta < 0 && this.goal <= 0)) {
      this.run = 0;
      return false;
    }
    if (Math.abs(delta) >= CLICK) {
      this.run = 0;
      this.nudge(Math.sign(delta));
      return true;
    }
    this.run += delta;
    const n = Math.trunc(this.run / RUN);
    if (n) {
      this.run -= n * RUN;
      this.nudge(n);
    }
    return true;
  }

  /** So many notches on from where it is going, as far as there are any. */
  nudge(n: number): void {
    this.send(Math.round(this.goal) + n);
  }

  to(i: number): void {
    this.has(i);
    this.send(i);
  }

  /** Another drum in its place, there without turning; out of the hand too. */
  reset(count: number, at: number): void {
    enforce(Number.isInteger(count) && count > 0, `drum: ${count} notches`);
    this.count = count;
    this.has(at);
    this.hand = null;
    this.place = this.goal = this.told = this.rested = at;
    this.speed = this.run = 0;
  }

  /** Time passes: a critically damped spring to its notch, so that it does not wobble there. */
  step(dtMs: number): void {
    if (this.hand || !this.moving) return;
    const dt = Math.min(LATE, dtMs) / 1000, parts = 4, h = dt / parts;
    this.stiff = Math.min(STIFFEST, this.stiff + dt * STIFFENS);
    for (let k = 0; k < parts; k++) {
      this.speed += (-this.stiff * this.stiff * (this.place - this.goal) - 2 * this.stiff * this.speed) * h;
      this.place += this.speed * h;
    }
    if (Math.abs(this.goal - this.place) < THERE && Math.abs(this.speed) < SLOW) {
      this.place = this.goal;
      this.speed = 0;
    }
    this.tell();
    this.settle();
  }

  private has(i: number): void {
    enforce(Number.isInteger(i) && i >= 0 && i < this.count, `drum: no notch ${i} of ${this.count}`);
  }

  private head(to: number): void {
    this.goal = clamp(Math.round(to), 0, this.count - 1);
  }

  private send(to: number): void {
    if (this.hand) return; // the finger decides
    this.head(to);
    this.stiff = SENT;
    this.settle();
  }

  /** Comes to rest if it is there, or need not turn to be. */
  private settle(): void {
    if (this.moving && !this.still) return;
    this.place = this.goal;
    this.speed = 0;
    this.tell();
    if (this.goal === this.rested) return;
    this.rested = this.goal;
    this.o.onRest?.(this.goal);
  }

  private tell(): void {
    if (this.at === this.told) return;
    this.told = this.at;
    this.o.onNotch?.(this.told);
  }
}

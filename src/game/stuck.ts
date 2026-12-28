/**
 * A drawer that will not open: three heaves, each harder than the last, that catch and shake, and it slams home. Its motion and its sounds
 * are both timed by this.
 */

/** When the pull catches, until when it is strained at, how far out it came, and how hard it shakes there: in seconds and inches. */
export const HEAVES = [
  { at: 0.08, until: 0.28, out: 0.85, shake: 0.09 },
  { at: 0.36, until: 0.56, out: 1.25, shake: 0.16 },
  { at: 0.64, until: 0.9, out: 1.7, shake: 0.24 },
] as const;
/** When it hits its frame, when it does so again after its bounce, and when all is over. */
export const SLAM = 0.98, AGAIN = 1.1, STUCK_SECS = 1.16;
/** Under reduced motion it only stands out so far for so long. */
export const STILL = { secs: 0.35, out: 1 } as const;

const PER_SEC = 11, SLACK = 0.3;
/** The knocks of its shaking against the frame, one each time it is farthest to the right. `hard`: 0 to 1. */
export const KNOCKS: readonly { at: number; hard: number }[] = HEAVES.flatMap(({ at, until, shake }) =>
  Array.from({ length: Math.floor((until - at) * PER_SEC - 0.25) + 1 }, (_, n) => ({ at: at + (n + 0.25) / PER_SEC, hard: shake / HEAVES[2].shake })));

export interface Pose {
  /** How far out, how far to the right, and how far round it is wrenched, in radians. */
  out: number;
  x: number;
  turn: number;
}
const SHUT: Pose = { out: 0, x: 0, turn: 0 };
const hop = (u: number) => 4 * u * (1 - u);

/** Where it is `t` seconds after it was pulled. */
export function stuck(t: number, still = false): Pose {
  if (still) return t < STILL.secs ? { ...SHUT, out: STILL.out } : SHUT;
  if (t <= 0 || t >= STUCK_SECS) return SHUT;
  if (t >= AGAIN) return { ...SHUT, out: 0.05 * hop((t - AGAIN) / (STUCK_SECS - AGAIN)) };
  if (t >= SLAM) return { ...SHUT, out: 0.22 * hop((t - SLAM) / (AGAIN - SLAM)) };
  let from = 0, since = 0;
  for (const { at, until, out, shake } of HEAVES) {
    if (t < at) return { ...SHUT, out: from + (out - from) * (1 - (1 - (t - since) / (at - since)) ** 2) };
    const given = out * (1 - SLACK);
    if (t < until) {
      const u = (t - at) / (until - at), swing = shake * Math.sin((t - at) * PER_SEC * 2 * Math.PI) * Math.min(1, (1 - u) * 5);
      return { out: out + (given - out) * u * u, x: swing, turn: swing * -0.3 };
    }
    from = given;
    since = until;
  }
  return { ...SHUT, out: from * (1 - ((t - since) / (SLAM - since)) ** 2) };
}

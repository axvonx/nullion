import { clamp01, lerp } from './scalar';

/**
 * An animation as the steps it takes, one after another, and where it is at any moment:
 *
 *   const POP = timeline({ y: 0, alpha: 0 }).move({ y: -12, alpha: 1 }, 180, easeOutCubic).hold(400).move({ alpha: 0 }, 120);
 *   const { y, alpha } = POP.at(now - start);
 *
 * It keeps no clock and changes nothing: whoever draws passes the time, so any moment can be drawn or tested on its own, a slow frame skips
 * ahead rather than falling behind, and reduced motion is `POP.at(POP.length)`. The unit of time is the caller's, all through one timeline.
 */
export interface Timeline<T extends Values> {
  /** From wherever it is by then to these values, over `time`; a value left out stays. `ease`: src/math/ease.ts (straight if left out). */
  move(to: Partial<T>, time: number, ease?: (p: number) => number): Timeline<T>;
  /** It stays as it is for `time`. */
  hold(time: number): Timeline<T>;
  /** Its values at `t`: the first ones before it begins, the last ones once it is over. */
  at(t: number): T;
  readonly length: number;
}

type Values = Readonly<Record<string, number>>;
interface Step<T> {
  start: number;
  time: number;
  from: T;
  to: T;
  ease: (p: number) => number;
}

const straight = (p: number) => p;

export function timeline<T extends Values>(first: T): Timeline<{ [K in keyof T]: number }> {
  type V = { [K in keyof T]: number };
  const from = (steps: readonly Step<V>[], length: number, last: V): Timeline<V> => ({
    length,
    move(to, time, ease = straight) {
      if (!(time > 0)) throw new Error(`invariant violated: timeline: a step of ${time}`);
      const next = { ...last, ...to };
      return from([...steps, { start: length, time, from: last, to: next, ease }], length + time, next);
    },
    hold(time) {
      return this.move({}, time);
    },
    at(t) {
      let s: Step<V> | undefined;
      for (const step of steps) if (t >= step.start) s = step;
      if (!s) return first;
      if (t >= s.start + s.time) return s.to;
      const p = s.ease(clamp01((t - s.start) / s.time));
      return Object.fromEntries(Object.keys(s.from).map((k) => [k, lerp(s.from[k]!, s.to[k]!, p)])) as V;
    },
  });
  return from([], 0, first);
}

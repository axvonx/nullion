// How long an Error's glitches may lie on another achievement's text. Pure: a clock and a dice in, a yes or no out. Seconds.
export const GUARD = {
  stay: [1.1, 1.85], // it leaves the text after so long, drawn anew each time; never over two seconds
  rest: [0.9, 3.4], // then the text stays clear for so long, drawn anew each time
  gap: 0.6, // a shorter break than this does not count as leaving: the stretch goes on
};
const between = ([a, b], random) => a + (b - a) * random();
export const guard = () => ({ since: null, last: 0, limit: 0, until: -Infinity });
/** Whether the text must be left clear at t. */
export const barred = (g, t) => t < g.until;
/** Tell it once a picture whether the text was covered. It stops one picture early rather than late. */
export function watch(g, covered, t, random = Math.random) {
  if (!covered) return;
  if (g.since === null || t - g.last > GUARD.gap) { g.since = t; g.last = t; g.limit = between(GUARD.stay, random); return; }
  const next = t + (t - g.last); g.last = t;
  if (next - g.since >= g.limit) { g.until = t + between(GUARD.rest, random); g.since = null; }
}

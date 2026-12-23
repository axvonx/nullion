// Time arithmetic for a film of consecutive shots. `secs` holds each shot's length; `u` runs 0..1 through one shot.
export const MIN_SEC = 0.3;

export const total = (secs) => secs.reduce((a, b) => a + b, 0);
export const startOf = (secs, i) => total(secs.slice(0, i));
export const timeOf = (secs, { i, u }) => startOf(secs, i) + u * secs[i];
export const roundSec = (v) => Math.max(MIN_SEC, Math.round(v * 10) / 10);

/** The shot playing at `t`, and how far through it. A cut belongs to the shot it opens. */
export function locate(secs, t) {
  let i = 0;
  while (i < secs.length - 1 && t >= secs[i] - 1e-6) t -= secs[i++];
  return { i, u: Math.max(0, Math.min(1, t / secs[i])) };
}

/** Cues ([u, sound, count]) passed when playback moves from `a` to `b` (as from `locate`); `a` null means playback just began. */
export function cuesBetween(shots, a, b) {
  const fresh = !a || a.i !== b.i;
  return (shots[b.i].cues ?? []).filter(([u]) => u <= b.u && (fresh || u > a.u)).map(([, name, i = 0]) => ({ name, i }));
}

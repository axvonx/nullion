// How a day's critters are drawn, four ways. Pure: used by the page (the demo at the top) and by rollstats.mjs (the figures beside it), so both tell the same story.
// R = [{ k, r (rarity), l (home place), a: [other places where it lives too, owner 2026-12-24] }]. A place takes critters from its neighbourhood: the Endless places filed under the same Daily place (family in src/layers/*.ts). Settled 2026-12-24.
export const STEPS = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'], ODDS = [55, 25, 10, 6, 3, 1];
export const DAILY = ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-2', 'ring-3'];
export const NEAR = { application: ['application', 'internet', 'browser'], runtime: ['runtime', 'bytecode', 'jit'], libraries: ['libraries', 'linker'], userspace: ['userspace', 'me-minix-user'], kernel: ['kernel', 'kernel-entry', 'kernel-vfs', 'kernel-mm', 'kernel-block', 'kernel-sched', 'kernel-arch', 'me-minix-kern'],
  drivers: ['drivers', 'bus-fabric'], firmware: ['firmware'], 'ring-1': ['ring-1', 'vmm', 'ept'], 'ring-2': ['ring-2', 'smram'], 'ring-3': ['ring-3', 'microcode', 'uarch', 'rtl', 'cmos', 'litho', 'bandgap', 'landauer'] };
export const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (x, w) => { let v = x * w.reduce((a, b) => a + b); for (let i = 0; i < w.length; i++) if ((v -= w[i]) < 0) return i; return w.length - 1; };
export const SYSTEMS = ['few', 'luck', 'purse', 'guest'];
// [weight of each step] for guests, by how many come that day (owner 2026-12-24: "typically epic at least, but can sink to a rare floor with three")
export const GUESTS = { 1: [0, 0, 0, 56, 32, 12], 2: [0, 0, 0, 68, 25, 7], 3: [0, 0, 32, 45, 18, 5] }, HOWMANY = [58, 33, 9];
const ONE = [0, 0, 0, 60, 30, 10], QUIET = [62, 26, 10.4, 1.2, 0.3, 0.1]; // an ordinary spot next to guests: nothing is shut out, the grand ones are only seldom
const LUCK = [[58, 27, 13.5, 1.1, 0.3, 0.1], [51, 28, 15, 4.2, 1.5, 0.5], [32, 26, 22, 13, 5.5, 2]], DAYS = [55, 38, 7]; // quiet, lively, wild
const PRICE = [0, 1, 3, 8, 16, 40];
const cache = new WeakMap(), pools = (R) => { let P = cache.get(R); if (P) return P; P = {}; for (const p of DAILY) { const at = NEAR[p], all = R.filter((c) => at.includes(c.l) || c.a.some((x) => at.includes(x))); P[p] = { by: STEPS.map((s) => all.filter((c) => c.r === s)), err: all.filter((c) => c.r === 'error') }; } cache.set(R, P); return P; };
// one day: { place: [{ c, guest?, error? }] }, 3 to 6 spots (owner 2026-12-24) in each of the first n places. shown = a Set the caller keeps from day to day: an epic, legendary or mythic critter is not dealt again until the others that could stand there have been.
export const day = (R, sys, seed, n = 5, shown = null) => { const r = rng(seed * 2654435761), P = pools(R), used = new Set(), out = {}, open = [], top = DAILY.slice(0, n);
  const take = (p, i) => { let F = P[p].by[i].filter((c) => !used.has(c.k)); if (!F.length) return null; if (shown && i >= 3) { const G = F.filter((c) => !shown.has(c.k)); if (G.length) F = G; else for (const c of F) shown.delete(c.k); } const c = F[Math.floor(r() * F.length)]; used.add(c.k); if (shown && i >= 3) shown.add(c.k); return c; };
  const fill = (p, s) => { for (let i = s; i >= 0; i--) { const c = take(p, i); if (c) return c; } for (let i = s + 1; i < 6; i++) { const c = take(p, i); if (c) return c; } return null; };
  for (const p of top) { out[p] = []; for (let i = 3 + Math.floor(r() * 4); i > 0; i--) open.push(p); }
  const spot = (list) => { const i = Math.floor(r() * list.length), p = list[i]; open.splice(open.indexOf(p), 1); return p; }, put = (p, s, guest) => { const c = fill(p, s); if (c) out[p].push(guest ? { c, guest } : { c }); };
  // a guest rolls its step first and then goes where somebody of that step lives, so it never sinks below what it rolled
  const guest = (list, w) => { const s = pick(r(), w), at = list.filter((p) => P[p].by[s].some((c) => !used.has(c.k))); if (!at.length) { if (list.length && w.some((x, i) => x && i !== s && list.some((p) => P[p].by[i].some((c) => !used.has(c.k))))) return guest(list, w.map((x, i) => i === s ? 0 : x)); return; } put(spot(at), s, true); };
  const upper = () => open.filter((p) => DAILY.indexOf(p) < 5), w = pick(r(), DAYS); let rest = () => pick(r(), QUIET);
  if (sys === 'few') { const m = 1 + pick(r(), HOWMANY); for (let i = 0; i < m; i++) guest(upper(), GUESTS[m]); for (const p of top.slice(5)) if (r() < 1 / 3) guest(open.filter((x) => x === p), GUESTS[2]); }
  if (sys === 'guest') { guest(upper(), ONE); rest = () => pick(r(), ODDS.slice(0, 3)); }
  if (sys === 'luck') rest = () => pick(r(), LUCK[w]);
  if (sys === 'purse') { let left = Math.round(8 + 40 * r() ** 1.3), tries = 0; const buy = [], first = 2 + pick(r(), [44, 30, 15, 22]); if (PRICE[first] <= left) { left -= PRICE[first]; buy.push(first); } while (left > 0 && buy.length < open.length && tries++ < 60) { const s = 1 + pick(r(), [58, 30, 10, 2]); if (PRICE[s] <= left) { left -= PRICE[s]; buy.push(s); } } rest = () => 0; for (const s of buy) put(spot(open), s, false); }
  for (const p of [...open]) put(p, rest(), false);
  for (const p of top) for (let i = 0; i < out[p].length; i++) if (P[p].err.length && !out[p][i].guest && r() < 1 / 256) { out[p][i] = { c: P[p].err[Math.floor(r() * P[p].err.length)], error: true }; break; }
  return out; };

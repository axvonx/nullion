// How a day's critters are drawn, four ways. Pure: used by the page (the demo at the top) and by rollstats.mjs (the figures beside it), so both tell the same story.
// R = [{ k, r (rarity), l (home place), a: [other places where it would be true] }]. A place's neighbourhood = the Endless places filed under the same Daily place (family in src/layers/*.ts).
export const STEPS = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'], ODDS = [55, 25, 10, 6, 3, 1];
export const DAILY = ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-2', 'ring-3'];
export const NEAR = { application: ['application', 'internet', 'browser'], runtime: ['runtime', 'bytecode', 'jit'], libraries: ['libraries', 'linker'], userspace: ['userspace', 'me-minix-user'], kernel: ['kernel', 'kernel-entry', 'kernel-vfs', 'kernel-mm', 'kernel-block', 'kernel-sched', 'kernel-arch', 'me-minix-kern'],
  drivers: ['drivers', 'bus-fabric'], firmware: ['firmware'], 'ring-1': ['ring-1', 'vmm', 'ept'], 'ring-2': ['ring-2', 'smram'], 'ring-3': ['ring-3', 'microcode', 'uarch', 'rtl', 'cmos', 'litho', 'bandgap', 'landauer'] };
export const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const step = (x, from = 0) => { const w = ODDS.slice(from), sum = w.reduce((a, b) => a + b); let v = x * sum; for (let i = 0; i < w.length; i++) if ((v -= w[i]) < 0) return i + from; return 5; };
export const SYSTEMS = ['own', 'near', 'guest', 'look'];
const cache = new WeakMap(), pools = (R, sys) => { if (!cache.has(R)) cache.set(R, {}); const C = cache.get(R); if (C[sys]) return C[sys]; const wide = sys !== 'own', P = {};
  for (const p of DAILY) { const at = wide ? NEAR[p] : [p], all = R.filter((c) => at.includes(c.l) || wide && c.a.some((x) => at.includes(x))); P[p] = { by: STEPS.map((s) => all.filter((c) => c.r === s)), err: all.filter((c) => c.r === 'error') }; } return (C[sys] = P); };
// one day: { place: [{ c, look }] }, spots = 3 to 5 in each place
export const day = (R, sys, seed, n = 5) => { const r = rng(seed * 2654435761), P = pools(R, sys), out = {}, guestAt = Math.floor(r() * 5), guest = step(r(), 3), used = new Set();
  DAILY.slice(0, n).forEach((p, pi) => { const spots = 3 + Math.floor(r() * 3), by = P[p].by, got = [], take = (L) => { const F = L.filter((c) => !used.has(c.k)); if (!F.length) return null; const c = F[Math.floor(r() * F.length)]; used.add(c.k); return c; };
    const down = (s) => { for (let i = s; i >= 0; i--) { const c = take(by[i]); if (c) return c; } for (let i = s + 1; i < 6; i++) { const c = take(by[i]); if (c) return c; } return null; };
    for (let i = 0; i < spots - (sys === 'guest' && pi === guestAt ? 1 : 0); i++) { const s = step(r()), c = sys === 'look' ? take(by.flat()) : sys === 'guest' ? down(Math.min(s, 2)) : down(s); if (c) got.push(sys === 'look' ? { c, look: s } : { c }); }
    if (sys === 'guest' && pi === guestAt) { const c = down(guest); if (c) got.push({ c, guest: true }); }
    if (P[p].err.length && got.length) for (let i = 0; i < got.length; i++) if (r() < 1 / 256) { const c = P[p].err[Math.floor(r() * P[p].err.length)]; got[i] = { c, error: true }; break; }
    out[p] = got; }); return out; };

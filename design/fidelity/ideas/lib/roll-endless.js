// The day's critters of a layer that only Endless has, on the layers page. roll.js deals the ten Daily places together; an Endless layer is dealt alone, by the same rule as a Daily place past the fifth: 3 to 6 come,
// on one day in three one of them is a guest, nobody is dealt twice, and an epic, legendary or mythic critter waits until the others that could come have been. Its odds are roll.js's own (window.SP_ROLL), so they are
// settled in one place. Who may come: props3t/critters/manifest.py. build.py puts this in the place of roll.js, before play.js, for those layers only: the ten Daily pages do not have it.
const { rng, pick, STEPS, GUESTS, QUIET } = window.SP_ROLL, DAILY = [Object.keys(window.SP_ORDER)[0]];
/** the game's own critters of this layer (its props3t/<layer>.critters.js): common, as in the Daily layers */
const OWN = Object.fromEntries(P3.of(DAILY[0]).filter((d) => d.mount === 'roam' && !d.guest).map((d) => [d.id, { name: d.game, r: 'common' }]));
for (const k of Object.keys(OWN)) if (!P3C.L[DAILY[0]].mine?.[k]) throw new Error(`${DAILY[0]}: ${k} is not in its mine (props3t/${DAILY[0]}.play.js)`);
const day = (R, sys, seed, n, shown) => {
  const l = DAILY[0], r = rng(seed * 2654435761 + [...l].reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0) | 0, 7)), used = new Set(), out = [], all = [...window.SP_ROSTER[l], ...Object.entries(OWN).map(([k, c]) => ({ k, ...c }))], by = STEPS.map((s) => all.filter((c) => c.r === s)), err = all.filter((c) => c.r === 'error');
  const take = (i) => { let F = by[i].filter((c) => !used.has(c.k)); if (!F.length) return null; if (i >= 3) { const G = F.filter((c) => !shown.has(c.k)); if (G.length) F = G; else for (const c of F) shown.delete(c.k); } const c = F[Math.floor(r() * F.length)]; used.add(c.k); if (i >= 3) shown.add(c.k); return c; };
  const fill = (s) => { for (let i = s; i >= 0; i--) { const c = take(i); if (c) return c; } for (let i = s + 1; i < 6; i++) { const c = take(i); if (c) return c; } return null; };
  const spots = 3 + Math.floor(r() * 4), w = GUESTS[2].map((x, i) => (by[i].length ? x : 0)); // a guest is of a step somebody here has
  if (r() < 1 / 3 && w.some((x) => x)) out.push({ c: take(pick(r(), w)), guest: true });
  while (out.length < spots) { const c = fill(pick(r(), QUIET)); if (!c) break; out.push({ c }); }
  if (err.length) for (let i = 0; i < out.length; i++) if (!out[i].guest && r() < 1 / 256) { out[i] = { c: err[Math.floor(r() * err.length)], error: true }; break; }
  return { [l]: out };
};

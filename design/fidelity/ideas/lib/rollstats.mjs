// node ideas/lib/rollstats.mjs <roster.json>: what each way of drawing feels like to somebody who plays every day. Prints JSON, used by rarity_.py.
import fs from 'node:fs'; import { day, rng, SYSTEMS } from './roll.js';
const R = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = {}, RUNS = 60, DAYS = 200, big = ['legendary', 'mythic'];
// a typical day gets down to the Kernel (docs: "a typical day crosses into the kernel"); 40 in 100 days reach Drivers, 12 Firmware, 3 Ring −1: assumed
for (const sys of SYSTEMS) { let met30 = 0, new30 = 0, spots30 = 0, grand = 0, myth = 0, err = 0, days = 0, met200 = 0, again = 0, shown = 0;
  for (let q = 0; q < RUNS; q++) { const r = rng(q + 1), seen = new Map(), seenLook = new Set(); for (let d = 0; d < DAYS; d++) { const x = r(), n = x < 0.03 ? 8 : x < 0.12 ? 7 : x < 0.4 ? 6 : 5, D = Object.values(day(R, sys, q * 1000 + d, n)).flat(); days++; let g = 0, m = 0, er = 0;
      for (const s of D) { shown++; if (seen.has(s.c.k) && d - seen.get(s.c.k) <= 7) again++; const id = s.c.k + (s.look >= 2 ? ':' + s.look : ''); if (d >= 23 && d < 37) { spots30++; if (!seenLook.has(id)) new30++; } seenLook.add(id); seen.set(s.c.k, d); if (big.includes(s.look !== undefined ? ['', '', '', '', 'legendary', 'mythic'][s.look] : s.c.r)) g = 1; if (s.look !== undefined ? s.look === 5 : s.c.r === 'mythic') m = 1; if (s.c.r === 'error') er = 1; }
      grand += g; myth += m; err += er; if (d === 29) met30 += seen.size; } met200 += seen.size; }
  out[sys] = { met30: Math.round(met30 / RUNS), met200: Math.round(met200 / RUNS), fresh: +(new30 / RUNS / 14).toFixed(1), perDay: +(spots30 / RUNS / 14).toFixed(1), again: Math.round(100 * again / shown), grand: +(days / grand).toFixed(1), myth: +(days / myth).toFixed(1), err: Math.round(days / Math.max(1, err)) }; }
console.log(JSON.stringify(out));

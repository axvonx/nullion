// node ideas/lib/rollstats.mjs <roster.json>: what each way of drawing feels like to somebody who plays every day. Prints JSON, used by rarity_.py.
import fs from 'node:fs'; import { day, rng, SYSTEMS } from './roll.js';
const R = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = {}, RUNS = 60, DAYS = 200, big = ['epic', 'legendary', 'mythic'];
// a typical day gets down to the Kernel (docs: "a typical day crosses into the kernel"); 40 in 100 days reach Drivers, 12 Firmware, 3 Ring −1: assumed
for (const sys of SYSTEMS) { const T = { days: 0, none: 0, three: 0, epic: 0, legendary: 0, mythic: 0, error: 0, month: 0, met: 0 };
  for (let q = 0; q < RUNS; q++) { const r = rng(q + 1), seen = new Set(), deck = new Set(); for (let d = 0; d < DAYS; d++) { const x = r(), n = x < 0.03 ? 8 : x < 0.12 ? 7 : x < 0.4 ? 6 : 5, C = Object.values(day(R, sys, q * 1000 + d, n, deck)).flat().map((s) => s.c); T.days++;
      const g = C.filter((c) => big.includes(c.r)); if (!g.length) T.none++; if (g.length >= 3) T.three++; for (const s of [...big, 'error']) if (C.some((c) => c.r === s)) T[s]++; for (const c of C) seen.add(c.k); if (d === 29) T.month += seen.size; } T.met += [...seen].filter((k) => big.includes(R.find((c) => c.k === k).r)).length; }
  const every = (s) => +(T.days / Math.max(1, T[s])).toFixed(1); out[sys] = { none: Math.round(100 * T.none / T.days), three: every('three'), epic: every('epic'), legendary: every('legendary'), mythic: every('mythic'), error: every('error'), month: Math.round(T.month / RUNS), met: Math.round(T.met / RUNS) }; }
console.log(JSON.stringify(out));

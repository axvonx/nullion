// slot.sh node measure.mjs <layer page> <out.json> <key>: what each critter takes up over its loop, for build.py to put in the page (it runs this itself when a drawing changed)
import fs from 'node:fs'; import { open } from './cdp.mjs'; const [page, out, key] = process.argv.slice(2), B = await open(page, true); let code = 0;
try { for (let k = 0; k < 1200 && !B.errs.length && !(await B.ev('!!window.SP_FINE').catch(() => 0)); k++) await new Promise((r) => setTimeout(r, 100));
  const m = JSON.parse(await B.ev('window.SP_FULL_ON = true; JSON.stringify(P3C.measured(Object.keys(window.SP_ORDER)[0]))')); if (!Object.keys(m).length) throw new Error('nothing measured');
  for (const [k, v] of Object.entries(m)) if (![...v.box, ...v.full, v.foot.low, v.foot.top, ...v.foot.hull.flat()].every(Number.isFinite)) throw new Error(`${k}: not a number`);
  fs.writeFileSync(out, JSON.stringify({ key, m }));
} catch (e) { console.log('fail', e.message.slice(0, 500), B.errs.join('|').slice(0, 300)); code = 1; } await B.close(); process.exit(code);

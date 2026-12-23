// overlap between separate bodies, deepest first in picture pixels; from F run: tools/props/slot.sh node ideas/lib/touch-run.mjs <set> [id,id]
import fs from 'node:fs'; import { open } from '../../tools/props/cdp.mjs';
const lib = new URL('.', import.meta.url).pathname, [set, only] = process.argv.slice(2);
if (!set) throw new Error('usage: touch-run.mjs <set> [id,id]');
const all = [...fs.readFileSync(`${lib}../${set}/sketches.js`, 'utf8').matchAll(/^sketch\('([^']+)'/gm)].map((m) => m[1]);
const ids = only ? only.split(',') : all;
if (!ids.length) throw new Error(`no sketch('id') lines in ${set}; name the ids`);
const P = await open(lib + 'touch-page.html#' + set);
try {
  for (const id of ids) { const r = await P.ev(`window.pen(${JSON.stringify(id)})`); console.log(id, JSON.stringify(r.pairs.filter((p) => p.px >= 0.8).map((p) => ({ i: p.i, j: p.j, px: p.px, u: +p.u.toFixed(3), cols: p.cols })))); }
  if (P.errs.length) throw new Error(P.errs.slice(0, 3).join('\n'));
} finally { await P.close(); }

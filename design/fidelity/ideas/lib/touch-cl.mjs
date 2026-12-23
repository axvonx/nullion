// close-up of one touching pair (game view, top, side); from F run: tools/props/slot.sh node ideas/lib/touch-cl.mjs <outdir> <set> <id>:<i>-<j>[:u,u]
import fs from 'node:fs'; import { open } from '../../tools/props/cdp.mjs';
const lib = new URL('.', import.meta.url).pathname, [dir, set, ...av] = process.argv.slice(2);
if (!av.length) throw new Error('usage: touch-cl.mjs <outdir> <set> <id>:<i>-<j>[:u,u]');
fs.mkdirSync(dir, { recursive: true });
const P = await open(lib + 'touch-page.html#' + set);
try {
  for (const a of av) { const [id, pair, list] = a.split(':'); const [i, j] = pair.split('-').map(Number); let us = list?.split(',').map(Number);
    if (!us) { const r = await P.ev(`window.pen(${JSON.stringify(id)})`); const q = r.pairs.find((p) => p.i === i && p.j === j); if (!q) throw new Error(`no pair ${i}-${j} in ${id}`); us = [0, 1, 2, 3, 4].map((k) => q.fr[Math.floor((k + 0.5) * q.fr.length / 5)]); us[2] = q.u; }
    fs.writeFileSync(`${dir}/${id}-${i}-${j}.png`, Buffer.from((await P.ev(`window.close5(${JSON.stringify(id)},${i},${j},${JSON.stringify(us)})`)).split(',')[1], 'base64')); }
} finally { await P.close(); }

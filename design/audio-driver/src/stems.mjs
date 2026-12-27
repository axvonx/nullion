// slot.sh node stems.mjs <outdir> <from section> <n sections>: the mix and every track alone, a few sections of it (fast)
import fs from 'node:fs'; import { open } from '../../fidelity/tools/props/cdp.mjs';
const [out, a, n] = process.argv.slice(2), P = await open(new URL('render.html', import.meta.url).pathname), T = 'mix kick thump perc ride voice air bass drops clap hats acid stab hook drone fx'.split(' ');
try { for (const k of T) { const r = await P.ev(`wav(${JSON.stringify({ ...(k === 'mix' ? {} : { solo: [k] }), from: +a * 64, to: (+a + +n) * 64 })})`), d = Buffer.from(r.b, 'base64'); fs.writeFileSync(`${out}/s${a}-${k}.raw`, d); } } finally { await P.close(); }

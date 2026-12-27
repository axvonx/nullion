// slot.sh node join.mjs <outdir>: is the loop seamless? Plays on over the join (last bars, then the first) without a cut, and compares
// the join of the finished file with it. Also renders bars 17 to 20 in the outer keys and a middle one.
import fs from 'node:fs'; import { open } from '../../fidelity/tools/props/cdp.mjs';
const out = process.argv[2], P = await open(new URL('render.html', import.meta.url).pathname), raw = async (o) => { const r = await P.ev(`wav(${JSON.stringify(o)})`); const d = Buffer.from(r.b, 'base64'); return { pk: r.pk, d }; };
try {
  // turn the song by one section: its sections 8 and 1 are then neighbours in the middle of a file, with no cut there
  const turn = `(s)=>{for(const t of Object.values(s.tracks)){t.arr=[...t.arr.slice(7),...t.arr.slice(0,7)];const b=t.tone.slice(0,32);t.tone=[...b.slice(28),...b.slice(0,28),b[28]]}}`;
  const [end, start, whole] = [await raw({ from: 448, to: 512 }), await raw({ from: 0, to: 32 }), await raw({ patch: turn, from: 0, to: 96 })]; for (const [k, v] of Object.entries({ end, start, whole })) fs.writeFileSync(`${out}/j-${k}.raw`, v.d);
  for (const key of [-5, 0, 3, 6]) { const r = await raw({ patch: `(s)=>{s.key=${key}}`, from: 256, to: 320 }); fs.writeFileSync(`${out}/k${key}.raw`, r.d); console.log('key', key, 'peak', r.pk.toFixed(3)); } if (P.errs.length) throw new Error(P.errs.join()); } finally { await P.close(); }

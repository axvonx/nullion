// tools/props/slot.sh node phone/lens.mjs <layer> <out.png> <views.js: an array of views, null = the layer's own> [day,day] [down, rows of 170]:
// each view as the phone's whole picture (195 x 422, framed in its top 74 %), the line where the answer box begins marked at the side. For looking.
import fs from 'node:fs';
import path from 'node:path';
import { open } from '../tools/props/cdp.mjs';
const [layer, out, file, day = '1', down = '0'] = process.argv.slice(2);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const B = await open(path.join(HERE, '..', `layer-${layer}.html`), true);
try {
  for (let i = 0; i < 400 && !(await B.ev('!!window.SP_FINE').catch(() => 0)); i++) await new Promise((r) => setTimeout(r, 100));
  const u = await B.ev(`(() => {
    window.SP_FULL_ON = true; window.SP_FRAMED = 312 / 422;
    const V = ${fs.readFileSync(file, 'utf8')}, R = SP_LAYERS['${layer}'], P = SP_PLAYER, D = '${day}'.split(',').map(Number), c = document.createElement('canvas');
    c.width = V.length * D.length * 396; c.height = 844; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; let i = 0;
    for (const v of V) for (const d of D) {
      const q = P.out(d); P.still(q.o.map((e) => ({ ...e, at: 0 })), q.pr); window.SP_DOWN = ${down};
      R.paintPhone(4, 195, 422, { outline: 1, view: v }); const r = R.paintPhone(4, 195, 422, { outline: 1, view: v }); window.SP_DOWN = 0;
      g.drawImage(r.canvas, i * 396, 0, 390, 844); g.fillStyle = '#f0f'; g.fillRect(i * 396 + 390, 624, 6, 4); i++;
    }
    return c.toDataURL('image/png'); })()`);
  fs.writeFileSync(out, Buffer.from(u.split(',')[1], 'base64'));
  const e = await B.ev('JSON.stringify(window.SP_ERRORS)');
  if (e !== '[]' || B.errs.length) { console.log(layer, 'errors', e, B.errs.slice(0, 2).join('|')); process.exitCode = 1; }
} catch (e) { console.log(layer, 'fail', e.message.slice(0, 900)); process.exitCode = 1; }
await B.close();
process.exit();

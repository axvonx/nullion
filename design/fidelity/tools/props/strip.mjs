// strip.mjs <page.html> <layer> <day> <loop s> <out.png>: 12 frames over the loop of the day's mix, 2x, on the props stage
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [page, layer, day, loop, out] = process.argv.slice(2);
const P = await open(page);
try {
  await P.ev(`(window.SP_DRAIN(), window.SP_PROP_DAY[${JSON.stringify(layer)}] = ${+day}, window.SP_LAYERS[${JSON.stringify(layer)}].repaint(), window.SP_DRAIN(), 1)`);
  const url = await P.ev(`(() => { const l = ${JSON.stringify(layer)}, L = window.SP_LAYERS[l], c = window.SP_CHOICES[l];
    const o = document.createElement('canvas'); o.width = 3 * 600; o.height = 4 * 340; const g = o.getContext('2d'); g.imageSmoothingEnabled = false;
    for (let i = 0; i < 12; i++) { const t = i * ${+loop} / 12 + 0.01; L.show({ id: c.version, shot: c.shot, stage: 'p3', t }, false);
      const x = (i % 3) * 600, y = Math.floor(i / 3) * 340;
      for (const v of document.querySelectorAll('#sp-' + l + ' .viewer canvas.main, #sp-' + l + ' .viewer canvas.fx')) g.drawImage(v, x, y, 600, 340);
      g.fillStyle = '#fff'; g.font = '16px sans-serif'; g.fillText('t ' + t.toFixed(1), x + 8, y + 334); g.strokeStyle = '#fff'; g.strokeRect(x, y, 600, 340); }
    if (window.SP_ERRORS.length) throw new Error(window.SP_ERRORS.join('; '));
    return o.toDataURL('image/png'); })()`);
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
  console.log('mix', await P.ev(`JSON.stringify(window.P3.mixes)`));
  if (P.errs.length) throw new Error(P.errs.slice(0, 3).join(' | '));
} finally { await P.close(); }

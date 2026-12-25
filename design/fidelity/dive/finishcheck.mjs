// slot.sh node dive/finishcheck.mjs [room ...]: the finish on the graphics chip (kit.js) against the one it stands in for (page.js, grade.js): the same picture both ways, wide and phone, two moments.
// PORT: the file server's (5198), OUT: a folder for the pictures where they differ most. Fails if over 1 % of the pixels differ visibly.
import fs from 'node:fs'; import { open } from './cdp.mjs';
const ids = process.argv.slice(2), wait = (ms) => new Promise((r) => setTimeout(r, ms)), port = process.env.PORT ?? 5198; let bad = 0;
for (const id of ids.length ? ids : ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-3']) {
  const B = await open('/dev/null', true); await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await B.send('Page.navigate', { url: `http://127.0.0.1:${port}/.lavish/fidelity/layer-${id}.html?game` }); for (let i = 0; i < 400 && !(await B.ev('!!window.SP_READY').catch(() => 0)); i++) await wait(100);
  const out = JSON.parse(await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 400 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50)); SP_PLAYER.showDay(1, false);
    const real = performance.now.bind(performance), L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 }, rows = [], pics = {};
    const pic = async (k, t, w, h, chip) => { SP_CHIP = chip; performance.now = () => 5000 + t * 1000; const j = L.begin(k, t, w, h, o); performance.now = real; const t0 = real(); while (!j.ready()) await new Promise((r) => setTimeout(r, 1)); const t1 = real(), r = j.finish(), t2 = real(), c = r.canvas; return { d: c.getContext('2d').getImageData(0, 0, c.width, c.height).data, ms: t2 - t1, url: c.toDataURL('image/png') }; };
    for (const [k, w, h] of [['hi', 570, 323], ['phone', 195, 312]]) {
      for (const t of [4, 9.5, 4, 9.5]) await pic(k, t, w, h, false);
      for (let i = 0; i < 40; i++) await pic(k, 4, w, h, undefined); // its colours go to the chip a few at a time
      for (const t of [4, 9.5]) { const n0 = window.SP_CHIPPED ?? 0, a = await pic(k, t, w, h, false), n1 = window.SP_CHIPPED ?? 0, b = await pic(k, t, w, h, undefined); if (n1 !== n0 || window.SP_CHIPPED !== n1 + 1) throw new Error('${id} ' + k + ': the chip did not finish this picture (or did where it should not)'); let some = 0, seen = 0, most = 0; const n = a.d.length / 4;
        for (let i = 0; i < n; i++) { const e = Math.max(...[0, 1, 2].map((c) => Math.abs(a.d[i * 4 + c] - b.d[i * 4 + c]))); if (e) some++; if (e > 12) seen++; if (e > most) most = e; }
        rows.push({ k, t, differ: (some / n * 100).toFixed(2), visibly: (seen / n * 100).toFixed(3), most, here: a.ms.toFixed(1), chip: b.ms.toFixed(1) }); pics[k + t] = [a.url, b.url]; } }
    return JSON.stringify({ rows, pics, errs: window.SP_ERRORS }); })()`));
  for (const r of out.rows) { const no = +r.visibly > 1; if (no) bad = 1; console.log(id.padEnd(12), r.k.padEnd(5), `t ${r.t}: ${r.differ} % of pixels differ, ${r.visibly} % visibly (most ${r.most}); ms on the page's time ${r.here} -> ${r.chip}${no ? '  TOO DIFFERENT' : ''}`); }
  if (process.env.OUT) { fs.mkdirSync(process.env.OUT, { recursive: true }); for (const [k, two] of Object.entries(out.pics)) two.forEach((u, i) => fs.writeFileSync(`${process.env.OUT}/${id}-${k}-${i ? 'chip' : 'page'}.png`, Buffer.from(u.split(',')[1], 'base64'))); }
  if (B.errs.length || out.errs.length) { bad = 1; console.log(id, 'errors:', [...B.errs, ...out.errs].slice(0, 2).join(' | ').slice(0, 700)); } await B.close();
}
process.exit(bad);

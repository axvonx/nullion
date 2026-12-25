// slot.sh node dive/reactshot.mjs <out folder> <room> [day]: the room's own reactions (props3t-react.js), as a row of moments each. PORT: the file server's (5198). Fails on a page error.
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [out, id, day = '1'] = process.argv.slice(2), port = process.env.PORT ?? 5198, wait = (ms) => new Promise((r) => setTimeout(r, ms)); fs.mkdirSync(out, { recursive: true });
const B = await open('/dev/null', true); await B.send('Page.navigate', { url: `http://127.0.0.1:${port}/.lavish/fidelity/layer-${id}.html?game` }); for (let i = 0; i < 400 && !(await B.ev('!!window.SP_READY').catch(() => 0)); i++) await wait(100);
const R = JSON.parse(await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 400 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50)); SP_PLAYER.showDay(${+day}, false);
  const real = performance.now.bind(performance), L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 }, pics = [], slow = [];
  const pic = async (t, name) => { performance.now = () => t * 1000; const t0 = real(); let j; try { j = L.begin('hi', t, 570, 323, o); } finally { performance.now = real; } const ms = real() - t0; while (!j.ready()) await new Promise((r) => setTimeout(r, 1)); const r = j.finish(); if (name) { pics.push([name, r.canvas.toDataURL()]); slow.push([name, +ms.toFixed(1)]); } };
  for (let i = 0; i < 30; i++) await pic(20);
  await pic(20, 'a0'); P3R.want = { leak: true }; for (const t of [20, 20.3, 20.6, 21, 22.5, 24.5]) await pic(t, 'leak' + t); P3R.want = {}; for (const t of [24.6, 24.9, 25.2, 27]) await pic(t, 'leak-off' + t);
  P3R.want = { flip: true }; for (const t of [30, 30.25, 30.5, 30.8, 32]) await pic(t, 'x-flip' + t); P3R.want = {}; for (const t of [32.1, 32.5, 32.9, 34]) await pic(t, 'x-flip-off' + t);
  return JSON.stringify({ pics, slow, errs: window.SP_ERRORS }); })()`));
for (const [n, u] of R.pics) fs.writeFileSync(`${out}/${n}.png`, Buffer.from(u.split(',')[1], 'base64')); console.log(R.slow.map((x) => x.join(' ')).join(', ')); const errs = [...B.errs, ...(R.errs ?? [])]; if (errs.length) console.log('errors', errs.slice(0, 3).join(' | ').slice(0, 900)); await B.close(); process.exit(errs.length ? 1 : 0);

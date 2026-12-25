// rest.mjs <outdir> [phone]: every layer in the real game, arrived by falls (Dive, own rooms), one picture each; then what a click finds there
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [out, phone] = process.argv.slice(2), base = process.env.URL ?? 'http://localhost:5199/', wait = (ms) => new Promise((r) => setTimeout(r, ms)), B = await open('/dev/null', true); fs.mkdirSync(out, { recursive: true });
const logs = []; B.on((m) => { if (m.method === 'Runtime.consoleAPICalled' && /error|warn/.test(m.params.type)) logs.push(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 300)); });
await B.send('Emulation.setDeviceMetricsOverride', phone ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await B.send('Page.navigate', { url: base + '?world=3d&noviewer&load=0' }); const t0 = Date.now();
while (!(await B.ev('!!window.world3d?.loaded').catch(() => 0))) { if (Date.now() - t0 > 40000) { console.log('not loaded', B.errs[0]); await B.close(); process.exit(1); } await wait(100); }
const shot = async (n) => { const r = await B.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${n}.png`, Buffer.from(r.result.data, 'base64')); };
await B.ev(`document.querySelector('.title,[data-el=title]')?.remove(); 1`);
let prev = 0; for (const d of [0, 3, 6, 10, 15, 22, 31, 42, 58, 91]) { const s = Date.now(); if (d) await B.ev(`world3d.scene.diveTo(${d}, 'bitflip', ${d - prev}, false); 1`); prev = d;
  for (let i = 0; i < 90; i++) { await wait(100); if (await B.ev(`(() => { const w = world3d, p = [...w.rooms.keys()], i = Math.floor(w.at); return w.at === w.spot(${d}) && !!w.places.get(w.stack[i].id)?.room; })()`)) break; }
  await wait(300); await shot(String(d).padStart(2, '0')); console.log(d, ((Date.now() - s) / 1000).toFixed(1) + ' s', 'rooms', await B.ev(`[...world3d.rooms.keys()].join(' ') + ' | ' + ([...world3d.rooms.values()].map((r) => Math.round(r.cost)).join(' ')) + ' ms | seen ' + (world3d.places.get(world3d.stack[Math.floor(world3d.at)].id)?.room?.seen.length)`)); }
console.log('errors', JSON.stringify(B.errs.slice(0, 3)), [...new Set(logs)].slice(0, 5)); await B.close(); process.exit();

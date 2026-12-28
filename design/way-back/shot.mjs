import fs from 'node:fs'; import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs';
const [out, size, ...ts] = process.argv.slice(2), [w, h] = size.split('x').map(Number), B = await open('/dev/null', true);
try { await B.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await B.send('Page.navigate', { url: 'file:///Users/axvon/nullion/.lavish/way-back/try.html' });
  for (let i = 0; i < 60 && !(await B.ev('window.OK').catch(() => 0)); i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 200));
  for (const t of ts) { await B.ev(`seek(${t})`); const r = await B.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/t${w}-${t}.png`, Buffer.from(r.result.data, 'base64')); } console.log('errors', B.errs, await B.ev('document.title')); } finally { await B.close(); }

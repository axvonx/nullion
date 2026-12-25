// zsh tools/props/slot.sh node wip/shoot.mjs <a,b,c> [seconds,...] [out folder]: stills at 1440x900 and 390x844 through the real pages
import { open } from '../dive/cdp.mjs'; import fs from 'node:fs';
const D = import.meta.dirname, [ws = 'a,b,c', ts = '2', out = D + '/stills'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
for (const p of ws.split(',')) { const b = await open(`${D}/${p}.html`, true);
  try { if (b.errs.length) console.log(p, b.errs);
    for (const [n, width, height] of [['wide', 1440, 900], ['phone', 390, 844]]) { await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: n === 'phone' }); await new Promise((r) => setTimeout(r, 400));
      for (const t of ts.split(',')) { await b.ev(`window.requestAnimationFrame = () => 0, WIP.frame(${t}), 0`); const s = await b.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${p}-${n}${ts.includes(',') ? '-' + t : ''}.png`, Buffer.from(s.result.data, 'base64')); }
      console.log(p, n, 'ms per picture:', await b.ev(`(() => { const a = []; for (let i = 0; i < 60; i++) a.push(WIP.frame(3 + i / 30)); a.sort((x, y) => x - y); return 'median ' + a[30].toFixed(1) + ', worst ' + a[59].toFixed(1); })()`)); }
    if (b.errs.length) console.log(p, b.errs); } finally { await b.close(); } }

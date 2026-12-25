// intro.mjs <out> [phone]: the first-visit intro over the 3D world, a picture every 1.5 s
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [out, phone] = process.argv.slice(2), wait = (ms) => new Promise((r) => setTimeout(r, ms)), B = await open('/dev/null', true); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
await B.send('Emulation.setDeviceMetricsOverride', phone ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await B.send('Page.navigate', { url: 'http://localhost:5199/' }); await wait(5000);
await B.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'n', code: 'KeyN', text: 'n', windowsVirtualKeyCode: 78 }); const t0 = Date.now();
for (let i = 0; i < +(process.env.N ?? 20); i++) { await wait(Math.max(0, t0 + (i + 1) * +(process.env.EVERY ?? 1200) - Date.now())); const r = await B.send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); fs.writeFileSync(`${out}/${String(i).padStart(2, '0')}.jpg`, Buffer.from(r.result.data, 'base64')); }
console.log('errors', B.errs.slice(0, 3)); await B.close(); process.exit();

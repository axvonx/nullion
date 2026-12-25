// endless.mjs <out> [phone]: a finished day's card, Enter endless, the sign, back again by key and by button
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [out, phone] = process.argv.slice(2), wait = (ms) => new Promise((r) => setTimeout(r, ms)), B = await open('/dev/null', true); fs.mkdirSync(out, { recursive: true });
await B.send('Emulation.setDeviceMetricsOverride', phone ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await B.send('Page.navigate', { url: (process.env.URL ?? 'http://localhost:5201/') + '?endcard=1' }); const shot = async (n) => { const r = await B.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${n}.png`, Buffer.from(r.result.data, 'base64')); };
const btn = `[...document.querySelectorAll('button')].find((b) => /endless ▾/i.test(b.textContent) && !b.hidden && b.offsetParent)`;
for (let i = 0; i < 150 && !(await B.ev(`!!(${btn})`).catch(() => 0)); i++) await wait(100); await wait(1500); await shot('1-card');
const saves = () => B.ev(`JSON.stringify(Object.entries(localStorage).filter(([k]) => /endless/.test(k)))`), before = await saves();
await B.ev(`${btn}.scrollIntoView(); ${btn}.click(); 1`); await wait(450); await shot('2-white'); await wait(2800); await shot('3-sign');
console.log('focus', await B.ev(`document.activeElement.textContent`), '| dialog', await B.ev(`document.querySelectorAll('.endless-wip').length`));
await B.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await wait(500); await shot('4-back');
console.log('after Esc: dialog', await B.ev(`document.querySelectorAll('.endless-wip').length`), 'card up', await B.ev(`!!(${btn}) && !(${btn}).disabled`), 'focus', await B.ev(`document.activeElement.textContent`));
await B.ev(`${btn}.click(); 1`); await wait(1800); const b = await B.ev(`(() => { const r = document.querySelector('.endless-wip button').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
for (const type of ['mousePressed', 'mouseReleased']) await B.send('Input.dispatchMouseEvent', { type, x: b[0], y: b[1], button: 'left', clickCount: 1 }); await wait(400);
console.log('after click: dialog', await B.ev(`document.querySelectorAll('.endless-wip,.endless-whiteout').length`), 'saves untouched', before === (await saves())); console.log('errors', B.errs.slice(0, 3)); await B.close(); process.exit();

// full.mjs: fullscreen on some layers, at a 2880x1800 Retina screen: node full.mjs <page.html> <outdir> <layers comma> <pixel sizes comma> [shots 1|0]
// Prints per layer and pixel size the frame's size and the median of 8 frame times; fails on any page error. Run through slot.sh.
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import os from 'node:os';
const [page, out, layers, sizes, shots = '1'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'full-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const done = (c) => { chrome.kill('SIGKILL'); process.exit(c); };
try {
  let port; for (let k = 0; k < 600 && !port; k++) { await new Promise((r) => setTimeout(r, 100)); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  const ws = new WebSocket((await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map(), errs = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (x) => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? 'eval'); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  const L = layers.split(','), url = /^http/.test(page) ? page : 'file://' + path.resolve(page);
  await send('Page.navigate', { url: `${url}#full=${L[0]}` });
  let ok = false; for (let k = 0; k < 300 && !ok; k++) { await new Promise((r) => setTimeout(r, 200)); ok = await ev('!!(window.SP_READY && window.SP_FULL)').catch(() => false); if (errs.length) break; }
  if (!ok) throw new Error('never ready: ' + errs.slice(0, 2).join(' | '));
  if (process.env.REAL) { // a real mouse click on the button, as the owner would
    await send('Page.bringToFront'); const at = JSON.parse(await ev(`(() => { document.querySelector('#full').classList.remove('idle'); const r = document.querySelector('.f-real').getBoundingClientRect(); return JSON.stringify([r.x + r.width / 2, r.y + r.height / 2]); })()`));
    for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: at[0], y: at[1], button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1 });
    let on = false; for (let k = 0; k < 20 && !on; k++) { await new Promise((r) => setTimeout(r, 250)); on = await ev('!!document.fullscreenElement'); }
    console.log('fullscreen allowed:', await ev('document.fullscreenEnabled'), '; entered:', on, '; message:', JSON.stringify(await ev(`document.querySelector('.f-msg').textContent`))); if (!on) throw new Error('did not enter fullscreen');
  }
  for (const l of L) for (const px of sizes.split(',')) {
    const r = await ev(`(() => { const F = window.SP_FULL; F.set({ px: ${px}, fps: 12 }); F.show('${l}'); const ms = []; for (let k = 0; k < 9; k++) { const t = performance.now(); F.draw(4000 + k * 40); ms.push(performance.now() - t); } ms.shift(); ms.sort((a, b) => a - b); const c = document.querySelector('#full canvas'); return { w: c.width, h: c.height, css: c.style.width + ' x ' + c.style.height, ms: Math.round(ms[4]) }; })()`);
    console.log(l, 'px' + px, `${r.w}x${r.h}`, r.css, r.ms + ' ms');
    if (process.env.T) { // moments (s): one frame of the picture itself for each
      for (const t of process.env.T.split(',')) { const u = await ev(`(() => { window.SP_FULL.draw(${t} * 1000); return document.querySelector('#full canvas').toDataURL(); })()`); fs.writeFileSync(path.join(out, `${l}-t${t}.png`), Buffer.from(u.split(',')[1], 'base64')); }
      continue;
    }
    if (shots === '1') { const s = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(out, `${l}-px${px}.png`), Buffer.from(s.result.data, 'base64')); }
  }
  const e = await ev('window.SP_ERRORS.slice(0, 5)'); console.log('errors', JSON.stringify([...e, ...errs.slice(0, 3)])); done(e.length || errs.length ? 1 : 0);
} catch (e) { console.log('fail', e.message); done(1); }

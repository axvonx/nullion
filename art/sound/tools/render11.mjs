// Render every r11 option to WAV through the game's engine, in headless Chrome (muted), over the DevTools protocol.
//   [DRAFT=1] node render11.mjs <outdir> [layer]   -> <outdir>/<layer>/<direction>/<prop|newN|critter>-<i>.wav
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const out = process.argv[2];
if (!out) throw new Error('usage: node render.mjs <outdir>');
const PAGE = 'file:///Users/axvon/nullion/.lavish/sfx-lab/sfx-lab-round11.html' + (process.env.DRAFT ? '?draft=1' : '');
const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--mute-audio', '--disable-gpu', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync('/private/tmp/claude-501/s/501662196619/scratchpad/r11-prof-')}`, '--allow-file-access-from-files',
  '--autoplay-policy=no-user-gesture-required', 'about:blank',
], { stdio: 'ignore' });
const kill = () => chrome.kill('SIGTERM');
try {
  let ws;
  for (let i = 0; i < 50 && !ws; i++) {
    await new Promise((r) => setTimeout(r, 200));
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const pg = list.find((t) => t.type === 'page');
      if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl);
    } catch {}
  }
  if (!ws) throw new Error('render: no Chrome page to drive');
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');
  await send('Page.navigate', { url: PAGE });
  await new Promise((r) => setTimeout(r, 2500));
  // Render in the page, keep the WAVs there, and fetch them one by one: returned whole, a layer's renders (every option
  // and every version of every recording, ~100 MB of base64) never arrive over the DevTools socket, and this script
  // used to wait forever on a page that had finished long before.
  const ev = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error('render: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 800));
    return r.result?.result?.value;
  };
  const keys = await ev('window.r11.renderAll(' + JSON.stringify(process.argv[3] ?? '') + ' || undefined).then((o) => { window.__renders = o; return Object.keys(o); })');
  if (!Array.isArray(keys) || !keys.length) throw new Error(`render: nothing rendered (${JSON.stringify(keys)})`);
  const files = {};
  for (const k of keys) {
    const b64 = await ev(`window.__renders[${JSON.stringify(k)}]`);
    if (typeof b64 !== 'string' || !b64) throw new Error(`render: ${k} came back empty`);
    const f = join(out, `${k}.wav`);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, Buffer.from(b64, 'base64'));
    files[k] = true;
  }
  console.log(`rendered ${Object.keys(files).length} options into ${out}`);
} finally {
  kill();
}

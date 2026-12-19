// Check the round 11 page: build first (npx vite build -c .lavish/sfx-lab/vite.r11.config.ts), then
//   node .lavish/sfx-lab/r11/tools/check11.mjs
// Loads the page in muted headless Chrome, waits for every recording to load and every copy to be built (r11.ready),
// and prints the checker's problems, the recordings per layer and the chip copies' fit. Exits 1 on any problem.
// (A page check by --dump-dom is NOT valid: the page builds after the recordings load, so an empty page looks clean.)
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PAGE = 'file:///Users/axvon/nullion/.lavish/sfx-lab/sfx-lab-round11.html';
const port = 9000 + Math.floor(Math.random() * 900);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--mute-audio', '--disable-gpu', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'r11-check-'))}`, '--allow-file-access-from-files',
  '--autoplay-policy=no-user-gesture-required', 'about:blank',
], { stdio: 'ignore' });
let code = 1;
let out = "";
try {
  let ws;
  for (let i = 0; i < 50 && !ws; i++) {
    await new Promise((r) => setTimeout(r, 200));
    try {
      const pg = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
      if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl);
    } catch { /* Chrome not up yet */ }
  }
  if (!ws) throw new Error('check11: no Chrome page to drive');
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0;
  const pending = new Map();
  const errs = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.method === 'Runtime.exceptionThrown') errs.push(String(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text).slice(0, 400));
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Runtime.enable');
  await send('Page.navigate', { url: PAGE });
  await new Promise((r) => setTimeout(r, 1500));
  const expr = `(async () => {
    if (!window.r11) return { fatal: 'window.r11 missing (the bundle failed to run)' };
    await Promise.race([window.r11.ready, new Promise((_, j) => setTimeout(() => j(new Error('r11.ready never resolved')), 60000))]);
    await new Promise((r) => setTimeout(r, 300));
    const perLayer = {};
    for (const k of window.r11.BUF.keys()) if (!k.includes('|')) { const L = k.split('/')[0]; perLayer[L] = (perLayer[L] ?? 0) + 1; }
    const fit = [...window.r11.CHIP_FIT.entries()].sort((a, b) => a[1] - b[1]).slice(0, 5).map(([f, c]) => f + ' ' + c.toFixed(2));
    return { problems: window.r11.problems, recordingsPerLayer: perLayer, loosestChipCopies: fit, checkerBox: !!document.querySelector('.fail h2') };
  })()`;
  const res = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  const v = res.result?.result?.value;
  if (!v) throw new Error(`check11: ${JSON.stringify(res.result?.exceptionDetails ?? res).slice(0, 600)}`);
  out = JSON.stringify({ ...v, pageErrors: errs }, null, 1) + '\n';
  code = v.fatal || v.problems.length || v.checkerBox || errs.length ? 1 : 0;
} finally {
  chrome.kill('SIGTERM');
}
// Exit only once stdout has drained: process.exit cuts a piped report off at the pipe's buffer (64 KB).
process.stdout.write(out, () => process.exit(code));

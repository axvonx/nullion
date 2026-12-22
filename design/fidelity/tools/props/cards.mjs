// cards.mjs <before.html> <after.html> <layers comma>: the main page's accepted card per layer (texture-and-motion, in the game,
// graded; t 0 and 4) must match pixel for pixel between two builds. Prints the changed pixels per pass; exit 1 on any.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const pages = process.argv.slice(2, 4), only = process.argv[4].split(',');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'peek-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--window-size=1500,900', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const exited = new Promise((r) => chrome.once('exit', r));
const done = async (code) => { chrome.kill('SIGKILL'); await exited; try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }); } catch {} process.exit(code); };
try {
  let port; for (let k = 0; k < 600 && !port; k++) { await new Promise((r) => setTimeout(r, 100)); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(list.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map(); const errs = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; } if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? 'eval'); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.clear();localStorage.setItem('nullion.fidelity.dim','game');localStorage.setItem('nullion.fidelity.depth','2');}catch{}` });
  const all = {};
  for (const [n, p] of pages.entries()) {
    await send('Page.navigate', { url: 'file://' + path.resolve(p) }); await new Promise((r) => setTimeout(r, 500));
    for (let k = 0; k < 200; k++) { await new Promise((r) => setTimeout(r, 150)); if (await ev('!!window.SP_READY').catch(() => false)) break; }
    await ev('(window.SP_BUILD_ALL(), window.SP_DRAIN(), 1)');
    for (const L of only) (all[L] ??= [])[n] = await ev(`(() => { const l = ${JSON.stringify(L)}, L = window.SP_LAYERS[l], out = {}, c = window.SP_CHOICES[l];
      for (const stage of ['v3', 'props', 'v3g']) for (const t of [0, 4]) { L.show({ id: c.version, shot: c.shot, stage, t }, false);
        const k = document.createElement('canvas'); k.width = 300; k.height = 170; const g = k.getContext('2d'); for (const x of document.querySelectorAll('#sp-' + l + ' .viewer canvas.main, #sp-' + l + ' .viewer canvas.fx')) g.drawImage(x, 0, 0, 300, 170);
        out[stage + ' ' + t] = Array.from(new Uint32Array(g.getImageData(0, 0, 300, 170).data.buffer)); }
      if (window.SP_ERRORS.length) throw new Error(window.SP_ERRORS.join('; ')); return out; })()`);
  }
  const diff = [];
  for (const L of only) { const r = {}; for (const k of Object.keys(all[L][0])) { const a = all[L][0][k], b = all[L][1][k]; let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; if (n) r[k] = n; }
    if (Object.keys(r).length) diff.push(L); console.log(L, Object.keys(r).length ? 'CHANGED px of 51000: ' + JSON.stringify(r) : 'same'); }
  await done(diff.length || errs.length ? 1 : 0);
} catch (e) { console.log('fail', e.message); await done(1); }

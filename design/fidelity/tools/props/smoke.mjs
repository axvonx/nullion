// my own preview: node peek.mjs <page.html> <outdir> <sceneId> <stage:v3|props3d> <shots comma> [t]
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [pagePath, outDir, sid, stage = 'v3', shotsArg = '0', tArg = '0'] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'peek-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--window-size=1280,900', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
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
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('nullion.fidelity.dim','game');localStorage.setItem('nullion.fidelity.depth','2');}catch{}` });
  await send('Page.navigate', { url: 'file://' + path.resolve(pagePath) });
  for (let k = 0; k < 200; k++) { await new Promise((r) => setTimeout(r, 150)); if (await ev('!!window.SP_READY').catch(() => false)) break; }
  console.log('ERRS', errs.slice(0,5).join(' | ').slice(0,1500)); console.log(await ev('document.getElementById("err")?.textContent?.slice(0,800) ?? "no err el"'));
  await ev('window.SP_BUILD_ALL()');
  const r = await ev(`(() => ({ errors: window.SP_ERRORS.slice(0, 40), n: Object.keys(window.SP_LAYERS).length, mode: window.SP_MODE, h2: [...document.querySelectorAll('h2')].map(e=>e.textContent).join('|'), tvars: document.querySelectorAll('.tvars').length, bar: document.querySelector('#pickbar .count').textContent, tmode: !!document.querySelector(".tmode"), descs: [...document.querySelectorAll(".tdesc")].map(e => e.textContent.slice(0,80)), figs: document.querySelectorAll(".tvar").length }))()`);
  console.log(JSON.stringify({ errors: r.errors, figs: r.figs, n: r.n, bad: r.descs.filter((x) => /tmp|stub|No title/i.test(x)) }));
  if (errs.length) console.log('errors:', errs.slice(0, 3).join(' | '));
  console.log('ok'); await done(0);
} catch (e) { console.log('fail', e.message); await done(1); }

// cdp.mjs: a copy of dive/cdp.mjs that can also talk to a sandboxed frame (a session of its own): open a built page headless and give ev(expr). Run only through ../../slot.sh.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
export async function open(pagePath, plain = false) { // plain: an ordinary page, not a set-piece build
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'a10-'));
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--window-size=1280,900', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  const exited = new Promise((r) => chrome.once('exit', r));
  const close = async () => { chrome.kill('SIGKILL'); await exited; try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }); } catch {} };
  let port; for (let k = 0; k < 600 && !port; k++) { await new Promise((r) => setTimeout(r, 100)); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(list.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map(), errs = [];
  const hears = []; ws.onmessage = (e) => { const m = JSON.parse(e.data); for (const f of hears) f(m); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; } if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); };
  const send = (method, params = {}, sessionId) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params, ...(sessionId ? { sessionId } : {}) })); });
  const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? 'eval'); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('nullion.fidelity.dim','game');localStorage.setItem('nullion.fidelity.depth','2')}catch{}` });
  await send('Page.navigate', { url: 'file://' + path.resolve(pagePath) });
  if (plain) { await new Promise((r) => setTimeout(r, 1500)); return { ev, errs, close, send, on: (f) => hears.push(f) }; }
  let ok = false; for (let k = 0; k < 600 && !ok; k++) { await new Promise((r) => setTimeout(r, 200)); ok = await ev('!!window.SP_READY').catch(() => false); }
  if (!ok) { await close(); throw new Error('page never ready: ' + errs.slice(0, 3).join(' | ')); }
  await ev('window.SP_BUILD_ALL()');
  return { ev, errs, close };
}

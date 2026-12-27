import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export async function open(url, { hook = false, size = [412, 915, 2.625], cpu = 1, pre = '' } = {}) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nlag-')), CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(CH, ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  const close = () => { chrome.kill('SIGKILL'); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} }; process.on('exit', close);
  let port; for (let k = 0; k < 300 && !port; k++) { await wait(100); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(), ws = new WebSocket(list.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  const workers = new Map(); let done; let id = 0; const pend = new Map(), errs = [], logs = []; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === 'Target.attachedToTarget') { workers.set(m.params.targetInfo.title, m.params.sessionId); return; } if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method === 'Tracing.tracingComplete') done?.(m.params.stream); else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); else if (m.method === 'Runtime.consoleAPICalled' && /error|warn/.test(m.params.type)) logs.push(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 300)); };
  const send = (method, params = {}, sessionId) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params, ...(sessionId ? { sessionId } : {}) })); });
  const ev = async (x) => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.error || r.result.exceptionDetails) throw new Error(JSON.stringify(r.error ?? r.result.exceptionDetails.exception?.description)); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: size[2], mobile: size[0] < 700 }); if (size[0] < 700) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  if (hook) await send('Page.addScriptToEvaluateOnNewDocument', { source: fs.readFileSync(new URL('gl-hook.js', import.meta.url), 'utf8') }); if (pre) await send('Page.addScriptToEvaluateOnNewDocument', { source: pre });
  if (cpu > 1) await send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true });
  await send('Page.navigate', { url });
  const until = async (what, x, max = 60000) => { const t = Date.now(); while (!(await ev(`(() => { try { return !!(${x}); } catch { return false; } })()`))) { if (Date.now() - t > max) throw new Error('waited in vain: ' + what + ' ' + errs[0]); await wait(60); } };
  /** What evaluates in the worker of that name. */
  const worker = async (name) => { const s = workers.get(name) ?? [...workers].find(([k]) => k.includes(name))?.[1]; if (!s) throw new Error(`no worker '${name}' among ${[...workers.keys()]}`); return async (x) => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s); if (r.error || r.result.exceptionDetails) throw new Error(JSON.stringify(r.error ?? r.result.exceptionDetails.exception?.description)); return r.result.result.value; }; };
  const trace = async () => { const p = new Promise((r) => (done = r)); await send('Tracing.end'); const h = await p; const out = []; for (;;) { const r = (await send('IO.read', { handle: h, size: 8 << 20 })).result; out.push(r.base64Encoded ? Buffer.from(r.data, 'base64').toString() : r.data); if (r.eof) break; } return out.join(''); };
  return { profile, workers, worker, trace, ev, send, until, errs, logs, close };
}

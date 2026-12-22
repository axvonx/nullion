// The critters batch's done-when: node donewhen.mjs <page.html> <outdir> [layers comma] (through slot.sh; split the layers over
// several calls to run them at once). Fails (exit 1) unless every layer has a critter in P3.boxes on day 1, every critter species
// (rare ones included) shown alone changes pixels on screen (against the same frame with critters hidden), and nothing goes behind the camera. Samples 8 times of the loop.
// Writes <outdir>/<layer>.png: row 1 the day-1 mix at 4 times, then a row per species alone (what the coordinator looks at).
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [pagePath, outDir, only = ''] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true });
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
  await ev('window.SP_BUILD_ALL()');
  await ev(`(window.P3.after.push(({ layer, items }) => { if (window.DW_HIDE === layer) for (const it of Object.values(items)) if (it.d.mount === 'roam') for (const n of it.inst) n.pivot.visible = false; }), 1)`);
  const all = await ev('Object.keys(window.SP_ORDER).filter((l) => window.SP_ORDER[l].length)'), layers = only ? only.split(',') : all, bad = [];
  for (const L of layers) {
    if (!all.includes(L)) { bad.push(`${L}: not on the page`); continue; }
    const r = await ev(`(() => { const L = ${JSON.stringify(L)}, bad = [], S = window.SP_LAYERS[L], T = [0, 2.3, 5.1, 8.7, 13.9, 21.4, 33.3, 47.7], t0 = S.st.t;
      const crit = window.P3.of(L).filter((d) => d.mount === 'roam'), W = 300, H = 170; if (!crit.length) return { bad: ['no critter species'], ids: [] };
      const out = document.createElement('canvas'); out.width = 4 * W; out.height = (crit.length + 1) * H; const g = out.getContext('2d');
      const cv = document.querySelector('#sp-' + L + ' .viewer canvas.main'), rep = {}; window.SP_PROP_DAY[L] = 1;
      ['*', ...crit.map((d) => d.id)].forEach((id, row) => { window.SP_PROP[L] = id; const px = [];
        T.forEach((t, k) => { S.st.t = t; S.repaint(); window.SP_DRAIN(); const b = window.P3.boxes[L] ?? {}, cs = Object.entries(b).filter(([, x]) => x.critter);
          if (id === '*' && !cs.length) bad.push('day 1, t ' + t + ': no critter in P3.boxes'); if (id !== '*' && !b[id]) bad.push(id + ' alone, t ' + t + ': not in P3.boxes');
          for (const [p, x] of cs) if (x.behind) bad.push(p + ' (' + id + ') behind the camera at t ' + t);
          if (k < 4) g.drawImage(cv, k * W, row * H, W, H);
          const get = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(cv, 0, 0, W, H); return x.getImageData(0, 0, W, H).data; };
          const A = get(); window.DW_HIDE = L; S.repaint(); window.SP_DRAIN(); const B = get(); window.DW_HIDE = null; let n = 0; // the pixels the critters change: with them, then hidden
          for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 30) n++; px.push(n); });
        if (Math.max(...px) < 40) bad.push(id + ': never more than ' + Math.max(...px) + ' critter pixels'); rep[id] = px; });
      delete window.SP_PROP[L]; S.st.t = t0; S.repaint(); return { bad, px: rep, url: out.toDataURL() }; })()`);
    if (r.url) fs.writeFileSync(path.join(outDir, L + '.png'), Buffer.from(r.url.split(',')[1], 'base64'));
    console.log(L, r.bad.length ? 'FAIL' : 'ok', JSON.stringify(r.px ?? {})); bad.push(...r.bad.map((b) => `${L}: ${b}`));
  }
  const pe = await ev('window.SP_ERRORS'); console.log(JSON.stringify({ layers: layers.length, onPage: all.length, errors: pe, exceptions: errs.slice(0, 3), bad }));
  await done(bad.length || pe.length || errs.length ? 1 : 0);
} catch (e) { console.log('fail', e.stack); await done(1); }

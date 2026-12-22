// Check the props section of a built page and shoot its parts. Fails (exit 1) on any problem.
//   node tools/check-props.mjs <page.html> <shots-dir>
// It starts its own muted headless Chrome on a fresh profile and always stops it.
// Fails on: console errors or page exceptions, a missing section or part, PROPS_ERRORS, a blank or broken canvas, a
// placed prop in the cursor lane, on a moving part (keepOut), off the frame or on another prop, a method that placed
// fewer than two props, and a map overlay that draws nothing.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [pagePath, outDir] = process.argv.slice(2);
if (!pagePath || !outDir) { console.error('usage: node tools/check-props.mjs <page.html> <shots-dir>'); process.exit(2); }
fs.mkdirSync(outDir, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'plcheck-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
  `--user-data-dir=${profile}`, '--window-size=1280,900', '--allow-file-access-from-files', 'about:blank',
], { stdio: 'ignore' });
const problems = [];
let ws, stopped = false;
const exited = new Promise((r) => chrome.once('exit', r));
const stop = async () => {
  if (stopped) return; stopped = true;
  try { ws?.close(); } catch {}
  chrome.kill('SIGKILL'); await exited;
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
};
process.on('exit', () => { if (!stopped) chrome.kill('SIGKILL'); });

try {
  let port;
  for (let k = 0; k < 100 && !port; k++) {
    await new Promise((r) => setTimeout(r, 100));
    try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {}
  }
  if (!port) throw new Error('Chrome did not start');
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  ws = new WebSocket(list.find((x) => x.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') problems.push('page exception: ' + (m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).split('\n')[0]);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') problems.push('console error: ' + m.params.args.map((a) => a.value ?? a.description).join(' ').split('\n')[0]);
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJS = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'file://' + path.resolve(pagePath) });
  for (let k = 0; k < 300; k++) { await new Promise((r) => setTimeout(r, 150)); if (await evalJS('!!window.PROPS_READY || !!(window.PROPS_ERRORS && window.PROPS_ERRORS.length)').catch(() => false)) break; }
  if (!(await evalJS('!!window.PROPS_READY').catch(() => false))) problems.push('the props section never finished building (window.PROPS_READY unset)');
  else {
    await evalJS('window.PL_STILL = true, 1');
    problems.push(...(await evalJS(`(${inPage.toString()})()`)));
    const shoot = async (sel, name) => {
      const box = await evalJS(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; e.scrollIntoView(); const r = e.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; })()`);
      if (!box || !box.w || !box.h) { problems.push(`nothing to shoot at ${sel}`); return; }
      await new Promise((r) => setTimeout(r, 150));
      const x = Math.ceil(box.x), y = Math.ceil(box.y);
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x, y, width: Math.floor(box.x + box.w) - x, height: Math.floor(box.y + box.h) - y, scale: 1 } });
      fs.writeFileSync(path.join(outDir, `props-${name}.png`), Buffer.from(shot.result.data, 'base64'));
    };
    await shoot('#props .pl-rec', 'rec');
    const nd = await evalJS(`document.querySelectorAll('#props .pl-dir').length`);
    for (let k = 0; k < nd; k++) await shoot(`#props .pl-dir:nth-child(${k + 1})`, `dir-${k + 1}`);
    await shoot('#props .pl-fixes', 'fixes');
    for (const layer of ['kernel', 'libraries']) {
      await evalJS(`window.PL.protos.${layer}.setMap(false), 1`); await shoot(`#pl-proto-${layer}`, `${layer}-grid`);
      for (let k = 1; k <= 4; k++) await shoot(`#pl-proto-${layer} .pl-fig:nth-child(${k}) .pl-panel`, `${layer}-panel-${k}`);
      await evalJS(`window.PL.protos.${layer}.setMap(true), 1`); await shoot(`#pl-proto-${layer}`, `${layer}-grid-map`);
      for (let k = 1; k <= 4; k++) await shoot(`#pl-proto-${layer} .pl-fig:nth-child(${k}) .pl-panel`, `${layer}-panel-${k}-map`);
      await evalJS(`window.PL.protos.${layer}.setMap(false), 1`);
      await evalJS(`window.PL.protos.${layer}.paint(2.5), 1`); await shoot(`#pl-proto-${layer} .pl-fig:nth-child(4) .pl-panel`, `${layer}-panel-4-t2.5`);
      await shoot(`#pl-ideas-${layer}`, `ideas-${layer}`);
    }
  }
} catch (e) { problems.push('checker: ' + e.message); }
await stop();
if (problems.length) { console.log('PROBLEMS\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('ok: no problems; shots in ' + outDir);
process.exit(0);

function inPage() {
  const problems = [], P = (m) => problems.push(m);
  const host = document.getElementById('props-host'), sec = host?.querySelector('#props');
  if (!sec) { P('no #props section in #props-host'); return problems; }
  for (const e of window.PROPS_ERRORS) P('props error: ' + e);
  for (const sel of ['.pl-rec', '.pl-dirs .pl-dir', '.pl-fixes .pl-fix', '#pl-proto-kernel', '#pl-proto-libraries', '#pl-ideas-kernel', '#pl-ideas-libraries']) if (!sec.querySelector(sel)) P(`missing part ${sel}`);
  if (sec.querySelectorAll('.pl-dir').length !== 4) P(`${sec.querySelectorAll('.pl-dir').length} directions, want 4 (A, B, C, and the fixes)`);
  // every picture: not blank, not one flat colour
  const cvs = [...sec.querySelectorAll('canvas')].filter((c) => !c.classList.contains('ov'));
  cvs.forEach((c, k) => {
    const where = (c.closest('[id]')?.id ?? '') + ' ' + (c.closest('.pl-dir,.pl-fix,.pl-idea,.pl-fig')?.textContent.trim().slice(0, 40) ?? '') + ` #${k}`;
    if (!c.width || !c.height) { P(`canvas ${where} has no size`); return; }
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, count = new Map();
    for (let i = 0; i < d.length; i += 4) { const key = d[i + 3] < 128 ? -1 : (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; count.set(key, (count.get(key) ?? 0) + 1); }
    const top = Math.max(...count.values()) / (d.length / 4);
    if (count.size < 3 || top > 0.985) P(`canvas ${where} is blank or flat (${count.size} colours, ${(top * 100).toFixed(1)}% one colour)`);
  });
  // placement: lane, keepOut, frame, overlap; and every method placed something
  const W = 300, H = 170, lane = window.PL.LANE;
  for (const [key, { placed, keepOut }] of Object.entries(window.PL.placed)) {
    const want = 2; // every lab, the fixes' controls included, must show at least two props
    if (key.split('|')[1] !== 'today' && placed.length < want) P(`${key}: placed ${placed.length} props, want at least ${want}`);
    placed.forEach((p, i) => {
      const b = p.box, n = `${key}: ${p.m.id}`;
      if (b[0] < 0 || b[1] < 0 || b[2] > W || b[3] > H) P(`${n} leaves the frame ${b}`);
      if (b[0] < lane[1] && lane[0] < b[2]) P(`${n} is in the cursor lane ${b}`);
      for (const k of keepOut) if (b[0] < k.x + k.w && k.x < b[2] && b[1] < k.y + k.h && k.y < b[3]) P(`${n} sits on a moving part ${b} / ${JSON.stringify(k)}`);
      placed.forEach((q, j) => { if (j > i && b[0] < q.box[2] && q.box[0] < b[2] && b[1] < q.box[3] && q.box[1] < b[3]) P(`${n} overlaps ${q.m.id}`); });
    });
  }
  for (const layer of ['kernel', 'libraries']) {
    const ovs = [...document.querySelectorAll(`#pl-proto-${layer} canvas.ov`)];
    if (ovs.length !== 4) P(`${layer}: ${ovs.length} map overlays, want 4`);
    ovs.forEach((o, k) => { const d = o.getContext('2d').getImageData(0, 0, o.width, o.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; if (n < 500) P(`${layer}: map overlay ${k + 1} draws almost nothing`); });
  }
  return problems;
}

// node art/animatic/check.mjs <board folder> [screenshot folder]: drives a built board in headless Chrome under the same
// sandbox Lavish uses. Exits 1 if anything fails. Screenshots of the editor and of every shot go in the second folder.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? ''), shots = process.argv[3] && resolve(process.argv[3]);
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TYPES = { html: 'text/html', jpg: 'image/jpeg', png: 'image/png' }, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (shots) mkdirSync(shots, { recursive: true });

const server = http.createServer((req, res) => {
  const path = decodeURIComponent(req.url.split('?')[0]), file = join(dir, path === '/' ? 'index.html' : path);
  let body; try { body = readFileSync(file); } catch { res.statusCode = 404; return res.end(); }
  res.setHeader('content-type', TYPES[file.split('.').pop()] ?? 'text/plain');
  res.setHeader('content-security-policy', 'sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads');
  res.end(body);
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const profile = mkdtempSync(join(tmpdir(), 'animatic-'));
const chrome = spawn(CHROME, ['--headless=new', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const stop = async (code) => { const gone = new Promise((r) => chrome.once('exit', r)); chrome.kill(); await gone; rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); process.exit(code); };
process.on('exit', () => chrome.kill()); // a crash in here must not leave the browser running
setTimeout(() => { console.error('FAIL timed out after 55 s'); void stop(1); }, 55_000).unref();
const port = await new Promise((r) => { let s = ''; chrome.stderr.on('data', (d) => { s += d; const m = /ws:\/\/127\.0\.0\.1:(\d+)/.exec(s); if (m) r(m[1]); }); });
let tab; while (!tab) { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); if (!tab) await sleep(50); }

const ws = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map(), errors = []; let id = 0, failed = 0;
await new Promise((r) => { ws.onopen = r; });
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) { waiting.get(m.id)(m); waiting.delete(m.id); }
  else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description);
  else if (m.method === 'Network.responseReceived' && m.params.response.status >= 400 && !m.params.response.url.endsWith('/favicon.ico')) errors.push(`${m.params.response.status} ${m.params.response.url}`);
};
const send = async (method, params = {}) => { const m = await new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); }); if (m.error) throw new Error(`${method}: ${m.error.message}`); return m.result; };
const ev = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(`${expression.slice(0, 90)}: ${r.exceptionDetails.exception?.description}`); return r.result.value; };
const ok = (name, pass, detail = '') => { if (!pass) failed++; console.log(pass ? 'ok  ' : 'FAIL', name, detail); };
const state = () => ev('animatic.state'), sum = (xs) => xs.reduce((a, b) => a + b, 0);
const box = (sel) => ev(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
const mouse = (type, x, y) => send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
const key = (k, modifiers = 0) => send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, modifiers });
const click = (sel) => ev(`document.querySelector(${JSON.stringify(sel)}).click()`);
const size = async (width, height) => { await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }); await sleep(150); };
const picture = async (name) => { if (shots) writeFileSync(join(shots, `${name}.png`), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64')); };

for (const m of ['Page.enable', 'Runtime.enable', 'Network.enable']) await send(m);
await size(1440, 860); await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
for (let i = 0; i < 100 && !(await ev('!!window.animatic')); i++) await sleep(100);
if (!(await ev('!!window.animatic'))) { console.log('FAIL never became ready', errors, await ev("document.getElementById('err')?.textContent")); await stop(1); }
const first = await state(), length = sum(first.secs);
await picture('start');

/* layout: everything on one screen */
for (const [w, h] of [[1440, 860], [1280, 720], [1024, 640]]) { await size(w, h); ok(`fits one screen at ${w}x${h}`, await ev('document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth')); }
await picture('small'); await size(1440, 860);

/* scrubbing */
for (const sel of ['#ruler', '#clips']) {
  const r = await box(sel), xs = [0.3, 0.5, 0.72].map((f) => r.x + r.w * f), y = r.y + r.h / 2, seen = [];
  await mouse('mousePressed', xs[0], y); seen.push((await state()).t);
  for (const x of xs.slice(1)) { await mouse('mouseMoved', x, y); seen.push((await state()).t); }
  await mouse('mouseReleased', xs[2], y); await mouse('mouseMoved', xs[0], y);
  ok(`scrub on ${sel}`, seen.every((t, i) => Math.abs(t / length - [0.3, 0.5, 0.72][i]) < 0.01) && (await state()).t === seen[2]);
}
const cutsOff = () => ev("(() => { const R = document.querySelector('#ruler').getBoundingClientRect(), s = animatic.state.secs, t = s.reduce((a, b) => a + b); let u = 0; return Math.max(...[...document.querySelectorAll('.clip')].map((e, i) => { u += s[i]; return Math.abs(e.getBoundingClientRect().right - R.left - (R.width * u) / t); })); })()");
ok('cuts line up with the ruler', (await cutsOff()) < 2);

/* trimming, undo, keys */
const g = await box('.grip');
await mouse('mousePressed', g.x + 6, g.y + 30); await mouse('mouseMoved', g.x + 46, g.y + 30); await mouse('mouseMoved', g.x + 86, g.y + 30);
const edge = await box('.grip'); await mouse('mouseReleased', g.x + 86, g.y + 30);
let now = await state();
ok('dragging an edge lengthens its shot, and the edge stays under the pointer', now.secs[0] > first.secs[0] && Math.abs(edge.x - g.x - 80) < 8, now.secs[0]);
ok('cuts still line up', (await cutsOff()) < 2);
await key('z'); ok('undo', (await state()).secs[0] === first.secs[0]);
await ev('animatic.seek(0.5)'); await key('ArrowDown'); const at2 = (await state()).t; ok('down goes to the next shot', Math.abs(at2 - first.secs[0]) < 0.01);
await key('ArrowRight'); ok('right steps one frame', Math.abs((await state()).t - at2 - 1 / (await ev('animatic.fps'))) < 0.01);
await key(']'); now = await state(); ok('] lengthens the shot on screen', Math.abs(now.secs[1] - first.secs[1] - 0.1) < 1e-6); await key('z');

/* notes: typing must not trigger shortcuts */
await key('n'); await send('Input.insertText', { text: 'z too slow [ here' }); await key('Enter'); now = await state();
ok('a note is kept at its moment', now.notes.length === 1 && now.notes[0].text === 'z too slow [ here' && now.secs.join() === first.secs.join());
ok('and marked on the ruler', (await ev("document.querySelectorAll('#ruler button').length")) === 1);

/* picks and sending */
if (Object.keys(first.picks).length) {
  await click('#nextpick'); await picture('pick'); ok('next pick shows a pick', (await ev("document.querySelectorAll('#picks input').length")) > 1);
  await ev("document.querySelector('#picks input:not(:checked)').click()"); ok('a pick is recorded', JSON.stringify((await state()).picks) !== JSON.stringify(first.picks));
}
await ev('window.__q = []; window.lavish = { queuePrompt: (text, options) => __q.push({ text, options }) }'); await click('#queue');
const q = await ev('__q'); ok('sends one message with timings, picks and notes', q.length === 1 && q[0].text.includes('Timings') && q[0].text.includes('too slow'));

/* state survives a reload, even a long one */
await ev("for (let i = 0; i < 40; i++) { document.getElementById('note').value = 'long note '.repeat(12) + i; document.getElementById('note').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); }");
const fields = await ev("[...document.querySelectorAll('#saved textarea')].map((e, index) => ({ question: 'board state', index, value: e.value }))"), saved = await state();
ok('saved fields fit Lavish’s limit', fields.length > 1 && fields.every((f) => f.value.length <= 2000), fields.length);
await send('Page.reload'); await sleep(300); for (let i = 0; i < 100 && !(await ev('!!window.animatic')); i++) await sleep(100);
await ev(`dispatchEvent(new MessageEvent('message', { source: parent, data: { type: 'lavish:restoreReviewState', state: { fields: ${JSON.stringify(fields)} } } }))`);
now = await state(); ok('state comes back after a reload', now.notes.length === saved.notes.length && JSON.stringify(now.picks) === JSON.stringify(saved.picks));

/* work saved before a shot was removed: the rest keeps its timings, and the removed shot's notes go */
const replay = (doc) => ev(`dispatchEvent(new MessageEvent('message', { source: parent, data: { type: 'lavish:restoreReviewState', state: { fields: [{ question: 'board state', index: 0, value: ${JSON.stringify(JSON.stringify(doc))} }] } } }))`);
const base = { shots: first.shots, secs: first.secs, picks: now.picks, notes: [] };
await replay({ ...base, shots: `gone,${first.shots}`, secs: [9, ...first.secs.map((s, i) => (i === 1 ? 3.3 : s))], notes: [{ id: 1, shot: 'gone', u: 0, text: 'x' }] });
now = await state(); ok('timings follow their shot when another is removed', now.secs[1] === 3.3 && now.secs[0] === first.secs[0] && now.notes.length === 0 && now.shots === first.shots);
ok('an untouched length follows the board', (await (async () => { await replay({ ...base, secs: first.secs.map(() => 7), started: first.secs.map((_, i) => (i ? 7 : 5)) }); return state(); })()).secs.join() === [7, ...first.secs.slice(1)].join());
await replay(base); now = await state();

/* playback */
await ev('animatic.seek(0)');
await sleep(1500); // the first second after a load goes to decoding pictures
const run = await ev('(async () => { animatic.play(); const from = animatic.state.frames, t0 = performance.now(); /* the first play() also starts the audio */ while (animatic.state.playing) await new Promise(requestAnimationFrame); return { took: (performance.now() - t0) / 1000, frames: animatic.state.frames - from }; })()');
const want = sum(now.secs); ok('plays for its stated length', Math.abs(run.took - want) < 0.1, `${run.took.toFixed(2)} of ${want.toFixed(2)} s`); const fps = await ev('animatic.fps'); ok(`holds ${fps} frames a second`, run.frames / run.took > fps * 0.95, (run.frames / run.took).toFixed(1));

if (shots) { let t = 0; for (let i = 0; i < now.secs.length; i++) { await ev(`animatic.seek(${t + now.secs[i] * 0.8})`); await picture(`shot-${String(i + 1).padStart(2, '0')}`); t += now.secs[i]; } }
await size(420, 860); ok('no sideways scroll on a phone', await ev('document.documentElement.scrollWidth <= innerWidth')); await picture('phone');
ok('no errors', !errors.length && !(await ev("document.getElementById('err').textContent")), errors.join(' | '));
await stop(failed ? 1 : 0);

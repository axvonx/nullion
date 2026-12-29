// Plays the real game as a phone would and says how smooth it was (docs/performance.md). Writes <label>.json where it is run.
// node play.mjs <label> [--cpu N | --slow N] [--hogs N] [--trace] [--tiers race,bitflip] [--think ms] [--url U] [--q query] [--size WxHxD] [--nohook]
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const A = process.argv.slice(2), label = A[0], opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; }, has = (k) => A.includes('--' + k);
const cpu = +opt('cpu', 1), nh = +opt('hogs', 0), tiers = opt('tiers', 'offbyone,null,race,heisenbug,bitflip').split(','), url = opt('url', 'http://127.0.0.1:5310/'), [w, h, d] = opt('size', '412x915x2.625').split('x').map(Number);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nlag-'));
const CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', chrome = spawn(CH, ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--window-size=1280,1000', ...(opt('flags', '') ? opt('flags').split(' ') : []), 'about:blank'], { stdio: 'ignore' });
let port; for (let k = 0; k < 300 && !port; k++) { await wait(100); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(), ws = new WebSocket(list.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(), hears = [], errs = [], trace = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; } for (const f of hears) f(m); if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); if (m.method === 'Tracing.dataCollected') trace.push(...m.params.value); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.error || r.result.exceptionDetails) throw new Error(JSON.stringify(r.error ?? r.result.exceptionDetails.exception?.description)); return r.result.result.value; };
const hogs = Array.from({ length: nh }, () => spawn('/usr/bin/yes', [], { stdio: 'ignore' }));
let brake; const over = () => { brake?.kill('SIGTERM'); hogs.forEach((p) => p.kill('SIGKILL')); chrome.kill('SIGKILL'); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} };
process.on('exit', over); process.on('SIGTERM', () => process.exit(1)); process.on('SIGINT', () => process.exit(1));
const until = async (what, x, max = 180000) => { const t = Date.now(); while (!(await ev(`(() => { try { return !!(${x}); } catch { return false; } })()`))) { if (Date.now() - t > max) throw new Error('waited in vain: ' + what); await wait(80); } };
const q = (l, p) => (l.length ? l[Math.floor((l.length - 1) * p)] : 0);
let code = 0;
try {
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: d, mobile: w < 700 }); if (w < 700) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (top === self) { window.LOAF = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) LOAF.push({ t: e.startTime, d: e.duration, b: e.blockingDuration, r: e.renderStart, s: e.scripts.map((x) => [Math.round(x.duration), Math.round(x.forcedStyleAndLayoutDuration), x.invokerType, x.invoker, x.sourceFunctionName, x.sourceURL.split('/').pop().slice(0, 30), x.windowAttribution]) }); }).observe({ type: 'long-animation-frame', buffered: true }); }` });
  if (!has('nohook')) await send('Page.addScriptToEvaluateOnNewDocument', { source: fs.readFileSync(new URL('gl-hook.js', import.meta.url), 'utf8') });
  if (cpu > 1) await send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await send('Page.navigate', { url: url + '?' + opt('q', '') });
  if (+opt('slow', 1) > 1) brake = spawn('python3', ['-I', new URL('slow.py', import.meta.url).pathname, opt('slow'), profile], { stdio: 'inherit' }); // every thread of the page, a worker's too
  const t0 = Date.now(); await until('the game', `nullion.world?.()`); await until('a room', `[...nullion.world().places.values()].some((p) => p.live?.warm)`);
  console.log(`first room warm after ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  const click = (re) => ev(`(() => { const b = [...document.querySelectorAll('button')].find((b) => ${re}.test(b.textContent + ' ' + b.ariaLabel) && b.offsetParent && !b.disabled); b?.click(); return !!b; })()`);
  await ev(`(() => { window.PICS = []; const f = [...nullion.world().places.values()].find((p) => p.live && !p.live.apart)?.live; if (!f) return 0; const P = Object.getPrototypeOf(f), weigh = P.weigh; P.weigh = function (ms, way) { PICS.push([performance.now(), this.id, Math.round(ms * 10) / 10, way ? 1 : 0, this.win.SP_CHIPPED ?? 0]); return weigh.call(this, ms, way); }; return 1; })()`);
  await ev(`(() => { const o = (window.REC = []), pics = () => { let n = 0; for (const p of nullion.world().places.values()) n += (p.live?.took?.total ?? 0); return n; };
    const W = () => nullion.world(); const step = (now) => { const w = W();
      for (const p of w.places.values()) if (p.live?.apart && !p.live.counted) { const { line, id } = p.live, hear = line.onmessage; p.live.counted = true; line.onmessage = (e) => { if (e.data.is === 'shown') PICS.push([performance.now(), id, 0, e.data.shown.way ? 1 : 0, 0]); return hear.call(line, e); }; }
      const made = PICS.length;
      o.push([now, w.at, w.falling ? 1 : 0, w.busy ? 1 : 0, made, w.rooms.size, performance.now(), w.goes === 'waiting' ? 1 : 0, w.times.at(-1) ?? 0, [...w.places.values()].find((p) => p.live && !p.live.warm)?.id ?? '']); requestAnimationFrame(step); }; requestAnimationFrame(step); window.MARKS = []; return 1; })()`);
  if (has('trace')) await send('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8', 'disabled-by-default-v8.gc', 'gpu', 'disabled-by-default-v8.cpu_profiler', 'blink.user_timing', 'toplevel'], excludedCategories: ['*'] } });
  const mark = (n) => ev(`MARKS.push([performance.now(), ${JSON.stringify(n)}]), 1`);
  await click('/skip/i'); await wait(1500); await mark('start');
  await until('start button', `[...document.querySelectorAll('button')].some((b) => /unwind the stack|play|start/i.test(b.textContent + b.ariaLabel) && b.offsetParent)`); await click('/unwind the stack|^play|^start/i'); await wait(1500);
  for (const [i, tier] of tiers.entries()) {
    await until('round ' + i, `[...document.querySelectorAll('input')].some((e) => !e.disabled && e.offsetParent)`);
    await mark('prompt ' + i); await wait(+opt('think', 6000));
    const a = await ev(`(() => { const g = nullion.game(), q = g.current?.() ?? g.rounds[g.phase.round].question, es = g.set.entries((q.question ?? q).id); return (es.find((e) => e.tier === '${tier}') ?? es[0]).name; })()`);
    await ev(`[...document.querySelectorAll('input')].find((e) => !e.disabled && e.offsetParent).focus()`); await mark('type ' + i);
    for (const c of a) { await send('Input.insertText', { text: c }); await wait(60); }
    await wait(150); await mark(`enter ${i} ${tier}`); for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined });
    await until('the reveal', `[...document.querySelectorAll('button')].some((b) => /unwind further|backtrace|result|continue/i.test(b.textContent) && b.offsetParent && !b.disabled)`, 90000); await mark('reveal ' + i); await wait(2500);
    if (i < tiers.length - 1) await click('/unwind further|continue/i');
  }
  await mark('end'); await wait(200);
  if (has('trace')) { const done = new Promise((r) => hears.push((m) => m.method === 'Tracing.tracingComplete' && r())); await send('Tracing.end'); await done; fs.writeFileSync(`${label}.trace.json`, JSON.stringify({ traceEvents: trace })); }
  const R = await ev('REC'), L = await ev('LOAF'), M = await ev('MARKS'), P = await ev('PICS'), G = await ev('window.GLS ?? []'), C = await ev('window.GLC ?? {}'); fs.writeFileSync(`${label}.json`, JSON.stringify({ R, L, M, P, G, C }));
  console.log('GL totals', Object.entries(C).map(([k, v]) => Array.isArray(v) ? (v[1] > 15 ? `${k} x${v[0]} ${v[1].toFixed(0)}ms` : '') : `${k} ${v}`).filter(Boolean).join(', '));
  const slow = {}; for (const [, k, d] of G) if (k !== 'NEW CONTEXT') { const s = (slow[k] ??= [0, 0]); s[0]++; s[1] = Math.max(s[1], d); } console.log('GL calls over 4 ms', JSON.stringify(slow));
  const seg = (f) => { const g = [], pg = []; let last = null; for (let i = 1; i < R.length; i++) { if (!f(R[i])) { last = null; continue; } g.push(R[i][0] - R[i - 1][0]); if (R[i][4] !== R[i - 1][4]) { if (last !== null) pg.push(R[i][0] - last); last = R[i][0]; } } g.sort((a, b) => a - b); pg.sort((a, b) => a - b); const sum = g.reduce((a, b) => a + b, 0); return `frames ${String(g.length).padStart(5)} fps ${((1000 * g.length) / sum).toFixed(0)} p50 ${q(g, 0.5).toFixed(0)} p95 ${q(g, 0.95).toFixed(0)} p99 ${q(g, 0.99).toFixed(0)} max ${q(g, 1).toFixed(0)} | >34ms ${g.filter((x) => x > 34).length} >50 ${g.filter((x) => x > 50).length} >100 ${g.filter((x) => x > 100).length} | pictures p50 ${q(pg, 0.5).toFixed(0)} p95 ${q(pg, 0.95).toFixed(0)} max ${q(pg, 1).toFixed(0)}`; };
  console.log(`== ${label} slow ${opt('slow', 1)} cpu ${cpu} hogs ${nh}`); console.log('falling      ', seg((r) => r[2])); console.log('rest, idle   ', seg((r) => !r[2] && !r[3])); console.log('rest, building', seg((r) => !r[2] && r[3]));
  console.log('rooms', await ev(`nullion.world().health + ' | cost ' + [...nullion.world().rooms.values()].map((r) => r.id + ' ' + r.cost.toFixed(1)).join(', ') + ' | ' + [...nullion.world().rooms.values()].map((r) => r.pic.width + 'x' + r.pic.height).join(' ')`));
  const segs = {}; for (let i = 1; i < R.length; i++) { const g = R[i][0] - R[i - 1][0]; if (g <= 50) continue; const k = R[i][2] ? 'fall' : R[i][3] ? 'building' : 'rest'; (segs[k] ??= []).push(Math.round(g)); } console.log('halts over 50 ms:', JSON.stringify(segs), '| lost to them', Object.values(segs).flat().reduce((a, b) => a + b, 0), 'ms');
  // what each room's building cost whoever plays: from its first frame to the one it is warm in
  for (const id of new Set(R.map((r) => r[9]).filter(Boolean))) { const g = []; for (let i = 1; i < R.length; i++) if (R[i][9] === id || R[i - 1][9] === id) g.push(R[i][0] - R[i - 1][0]); g.sort((a, b) => a - b); const bad = g.filter((x) => x > 50); console.log(`  while ${id} is built`.padEnd(32), `${(g.reduce((a, b) => a + b, 0) / 1000).toFixed(1)} s, frames p95 ${q(g, 0.95).toFixed(0)} max ${q(g, 1).toFixed(0)}, over 50 ms: ${bad.length}, ${bad.reduce((a, b) => a + b, 0).toFixed(0)} ms`); }
  { const g = [], n = []; let last; for (let i = 1; i < R.length; i++) if (R[i][1] >= +opt('from', 3.5) && R[i][2]) g.push(R[i][0] - R[i - 1][0]); for (const p of P) if (p[1] === 'kernel') { if (last && p[0] - last < 1000) n.push(p[0] - last); last = p[0]; } g.sort((a, b) => a - b); n.sort((a, b) => a - b); console.log('  falling into and in kernel'.padEnd(32), `${g.length} frames, p95 ${q(g, 0.95).toFixed(0)} max ${q(g, 1).toFixed(0)}, over 50 ms: ${g.filter((x) => x > 50).length} | its pictures ${n.length}, gap p50 ${q(n, 0.5).toFixed(0)} p95 ${q(n, 0.95).toFixed(0)} max ${q(n, 1).toFixed(0)}`); }
  if (errs.length) console.log('errors', [...new Set(errs)].slice(0, 3));
} catch (e) { console.log('FAIL', e.message, errs.slice(0, 2)); code = 1; const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${label}.fail.png`, Buffer.from(r.result.data, 'base64')); }
over(); process.exit(code);

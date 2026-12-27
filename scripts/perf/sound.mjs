// What the sound engine costs the page's thread, and when: a new player's first minute with real touches (docs/performance.md).
// node sound.mjs [--slow N] [--rounds N] [--url U] [--back: a player who has been here before] [--load: only how long the title takes]
import { spawn } from 'node:child_process'; import { open, wait } from './lib.mjs';
const A = process.argv.slice(2), opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; };
const url = opt('url', 'http://127.0.0.1:5310/'), slow = +opt('slow', 1), has = (k) => A.includes('--' + k), back = has('back');
const pre = `if (top === self) { ${back ? "localStorage.setItem('nullion.debug.been-here', '1');" : ''} window.LOAF = []; window.SND = []; window.MARKS = []; window.CTX = [];
  new PerformanceObserver((l) => { for (const e of l.getEntries()) LOAF.push([e.startTime, e.duration, e.scripts.map((x) => Math.round(x.duration) + ' ' + x.invoker + ' ' + x.sourceFunctionName).join('; ')]); }).observe({ type: 'long-animation-frame', buffered: true });
  let deep = 0; const timed = (name, f) => function (...a) { const t = performance.now(); deep++; try { if (!new.target) return f.apply(this, a); const c = Reflect.construct(f, a, new.target); if (name === 'new AudioContext') { CTX.push(c); c.addEventListener('statechange', () => MARKS.push([performance.now(), 'the sound is ' + c.state])); } return c; } finally { if (!--deep) { const d = performance.now() - t; if (d > 0.05) SND.push([t, d, name]); } } };
  for (const C of ['AudioContext', 'OfflineAudioContext']) { const O = window[C]; const N = timed('new ' + C, O); N.prototype = O.prototype; window[C] = N; }
  for (const C of [BaseAudioContext, AudioContext, OfflineAudioContext, AudioNode, AudioParam, AudioScheduledSourceNode, AudioBufferSourceNode]) for (const [k, d] of Object.entries(Object.getOwnPropertyDescriptors(C.prototype))) if (k !== 'constructor' && typeof d.value === 'function') C.prototype[k] = timed(k, d.value);
  for (const [C, k] of [[ConvolverNode, 'buffer'], [AudioBufferSourceNode, 'buffer'], [WaveShaperNode, 'curve'], [PannerNode, 'panningModel']]) { const d = Object.getOwnPropertyDescriptor(C.prototype, k); Object.defineProperty(C.prototype, k, { ...d, set: timed(C.name + '.' + k + ' =', d.set) }); } }`;
for (let round = 0; round < +opt('rounds', 1); round++) {
  const p = await open(url, { pre }); const { ev, send, until } = p;
  let brake; const stop = () => { brake?.kill('SIGTERM'); }; process.on('exit', stop); for (const s of ['SIGTERM', 'SIGINT']) process.once(s, () => process.exit(1));
  const mark = (n) => ev(`MARKS.push([performance.now(), ${JSON.stringify(n)}]), 1`);
  const find = (re) => `[...document.querySelectorAll('button')].find((b) => ${re}.test(b.textContent + ' ' + b.ariaLabel) && b.offsetParent && !b.disabled)`;
  const tap = async (name, re) => { await until(name, find(re)); const [x, y] = await ev(`(() => { const r = ${find(re)}.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); await mark(name);
    await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await wait(70); await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  try {
    if (slow > 1) { brake = spawn('python3', ['-I', new URL('slow.py', import.meta.url).pathname, String(slow), p.profile], { stdio: 'inherit' }); }
    await until('the game (is the build served there?)', `window.nullion?.world?.()`, 30000);
    if (!back) { await tap('skip the intro', '/skip/i'); await wait(3000); }
    await until('the title', `${find('/unwind the stack/i')} && !document.querySelector('.loading')`, 40000); const title = await ev('performance.now()'); if (has('load')) { console.log(`title there after ${(title / 1000).toFixed(2)} s, sound built at ${await ev("(SND.find((s) => s[2] === 'new AudioContext')?.[0] / 1000 || 0).toFixed(2)")} s`); continue; } if (back) await wait(1500); await tap('start', '/unwind the stack/i'); await wait(1500);
    for (const [i, tier] of ['race', 'bitflip'].entries()) {
      await until('a prompt', `[...document.querySelectorAll('input')].some((e) => !e.disabled && e.offsetParent)`); await wait(2500);
      const a = await ev(`(() => { const g = nullion.game(), q = g.current?.() ?? g.rounds[g.phase.round].question, es = g.set.entries((q.question ?? q).id); return (es.find((e) => e.tier === '${tier}') ?? es[0]).name; })()`);
      await ev(`[...document.querySelectorAll('input')].find((e) => !e.disabled && e.offsetParent).focus()`); await mark('type ' + i);
      for (const c of a) { await send('Input.insertText', { text: c }); await wait(60); }
      await wait(150); await mark(`enter ${i} (${tier})`); for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined });
      await until('the reveal', find('/unwind further|backtrace|result|continue/i'), 30000); await wait(1500); if (!i) await tap('go on', '/unwind further|continue/i');
    }
    await mark('end'); const S = await ev('SND'), L = await ev('LOAF'), M = await ev('MARKS');
    console.log(`== round ${round + 1}, slow ${slow}; ms of the page's thread in Web Audio, and frames over 50 ms, after each moment`);
    console.log(`title there after ${(title / 1000).toFixed(1)} s; contexts at the end: ${await ev('CTX.map((c) => c.state).join()')}`); M.unshift([0, 'loading']); for (let i = 0; i < M.length - 1; i++) { const at = (x) => x[0] >= M[i][0] && x[0] < M[i + 1][0], s = S.filter(at), by = {}; for (const [, d, n] of s) { const b = (by[n] ??= [0, 0]); b[0]++; b[1] += d; }
      const top = Object.entries(by).sort((a, b) => b[1][1] - a[1][1]).filter(([, b]) => b[1] > 1).slice(0, 7).map(([n, b]) => `${n} x${b[0]} ${b[1].toFixed(1)}`).join(', ');
      console.log(`${M[i][1].padEnd(20)} ${s.reduce((a, x) => a + x[1], 0).toFixed(0).padStart(4)} ms | ${top}`); for (const l of L.filter((l) => l[0] + l[1] >= M[i][0] && l[0] < M[i + 1][0] && l[0] + l[1] < M[i + 1][0] + 1e9 && at(l))) if (M[i][1] !== 'loading') console.log(`      frame ${l[1].toFixed(0)} ms at +${(l[0] - M[i][0]).toFixed(0)}: ${l[2].slice(0, 230)}`); }
    if (p.errs.length) console.log('errors', p.errs.slice(0, 3));
  } catch (e) { console.log('FAIL', e.message); process.exitCode = 1; } finally { stop(); p.close(); }
}
process.exit();

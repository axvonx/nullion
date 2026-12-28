// A critter's tune in the running game (docs/sound.md, "Critters that play"): silent at the title, begun with the first prompt, held back while
// typing, going on through an answer, and how far the picture is behind the sound. About a minute.
// node tune.mjs <squeeze-daisy|squeeze-idle|organ-daisy|organ-idle> [--rooms workers|frames] [--url U] (serve dist-debug on port 5310 first)
import { open, wait } from './lib.mjs';
const A = process.argv.slice(2), opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; }, pick = A[0], rooms = opt('rooms', 'workers'), organ = pick.startsWith('organ');
const url = `${opt('url', 'http://127.0.0.1:5310/')}?music=${pick}&rooms=${rooms}${organ ? '&depth=11' : ''}`;
// what goes to the speakers is also measured; what a room is told of the song, and when its picture is back
const pre = `if (top === self) { localStorage.setItem('nullion.debug.been-here', '1'); window.LAG = []; window.SONG = []; window.LEVEL = [];
  const real = AudioNode.prototype.connect; AudioNode.prototype.connect = function (to, ...a) { const r = real.call(this, to, ...a); if (to === this.context.destination && this.context instanceof AudioContext) { const c = this.context; if (!c.meter) { window.HEARD = c; c.meter = c.createAnalyser(); c.meter.fftSize = 8192; const b = new Float32Array(8192);
    setInterval(() => { c.meter.getFloatTimeDomainData(b); let s = 0; for (const v of b) s += v * v; LEVEL.push([performance.now(), 10 * Math.log10(s / b.length + 1e-12)]); }, 100); } real.call(this, c.meter); } return r; };
  const W = window.Worker; window.Worker = class extends W { constructor(...a) { super(...a); let sent; this.addEventListener('message', (e) => { if (e.data?.is === 'shown' && sent) { LAG.push(performance.now() - sent); sent = undefined; } }); const post = this.postMessage; this.postMessage = (m, ...r) => { if (m?.do === 'look' && m.look.song !== undefined) sent ??= performance.now(); return post.call(this, m, ...r); }; } }; }`;
const p = await open(url, { pre }), { ev, send, until } = p, bad = [], ok = (what, yes, more = '') => { console.log(`${yes ? 'ok ' : 'BAD'} ${what} ${more}`); if (!yes) bad.push(what); };
const find = (re) => `[...document.querySelectorAll('button')].find((b) => ${re}.test(b.textContent + ' ' + b.ariaLabel) && b.offsetParent && !b.disabled)`;
const touch = async (x, y) => { await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await wait(70); await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
const tap = async (name, re) => { await until(name, find(re), 40000); const [x, y] = await ev(`(() => { const r = ${find(re)}.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); await touch(x, y); };
// the pace is held against the sound's own clock: on a busy machine that one halts now and then, and the wall's does not
const both = () => ev('[nullion.song() ?? null, HEARD.currentTime * 1000, performance.now()]'), song = () => ev('nullion.song()'), level = async (secs) => { const t = await ev('performance.now()'); await wait(secs * 1000); const l = await ev(`LEVEL.filter((x) => x[0] > ${t}).map((x) => x[1])`); return l.sort((a, b) => a - b)[Math.floor(l.length * 0.8)] ?? -120; };
try {
  await until('the game', 'window.nullion?.world?.()', 30000);
  if (organ) { await touch(20, 400); await until('the tune', 'nullion.song() !== undefined', 40000); }
  else { await until('the title', `${find('/unwind the stack/i')} && !document.querySelector('.loading')`, 40000); await wait(2500); ok('nobody plays at the title', (await song()) === undefined); await tap('start', '/unwind the stack/i'); await until('the tune', 'nullion.song() !== undefined', 20000); }
  await wait(1000); // just begun, what is heard is still the end of the rest: the sound is a little late
  const [s0, t0, w0] = await both(); ok('begins at its beginning', s0 < 4, s0.toFixed(2)); await wait(3000); const [s1, t1, w1] = await both(); ok('goes at the pace of the clock', Math.abs(s1 - s0 - (t1 - t0) / 1000) < 0.08, `${(s1 - s0).toFixed(2)} s in ${((t1 - t0) / 1000).toFixed(2)}, ${((w1 - w0) / 1000).toFixed(2)} on the wall`);
  const open_ = await level(4);
  if (!organ) { await ev(`[...document.querySelectorAll('input')].find((e) => !e.disabled && e.offsetParent).focus()`); const typing = (async () => { for (let i = 0; i < 12; i++) { await send('Input.insertText', { text: 'z' }); await wait(450); } })(); await wait(1200); const held = await level(4); await typing; ok('held back while typing', open_ - held > 3, `${open_.toFixed(1)} dB, then ${held.toFixed(1)}`); }
  else console.log('level', open_.toFixed(1), 'dB');
  const [a, ta, wa] = await both(); if (!organ) { await ev(`(() => { const e = [...document.querySelectorAll('input')].find((e) => !e.disabled && e.offsetParent); e.select(); })()`); const name = await ev(`(() => { const g = nullion.game(), q = g.rounds[g.phase.round].question, es = g.set.entries((q.question ?? q).id); return (es.find((e) => e.tier === 'off-by-one') ?? es[0]).name; })()`); await send('Input.insertText', { text: name }); await wait(150); for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined }); }
  const under = await level(5), [b, tb, wb] = await both(), depth = await ev('nullion.game().depth'); if (organ || depth < 3) ok(organ ? 'goes on' : 'goes on through an answer, and is heard', b !== null && under > open_ - 15 && Math.abs(b - a - (tb - ta) / 1000) < 0.08, `depth ${depth}, ${under.toFixed(1)} dB, ${(b - a).toFixed(2)} s in ${((tb - ta) / 1000).toFixed(2)}, ${((wb - wa) / 1000).toFixed(2)} on the wall`); else console.log('left the room at', depth);
  if (rooms === 'workers') { const lag = (await ev('LAG')).sort((x, y) => x - y); ok('the picture is with the sound', lag.length > 20 && lag[Math.floor(lag.length * 0.95)] < 100, `${lag.length} pictures, half within ${lag[lag.length >> 1]?.toFixed(0)} ms, 95 in 100 within ${lag[Math.floor(lag.length * 0.95)]?.toFixed(0)} ms`); }
  ok('no errors', p.errs.length === 0, p.errs.slice(0, 2).join(' | '));
} catch (e) { console.log('FAIL', e.message, p.errs.slice(0, 3)); bad.push('it broke'); } finally { p.close(); }
process.exit(bad.length ? 1 : 0);

// slot.sh node drive.mjs <outdir> <WxH> <tiers,...> [from depth] [query]: plays a real day of the real game over the 3D rooms: starts it, types a real answer of each tier, unwinds, and records the screen.
// -> <outdir>/f/*.jpg with times.json, ffmpeg makes the film; prints how smooth it was. from depth: the day begins that deep (the recorder's own setting).
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [out, size, tierArg, from = '0', query = ''] = process.argv.slice(2), [w, h] = size.split('x').map(Number), tiers = tierArg.split(',');
fs.rmSync(out + '/f', { recursive: true, force: true }); fs.mkdirSync(out + '/f', { recursive: true });
const B = await open('/dev/null', true), wait = (ms) => new Promise((r) => setTimeout(r, ms)); let code = 0; const say = (...a) => console.log(...a);
try {
  await B.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  if (process.env.REDUCED) await B.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await B.send('Page.navigate', { url: `http://localhost:5199/?world=3d&noviewer&load=0${query}` }); B.errs.length = 0;
  const until = async (what, e, max = 90000) => { const t = Date.now(); while (!(await B.ev(`(() => { try { return !!(${e}); } catch { return false; } })()`))) { if (Date.now() - t > max) throw new Error('waited in vain: ' + what); await wait(50); } };
  const t0 = Date.now(); await until('all rooms', 'window.world3d && world3d.loaded'); say(`rooms loaded in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  await B.ev(`(() => { const o = [], step = () => { o.push([performance.now(), world3d.at, world3d.scene.displayDepth, world3d.times.at(-1)]); requestAnimationFrame(step); }; window.REC = o; const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'); window.GPU = g.getParameter(x.UNMASKED_RENDERER_WEBGL); step(); return 1; })()`);
  const films = []; let n = 0;
  if (!process.env.STILL) { B.on((m) => { if (m.method !== 'Page.screencastFrame') return; const f = String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(`${out}/f/${f}`, Buffer.from(m.params.data, 'base64')); films.push([m.params.metadata.timestamp * 1000, f]); B.send('Page.screencastFrameAck', { sessionId: m.params.sessionId }); });
    await B.send('Page.startScreencast', { format: 'jpeg', quality: 85, maxWidth: w, maxHeight: h, everyNthFrame: 1 }); }
  if (+from) await B.ev(`(() => { const g = world3d.game(); world3d.scene.setTarget(${+from}, true); return 1; })()`);
  await wait(800); await B.ev(`[...document.querySelectorAll('button')].find((b) => /unwind the stack/i.test(b.textContent + b.ariaLabel))?.click()`); await wait(1500);
  for (const [i, tier] of tiers.entries()) {
    await until('round ' + i, `world3d.game().phase.kind === 'answering' || world3d.game().phase.kind === 'open' || document.querySelector('input:not([disabled])')?.offsetParent`);
    await wait(900);
    const a = await B.ev(`(() => { const g = world3d.game(), q = g.current?.() ?? g.rounds[g.phase.round].question, es = g.set.entries((q.question ?? q).id); return (es.find((e) => e.tier === '${tier}') ?? es[0]).name; })()`);
    await B.ev(`document.querySelector('.console input, input')?.focus()`); await B.send('Input.insertText', { text: a }); await wait(350);
    for (const type of ['keyDown', 'keyUp']) await B.send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined });
    say(`round ${i + 1}: ${a} (${tier})`);
    await until('the reveal', `[...document.querySelectorAll('button')].some((b) => /unwind further|backtrace|result/i.test(b.textContent) && b.offsetParent && !b.disabled)`, 30000); await wait(1700);
    if (i < tiers.length - 1) await B.ev(`[...document.querySelectorAll('button')].find((b) => /unwind further/i.test(b.textContent) && b.offsetParent).click()`);
    say('  depth', await B.ev('world3d.scene.displayDepth.toFixed(1) + ", camera " + world3d.at.toFixed(2)'));
  }
  if (!process.env.STILL) await B.send('Page.stopScreencast'); const R = await B.ev('window.REC'), gaps = R.slice(1).map((x, i) => x[0] - R[i][0]).sort((a, b) => a - b), T = (await B.ev('world3d.times')).sort((a, b) => a - b), q = (l, p) => l[Math.floor((l.length - 1) * p)].toFixed(1);
  say(await B.ev('GPU')); say(`frames ${R.length}: gap ms median ${q(gaps, 0.5)}, 95 % ${q(gaps, 0.95)}, longest ${q(gaps, 1)}; drawing the world ms median ${q(T, 0.5)}, 95 % ${q(T, 0.95)}, longest ${q(T, 1)}; ${films.length} pictures`);
  films.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(out + '/list.txt', films.map(([t, f], i) => `file 'f/${f}'\nduration ${Math.max(0.001, ((films[i + 1]?.[0] ?? t + 40) - t) / 1000).toFixed(3)}`).join('\n')); fs.writeFileSync(out + '/rec.json', JSON.stringify(R));
} catch (e) { say('FAIL', e.message); code = 1; await B.send('Page.captureScreenshot', { format: 'png' }).then((r) => fs.writeFileSync(out + '/fail.png', Buffer.from(r.result.data, 'base64'))); }
if (B.errs.length) { say('page errors:', [...new Set(B.errs)].slice(0, 4).join('\n').slice(0, 1200)); code = 1; }
await B.close(); process.exit(code);

// Check a built set-piece page and shoot its parts. Fails (exit 1) on any problem.
//   node tools/check.mjs <page.html> <shots-dir> [sceneId,...]
// It starts its own muted headless Chrome on a fresh profile and always stops it.
// Shots per scene: <id>-refs.png, -takes.png, -thumbs.png, -v1/-v2/-v3/-props.png, -motion-0..3.png (v3 over time).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [pagePath, outDir, onlyArg] = process.argv.slice(2);
// CHECK_PART=page runs only the page-wide tests (scroll, pick bar, grades, menus, feedback, images, colours, persist);
// CHECK_PART=scenes only the per-scene rules and shots (for the ids given, or all). tools/check-fast.mjs runs the two.
const PART = process.env.CHECK_PART ?? 'all';
if (!['all', 'page', 'scenes'].includes(PART)) { console.error('CHECK_PART must be all, page or scenes, got ' + PART); process.exit(2); }
const T0 = Date.now(), lap = (what) => console.log(`time: ${what} ${((Date.now() - T0) / 1000).toFixed(0)} s`);
if (!pagePath || !outDir) { console.error('usage: node tools/check.mjs <page.html> <shots-dir> [sceneId,...]'); process.exit(2); }
fs.mkdirSync(outDir, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'spcheck-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
  `--user-data-dir=${profile}`, '--window-size=1280,900', '--allow-file-access-from-files', 'about:blank',
], { stdio: 'ignore' });
const problems = [];
let ws;
const exited = new Promise((r) => chrome.once('exit', r));
let stopped = false;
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
  // CHECK_DIM=half|off checks the page under that in-game dim choice (the pick bar's), CHECK_DEPTH=0 at the game's colours
  const pre = [['nullion.fidelity.dim', process.env.CHECK_DIM ?? 'game'], ['nullion.fidelity.depth', process.env.CHECK_DEPTH ?? '2']];
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try { ${pre.map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)}, ${JSON.stringify(v)});`).join('')} } catch {}` }); // a sandboxed page has no storage
  // an http URL is checked as served, e.g. by a server that sends Lavish's sandbox header (opaque origin, no storage)
  await send('Page.navigate', { url: /^https?:/.test(pagePath) ? pagePath : 'file://' + path.resolve(pagePath) });
  for (let k = 0; k < 200; k++) { await new Promise((r) => setTimeout(r, 150)); if (await evalJS('!!window.SP_READY').catch(() => false)) break; }
  if (!(await evalJS('!!window.SP_READY'))) problems.push('the page never finished building (window.SP_READY unset)');
  await evalJS('window.SP_BUILD_ALL()');
  lap('page built');
  if (PART !== 'scenes') {
  // scrolling the whole page with the wheel: nothing may move under the reader (cumulative layout shift <= 0.01) and no
  // frame may take over 100 ms (a 60 Hz page wants 17 ms; 100 ms is a visible hitch, with headroom for a busy machine)
  {
    await evalJS(`window.scrollTo(0, 0); window.SP_SLOW.length = 0; window.__ls = []; window.__fr = []; window.__t0 = performance.now();
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput && e.startTime >= window.__t0) window.__ls.push(e); }).observe({ type: 'layout-shift', buffered: true });
      (function f(t) { if (window.__fr === null) return; window.__fr.push(t); requestAnimationFrame(f); })(performance.now()); 1`);
    const total = await evalJS('document.documentElement.scrollHeight');
    for (let y = 0, k = 0; y < total && k < 600; k++) {
      await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 640, y: 450, deltaX: 0, deltaY: 300 });
      await new Promise((r) => setTimeout(r, 40)); y = await evalJS('scrollY + innerHeight');
    }
    await new Promise((r) => setTimeout(r, 300));
    const sc = await evalJS(`(() => { const fr = window.__fr; window.__fr = null; let worst = 0, at = 0; for (let i = 1; i < fr.length; i++) if (fr[i] - fr[i - 1] > worst) { worst = fr[i] - fr[i - 1]; at = fr[i]; }
      const cls = window.__ls.reduce((a, e) => a + e.value, 0), src = window.__ls.flatMap((e) => (e.sources || []).map((s) => (s.node?.closest?.('section')?.id ?? '') + ' ' + (s.node?.tagName ?? s.node?.nodeName ?? '')));
      return { cls, worst: Math.round(worst), frames: fr.length, src: [...new Set(src)].slice(0, 5), end: scrollY + innerHeight >= document.documentElement.scrollHeight - 2 }; })()`);
    if (!sc.end) problems.push('scroll: the wheel did not reach the end of the page');
    if (sc.frames < 50) problems.push(`scroll: only ${sc.frames} frames recorded while scrolling`);
    console.log(`scroll: ${sc.frames} frames, worst ${sc.worst} ms, layout shift ${sc.cls.toFixed(4)}`);
    if (sc.cls > 0.01) problems.push(`scroll: layout shifted by ${sc.cls.toFixed(3)} while scrolling (want <= 0.01): ${sc.src.join(', ')}`);
    if (sc.worst > 100) {
      const slow = await evalJS(`window.SP_SLOW.slice().sort((a, b) => b.ms - a.ms).slice(0, 6).map((s) => s.name + ' ' + s.ms + ' ms').join('; ')`);
      problems.push(`scroll: a frame took ${sc.worst} ms while scrolling (budget 100 ms); slowest work: ${slow}`);
    }
    await evalJS('window.scrollTo(0, 0), 1');
  }
  // the pick bar: whatever is selected on each card (version and shot) queues to Lavish as one prompt, every layer in it
  const pickRes = await evalJS(`(() => {
    const bar = document.getElementById('pickbar'); if (!bar) return 'no #pickbar';
    if (getComputedStyle(bar).position !== 'fixed') return 'the pick bar is not fixed to the screen';
    if (document.querySelector('.pickrow')) return 'a separate pick row is back (owner: queue whatever is selected)';
    const layer = Object.keys(window.SP_LAYERS).find((l) => document.querySelectorAll('#sp-' + l + ' .shots .shot').length > 1);
    if (!layer) return 'no layer with two shots to select';
    const sec = document.getElementById('sp-' + layer), shots = sec.querySelectorAll('.shots .shot');
    if (sec.querySelector('.shots').compareDocumentPosition(sec.querySelector('.viewer')) !== Node.DOCUMENT_POSITION_FOLLOWING) return 'the shot picker is not above the picture';
    const k = window.SP_LAYERS[layer].st.shot === 1 ? 0 : 1; shots[k].click();
    const calls = []; const real = window.lavish; window.lavish = { queuePrompt: (t, o) => calls.push([t, o]) };
    bar.querySelector('button').click(); window.lavish = real;
    if (calls.length !== 1) return 'Queue picks made ' + calls.length + ' queuePrompt calls';
    const picks = calls[0][1]?.data?.picks ?? [];
    const want = Object.values(window.SP_ORDER).filter((ids) => ids.length).length;
    if (picks.length !== want) return 'the queue holds ' + picks.length + ' layers, not all ' + want;
    const pk = picks.find((p) => p.layer === layer);
    if (!pk || pk.version !== window.SP_LAYERS[layer].st.id || pk.shot !== k) return 'the queued pick is not what is selected (' + layer + ' shot ' + k + '): ' + JSON.stringify(pk);
    // a pick carries what draws it, recommended or not: grade preset, adjustments and effects, palette, pixel size
    if (!pk.grade || typeof pk.grade.preset !== 'string' || !pk.grade.adj || !pk.grade.fx || typeof pk.grade.keep !== 'boolean') return 'the queued pick has no full grade: ' + JSON.stringify(pk);
    if (!pk.gradeSource || !Number.isFinite(pk.pixelSize)) return 'the queued pick has no grade source or pixel size: ' + JSON.stringify(pk);
    const pg = calls[0][1].data.page; if (!pg || !pg.colours || !pg.inGameDim) return 'the queue misses the page settings: ' + JSON.stringify(pg);
    if (!calls[0][0].includes("grade (") || !/^Page: colours/.test(calls[0][0])) return 'the queued text lacks the grade or page line: ' + calls[0][0];
    window.__queuedText = calls[0][0];
    if (!/Queued/.test(bar.textContent)) return 'the bar does not say the picks were queued';
    return 'ok';
  })()`);
  if (pickRes !== 'ok') problems.push('pick bar: ' + pickRes);
  else if (process.env.SHOW_QUEUE) console.log('queued text:\n' + await evalJS('window.__queuedText'));
  // every layer as it opens, under its recommended grade: no scoped effect may sit on materials that are not there
  // every shot of every layer's open version draws in the game with the new props (owner, 2026-12-21: the shot picker
  // shows any shot in the game, so a props map fitted to the agent's pick alone is not enough)
  const shotFails = await evalJS(`(() => {
    const out = [];
    for (const [l, b] of Object.entries(window.SP_LAYERS)) {
      const keep = { id: b.st.id, shot: b.st.shot, stage: b.st.stage };
      const n = document.querySelectorAll('#sp-' + l + ' .shots .shot').length;
      for (let k = 0; k < n; k++) { try { b.show({ stage: 'props3d', shot: k, t: 0 }, false); } catch (e) { out.push(b.st.id + ' shot ' + (k + 1) + ': ' + e.message); } }
      b.show(keep, false);
    }
    return out;
  })()`);
  for (const f of shotFails) problems.push('shot in the game: ' + f);
  // (the owner's own grades are theirs as queued: an empty region there is reported to them, not failed here)
  const ownEmpty = await evalJS(`Object.entries(window.SP_LAYERS).filter(([l]) => window.SP_CHOICES[l]?.grade).flatMap(([l, b]) => Object.entries(b.gradeDebug().grade?.notes ?? {}).map(([k, n]) => l + ': ' + k + ' ' + n))`);
  for (const n of ownEmpty) console.log('owner grade with an empty region (tell the owner): ' + n);
  const recNotes = await evalJS(`Object.entries(window.SP_LAYERS).filter(([l]) => !window.SP_CHOICES[l]?.grade).flatMap(([l, b]) => Object.entries(b.gradeDebug().grade?.notes ?? {}).map(([k, n]) => l + ' (' + b.st.id + '): ' + k + ' ' + n))`);
  for (const n of recNotes) problems.push('recommended grade: a material region is empty: ' + n);
  // the grade panel, driven through its real controls: each change must change the in-game frame, a band-scoped warp
  // must stay in its band, Reset must bring the recommended frame back, and Queue picks must carry the grade
  const gradeRes = await evalJS(`(async () => {
    const layer = window.SP_LAYERS.browser ? 'browser' : Object.keys(window.SP_LAYERS)[0], L = window.SP_LAYERS[layer], sec = document.getElementById('sp-' + layer);
    const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const cv = sec.querySelector('canvas.main'), px = () => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data.slice();
    const changed = (a, b) => { const rows = new Set(); for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) rows.add(Math.floor(i / 4 / cv.width)); return rows; };
    const q = (sel) => { const e = sec.querySelector('.grade ' + sel); if (!e) throw new Error('no grade control ' + sel); return e; };
    const slide = (sel, v) => { const e = q(sel); e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); };
    sec.querySelector('[data-stage="props"]').click(); L.show({ t: 1 }); await frame();
    if (q('.reset').disabled === false) return 'Reset is enabled before any change';
    const A = px(), out = [];
    // an effect that is off on this layer (whatever its recommendation), with the slider that moves it most
    const TRY = [['vignette', 'strength', 1], ['scanlines', 'opacity', 0.7], ['grain', 'amount', 0.3]];
    const pickFx = TRY.find(([k]) => !q('[data-on="' + k + '"]').checked); if (!pickFx) return 'vignette, scanlines and grain are all on before the test';
    const [fxk, fxp, fxv] = pickFx;
    q('[data-on="' + fxk + '"]').click(); await frame(); const B = px();
    if (!changed(A, B).size) out.push('turning on ' + fxk + ' changed nothing');
    slide('[data-k="fx.' + fxk + '.' + fxp + '"]', fxv); await frame(); const C = px();
    if (!changed(B, C).size) out.push('the ' + fxk + ' ' + fxp + ' slider changed nothing');
    const sel = q('[data-preset]'); sel.value = sel.value === 'night' ? 'vivid' : 'night'; sel.dispatchEvent(new Event('change', { bubbles: true })); await frame(); const D = px();
    if (!changed(C, D).size) out.push('changing the preset changed nothing');
    slide('[data-k="adj.bright"]', 0.3); await frame(); const E = px();
    if (!changed(D, E).size) out.push('the Brightness slider changed nothing');
    // the ripple on with its settings open, whether or not this layer's recommendation already has it
    if (!q('[data-on="ripple"]').checked) { q('[data-on="ripple"]').click(); await frame(); }
    if (!sec.querySelector('.grade [data-mode="band"][data-fx="ripple"]')) { q('[data-open="ripple"]').click(); await frame(); }
    q('[data-mode="band"][data-fx="ripple"]').click(); await frame();
    slide('[data-k="fx.ripple.region.bottom"]', 1); slide('[data-k="fx.ripple.region.top"]', 0.6); slide('[data-k="fx.ripple.region.soft"]', 0);
    slide('[data-k="fx.ripple.amp"]', 5); await frame(); const F1 = px();
    q('[data-on="ripple"]').click(); await frame(); const F0 = px();
    const rows = [...changed(F0, F1)];
    if (!rows.length) out.push('the band-scoped Water ripple changed nothing');
    else if (Math.min(...rows) < Math.floor(cv.height * 0.6) - 1) out.push('the Water ripple in a band from 60 % down changed row ' + Math.min(...rows));
    const calls = [], real = window.lavish; window.lavish = { queuePrompt: (t, o) => calls.push([t, o]) };
    document.querySelector('#pickbar button').click(); window.lavish = real;
    if (!(calls.length === 1 && calls[0][1].data?.grades?.[layer]?.fx?.[fxk] && /Grades/.test(calls[0][0]))) out.push('Queue picks does not carry the changed grade');
    q('.reset').click(); await frame(); const Z = px();
    if (changed(A, Z).size) out.push('Reset this layer did not bring back the recommended frame');
    return out.length ? out.join('; ') : 'ok';
  })()`);
  if (gradeRes !== 'ok') problems.push('grade panel: ' + gradeRes);
  // the pick bar's Colours and In-game dim menus work without storage or a reload (Lavish's sandbox): each change must
  // change the frame in place
  const menuRes = await evalJS(`(async () => {
    const layer = Object.keys(window.SP_LAYERS).find((l) => window.SP_ORDER[l]?.some((id) => !id.endsWith('3t'))); if (!layer) throw new Error('pick bar menus: no layer has a canvas-drawn version to test on'); // archived versions leave some layers 3T-only
    const keep0 = { ...window.SP_LAYERS[layer].st }; // put the layer back as it was: later tests read the view the page opens with
    const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const px = () => { const c = document.querySelector('#sp-' + layer + ' canvas.main'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.slice(); };
    const same = (a, b) => a.every((v, i) => v === b[i]);
    const [depthSel, dimSel] = document.querySelectorAll('#pickbar .depth select'), out = [];
    const pick = (sel, v) => { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); };
    const d0 = depthSel.value, m0 = dimSel.value;
    // a canvas-drawn version: a textured 3T take paints its own colours after the palette snap
    const vid = window.SP_ORDER[layer].find((id) => !id.endsWith('3t'));
    window.SP_LAYERS[layer].show({ id: vid, shot: window.SP_SCENES[vid].pick, stage: 'v3', t: 1 }); await frame(); const A = px();
    pick(depthSel, d0 === '0' ? '2' : '0'); await frame(); const B = px();
    if (same(A, B)) out.push('changing Colours did not change the frame');
    pick(depthSel, d0); await frame();
    if (!same(A, px())) out.push('setting Colours back did not bring the frame back');
    // the in-game dim only matters under the Game today grade
    const sec = () => document.getElementById('sp-' + layer), ps = sec().querySelector('.grade [data-preset]');
    ps.value = 'game'; ps.dispatchEvent(new Event('change', { bubbles: true }));
    window.SP_LAYERS[layer].show({ stage: 'props', t: 1 }); await frame(); const C = px();
    pick(dimSel, m0 === 'off' ? 'game' : 'off'); await frame(); const D = px();
    if (same(C, D)) out.push('changing In-game dim did not change the in-game frame');
    pick(dimSel, m0); await frame();
    sec().querySelector('.grade .reset').click(); window.SP_LAYERS[layer].show({ id: keep0.id, shot: keep0.shot, stage: keep0.stage, t: keep0.t }); await frame();
    return out.length ? out.join('; ') : 'ok';
  })()`);
  if (menuRes !== 'ok') problems.push('pick bar menus: ' + menuRes);
  // a material-scoped warp moves only its materials' pixels (internet's ripple: the sea, never the shingle), on the view
  // the page opens with; unticking a material takes the effect off it; an open effect outlines its region on the overlay
  const scopeRes = await evalJS(`(async () => {
    const layer = 'internet', L = window.SP_LAYERS[layer], sec = document.getElementById('sp-' + layer); if (!L) return 'ok';
    const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const cv = sec.querySelector('canvas.main'), px = () => cv.getContext('2d').getImageData(0, 0, 300, 170).data.slice();
    const q = (sel) => { const e = sec.querySelector('.grade ' + sel); if (!e) throw new Error('no grade control ' + sel); return e; };
    const out = [], base = (n) => n.replace(/~.*$/, '');
    const moved = (a, b, keep, what) => { // pixels that changed where keep(i) is false
      let bad = 0, n = 0; for (let i = 0; i < a.length / 4; i++) if (a[i * 4] !== b[i * 4] || a[i * 4 + 1] !== b[i * 4 + 1] || a[i * 4 + 2] !== b[i * 4 + 2]) { n++; if (!keep(i)) bad++; }
      return { bad, n };
    };
    // the sea is internet/a3t (the owner's earlier pick, its recommended grade has the sea ripple); later versions (x: the summit) have no sea
    const was = { id: L.st.id, shot: L.st.shot }, sea = { version: 'internet/a3t', shot: 0 };
    if (!window.SP_ORDER.internet.includes(sea.version)) throw new Error('scoped effects: internet/a3t, the sea version, is gone; move this test to another material-scoped effect');
    if (L.st.id !== sea.version) { L.show({ id: sea.version, shot: sea.shot }, false); await frame(); }
    const rip = document.querySelector('#sp-internet .grade [data-on="ripple"]');
    if (!rip?.checked) return 'internet ' + L.st.id + ' opens without its recommended ripple';
    for (const t of [1, 2.3]) {
      L.show({ t }); await frame(); const on = px(), d = L.gradeDebug(), mats = new Set(['seaF', 'seaN']);
      if (!d.mat) return 'internet ' + L.st.id + ': no material map for the ripple';
      q('[data-on="ripple"]').click(); await frame(); const off = px();
      const r = moved(on, off, (i) => mats.has(base(d.mat.names[d.mat.ramp[i]])));
      if (!r.n) out.push('t=' + t + ': the ripple moved nothing');
      if (r.bad) out.push('t=' + t + ': the ripple moved ' + r.bad + ' pixels that are not sea');
      q('.reset').click(); await frame();
    }
    // untick seaN: no seaN pixel may differ from the frame without the ripple
    L.show({ t: 1.6 }); await frame();
    q('[data-open="ripple"]').click(); await frame();
    const ov = sec.querySelector('canvas.fx').getContext('2d').getImageData(0, 0, 600, 340).data; let outl = 0;
    for (let i = 0; i < ov.length; i += 4) if (ov[i] === 0x5f && ov[i + 1] === 0xe0 && ov[i + 2] === 0xff) outl++;
    if (!outl) out.push('the open ripple shows no outline of its region');
    q('[data-mat="seaN"]').click(); await frame(); const un = px(), d2 = L.gradeDebug();
    q('[data-on="ripple"]').click(); await frame(); const off2 = px();
    const r2 = moved(un, off2, (i) => base(d2.mat.names[d2.mat.ramp[i]]) !== 'seaN');
    if (r2.bad) out.push('after unticking seaN the ripple still moved ' + r2.bad + ' seaN pixels');
    q('.reset').click(); L.show({ t: null }); await frame();
    if (L.st.id !== was.id) { L.show(was, false); await frame(); }
    return out.length ? out.join('; ') : 'ok';
  })()`);
  if (scopeRes !== 'ok') problems.push('scoped effects: ' + scopeRes);
  // per-layer feedback, driven through the cards: type, mark, queue; changes first, then accepted, then notes
  const fbRes = await evalJS(`(() => {
    const card = (l) => document.getElementById('sp-' + l);
    // accepted layers start on Accept this (owner, round 9); the test drives three that don't
    const pre = Object.keys(window.SP_CHOICES).filter((l) => window.SP_CHOICES[l].mark === 'accept');
    for (const l of pre) if (window.SP_LAYERS[l] && !card(l).querySelector('.feedback [data-mark="accept"]').classList.contains('on')) return l + ' is accepted but does not start on Accept this';
    const ls = Object.keys(window.SP_LAYERS).filter((l) => !pre.includes(l)).slice(0, 3); if (ls.length < 3) return 'ok';
    const type = (l, v) => { const t = card(l).querySelector('.feedback textarea'); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); };
    const mark = (l, m) => card(l).querySelector('.feedback [data-mark="' + m + '"]').click();
    type(ls[0], 'looks right'); mark(ls[0], 'accept');
    mark(ls[1], 'changes'); type(ls[1], 'the sea is too dark');
    type(ls[2], 'just a thought');
    const bar = document.getElementById('pickbar');
    if (!new RegExp('1</b> to change, <b>' + (1 + pre.length) + '</b> accepted, <b>1</b> note').test(bar.querySelector('.count').innerHTML)) return 'the bar count does not show the feedback: ' + bar.querySelector('.count').textContent;
    const calls = [], real = window.lavish; window.lavish = { queuePrompt: (t, o) => calls.push([t, o]) };
    bar.querySelector('button').click(); window.lavish = real;
    const out = [], [text, o] = calls[0] ?? [];
    if (calls.length !== 1) out.push(calls.length + ' queuePrompt calls');
    else {
      const fb = (o.data.feedback ?? []).filter((f) => ls.includes(f.layer)), fbPre = (o.data.feedback ?? []).filter((f) => pre.includes(f.layer));
      if (fbPre.length !== pre.length || !fbPre.every((f) => f.mark === 'accept')) out.push('the accepted layers are not all sent as accepted: ' + JSON.stringify(fbPre.map((f) => [f.layer, f.mark])));
      if (fb.map((f) => f.mark + ':' + f.layer).join(' ') !== ['changes:' + ls[1], 'accept:' + ls[0], 'note:' + ls[2]].join(' ')) out.push('data.feedback order or marks: ' + JSON.stringify(fb.map((f) => [f.layer, f.mark])));
      if (!fb.every((f) => f.version && f.stage && f.grade)) out.push('a feedback entry lacks the version, pass or grade it was about');
      const i1 = text.indexOf('Request changes (1)'), i2 = text.indexOf('Accepted (' + (1 + fbPre.length) + ')'), i3 = text.indexOf('Notes (1)');
      if (!(i1 >= 0 && i1 < i2 && i2 < i3)) out.push('the queued text is not grouped changes, accepted, notes');
      if (!text.includes('the sea is too dark') || !text.includes('looks right') || !text.includes('just a thought')) out.push('the queued text lacks a feedback text');
    }
    type(ls[0], ''); mark(ls[0], 'accept'); type(ls[1], ''); mark(ls[1], 'changes'); type(ls[2], '');
    if (/to change|note/.test(bar.querySelector('.count').textContent) || (pre.length && !bar.querySelector('.count').innerHTML.includes(pre.length + '</b> accepted'))) out.push('clearing the feedback did not clear the bar back to the accepted layers');
    return out.length ? out.join('; ') : 'ok';
  })()`);
  if (fbRes !== 'ok') problems.push('feedback: ' + fbRes);
  // pixel size: coarser works on any version; finer draws real detail on a 3T version and is refused on a canvas one
  const pxRes = await evalJS(`(async () => {
    const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), out = [];
    const tl = Object.keys(window.SP_LAYERS).find((l) => window.SP_LAYERS[l].st.id.endsWith('3t'));
    const cl = Object.keys(window.SP_LAYERS).find((l) => !window.SP_ORDER[l].some((id) => id.endsWith('3t')));
    const setPx = (l, w) => { const e = document.querySelector('#sp-' + l + ' .grade [data-px]'); const k = window.SP_PX_SIZES.indexOf(w); if (k < 0) throw new Error('pixel size ' + w + ' is not on the slider'); e.value = String(k); e.dispatchEvent(new Event('input', { bubbles: true })); };
    const main = (l) => document.querySelector('#sp-' + l + ' canvas.main');
    for (const l of [tl, cl].filter(Boolean)) {
      window.SP_LAYERS[l].show({ t: 1 }); await frame();
      setPx(l, 150); await frame();
      const c = main(l); if (c.width !== 150 || c.height !== 85) out.push(l + ': pixel size 150 drew ' + c.width + 'x' + c.height);
      const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, cols = new Set(); for (let i = 0; i < d.length; i += 4) cols.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]);
      if (cols.size < 3) out.push(l + ': pixel size 150 is nearly blank');
      setPx(l, 600); await frame();
      const f = main(l), note = !document.querySelector('#sp-' + l + ' .px-note').hidden;
      if (l === tl) {
        if (f.width !== 600 || f.height !== 340) out.push(l + ' (3T): pixel size 600 drew ' + f.width + 'x' + f.height);
        else { // real detail: many 2x2 blocks are not one colour (an upscaled game frame would have none)
          const q = f.getContext('2d').getImageData(0, 0, 600, 340).data; let mixed = 0;
          for (let y = 0; y < 340; y += 2) for (let x = 0; x < 600; x += 2) { const a = (y * 600 + x) * 4, b = a + 4, c2 = a + 2400, e = c2 + 4; if (q[a] !== q[b] || q[a] !== q[c2] || q[a] !== q[e] || q[a + 1] !== q[e + 1]) mixed++; }
          if (mixed < 2000) out.push(l + ' (3T): pixel size 600 looks upscaled (' + mixed + ' mixed blocks)');
        }
        if (note) out.push(l + ' (3T): shows the canvas-only note');
      } else {
        if (f.width !== 300) out.push(l + ' (canvas): pixel size 600 drew ' + f.width + ' wide, want the game size');
        if (!note) out.push(l + ' (canvas): no note that it draws at the game size');
      }
      const calls = [], real = window.lavish; window.lavish = { queuePrompt: (t, o) => calls.push([t, o]) };
      document.querySelector('#pickbar button').click(); window.lavish = real;
      if (calls[0]?.[1]?.data?.pixelSizes?.[l] !== 600 || !/Pixel sizes/.test(calls[0]?.[0] ?? '')) out.push(l + ': Queue picks does not carry the pixel size');
      document.querySelector('#sp-' + l + ' .grade .reset').click(); await frame();
      if (main(l).width !== 300) out.push(l + ': Reset this layer did not bring back the game size');
      window.SP_LAYERS[l].show({ t: null });
    }
    if (!tl) out.push('no layer opens on a 3T version');
    return out.length ? out.join('; ') : 'ok';
  })()`);
  if (pxRes !== 'ok') problems.push('pixel size: ' + pxRes);
  // image sources start collapsed on every card
  const srcOpen = await evalJS(`[...document.querySelectorAll('details.sources')].filter((d) => d.open).length + '/' + document.querySelectorAll('section.sp:not(.broken) .about').length + '/' + document.querySelectorAll('details.sources').length`);
  { const [o, cards, n] = srcOpen.split('/').map(Number); if (o) problems.push(`image sources: ${o} cards open them on load`); if (n !== cards) problems.push(`image sources: ${n} collapsible blocks for ${cards} cards`); }
  lap('page tests');
  }
  // every image the page shows must load (they are sibling files in assets/ now, not inlined)
  // the page loads images lazily (owner's Lavish tab: 600 at once timed out); the check loads them all
  await evalJS('for (const i of document.images) i.loading = "eager"; 1');
  for (let k = 0; k < 60; k++) { if (await evalJS('[...document.images].every((i) => i.complete)')) break; await new Promise((r) => setTimeout(r, 250)); }
  const broken = await evalJS('[...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.getAttribute("src")).slice(0, 5)');
  if (broken.length) problems.push(`images that did not load: ${broken.join(', ')}`);
  else {
    const ids = PART === 'page' ? [] : onlyArg ? onlyArg.split(',') : null, pageWide = PART !== 'scenes' && !onlyArg;
    const res = await evalJS(`(${inPage.toString()})(${JSON.stringify(ids)}, ${pageWide})`);
    problems.push(...res.problems);
    for (const sid of res.ids) {
      const [layer, v] = sid.split('/'), tag = `${layer}-${v}`, S = `#sp-${layer}`;
      const shoot = async (sel, name) => {
        const box = await evalJS(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; e.scrollIntoView(); const r = e.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; })()`);
        if (!box || !box.w || !box.h) { problems.push(`${sid}: nothing to shoot at ${sel}`); return; }
        await new Promise((r) => setTimeout(r, 120));
        const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: snapClip(box) });
        fs.writeFileSync(path.join(outDir, `${tag}-${name}.png`), Buffer.from(shot.result.data, 'base64'));
      };
      const show = (o) => evalJS(`window.SP_LAYERS[${JSON.stringify(layer)}].show(${JSON.stringify(o)}), window.SP_DRAIN(), 1`); // thumbnails draw in queued jobs
      await show({ id: sid, shot: await evalJS(`window.SP_SCENES[${JSON.stringify(sid)}].pick`), t: 0, notes: false, stage: 'v3' });
      await shoot(`${S} .shots`, 'shots'); await evalJS(`document.querySelector('${S} details.sources').open = true, 1`); await shoot(`${S} .refs`, 'refs'); await evalJS(`document.querySelector('${S} details.sources').open = false, 1`); await shoot(`${S} ul.takes`, 'takes');
      for (const st of ['v1', 'v2', 'v3', 'props']) { await show({ stage: st }); await shoot(`${S} .viewer`, st); }
      // the layer's new props on this version's map: it must have a map, and the pick must seat at least 3 of them
      try {
        await show({ stage: 'props3d' }); await shoot(`${S} .viewer`, 'props3d');
        const n = await evalJS(`(window.PL.placed[${JSON.stringify(sid + '|C3d')}]?.placed ?? []).length`);
        if (n < 3) problems.push(`${sid}: new props: only ${n} props find a spot on the map in the picked shot (want 3 or more)`);
      } catch (e) { problems.push(`${sid}: new props: ${e.message.split('\n')[0]}`); }
      await show({ stage: 'v3' });
      for (let k = 0; k < 4; k++) { await show({ t: k * 1.5 }); await shoot(`${S} .viewer`, `motion-${k}`); }
      await show({ t: null });
    }
    lap(`scenes (${res.ids.length})`);
  }
  if (PART !== 'scenes') {
  // a layer's own Colours: "most" recompiles that layer with more colours, and leaves the page's setting alone
  {
    const res = await evalJS(`(async () => {
      const l = Object.keys(window.SP_LAYERS)[0], sec = () => document.querySelector('#sp-' + l);
      const cols = () => { const d = sec().querySelector('canvas.main').getContext('2d').getImageData(0, 0, 300, 170).data, s = new Set(); for (let i = 0; i < d.length; i += 4) s.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); return s.size; };
      window.SP_LAYERS[l].show({ t: 0, stage: 'v3' }); const a = cols();
      const sel = sec().querySelector('[data-depth]'); if (!sel) return 'no Colours select in ' + l;
      const want = (sec().querySelector('[data-depth]').value || document.querySelector('#pickbar .depth select').value) === '3' ? '0' : '3'; // the opposite end from what draws now
      sel.value = want; sel.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 300)); window.SP_LAYERS[l].show({ t: 0, stage: 'v3' }); const b = cols();
      const sel2 = sec().querySelector('[data-depth]'); if (sel2.value !== want) return 'the Colours select did not keep ' + want + ' after the rebuild';
      sel2.value = ''; sel2.dispatchEvent(new Event('change', { bubbles: true })); await new Promise((r) => setTimeout(r, 300));
      return (want === '3' ? b > a : b < a) ? 'ok' : l + ': Colours ' + want + ' drew ' + b + ' colours, the page setting ' + a;
    })()`);
    if (res !== 'ok') problems.push('layer colours: ' + res);
  }
  // persistence across Lavish's reloads: choices mirror into #lavish-state (a [data-lavish-question] Lavish keeps for the
  // tab), and replaying those fields after a reload, as Lavish does, brings the pick, grade and feedback back
  {
    const layer = await evalJS(`Object.keys(window.SP_LAYERS)[0]`), L = JSON.stringify(layer);
    const fields = await evalJS(`(() => {
      const sh = document.querySelectorAll('#sp-' + ${L} + ' .shots .shot'), k = window.SP_LAYERS[${L}].st.shot === 1 ? 0 : 1; sh[k].click();
      const fb = document.querySelector('#sp-' + ${L} + ' .feedback'); const ta = fb.querySelector('textarea');
      ta.value = 'persist check'; ta.dispatchEvent(new Event('input', { bubbles: true })); fb.querySelector('[data-mark="changes"]').click();
      const box = document.getElementById('lavish-state');
      if (!box || box.dataset.lavishQuestion !== 'page state') return null;
      return { pick: k, fields: [...box.querySelectorAll('textarea')].map((t, i) => ({ question: 'page state', index: i, value: t.value, checked: null })) };
    })()`);
    if (!fields || !fields.fields.length) problems.push('persist: choices are not mirrored into #lavish-state');
    else {
      await send('Page.reload', {});
      for (let k = 0; k < 200; k++) { await new Promise((r) => setTimeout(r, 150)); if (await evalJS('!!window.SP_READY').catch(() => false)) break; }
      const got = await evalJS(`(() => {
        window.postMessage({ type: 'lavish:restoreReviewState', state: { card: null, fields: ${JSON.stringify(fields.fields)} } }, '*');
        return new Promise((res) => setTimeout(() => {
          const sec = document.querySelector('#sp-' + ${L});
          res({ pick: window.SP_LAYERS[${L}].st.shot === ${JSON.stringify(fields.pick)} && !!sec.querySelectorAll('.shots .shot')[${JSON.stringify(fields.pick)}]?.classList.contains('on'), text: sec.querySelector('.feedback textarea').value, mark: !!sec.querySelector('.feedback [data-mark="changes"].on'), bar: document.getElementById('pickbar').textContent });
        }, 1500));
      })()`);
      if (!got.pick || got.text !== 'persist check' || !got.mark) problems.push('persist: after a reload and Lavish\'s replay the card lost its choices: ' + JSON.stringify(got));
      else console.log('persist: pick, feedback and marker came back after a reload');
    }
  }
  }
} catch (e) { problems.push('checker: ' + e.message); }
await stop();
if (problems.length) { console.log('PROBLEMS\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('ok: no problems; shots in ' + outDir);
process.exit(0);

// Layout can put an element on a half pixel (e.g. y = 289.5); a clip there pulls in a row of the page around it.
function snapClip(b) { const x = Math.ceil(b.x), y = Math.ceil(b.y); return { x, y, width: Math.floor(b.x + b.w) - x, height: Math.floor(b.y + b.h) - y, scale: 1 }; }

// Runs in the page. Every rule here mirrors docs/art-process/steps.md (AP-1 to AP-9) or a style rule.
function inPage(only, pageWide) {
  const problems = [];
  const ids = only ?? Object.values(window.SP_ORDER).flat();
  for (const e of window.SP_ERRORS) problems.push('scene error: ' + e);
  if (pageWide) for (const [layer, vs] of Object.entries(window.SP_ORDER)) if (vs.length < 2 && window.SP_CHOICES[layer]?.mark !== 'accept') // an accepted layer keeps only its accepted version (owner, 2026-12-21: superseded versions are archived)
    problems.push(`${layer}: ${vs.length} versions, the round asks for at least 2 (AP-4: directions, or a pick and its variants)`);
  const { pal } = window.NULLION;
  for (const id of ids) {
    const [layer, ver] = id.split('/'), P = (m) => problems.push(`${id}: ${m}`);
    const L = window.SP_LAYERS[layer], r = L?.R[id], sc = r?.sc;
    if (!sc) { P('version missing or failed to draw'); continue; }
    const W = r.main.width, H = r.main.height; // the page's scene size (module scope is not visible here)
    const refs = window.SP_ASSETS.layers[layer].versions[ver].refs;
    if (!sc.name || sc.name.length < 3) P('no short version name (`name`, shown on its tab)');
    if (!sc.card || sc.card.length < 20) P('AP-1: no card (one or two sentences: what this place is, what it is made of, its motion)');
    if (refs.length < 8) P(`AP-2: ${refs.length} references, need at least 8`);
    const kinds = new Set(refs.map((x) => x.kind)); if (kinds.size < 3) P(`AP-2: references cover ${kinds.size} kinds (${[...kinds]}), need at least 3 of real, master, cg, material`);
    if (!kinds.has('master')) P('AP-2: no master work among the references');
    const refIds = new Set(refs.map((x) => x.id)), used = new Set();
    if (!Array.isArray(sc.takes) || sc.takes.length < 5) P(`AP-3: ${sc.takes?.length ?? 0} takes, need at least 5`);
    for (const t of sc.takes ?? []) {
      for (const k of ['id', 'name', 'seen', 'rule', 'apply', 'area']) if (!t[k]) P(`AP-3: take ${t.id} has no ${k}`);
      if (!t.refs?.length) P(`AP-3: take ${t.id} cites no reference`);
      for (const x of t.refs ?? []) { if (!refIds.has(x)) P(`AP-3: take ${t.id} cites unknown reference ${x}`); used.add(x); }
      const l = sc.landed?.[t.id];
      if (!/^(yes|partly|no)\b/.test(l ?? '')) P(`AP-9: take ${t.id} has no landed record starting yes, partly or no`);
      else if (l.length < 12) P(`AP-9: take ${t.id}'s landed record says nothing about what is visible`);
    }
    const unused = [...refIds].filter((x) => !used.has(x)); if (unused.length > refs.length / 2) P(`AP-3: ${unused.length} references reach no take (${unused.join(' ')})`);
    const areas = new Set((sc.takes ?? []).map((t) => t.area)); for (const need of ['form', 'light', 'texture', 'palette', 'motion']) if (!areas.has(need)) P(`AP-3: no take with area "${need}"`);
    if (!(sc.thumbs?.length >= 4 && sc.thumbs.length <= 12)) P(`AP-5: ${sc.thumbs?.length} shots, need 4 to 12`);
    if (!(sc.pick >= 0 && sc.pick < sc.thumbs.length)) P('AP-5: pick out of range');
    if (!sc.pickWhy) P('AP-5: no reason for the pick');
    // a custom palette may choose a layer's colours, never add to them (the stack loses colour as it descends)
    const COUNT = { rgb6: 216, rgb4: 64, cga16: 16, cga4: 4, wafer: 5, onebit: 2, sodium: 4, teal: 4, sepia: 5, amber: 4, rose: 4, blueprint: 4, euv: 4, abyss: 4, green: 4, gray: 5, ice: 4 };
    if (sc.customPal && sc.mode !== 'full' && !(sc.customPal.length <= COUNT[sc.mode])) P(`palette: customPal has ${sc.customPal.length} colours, the layer's ${sc.mode} has ${COUNT[sc.mode]}`);
    const inPal = (() => {
      if (sc.mode === 'full' && !sc.customPal) return null;
      const set = new Set();
      if (sc.customPal) for (const c of sc.customPal) set.add((c[0] << 16) | (c[1] << 8) | c[2]);
      return (rr, g, bl) => {
        if (r.RC.palette.has((rr << 16) | (g << 8) | bl)) return true; // a ramp colour, including the depth's in-between shades
        if (id.endsWith('3t') && window.SP_KIT_COLOURS?.has((rr << 16) | (g << 8) | bl)) return true; // a 3T band colour or its in-between shades (three/kit.js)
        if (sc.customPal) return set.has((rr << 16) | (g << 8) | bl);
        const a = new Uint8ClampedArray([rr, g, bl, 255]); pal.quantizeRow(a, 0, 1, 0, sc.mode, false);
        return a[0] === rr && a[1] === g && a[2] === bl;
      };
    })();
    const Pp = sc.thumbs[sc.pick];
    for (const stage of ['v1', 'v2', 'v3', 'props']) for (const [shotK, shotP] of sc.thumbs.entries()) {
      if (stage !== 'v3' && shotK !== sc.pick) continue; // every shot in colour, every pass on the pick
      r.draw(stage, shotP, 2);
      const d = r.main.getContext('2d').getImageData(0, 0, W, H).data, cols = new Set(); let off = 0;
      for (let i = 0; i < d.length; i += 4) { cols.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); if (inPal && stage !== 'props' && !inPal(d[i], d[i + 1], d[i + 2])) off++; }
      const where = `pass ${stage}, shot ${shotK + 1}`;
      if (cols.size < (sc.mode === 'onebit' ? 2 : 3)) P(`AP-6: ${where} is nearly blank (${cols.size} colours)`);
      if (off) P(`palette: ${where} has ${off} pixels outside the ${sc.customPal ? 'scene' : sc.mode} palette`);
      const f = r.fx.getContext('2d').getImageData(0, 0, W * 2, H * 2).data; let fOff = 0, fSemi = 0;
      for (let i = 0; i < f.length; i += 4) { if (!f[i + 3]) continue; if (f[i + 3] < 255) fSemi++; else if (inPal && !inPal(f[i], f[i + 1], f[i + 2])) fOff++; }
      if (inPal && (fOff || fSemi)) P(`palette: effects layer of ${where} has ${fOff} off-palette and ${fSemi} semi-transparent pixels`);
    }
    // motion: something moves, and in more than one place; a frame stays cheap
    r.draw('v3', Pp, 0); const a0 = r.main.getContext('2d').getImageData(0, 0, W, H).data.slice();
    const t0 = performance.now(); for (let k = 1; k <= 5; k++) r.draw('v3', Pp, k * 0.7); const ms = (performance.now() - t0) / 5;
    const a1 = r.main.getContext('2d').getImageData(0, 0, W, H).data; const cells = new Set();
    for (let i = 0; i < a0.length; i += 4) if (a0[i] !== a1[i] || a0[i + 1] !== a1[i + 1] || a0[i + 2] !== a1[i + 2]) { const p = i / 4; cells.add(`${Math.floor((p % W) / 50)},${Math.floor(p / W / 43)}`); }
    if (!cells.size) P('motion: nothing moves between t=0 and t=3.5 s');
    else if (cells.size < 3) P(`motion: movement only in ${cells.size} of 24 regions of the frame; the round asks for life across the set piece`);
    if (ms > 60) P(`cost: one animated frame takes ${ms.toFixed(0)} ms, budget 60`);
  }
  return { problems, ids: ids.filter((id) => window.SP_LAYERS[id.split('/')[0]]?.R[id]) };
}

// props preview (ppeek.mjs <page.html> <out.png> <layer> [day] [solo prop id]); was the titles preview: node tpeek.mjs <page.html> <outdir> <sceneId> <stage:v3|props3d> <shots comma> <t comma> <titleIds comma|rec|all>
// Renders each title variant (window.SP_TITLE[layer] = id) at each shot and time; files <scene>-<stage>-s<shot>-t<t>-<title>.png
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [pagePath, outPng, layer, day = '1', solo = ''] = process.argv.slice(2); const caseArg = '', sid = layer;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'peek-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--window-size=1280,900', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const exited = new Promise((r) => chrome.once('exit', r));
const done = async (code) => { chrome.kill('SIGKILL'); await exited; try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }); } catch {} process.exit(code); };
try {
  let port; for (let k = 0; k < 100 && !port; k++) { await new Promise((r) => setTimeout(r, 100)); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(list.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map(); const errs = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; } if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? 'eval'); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('nullion.fidelity.dim','${process.env.DIM ?? 'game'}');localStorage.setItem('nullion.fidelity.depth','2');${process.env.VIS ? `localStorage.setItem('nullion.fidelity.vis', ${JSON.stringify(process.env.VIS)});` : ''}${process.env.GRADE ? `localStorage.setItem('nullion.fidelity.grade.${layer}', ${JSON.stringify(process.env.GRADE)});` : ''}${process.env.TMODE ? `localStorage.setItem('nullion.fidelity.titlemode','${process.env.TMODE}');` : ''}${caseArg ? `localStorage.setItem('nullion.fidelity.titlecase', ${JSON.stringify(JSON.stringify({ [sid.split('/')[0]]: caseArg }))});` : ''}}catch{}` });
  await send('Page.navigate', { url: 'file://' + path.resolve(pagePath) });
  for (let k = 0; k < 200; k++) { await new Promise((r) => setTimeout(r, 150)); if (await ev('!!window.SP_READY').catch(() => false)) break; }
  await ev('window.SP_BUILD_ALL()');
  if (process.env.TMODE) await ev(`(window.SP_TITLE_MODE = ${JSON.stringify(process.env.TMODE)}, 1)`);
  const S = `#sp-${layer}`;
  await ev(`(window.SP_DRAIN(), 1)`);
  for (const L of layer.split(',')) {
    await ev(`(window.SP_PROP_DAY[${JSON.stringify(L)}] = ${+day}, window.SP_LAYERS[${JSON.stringify(L)}].repaint(), 1)`);
    const trigs = await ev(`JSON.stringify(Object.entries(window.P3FX.TRIGGERS).map(([k, t]) => [k, t.on, Object.entries(t.options).map(([o, op]) => [o, op.dur])]))`);
    const tiles = [];
    for (const [k, on, opts] of JSON.parse(trigs).filter(([k]) => !process.env.TRIGS || process.env.TRIGS.split(',').includes(k))) for (const [o, dur] of opts) {
      const pid = await ev(`(() => { const bx = Object.entries(window.P3.boxes[${JSON.stringify(L)}] ?? {}).filter(([, b]) => !b.behind && b.critter === ${on === 'critter'}); if (!bx.length) return null; const area = ([, b]) => Math.max(0, Math.min(b.box[2], 300) - Math.max(b.box[0], 0)) * Math.max(0, Math.min(b.box[3], 170) - Math.max(b.box[1], 0)); return (${on === 'critter'} ? bx[0] : bx.sort((a, b) => area(b) - area(a))[0])[0]; })()`);
      if (!pid) { tiles.push([k, o, null]); continue; }
      await ev(`(window.P3FX.play(${JSON.stringify(L)}, '${k}', '${o}', '${pid}'), window.SP_LAYERS[${JSON.stringify(L)}].repaint(), 1)`);
      await new Promise((r) => setTimeout(r, dur ? dur * 1000 * (+process.env.FRAC || 0.35) : 700));
      const url = await ev(`(window.SP_LAYERS[${JSON.stringify(L)}].repaint(), document.querySelector('#sp-${L} .viewer canvas.main').toDataURL())`);
      tiles.push([k, o, url]);
      await ev(`(window.P3FX.stop(${JSON.stringify(L)}), 1)`);
    }
    const sheet = await ev(`(async () => { const T = ${JSON.stringify(tiles)}; const c = document.createElement('canvas'); c.width = 6 * 600; c.height = new Set(T.map((x) => x[0])).size * 340; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; const rows = [...new Set(T.map((x) => x[0]))];
      for (const [k, o, u] of T) { const r = rows.indexOf(k), col = T.filter((x) => x[0] === k).findIndex((x) => x[1] === o); if (u) { const im = new Image(); im.src = u; await im.decode(); g.drawImage(im, col * 600, r * 340, 600, 340); } g.fillStyle = '#ff0'; g.font = '18px sans-serif'; g.fillText(k + ' / ' + o, col * 600 + 6, r * 340 + 20); }
      return c.toDataURL(); })()`);
    fs.writeFileSync(outPng.replace(/\.png$/, `-${L}.png`), Buffer.from(sheet.split(',')[1], 'base64'));
  }
  if (process.env.PROBE) console.log('probe', await ev(`JSON.stringify(window.P3.project(${JSON.stringify(process.env.PROBEV)}, ${process.env.PROBE}))`));
  if (process.env.SEATS) { // every seat, with a marker prop: where each seat lands on screen, and whether it is seen
    const r = await ev(`JSON.stringify(window.P3.seats[${JSON.stringify(process.env.SEATS)}].map((s) => s.id))`);
    console.log('seats', r);
  }
  const info = await ev(`JSON.stringify({ day: window.SP_PROP_DAY, prop: window.SP_PROP, errors: window.SP_ERRORS, boxes: window.P3.boxes[${JSON.stringify(layer)}], mix: window.P3.mixes })`);
  console.log(info.slice(0, 3000));
  if (errs.length) console.log('exceptions:', errs.slice(0, 3).join(' | '));
  console.log('ok'); await done(0);
} catch (e) { console.log('fail', e.message); await done(1); }

// tools/props/slot.sh node props3t/critters/compare.mjs <layer> <card.js> <outdir> [part/of]: draws each critter with the critter page's own kit and compares
// four moments with its accepted picture (the webp). Fails if any differs: then the manifest names the wrong drawing.
import { spawn, spawnSync } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [layer, card, out, part = '0/1'] = process.argv.slice(2), [pi, pn] = part.split('/').map(Number), F = path.resolve(import.meta.dirname, '../..'); fs.mkdirSync(out, { recursive: true });
const L = JSON.parse(fs.readFileSync(`${F}/props3t/critters/manifest.json`, 'utf8'))[layer].filter((_, i) => i % pn === pi);
fs.writeFileSync(`${out}/card.html`, `<meta charset=utf8><body><script>${fs.readFileSync(card, 'utf8').replaceAll('</script', '<\\/script')}</script>`);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cmp-')), chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const gone = new Promise((r) => chrome.once('exit', r)); let code = 1;
try {
  let port; for (let k = 0; k < 300 && !port; k++) { await new Promise((r) => setTimeout(r, 100)); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  const ws = new WebSocket((await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const P = new Map(), errs = []; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description?.slice(0, 300)); P.get(m.id)?.(m); P.delete(m.id); };
  const send = (method, params = {}) => new Promise((r) => { P.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async (x) => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description?.slice(0, 400)); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable'); await send('Page.navigate', { url: 'file://' + path.resolve(out, 'card.html') });
  for (let k = 0; k < 100 && !(await ev('!!window.SP_SKETCH && !!window.strip').catch(() => 0)); k++) await new Promise((r) => setTimeout(r, 100));
  if (errs.length) throw new Error(errs.join(' | '));
  const got = {};
  for (const c of L) try { got[c.k] = JSON.parse(await ev(`(() => { const id = 'cmp:${c.k}', N = Math.round(SP_SKETCH['${c.k}'].secs * 60), pics = []; window.strip(id, 0, 1, N, 0);
    let last = 1; for (const q of [0.25, 0.5, 0.75]) { const f = Math.round(q * N); for (; last < f; last += 40) window.strip(id, last, Math.min(f, last + 40), N, 0); pics.push([f, window.strip(id, f, f + 1, N, 0)]); last = f + 1; } return JSON.stringify({ N, pics }); })()`)); } catch (e) { got[c.k] = { error: e.message }; }
  fs.writeFileSync(`${out}/card.json`, JSON.stringify(got)); code = 0;
} catch (e) { console.log('fail', e.message); }
chrome.kill('SIGKILL'); await gone; fs.rmSync(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 300 }); if (code) process.exit(code);
const { status } = spawnSync('python3', ['-I', `${F}/props3t/critters/compare.py`, layer, `${out}/card.json`], { stdio: 'inherit' }); process.exit(status ?? 1);

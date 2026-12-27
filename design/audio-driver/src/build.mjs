// node build.mjs: one self-contained page, ../index.html (it holds the save server's key: never commit it)
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const MODELS = { tower: 'fhFGDsv5jje', pa: 'zOQOThSpuo', table: '96Vhd1riedz', decks: '2cMmIwTHoc-', truss: '8x8z_A617L6', lamp: 'eaQqgLn0oJ' };
const here = new URL('.', import.meta.url).pathname, root = new URL('../../../', import.meta.url).pathname, b64 = (f) => fs.readFileSync(f).toString('base64');
execFileSync(root + 'node_modules/.bin/rolldown', ['-c', here + 'stage/rolldown.config.mjs'], { stdio: 'pipe', env: { ...process.env, IN: here + 'app.js', OUT: here + 'app.bundle.js', MIN: '1' } });
const samples = Object.fromEntries('anvil gate pipe tube slam relay door floppy floppy2 steam latch zap modem scratch'.split(' ').map((k) => [k, b64(`${here}samples/${k}.wav`)])), credits = JSON.parse(fs.readFileSync(here + 'samples/credits.json')).filter((c) => samples[c.k]);
const words = JSON.parse(fs.readFileSync(here + 'words.json')), refs = words.refs.map((r) => ({ ...r, src: 'data:image/jpeg;base64,' + b64(`${here}../refs/${r.f}`) }));
const save = { url: 'http://127.0.0.1:4893', token: fs.readFileSync(here + '../saves/token', 'utf8').trim() };
const data = { save, samples, credits, refs, music: words.music, blob: words.blob, room: 'data:image/png;base64,' + b64(here + '../refs/room.png'), glb: Object.fromEntries(Object.entries(MODELS).map(([k, id]) => [k, b64(`${here}stage/glb/${id}.glb`)])), models: words.models.map((r) => ({ ...r, src: 'data:image/webp;base64,' + b64(`${here}../refs/${r.id}.webp`) })) };
const font = `@font-face{font-family:Silkscreen;src:url(data:font/woff2;base64,${b64(root + '.lavish/fonts/silkscreen-latin-400-normal.woff2')})}`, safe = (s) => s.replace(/<\/script/gi, '<\\/script');
let h = fs.readFileSync(here + 'page.src.html', 'utf8'); for (const [k, v] of [['/*FONT*/', font], ['/*DATA*/', 'window.TK=' + safe(JSON.stringify(data))], ['/*APP*/', safe(fs.readFileSync(here + 'app.bundle.js', 'utf8'))]]) { if (h.split(k).length !== 2) throw new Error(k); h = h.split(k).join(v); }
fs.writeFileSync((process.env.TO ?? here + '../index.html'), h); console.log((h.length / 1e6).toFixed(2) + ' MB');

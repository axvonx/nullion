// Takes the pictures of Endless's last screen (public/ending/<room>-<size>.webp): a sharp square of each room, cut so
// that its own sign lies in the part of the ring that shows (ending-crop.json: left, top and side of the square, in the
// room's own pixels). Run it again for a room whose look has changed.
//   from .lavish/fidelity:  zsh tools/props/slot.sh node ../../scripts/world3d/ending.mjs <room...>
// The room pages stay as they are: the sideways slide of the lens is patched in as they are served.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '../..'), SHOP = process.env.WORKSHOP ?? ROOT; // WORKSHOP: the checkout that has .lavish/fidelity, from a worktree
const OUT = path.join(ROOT, 'public/ending'), SIZES = [1536, 1024]; // src/render/ending/ending.ts asks for these
const { open } = await import(pathToFileURL(path.join(SHOP, '.lavish/fidelity/dive/cdp.mjs')));
const CROP = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'ending-crop.json'), 'utf8'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
const LENS = '  if (down) { if (!vw?.enabled)';
const SLIDE = '  if (globalThis.SP_SIDE !== undefined) { if (!vw?.enabled) throw new Error(`no lens to slide`); vw.sideBase ??= vw.offsetX; vw.offsetX = vw.sideBase + (globalThis.SP_SIDE * vw.width) / W; camera.updateProjectionMatrix(); }';
const server = http.createServer((q, a) => {
  const p = path.normalize(decodeURIComponent(q.url.split('?')[0])), f = path.join(SHOP, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.statusCode = 404; a.end(); return; }
  let b = fs.readFileSync(f);
  if (/layer-[\w-]+\.html$/.test(p)) {
    const s = String(b), n = s.split(LENS).length - 1;
    if (n !== 1) throw new Error(`${p}: the lens code is there ${n} times`);
    b = Buffer.from(s.replace(LENS, SLIDE + LENS));
  }
  a.setHeader('content-type', TYPES[path.extname(p)] ?? 'application/octet-stream');
  a.end(b);
});
await new Promise((r) => server.listen(0, r));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
for (const id of process.argv.slice(2)) {
  const B = await open('/dev/null', true);
  try {
    if (!CROP[id]) throw new Error('no square for it in ending-crop.json');
    await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await B.send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/.lavish/fidelity/layer-${id}.html` });
    for (let i = 0; !(await B.ev('!!window.SP_READY').catch(() => 0)); i++) { if (i > 400) throw new Error('never ready'); await wait(100); }
    const [sx, sy, side] = CROP[id], out = SIZES[0], k = out / side;
    const url = await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 400 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50));
      SP_PLAYER.showDay(1, false); SP_PLAYER.S.out = []; const o = { ...SP_FULL.get(), px: 4, outline: 1 }, L = SP_LAYERS['${id}'], k = ${k}, w = Math.round(480 * k), c = document.createElement('canvas'); c.width = c.height = ${out}; const g = c.getContext('2d');
      const cols = [], rows = []; for (let x = -60; x < ${side}; x += 240) cols.push(x); for (let y = -34; y < ${side}; y += 136) rows.push(y);
      for (const y of rows) for (const x of cols) { SP_DOWN = (y + ${sy} - 198) / 1.6 || 0.001; SP_SIDE = (x + ${sx} - 240) / 1.6; const r = L.paintHi(4, w, o), h = r.canvas.height, l = Math.round(w / 8), q = Math.round(h / 8); for (const m of [r.canvas, r.fx]) if (m) g.drawImage(m, l, q, w - l, h - q, Math.round(x * k) + l, Math.round(y * k) + q, w - l, h - q); }
      SP_DOWN = 0; SP_SIDE = 0; return c.toDataURL('image/png'); })()`);
    if (B.errs.length) throw new Error(B.errs[0]);
    const png = path.join(os.tmpdir(), `ending-${process.pid}-${id}.png`);
    fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
    execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\ni = Image.open(sys.argv[1]).convert("RGB")\nfor s in sys.argv[3:]: i.resize((int(s), int(s)), Image.LANCZOS).save(f"{sys.argv[2]}-{s}.webp", "WEBP", quality=78, method=6)', png, path.join(OUT, id), ...SIZES.map(String)]);
    fs.rmSync(png);
    console.log(id, SIZES.map((s) => `${(fs.statSync(path.join(OUT, `${id}-${s}.webp`)).size / 1024).toFixed(0)} KB`).join(', '));
  } catch (e) { bad = 1; console.log('FAIL', id, e.message.slice(0, 300)); }
  await B.close();
}
process.exit(bad);

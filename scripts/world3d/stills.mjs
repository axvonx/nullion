// Bakes each room's whole height into one still picture, wide and upright (public/world/still-*.webp, listed in rooms.json).
// The game shows it until the room itself stands, and always where a machine can't draw the rooms. Nobody is in it: the
// critters come with the living room.
//   from .lavish/fidelity, with its file server on 5198:  zsh tools/props/slot.sh node ../../scripts/world3d/stills.mjs [room...]
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '../..'), W = path.join(ROOT, '.lavish/fidelity'), OUT = path.join(ROOT, 'public/world'), MANIFEST = path.join(ROOT, 'src/render/world3d/rooms.json');
const { open } = await import(pathToFileURL(path.join(W, 'dive/cdp.mjs')));
// room.ts: STILL_TOP rows of ceiling over the approved view; dive.ts: down to where a fall leaves it
const TOP = 124, BOTTOM = 470, PIC_H = 170;
const SIZES = { wide: { w: 480, h: 272 }, phone: { w: 195, h: 312 } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const m0 = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')), ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(m0.rooms);
let bad = 0;
for (const id of ids) {
  const B = await open('/dev/null', true);
  try {
    await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await B.send('Page.navigate', { url: `http://127.0.0.1:5198/.lavish/fidelity/layer-${id}.html` });
    for (let i = 0; !(await B.ev('!!window.SP_READY').catch(() => 0)); i++) { if (i > 400) throw new Error('never ready'); await wait(100); }
    const urls = await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 400 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50));
      SP_PLAYER.showDay(1, false); SP_PLAYER.S.out = []; const out = {}, o = { ...SP_FULL.get(), px: 4, outline: 1 }, L = SP_LAYERS['${id}'];
      for (const [k, { w, h }] of Object.entries(${JSON.stringify(SIZES)})) { const px = h / ${PIC_H}, c = document.createElement('canvas'); c.width = w; c.height = Math.round(${TOP + BOTTOM} * px); const g = c.getContext('2d');
        for (let y = 0, q = h >> 2; y < c.height; y += h >> 1) { /* the edges of a picture are a little different: only its middle half is kept, but for the first */ SP_DOWN = ((y - Math.round(${TOP} * px)) * ${PIC_H}) / h; const r = k === 'phone' ? L.paintPhone(4, w, h, o) : L.paintHi(4, w, o); for (const m of [r.canvas, r.fx]) if (m) g.drawImage(m, 0, y ? q : 0, w, h - (y ? q : 0), 0, y + (y ? q : 0), w, h - (y ? q : 0)); }
        SP_DOWN = 0; out[k] = c.toDataURL('image/png'); } return out; })()`);
    if (B.errs.length) throw new Error(B.errs[0]);
    const names = {};
    for (const [k, u] of Object.entries(urls)) {
      const tmp = path.join(OUT, `.${id}-${k}.png`);
      fs.writeFileSync(tmp, Buffer.from(u.split(',')[1], 'base64'));
      const to = path.join(OUT, `.${id}-${k}.webp`);
      execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2], "WEBP", lossless=True, quality=100, method=6)', tmp, to]);
      fs.rmSync(tmp);
      const b = fs.readFileSync(to);
      names[k] = `still-${id}-${k}.${createHash('sha256').update(b).digest('hex').slice(0, 10)}.webp`;
      for (const f of fs.readdirSync(OUT)) if (f.startsWith(`still-${id}-${k}.`)) fs.rmSync(path.join(OUT, f));
      fs.renameSync(to, path.join(OUT, names[k]));
      console.log(id, k, (b.length / 1024).toFixed(0), 'KB');
    }
    const m = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')); // others may be writing theirs
    m.stills[id] = names;
    fs.writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + '\n');
  } catch (e) { bad = 1; console.log('FAIL', id, e.message.slice(0, 400)); }
  await B.close();
}
process.exit(bad);

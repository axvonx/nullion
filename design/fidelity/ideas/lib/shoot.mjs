// slot.sh node ideas/lib/shoot.mjs <folder> [id,id]: ideas/<folder>/<id>.webp (the loop, 60 pictures a second) + <id>-turn.png (8 angles), and
// sheet.png / turns.png (contact sheets, one row per sketch, to look at). Fails on a page error, an empty frame, a sketch cut by the frame, a
// jump (one picture to the next changes far more than the rest) or a long dead stretch.
// --around: around-<id>.png, 8 sides at 8 moments. --parts: LOOSE parts (fails) and places to LOOK for clipping.
import fs from 'node:fs'; import os from 'node:os'; import { spawnSync } from 'node:child_process'; import { open } from '../../tools/props/cdp.mjs';
const lib = new URL('.', import.meta.url).pathname, av = process.argv.slice(2), flags = av.filter((a) => a.startsWith('--')), [dir, only] = av.filter((a) => !a.startsWith('--')), out = lib + '../' + dir + '/'; if (!fs.existsSync(out + 'sketches.js')) throw new Error('no ' + out + 'sketches.js');
const tmp = fs.mkdtempSync(os.tmpdir() + '/strip-'), P = await open(lib + 'page.html#' + dir), CH = 60; let ids, bad = 0; const meant = {};
const save = async (f, ...a) => fs.writeFileSync(f, Buffer.from((await P.ev(`window.strip(${a.map((x) => JSON.stringify(x)).join()})`)).split(',')[1], 'base64'));
try { const all = await P.ev('window.IDS()'); ids = only ? only.split(',') : all;
  if (flags.length) { for (const id of ids) { if (!all.includes(id)) throw new Error('no sketch ' + id); if (flags.includes('--around')) fs.writeFileSync(`${out}around-${id}.png`, Buffer.from((await P.ev(`window.around(${JSON.stringify(id)})`)).split(',')[1], 'base64'));
      if (flags.includes('--parts')) { const r = await P.ev(`window.parts(${JSON.stringify(id)})`); for (const l of r.loose) { console.log('LOOSE', id, l); bad = 1; } if (r.more) console.log('LOOSE', id, `and ${r.more} more`); for (const l of r.look) console.log('LOOK', id, l); } }
    console.log(bad ? 'FIX LOOSE' : 'ok'); await P.close(); fs.rmSync(tmp, { recursive: true }); process.exit(bad); }
  for (const id of ids) { if (!all.includes(id)) throw new Error('no sketch ' + id); meant[id] = await P.ev(`window.MEANT(${JSON.stringify(id)})`); const n = await P.ev(`window.FRAMES(${JSON.stringify(id)})`); for (let i = 0, c = 0; i < n; i += CH, c++) await save(`${tmp}/${id}.${String(c).padStart(2, '0')}.png`, id, i, Math.min(n, i + CH), n, 0); await save(out + id + '-turn.png', id, 0, 8, 8, 1); }
  if (P.errs.length) { console.log(P.errs); bad = 1; } } finally { await P.close(); }
const r = spawnSync('python3', ['-I', lib + 'sheet.py', out, tmp, ...ids], { encoding: 'utf8', env: { ...process.env, MEANT: JSON.stringify(meant) } }); process.stdout.write(r.stdout + r.stderr); fs.rmSync(tmp, { recursive: true }); process.exit(bad || r.status);

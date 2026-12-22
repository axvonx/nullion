// slot.sh node ideas/lib/shoot.mjs <folder> [id,id]: ideas/<folder>/<id>.png (24 frames) + <id>-turn.png (8 angles), and sheet.png /
// turns.png (contact sheets, one row per sketch, to look at). Fails on any page error, an empty frame or a sketch cut by the frame.
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'; import { open } from '../../tools/props/cdp.mjs';
const lib = new URL('.', import.meta.url).pathname, [dir, only] = process.argv.slice(2), out = lib + '../' + dir + '/'; if (!fs.existsSync(out + 'sketches.js')) throw new Error('no ' + out + 'sketches.js');
const P = await open(lib + 'page.html#' + dir); let ids, bad = 0;
try { const all = await P.ev('window.IDS()'); ids = only ? only.split(',') : all; for (const id of ids) { if (!all.includes(id)) throw new Error('no sketch ' + id); for (const [suf, n, turn] of [['', 24, 0], ['-turn', 8, 1]]) fs.writeFileSync(out + id + suf + '.png', Buffer.from((await P.ev(`window.strip(${JSON.stringify(id)}, ${n}, ${turn})`)).split(',')[1], 'base64')); }
  if (P.errs.length) { console.log(P.errs); bad = 1; } } finally { await P.close(); }
const r = spawnSync('python3', ['-I', lib + 'sheet.py', out, ...ids], { encoding: 'utf8' }); process.stdout.write(r.stdout + r.stderr); process.exit(bad || r.status);

// ../tools/props/slot.sh node shoot.mjs: writes <id>.png (24 frames of the motion) and <id>-turn.png (8 angles, for clipping)
import fs from 'node:fs'; import { open } from '../tools/props/cdp.mjs';
const here = new URL('.', import.meta.url).pathname, P = await open(here + 'sketch.html'); let bad = 0;
try { for (const id of await P.ev('window.IDS')) for (const [suf, n, turn] of [['', 24, 0], ['-turn', 8, 1]]) fs.writeFileSync(here + id + suf + '.png', Buffer.from((await P.ev(`window.strip(${JSON.stringify(id)}, ${n}, ${turn})`)).split(',')[1], 'base64')); if (P.errs.length) { console.log(P.errs); bad = 1; } } finally { await P.close(); }
console.log(bad ? 'errors' : 'ok'); process.exit(bad);

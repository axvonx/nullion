// memory.mjs [workers|frames ...]: what the page and Chrome's graphics process hold once as many rooms stand as may, on a phone's and a computer's shape (docs/performance.md)
import { execFileSync } from 'node:child_process';
import { open, wait } from './lib.mjs';

const mb = (pid) => { const m = /Footprint: ([\d.]+) (KB|MB|GB)/i.exec(execFileSync('footprint', ['-p', pid], { encoding: 'utf8' })); if (!m) throw new Error('footprint says nothing of ' + pid); return +m[1] * { KB: 1 / 1024, MB: 1, GB: 1024 }[m[2].toUpperCase()]; };
for (const where of process.argv.slice(2).length ? process.argv.slice(2) : ['workers', 'frames', 'workers', 'frames']) for (const [shape, size] of [['phone', [412, 915, 2.625]], ['wide', [1440, 900, 1]]]) {
  const B = await open(`http://127.0.0.1:5310/?rooms=${where}&depth=6`, { size });
  await B.until('all its rooms', `(() => { const w = nullion.world(), m = /rooms (\\d+)\\/(\\d+)/.exec(w.health); w.full = m[1] >= Math.min(w.keep, 3) && !w.busy ? (w.full ?? 0) + 1 : 0; return w.full > 25; })()`);
  await wait(2500);
  const ps = execFileSync('ps', ['-axo', 'pid=,command='], { encoding: 'utf8' }).split('\n').filter((l) => l.includes(B.profile));
  const of = (type) => ps.filter((l) => l.includes(`--type=${type}`)).map((l) => mb(l.trim().split(' ')[0]));
  const page = Math.max(...of('renderer')), gpu = Math.max(...of('gpu-process'));
  console.log(where.padEnd(8), shape.padEnd(6), `page ${page.toFixed(0)} MB, graphics ${gpu.toFixed(0)} MB, together ${(page + gpu).toFixed(0)} MB |`, await B.ev(`nullion.world().health`));
  B.close();
}
process.exit();

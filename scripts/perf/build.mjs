// build.mjs <workers|frames> [times] [slow]: the player stands in Userspace while Kernel is built beside it, again and again: what that costs the page's
// frames and Userspace's pictures. `slow` as in slow.py, every thread of the page alike.
import { spawn } from 'node:child_process';
import { open, wait } from './lib.mjs';

const [where = 'workers', times = '5', slow = '2.5'] = process.argv.slice(2);
const B = await open(`http://127.0.0.1:5310/?rooms=${where}&depth=10`);
await B.until('userspace', `nullion.world()?.places.get('userspace')?.live?.warm && nullion.world().places.get('kernel')?.live?.warm`);
const brake = +slow > 1 ? spawn('python3', ['-I', new URL('slow.py', import.meta.url).pathname, slow, B.profile], { stdio: 'inherit' }) : undefined;
process.on('exit', () => brake?.kill('SIGTERM'));
await wait(800);
const runs = await B.ev(`(async () => {
  const w = nullion.world(), us = w.places.get('userspace').live, P = Object.getPrototypeOf(us), weigh = P.weigh, line = us.line, hear = line?.onmessage, frames = [], pics = [], out = [];
  let last = 0;
  if (line) line.onmessage = (e) => { if (e.data.is === 'shown') pics.push(performance.now()); return hear.call(line, e); };
  else P.weigh = function (...a) { if (this === us) pics.push(performance.now()); return weigh.apply(this, a); };
  const step = (t) => { frames.push(t); requestAnimationFrame(step); }; requestAnimationFrame(step);
  const gaps = (l, from) => l.filter((t) => t >= from).map((t, i, a) => (i ? t - a[i - 1] : 0)).sort((a, b) => a - b);
  const quiet = async () => { const t = performance.now(); await new Promise((k) => setTimeout(k, 2500)); return { ms: 0, frames: gaps(frames, t), pics: gaps(pics, t) }; };
  const rest = await quiet();
  for (let i = 0; i < ${+times}; i++) {
    const p = w.places.get('kernel'); while (w.busy) await new Promise((k) => setTimeout(k, 20));
    p.live.close(); p.live = undefined;
    const t = performance.now(); while (!p.live?.warm) await new Promise((k) => setTimeout(k, 20));
    out.push({ ms: performance.now() - t, frames: gaps(frames, t), pics: gaps(pics, t) });
  }
  return { rest, out, health: w.health };
})()`);
const say = (name, l) => { const f = l.flatMap((r) => r.frames).sort((a, b) => a - b), p = l.flatMap((r) => r.pics).sort((a, b) => a - b), at = (x, q) => (x[Math.floor((x.length - 1) * q)] ?? 0).toFixed(0); console.log(name.padEnd(16), `frames p95 ${at(f, 0.95)} p99 ${at(f, 0.99)} max ${at(f, 1)}, over 34 ms ${f.filter((x) => x > 34).length}, over 50 ms ${f.filter((x) => x > 50.1).length} of ${f.length} | Userspace's pictures p50 ${at(p, 0.5)} p95 ${at(p, 0.95)} max ${at(p, 1)}`); };
console.log(`rooms in ${where}, slow ${slow} | ${runs.health} | ready after ${runs.out.map((r) => (r.ms / 1000).toFixed(1)).join(', ')} s`);
say('nothing built', [runs.rest]);
say('kernel built', runs.out);
if (B.errs.length) console.log('errors', B.errs.slice(0, 3));
B.close();
process.exit();

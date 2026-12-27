// apart.mjs [rooms,...]: rooms in their workers against the same rooms in frames, pixel by pixel at the same moments, at rest, leaking, flipped and on the
// way down into them; every room of Endless without a list (docs/performance.md). "Clearly" is a step of more than 48 of 255.
import { writeFileSync } from 'node:fs';
import { open } from './lib.mjs';
import { crossingInto } from '../../src/render/world3d/crossings.ts';

const W = 206, H = 459;
/** Run where the room is: its picture, as text. */
const shot = (id, t, want, way) => `(async () => {
  performance.now = () => ${t} * 1000;
  const L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 };
  SP_SHADOW_EVERY = 0; SP_FRAMED = 1; P3R.want = ${JSON.stringify(want)}; SP_DESCENT = ${JSON.stringify(way ?? null)} ?? undefined;
  for (const e of SP_PLAYER.S.out) Object.assign(e, { at: 0, asleep: false, ev: null, restAt: null, wakeAt: null }); // everybody at the same point of their act
  let c;
  for (let i = 0; i < 10; i++) { c = L.paintPhone(${t}, ${W}, ${H}, o); await new Promise((k) => setTimeout(k, 25)); }
  const d = c.canvas.getContext('2d').getImageData(0, 0, ${W}, ${H}).data;
  let s = ''; for (let i = 0; i < d.length; i += 4) s += String.fromCharCode(d[i], d[i + 1], d[i + 2]);
  SP_DESCENT = undefined;
  return btoa(s);
})()`;
/** A page that stands any room by itself, out of the world's hands. */
const page = async (rooms) => {
  const B = await open(`http://127.0.0.1:5310/?endless=1&rooms=${rooms}`);
  await B.until('the world', `[...nullion.world().places.values()].some((p) => p.live?.warm) && !nullion.world().busy`);
  await B.ev(`(() => { const w = nullion.world(); w.draw = () => true; w.tend = () => {}; window.STAND = async (id) => { window.ROOM?.close(); const first = [...w.places.values()].find((p) => p.live).live.constructor, h = { ...w.opts, quiet: async () => {}, turn: () => 300 };
    window.ROOM = w.opts.apart ? w.opts.apart(id, 5, 'phone', h) : new first(id, 5, 'phone', h); const t = performance.now(); await Promise.race([ROOM.open(() => ({ w: ${W}, h: ${H} })), new Promise((_, no) => setTimeout(() => no(new Error('not standing in 40 s')), 40000))]); if (!ROOM.warm) throw new Error('not warm: ' + ROOM.failed); return Math.round(performance.now() - t); }; return 1; })()`);
  return { B, async pics(id) {
    const ms = await B.ev(`STAND('${id}')`);
    const run = rooms === 'workers' ? await B.worker(`room ${id}`) : (x) => B.ev(`ROOM.win.eval(${JSON.stringify(x)})`);
    const out = {};
    for (const [name, t, want, way] of [['rest', 40, {}], ['leak', 52, { leak: true }], ['flip', 58, { flip: true }], ...[0.3, 0.7].flatMap((p) => { const c = crossingInto(id); return c ? [[`way ${p}`, 70 + p, {}, c.pose(p).way]] : []; })]) out[name] = Buffer.from(await run(shot(id, t, want, way)), 'base64');
    return { ms, out };
  } };
};
const [a, b, again] = await Promise.all([page('workers'), page('frames'), page('frames')]);
const ids = process.argv[2]?.split(',') ?? (await a.B.ev(`nullion.world().stack.map((l) => l.id)`));
const differ = (x, y) => { let n = 0, much = 0; for (let i = 0; i < x.length; i += 3) { const e = Math.max(Math.abs(x[i] - y[i]), Math.abs(x[i + 1] - y[i + 1]), Math.abs(x[i + 2] - y[i + 2])); if (e) n++; if (e > 48) much++; } return [n, much]; };
const ppm = (p) => Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), p]);
let bad = 0;
for (const id of ids) {
  try {
    const [x, y, z] = await Promise.all([a.pics(id), b.pics(id), again.pics(id)]);
    const say = Object.keys(x.out).map((k) => { const [n, much] = differ(x.out[k], y.out[k]), [m, own] = differ(y.out[k], z.out[k]); const off = much > own + 60; if (off) { bad++; writeFileSync(`${id}-${k}-worker.ppm`.replace(' ', ''), ppm(x.out[k])); writeFileSync(`${id}-${k}-frame.ppm`.replace(' ', ''), ppm(y.out[k])); } return `${off ? '!! ' : ''}${k} ${n}/${much} (${m}/${own})`; });
    console.log(id.padEnd(15), `${x.ms} ms (${y.ms})`.padEnd(16), say.join('  '));
  } catch (e) { bad++; console.log(id.padEnd(15), 'FAIL', e.message.slice(0, 200)); }
}
for (const [n, p] of [['worker', a], ['frame', b]]) for (const l of new Set([...p.B.errs, ...p.B.logs])) console.log(`${n} said:`, l.slice(0, 200));
console.log(bad ? `${bad} WRONG` : 'all alike');
process.exit(bad ? 1 : 0);

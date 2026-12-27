// apart.mjs [room]: the room in its worker against the same room in a frame, pixel by pixel at the same moments (docs/performance.md, "Rooms in workers")
import { writeFileSync } from 'node:fs';
import { open } from './lib.mjs';

const id = process.argv[2] ?? 'kernel';
const W = 206, H = 459;
const depth = { kernel: 15 }[id];
if (depth === undefined) throw new Error(`apart.mjs: at which depth is ${id}?`);
/** Run in either place: the room's picture at `t`, as text, with its props acting out `want`, on the way down at `way`. */
const shot = (t, want, way) => `(async () => {
  performance.now = () => ${t} * 1000;
  const L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 };
  SP_SHADOW_EVERY = 0; SP_FRAMED = 1; P3R.want = ${JSON.stringify(want)}; SP_DESCENT = ${JSON.stringify(way ?? null)} ?? undefined;
  for (const e of SP_PLAYER.S.out) Object.assign(e, { at: 0, asleep: false, ev: null, restAt: null, wakeAt: null }); // everybody at the same point of their act
  let c;
  for (let i = 0; i < 12; i++) { c = L.paintPhone(${t}, ${W}, ${H}, o); await new Promise((k) => setTimeout(k, 30)); }
  const d = c.canvas.getContext('2d').getImageData(0, 0, ${W}, ${H}).data;
  let s = ''; for (let i = 0; i < d.length; i += 4) s += String.fromCharCode(d[i], d[i + 1], d[i + 2]);
  SP_DESCENT = undefined;
  return btoa(s);
})()`;
const at = async (where) => {
  const B = await open(`http://127.0.0.1:5310/?worker=${where === 'worker' ? id : 'off'}&depth=${depth}`);
  await B.until(id, `nullion.world()?.places.get('${id}')?.live?.warm`);
  const health = await B.ev(`nullion.world().health`);
  await B.ev(`(() => { const w = nullion.world(); w.draw = () => true; w.tend = () => {}; return 1; })()`); // the game asks for nothing more
  const run = where === 'worker' ? await B.worker(`room ${id}`) : (x) => B.ev(`nullion.world().places.get('${id}').live.win.eval(${JSON.stringify(x)})`);
  const pics = {};
  const ways = await B.ev(`nullion.ways?.('${id}') ?? null`);
  for (const [name, t, want, way] of [['rest', 40, {}], ['rest later', 47.3, {}], ['leak', 52, { leak: true }], ['flip', 58, { flip: true }], ['race', 64, { race: true }], ...(ways ?? []).map((w, i) => [`way ${i}`, 70 + i, {}, w])]) pics[name] = Buffer.from(await run(shot(t, want, way)), 'base64');
  const out = { health, pics, errs: B.errs, logs: B.logs };
  B.close();
  return out;
};
const [a, b, again] = await Promise.all([at('worker'), at('frame'), at('frame')]);
console.log('worker:', a.health, '| frame:', b.health);
const differ = (x, y) => { let n = 0, much = 0; for (let i = 0; i < x.length; i += 3) { const e = Math.max(Math.abs(x[i] - y[i]), Math.abs(x[i + 1] - y[i + 1]), Math.abs(x[i + 2] - y[i + 2])); if (e) n++; if (e > 48) much++; } return `${n} differ, ${much} clearly`; };
for (const k of Object.keys(a.pics)) console.log(k.padEnd(11), 'worker/frame:', differ(a.pics[k], b.pics[k]), '| frame/frame:', differ(b.pics[k], again.pics[k]));
const ppm = (p) => Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), p]);
writeFileSync('apart-worker.ppm', ppm(a.pics.rest)); writeFileSync('apart-frame.ppm', ppm(b.pics.rest));
for (const x of [a, b]) for (const l of [...x.errs, ...x.logs]) console.log('said:', l.slice(0, 200));
process.exit();

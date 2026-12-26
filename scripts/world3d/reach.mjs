// Measures how much room the Field Manual's models take when they are turned, and writes it into src/render/models/models.json.
// Run it after models.mjs, which leaves it out (a test fails until it is there); it needs nothing but what that wrote:
//   zsh <workshop>/tools/props/slot.sh node scripts/world3d/reach.mjs --workshop <dir> [layer,layer]
//
// --workshop: .lavish/fidelity, for its headless Chrome. Each model is drawn by the game's own ModelLook from YAWS sides, at its still's height
// and at TILTS more (look.json's tilt, as far as a mouse tilts it), at MOMENTS moments of its motion.
//   room: [w, h, tilted], in pixels about the middle of the picture: the width and height it takes to turn all the way round, its still
//     included, and the height when it is tilted too. The width is the same tilted or not. LivePlate's box is w x h.
//   fit: [side, tilt], only for a model that would leave the canvas (look.json), or the still's 150 x 120 if it has effects of its own (`post`),
//     which know no other size: how small it is drawn from its sides, and tilted, so that it stays inside. ModelLook eases into both.
//   still: only for a model that has a tick and yet can never move: the tick doesn't look at the time it is given, nor at any clock or chance,
//     and leaves everything as it was. LivePlate asks for no frames for it. One that moves now and then looks at the time, and is not one of these.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { gameLook, LOOK } from './look.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..'), MODELS = path.join(ROOT, 'src/render/models'), MANIFEST = path.join(MODELS, 'models.json');
const fail = (m) => { throw new Error(`reach: ${m}`); };
const { values: opt, positionals } = parseArgs({ allowPositionals: true, options: { workshop: { type: 'string' } } });
if (!opt.workshop) fail('say where the workshop is: --workshop <main checkout>/.lavish/fidelity');
const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')), plates = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/render/models/cast-plates.json'), 'utf8'));
const layers = positionals[0]?.split(',') ?? Object.keys(manifest.packs);
for (const l of layers) if (!manifest.packs[l]) fail(`no pack for ${l}`);

/** Models whose words hang far out in front of them and swing out of the picture: those may go, and what speaks them stays as large as it is. */
const WORDS = ['kitsune-browser', 'leshy-runtime'];
for (const k of WORDS) if (!manifest.models[k]) fail(`${k}: named in WORDS, and no longer a model`);

const YAWS = 16, MOMENTS = 8, TILTS = 4; // the still's own height, and so many over look.json's tilt
/** What is drawn while it measures: larger than anything reaches, at half the pixels, which is a pixel or two too much at worst and four times as fast. */
const ZOOM = 0.5, WIDE = { w: 300, h: 260 };
/** Runs in the page, on a new model: whether its tick can never move it (`still`, above). */
function neverMoves({ object, tick, post }) {
  if (!tick || post) return false;
  let asked = false;
  const time = { [Symbol.toPrimitive]: () => ((asked = true), 3.7) }, now = Date.now, chance = Math.random; // whoever counts with it has to ask for its number
  const all = () => {
    const seen = [];
    object.updateMatrixWorld(true);
    object.traverse((o) => {
      seen.push(o.visible, ...o.matrixWorld.elements);
      for (const g of Object.values(o.geometry?.attributes ?? {})) for (const v of g.array) seen.push(v);
      for (const m of o.material ? [o.material].flat() : []) seen.push(m.visible, m.opacity, m.color?.getHex(), m.emissive?.getHex(), m.map?.version, m.map?.offset.toArray().join());
    });
    return seen.join();
  };
  Date.now = () => ((asked = true), now());
  performance.now = () => ((asked = true), 0); // covers the page's own until it is deleted
  Math.random = () => ((asked = true), chance());
  try {
    tick(time);
    const before = all();
    for (let n = 0; n < 61; n++) tick(time); // nor by how often it was asked
    return !asked && all() === before;
  } finally {
    Date.now = now;
    delete performance.now;
    Math.random = chance;
  }
}
/** Runs in an empty page. -> for each key, at each tilt, from each side round from its front: [half the width, half the height] it takes, over all of its moments */
async function measure(texts, want, { YAWS, MOMENTS, TILTS, ZOOM, WIDE, tilt }) {
  const load = async (t) => import(URL.createObjectURL(new Blob([t], { type: 'text/javascript' })));
  const { THREE, ModelLook, sizeAt } = await load(texts.look), env = (await load(texts.shared)).default(THREE), pack = (await load(texts.pack)).default(env);
  const look = new ModelLook(WIDE, ZOOM), out = {};
  for (const { key, at, secs, view } of want) {
    const { post, ...made } = pack[key](), m = { ...made, at, secs, view }; // its own effects stay inside the still's size anyway
    const tilts = [view.pitch, ...Array.from({ length: TILTS }, (_, n) => tilt.from + (n / (TILTS - 1)) * (tilt.to - tilt.from))].map((pitch) => ({ pitch, tilted: pitch - view.pitch, sides: Array.from({ length: YAWS }, () => [0, 0]) }));
    for (let n = 0; n < (m.tick ? MOMENTS : 1); n++) {
      const seconds = at + (secs ? (n / MOMENTS) * secs : n * 2.3); // no loop to speak of: here and there
      for (const { pitch, sides } of tilts) sides.forEach((far, side) => {
        look.draw(m, view.yaw + (side / YAWS) * 2 * Math.PI, pitch, seconds, { putImageData({ data, width, height }) {
          const px = new Uint32Array(data.buffer);
          let x0 = width, x1 = -1, y0 = height, y1 = -1;
          for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i++) if (px[i]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
          if (x1 < 0) return;
          const thick = 1 / ZOOM - 1; // the outline is a pixel here too, and so wider than it is in the game
          far[0] = Math.max(far[0], Math.max(width / 2 - x0, x1 + 1 - width / 2) / ZOOM - thick);
          far[1] = Math.max(far[1], Math.max(height / 2 - y0, y1 + 1 - height / 2) / ZOOM - thick);
        } });
      });
    }
    out[key] = { still: neverMoves(pack[key]()), tilts, post: !!post, turning: tilts[0].sides.map((_, side) => 1 - sizeAt((side / YAWS) * 2 * Math.PI, 0, [0, 1])), tilting: tilts.slice(1).map((t) => 1 - sizeAt(0, t.tilted, [1, 0])) };
  }
  look.dispose();
  return JSON.stringify(out);
}

const look = await gameLook(), file = (f) => fs.readFileSync(path.join(ROOT, 'public/models', f), 'utf8');
const { open } = await import(path.join(path.resolve(opt.workshop), 'dive/cdp.mjs'));

for (const layer of layers) {
  const want = Object.entries(manifest.models).filter(([, m]) => m.layer === layer).map(([key, m]) => ({ key, at: plates[key][4], secs: m.secs, view: m.view }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reach-')), html = path.join(dir, 'page.html');
  const call = [{ look, shared: file(manifest.shared), pack: file(manifest.packs[layer]) }, want, { YAWS, MOMENTS, TILTS, ZOOM, WIDE, tilt: LOOK.tilt }];
  fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><script>window.CALL = ${JSON.stringify(call).replaceAll('<', '\\u003c')}</script>`);
  const page = await open(html, true);
  let got;
  try {
    got = JSON.parse(await page.ev(`${neverMoves}; (${measure})(...CALL)`));
    if (page.errs.length) fail(`${layer}: ${page.errs[0]}`);
  } finally {
    await page.close();
    fs.rmSync(dir, { recursive: true });
  }
  for (const { key } of want) settle(key, got[key]);
  console.log(`${layer}: ${want.length} measured`);
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
process.exit(0);

/** Writes a model's room, fit and still. turning, tilting: how far ModelLook has eased a model at each side and each tilt but the still's, 0 to 1. */
function settle(key, { still: never, tilts, post, turning, tilting }) {
  const m = manifest.models[key], { picture, canvas } = LOOK, inside = post ? picture : canvas, [w, h, x, y] = plates[key];
  const least = (a, b) => Math.min(1, inside.w / 2 / a, inside.h / 2 / b), loose = WORDS.includes(key), [still, ...others] = tilts;
  let side = 1, tilt = 1;
  if (!loose) still.sides.forEach(([a, b], n) => { if (turning[n] > 0) side = Math.min(side, 1 - (1 - least(a, b)) / turning[n]); });
  const size = (n) => 1 - (1 - side) * turning[n];
  // where it has hardly begun to ease it may be cut by a pixel or two: to hold it there too would make it tiny everywhere else
  if (!loose) others.forEach(({ sides }, t) => { if (tilting[t] > 0.5) sides.forEach(([a, b], n) => { tilt = Math.min(tilt, 1 - (1 - least(a * size(n), b * size(n))) / tilting[t]); }); });
  if (Math.min(side, tilt) < 0.4) fail(`${key} would be drawn at ${(Math.min(side, tilt) * 100).toFixed(0)}% of its size: make the canvas larger`);
  const round = (v) => Math.floor(v * 1000) / 1000, most = (limit, ...all) => Math.min(limit, 2 * Math.ceil(Math.max(...all)));
  delete m.fit;
  delete m.still;
  if (never) m.still = true;
  if (side < 1 || tilt < 1) m.fit = [round(side), round(tilt)];
  const wide = Math.max(picture.w / 2 - x, x + w - picture.w / 2), high = Math.max(picture.h / 2 - y, y + h - picture.h / 2);
  const tall = most(canvas.h, high, ...still.sides.map((q, n) => q[1] * size(n)));
  const tilted = most(canvas.h, tall / 2, ...others.flatMap(({ sides }, t) => sides.map((q, n) => q[1] * size(n) * (1 - (1 - tilt) * tilting[t]))));
  m.room = post ? [picture.w, picture.h, picture.h] : [most(canvas.w, wide, ...still.sides.map((q, n) => q[0] * size(n))), tall, tilted];
}

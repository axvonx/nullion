// Measures how much room the Field Manual's models take when they are turned, and writes it into src/render/models/models.json.
// Run it after models.mjs, which leaves it out (a test fails until it is there); it needs nothing but what that wrote:
//   zsh <workshop>/tools/props/slot.sh node scripts/world3d/reach.mjs --workshop <dir> [layer,layer]
//
// --workshop: .lavish/fidelity, for its headless Chrome. Each model is drawn by the game's own ModelLook, on a larger picture,
// from YAWS sides at its still's pitch (dragging changes nothing else) and at MOMENTS moments of its motion.
//   room: [w, h], how many pixels that and the still take, about the middle of the picture. LivePlate's box is that large.
//   fit: only for a model that would leave the canvas (look.json), or the still's 150 x 120 if it has effects of its own (`post`),
//     which know no other size: how small it is drawn from its sides, so that it stays inside. ModelLook eases into it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { rolldown } from 'rolldown'; // not in package.json: it comes with vite, and the owner wants no new dependency
import { LOOK } from './look.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..'), MODELS = path.join(ROOT, 'src/render/models'), MANIFEST = path.join(MODELS, 'models.json');
const fail = (m) => { throw new Error(`reach: ${m}`); };
const { values: opt, positionals } = parseArgs({ allowPositionals: true, options: { workshop: { type: 'string' } } });
if (!opt.workshop) fail('say where the workshop is: --workshop <main checkout>/.lavish/fidelity');
const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')), plates = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/ui/binder/cast-plates.json'), 'utf8'));
const layers = positionals[0]?.split(',') ?? Object.keys(manifest.packs);
for (const l of layers) if (!manifest.packs[l]) fail(`no pack for ${l}`);

/** Models whose words hang far out in front of them and swing out of the picture: those may go, and what speaks them stays as large as it is. */
const WORDS = ['kitsune-browser', 'leshy-runtime'];
for (const k of WORDS) if (!manifest.models[k]) fail(`${k}: named in WORDS, and no longer a model`);

const YAWS = 24, MOMENTS = 8, WIDE = { w: 480, h: 400 };
/** Runs in an empty page. -> for each key, from each side round from its front: [half the width, half the height] it takes, over all of its moments */
async function measure(texts, want, YAWS, MOMENTS, WIDE) {
  const load = async (t) => import(URL.createObjectURL(new Blob([t], { type: 'text/javascript' })));
  const { THREE, ModelLook, sizeAt } = await load(texts.look), env = (await load(texts.shared)).default(THREE), pack = (await load(texts.pack)).default(env);
  const look = new ModelLook(WIDE), out = {};
  for (const { key, at, secs, view } of want) {
    const { post, ...made } = pack[key](), m = { ...made, at, secs, view }; // its own effects stay inside the still's size anyway
    const sides = Array.from({ length: YAWS }, () => [0, 0]);
    for (let n = 0; n < (m.tick ? MOMENTS : 1); n++) {
      const seconds = at + (secs ? (n / MOMENTS) * secs : n * 2.3); // no loop to speak of: here and there
      sides.forEach((far, side) => {
        look.draw(m, view.yaw + (side / YAWS) * 2 * Math.PI, view.pitch, seconds, { putImageData({ data, width, height }) {
          const px = new Uint32Array(data.buffer);
          for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i++) if (px[i]) { far[0] = Math.max(far[0], Math.abs(x + 0.5 - width / 2) + 0.5); far[1] = Math.max(far[1], Math.abs(y + 0.5 - height / 2) + 0.5); }
        } });
      });
    }
    out[key] = { sides, post: !!post };
  }
  return JSON.stringify({ out, eased: Array.from({ length: YAWS }, (_, s) => 1 - sizeAt((s / YAWS) * 2 * Math.PI, 0)) });
}

const bundle = await rolldown({ input: 'page', logLevel: 'warn', plugins: [{ name: 'page', resolveId: (id) => (id === 'page' ? '\0page' : undefined), load: (id) => (id === '\0page' ? `export * as THREE from 'three'; export { ModelLook, sizeAt } from ${JSON.stringify(path.join(MODELS, 'look.ts'))};` : undefined) }], cwd: ROOT });
const code = (await bundle.generate({ format: 'esm', codeSplitting: false })).output[0].code;
await bundle.close();
const file = (f) => fs.readFileSync(path.join(ROOT, 'public/models', f), 'utf8');
const { open } = await import(path.join(path.resolve(opt.workshop), 'dive/cdp.mjs'));

for (const layer of layers) {
  const want = Object.entries(manifest.models).filter(([, m]) => m.layer === layer).map(([key, m]) => ({ key, at: plates[key][4], secs: m.secs, view: m.view }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reach-')), html = path.join(dir, 'page.html');
  fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><script>window.CALL = ${JSON.stringify([{ look: code, shared: file(manifest.shared), pack: file(manifest.packs[layer]) }, want, YAWS, MOMENTS, WIDE]).replaceAll('<', '\\u003c')}</script>`);
  const page = await open(html, true);
  let got;
  try {
    got = JSON.parse(await page.ev(`(${measure})(...CALL)`));
    if (page.errs.length) fail(`${layer}: ${page.errs[0]}`);
  } finally {
    await page.close();
    fs.rmSync(dir, { recursive: true });
  }
  for (const { key } of want) settle(key, got.out[key], got.eased);
  console.log(`${layer}: ${want.length} measured`);
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
process.exit(0);

function settle(key, { sides, post }, eased) {
  const m = manifest.models[key], { picture, canvas } = LOOK, inside = post ? picture : canvas, [w, h, x, y] = plates[key];
  delete m.fit;
  let fit = 1;
  if (!WORDS.includes(key)) sides.forEach(([a, b], n) => { if (eased[n] > 0) fit = Math.min(fit, 1 - (1 - Math.min(1, inside.w / 2 / a, inside.h / 2 / b)) / eased[n]); });
  if (fit < 0.4) fail(`${key} would be drawn at ${(fit * 100).toFixed(0)}% of its size from its sides: make the canvas larger`);
  if (fit < 1) m.fit = Math.floor(fit * 1000) / 1000;
  const most = (n, still, limit) => Math.min(limit, 2 * Math.ceil(Math.max(still, ...sides.map((s, i) => s[n] * (1 - (1 - fit) * eased[i])))));
  m.room = post ? [picture.w, picture.h] : [most(0, Math.max(picture.w / 2 - x, x + w - picture.w / 2), canvas.w), most(1, Math.max(picture.h / 2 - y, y + h - picture.h / 2), canvas.h)];
}

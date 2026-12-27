// node props3t/critters/build.mjs <layer> <out.js> [card]: the drawing code of a layer's critters (manifest.json) as one script.
// It hands window.SP_SKETCH = { <critter>: { make, half, cy, flat, secs, jumps } }. The drawings are the ones on the critter page, unchanged;
// only what they are drawn with is swapped: kit-scene.js (the page's own three.js) in place of ideas/lib/kit.js. With `card`, the critter page's
// own kit is kept, for compare.mjs (are these the accepted drawings?). Each set is wrapped on its own and shares the kit through window.SP_KIT:
// merged into one scope, rolldown mixed up same-named helpers of three drawings.
import { rolldown } from '/Users/axvon/nullion/node_modules/rolldown/dist/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const [layer, out, card] = process.argv.slice(2), F = path.resolve(import.meta.dirname, '../..');
const L = JSON.parse(fs.readFileSync(`${F}/props3t/critters/manifest.json`, 'utf8'))[layer]?.filter((c) => card || !c.stage); if (!L) throw new Error(`no layer ${layer} in manifest.json`); // `stage`: the room has it from build.py, with its own clock (dj.js)
const kit = card ? `${F}/ideas/lib/kit.js` : `${F}/props3t/critters/kit-scene.js`, three = `${F}/three/three.module.min.js`;
const pack = async (input, plugin) => { const b = await rolldown({ input, logLevel: 'silent', plugins: [plugin] }), r = await b.generate({ format: 'iife', name: 'SP_X', minify: { mangle: false, compress: false } }); await b.close(); return `{\n${r.output[0].code}\n}\n`; };
const names = [...new Set([...fs.readFileSync(kit, 'utf8').matchAll(/^export const (.+)$/gm)].flatMap((x) => x[1].startsWith('W =') ? ['W', 'H', 'TAU', 'sin', 'cos', 'max', 'min', 'floor', 'S'] : [x[1].match(/^\w+/)[0], ...(x[1].startsWith('INK') ? ['PALE'] : [])]))].filter((n) => n !== 'sketch');
let js = await pack('kit', { name: 'kit', resolveId: (id) => id === 'kit' ? '\0kit' : /three\.module\.min\.js$/.test(id) ? (card ? three : '\0three') : undefined,
  load: (id) => id === '\0kit' ? `import * as K from '${kit}'; window.SP_KIT = K;` : id === '\0three' ? { code: 'module.exports = T3.THREE;', moduleType: 'js' } : undefined });
js += `window.SP_SKETCH = {};\n`;
// how a drawing that glows says so when it is shown as a model: asked with window.SP_PROBE set, its last step on the picture hands over its light instead of painting it (props3t-critters.js, lights())
const ASK = [['lib/fx.js', 'export const halo = (c, col, r = 2, k = 1) => {', ' if (window.SP_PROBE) { window.SP_PROBE.push({ col, r, k }); return c; }'],
  ['g3/sketches.js', 'const glowing = (c, r, k) => { if (k <= 0.02) return c;', " if (window.SP_PROBE) { window.SP_PROBE.push({ key: 'd6ff4a', col: '#7ea82c', r, k }); return c; }"],
  ['h4/sketches.js', 'post(c) { if (glow.k < 0.03) return c;', " if (window.SP_PROBE) { window.SP_PROBE.push({ spot: [glow.x, glow.y], col: glow.gold > 0.5 ? '#c88a22' : '#a82c2a', r: glow.r, k: glow.k }); return c; }"]];
const ask = card ? undefined : (code, id) => { const a = ASK.find((q) => id.endsWith('/' + q[0])); if (!a) return null; if (code.split(a[1]).length !== 2) throw new Error(`${a[0]}: the place that paints its light has changed`); return code.replace(a[1], a[1] + a[2]); };
const sets = [...new Set(L.map((c) => c.src))];
for (const src of sets) js += await pack(`${F}/${src}`, { name: 'set', transform: ask,
  resolveId: (id) => /(^|\/)kit\.js$/.test(id) ? '\0sk' : /lib\/(fx|signs)\.js$/.test(id) ? `${F}/ideas/lib/${path.basename(id)}` : undefined,
  load: (id) => id === '\0sk' ? `const K = window.SP_KIT; export const THREE = K.THREE; ${names.map((n) => `export const ${n} = K.${n};`).join(' ')} const D = (window.SP_SET = {}); export const sketch = (id, make, half = 0.95, cy = 0.5, flat = 0, secs = 4, jumps = []) => { if (D[id]) throw new Error('two sketches called ' + id); D[id] = { make, half, cy, flat, secs, jumps }; };` : undefined })
  + L.filter((c) => c.src === src).map((c) => `if (!window.SP_SET['${c.id}']) throw new Error('no drawing ${c.id} in ${src}'); window.SP_SKETCH['${c.k}'] = window.SP_SET['${c.id}'];\n`).join('');
if (card) js += `for (const [k, o] of Object.entries(SP_SKETCH)) SP_KIT.MODELS['cmp:' + k] = [o.make, o.half, o.cy, o.flat, o.secs];\n`;
fs.writeFileSync(out, js); console.log(out, js.length, 'bytes,', L.length, 'critters from', sets.length, 'sets');

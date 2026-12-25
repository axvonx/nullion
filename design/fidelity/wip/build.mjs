// node wip/build.mjs [--probe]: bundles wip/src into wip/out/wip.js (one script, window.NULLION_WIP = { mount }) and writes the self-contained pages a.html, b.html, c.html.
// The critters are the finished drawings, read from their own files (cast.json names each one's file and version); only what they are drawn with is swapped, as in
// props3t/critters/build.mjs, and drawings that no scene uses are left out.
import { rolldown } from '/Users/axvon/nullion/node_modules/rolldown/dist/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const D = import.meta.dirname, F = path.dirname(D), cast = JSON.parse(fs.readFileSync(`${D}/cast.json`, 'utf8')), probe = process.argv.includes('--probe');
const three = `${F}/three/three.module.min.js`, kit = `${F}/props3t/critters/kit-scene.js`, used = [...new Set(fs.readdirSync(`${D}/src`).filter((f) => probe || f !== 'probe.js').flatMap((f) => [...fs.readFileSync(`${D}/src/${f}`, 'utf8').matchAll(/critter:([\w-]+)/g)].map((m) => m[1])))];
const find = (k) => { const c = cast.find((q) => q.k === k); if (!c) throw new Error(`no ${k} in cast.json`); return c; };
/** One drawing's file with only the sketch() lines of the drawings we use, each handed out as an export. */
function drawings(file, code) {
  const ours = (probe ? cast : cast.filter((c) => used.includes(c.k))).filter((c) => path.join(F, c.src) === file); let out = code.replace(/import \{([^}]*)\bsketch\b,?([^}]*)\} from/, 'import {$1$2} from'), tail = '';
  if (/^for \(const \[id, a\]/m.test(out)) out = out.replace(/sketch\(id, \.\.\.a\);/, 'SK[id] = a;').replace(/^/, 'const SK = {};\n'), (tail = ours.map((c) => `export const ${name(c.k)} = { make: SK['${c.id}'][0], secs: SK['${c.id}'][4] ?? 4 };\n`).join(''));
  else { out = out.replace(/(^|[\s;])sketch\((['"])(.+?)\2,/gm, (_, b, q, id) => { const c = ours.find((o) => o.id === id); if (!c) return `${b}/* @__PURE__ */ NO(`; tail += `export { SK_${name(c.k)} as ${name(c.k)} };\n`; return `${b}var SK_${name(c.k)} = /* @__PURE__ */ OK(`; }).replace(/^/, 'const NO = () => {}, OK = (make, half, cy, flat, secs = 4) => ({ make, secs });\n');
    for (const c of ours) if (!tail.includes(`SK_${name(c.k)} `)) throw new Error(`no sketch line for ${c.id} in ${file}`); }
  if (/\bsketch\(/.test(out)) throw new Error(`${file}: a sketch() call is left`);
  return out + '\n' + tail;
}
const name = (k) => k.replace(/-(\w)/g, (_, a) => a.toUpperCase());
const plugin = (ext) => ({ name: 'wip', resolveId: (id, from) => id.startsWith('critter:') ? path.join(F, find(id.slice(8)).src) + '?' + id.slice(8) : /three\.module(\.min)?\.js$/.test(id) ? (ext ? { id: 'three', external: true } : three) : /(^|\/)lib\/kit\.js$/.test(id) ? '\0kit' : /lib\/(fx|signs)\.js$/.test(id) ? `${F}/ideas/lib/${path.basename(id)}` : undefined,
  load: (id) => { if (id === '\0kit') return `export * from '${kit}'; export const sketch = /* @__PURE__ */ (() => () => {})();`; const [f, k] = id.split('?'); return k ? `export { ${name(k)} as default } from '${f}';` : undefined; },
  transform: (code, id) => { const file = id.split('?')[0]; return !id.includes('?') && cast.some((c) => path.join(F, c.src) === file) ? { code: drawings(file, code), moduleSideEffects: false } : /ideas\//.test(file) ? { code: code.replace(/^(\s*)sketch\(/gm, '$1/* @__PURE__ */ sketch('), moduleSideEffects: false } : undefined; } });
const pack = async (input, ext = false) => { const b = await rolldown({ input, logLevel: 'silent', plugins: [plugin(ext)], treeshake: { moduleSideEffects: (id) => !/ideas\/|critters\//.test(id) } }), r = await b.generate({ format: ext ? 'esm' : 'iife', name: 'NULLION_WIP', minify: true }); await b.close(); return r.output[0].code; };
fs.mkdirSync(`${D}/out`, { recursive: true });
if (probe) { const js = await pack(`${D}/src/probe.js`); fs.writeFileSync(`${D}/out/probe.html`, `<!doctype html><meta charset=utf-8><body style="margin:0;background:#000"><canvas></canvas><script>${js.replaceAll('</script', '<\\/script')}</script>`); console.log('probe', js.length); process.exit(); }
const kb = (s) => `${(s.length / 1024).toFixed(0)} KB, ${(zlib.gzipSync(s).length / 1024).toFixed(0)} KB gzipped`;
const js = await pack(`${D}/src/wip.js`); fs.writeFileSync(`${D}/out/wip.js`, js); console.log('all three with three.js:', kb(js)); console.log('without three.js:', kb(await pack(`${D}/src/wip.js`, true)));
const font = fs.readFileSync('/Users/axvon/nullion/node_modules/@fontsource/silkscreen/files/silkscreen-latin-400-normal.woff2').toString('base64');
for (const which of ['a', 'b', 'c']) { const one = await pack(`${D}/src/only-${which}.js`, true); console.log(which, 'alone, without three.js:', kb(one));
  fs.writeFileSync(`${D}/${which}.html`, fs.readFileSync(`${D}/src/page.html`, 'utf8').replace('/*FONT*/', () => font).replaceAll('/*WHICH*/', which).replace('/*JS*/', () => js.replaceAll('</script', '<\\/script'))); }

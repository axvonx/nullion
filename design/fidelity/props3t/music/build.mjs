// node props3t/music/build.mjs <out.js>: the musicians as one script, drawn with the page's own three.js and kit (window.SP_KIT), as critters/build.mjs does.
import { rolldown } from '/Users/axvon/nullion/node_modules/rolldown/dist/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const here = import.meta.dirname, F = path.resolve(here, '../..');
const names = [...new Set([...fs.readFileSync(`${F}/props3t/critters/kit-scene.js`, 'utf8').matchAll(/^export const (.+)$/gm)].flatMap((x) => x[1].startsWith('W =') ? ['W', 'H', 'TAU', 'sin', 'cos', 'max', 'min', 'floor', 'S'] : [x[1].match(/^\w+/)[0], ...(x[1].startsWith('INK') ? ['PALE'] : [])]))].filter((n) => n !== 'sketch');
const b = await rolldown({ input: `${here}/index.js`, logLevel: 'silent', plugins: [{ name: 'kit', resolveId: (id) => (/(^|\/)kit\.js$/.test(id) ? '\0sk' : undefined),
  load: (id) => id === '\0sk' ? `const K = window.SP_KIT; export const THREE = K.THREE; ${names.map((n) => `export const ${n} = K.${n};`).join(' ')} export const sketch = () => {};` : undefined }] });
const r = await b.generate({ format: 'iife', name: 'SP_X', minify: { mangle: false, compress: false } }); await b.close();
fs.writeFileSync(process.argv[2], `{\n${r.output[0].code}\n}\n`);

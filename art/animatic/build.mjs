// node art/animatic/build.mjs <board folder>: writes <folder>/index.html from <folder>/src/board.js and the editor.
// Everything but images is inlined, because Lavish's sandbox blocks module files and web fonts.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const here = import.meta.dirname, dir = resolve(process.argv[2] ?? ''), entry = resolve(dir, 'src/board.js');
if (!process.argv[2] || !existsSync(entry)) throw new Error('usage: node art/animatic/build.mjs <folder with src/board.js>');
const MAIN = 'virtual:main', read = (f) => readFileSync(resolve(here, f), 'utf8');
const [{ output }] = await build({
  configFile: false, root: here, logLevel: 'warn',
  build: { write: false, minify: false, target: 'esnext', lib: { entry: MAIN, formats: ['es'], fileName: 'main' } },
  plugins: [{ name: 'main', enforce: 'pre', resolveId: (id) => (id === MAIN || id.endsWith(`/${MAIN}`) ? `\0${MAIN}` : undefined),
    load: (id) => (id === `\0${MAIN}` ? `import { mount } from ${JSON.stringify(resolve(here, 'editor/editor.js'))};
      import board from ${JSON.stringify(entry)}; await mount(board);` : undefined) }],
});
const js = output[0].code, { title } = (await import(pathToFileURL(entry))).default;
if (output.length !== 1) throw new Error(`build: expected one script, got ${output.map((o) => o.fileName).join(', ')}`);
if (/<\/script/i.test(js)) throw new Error('build: the script contains a closing script tag');
if (!title) throw new Error('build: the board has no title');
const font = readFileSync(resolve(here, '../../node_modules/@fontsource/vt323/files/vt323-latin-400-normal.woff2')).toString('base64');
const css = read('editor/editor.css').replace('%%FONT%%', () => `data:font/woff2;base64,${font}`);
writeFileSync(resolve(dir, 'index.html'), read('editor/page.html').replaceAll('%%TITLE%%', () => title).replace('%%CSS%%', () => css).replace('%%JS%%', () => js));
console.log(`built ${resolve(dir, 'index.html')}`);

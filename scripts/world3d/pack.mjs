// Packs the finished 3D rooms (.lavish/fidelity/layer-<id>.html, built by design/fidelity's build.py) into the site's own
// files: public/world/<name>.<hash>.js and src/render/world3d/rooms.json, which says which files make up a room.
//   node scripts/world3d/pack.mjs            (in the repo's root)
//
// A room's page holds one big module in which the parts every room shares (three.js, the kit, the page, the phone's
// shots) stand between its own. Those are cut out, so a player downloads them once; src/render/world3d/room.ts joins the
// pieces again in the same order. Comments and spacing go; no name and no expression changes, but the long functions that
// build a room and the way into it are packed so that they can stop part of the way (steps.mjs).
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { minify } from 'vite';
import { sceneInSteps, wayInSteps } from './steps.mjs';

const W = '.lavish/fidelity', OUT = 'public/world', MANIFEST = 'src/render/world3d/rooms.json';
const ROOMS = ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-2', 'ring-3',
  // Endless's own
  'internet', 'browser', 'bytecode', 'jit', 'linker', 'kernel-entry', 'kernel-vfs', 'kernel-mm', 'kernel-block', 'kernel-sched', 'kernel-arch', 'bus-fabric', 'vmm', 'ept', 'smram',
  'me-minix-user', 'me-minix-kern', 'microcode', 'uarch', 'rtl', 'cmos', 'litho', 'bandgap', 'landauer'];
const read = (f) => fs.readFileSync(path.join(W, f), 'utf8');
const fail = (m) => { throw new Error(`pack: ${m}`); };

const files = new Map(); // name -> text
const put = (stem, ext, text) => {
  const name = `${stem}.${createHash('sha256').update(text).digest('hex').slice(0, 10)}.${ext}`;
  files.set(name, text);
  return name;
};
/** The same code without its comments and spacing. `text` must parse by itself. */
const small = async (name, text) => {
  const r = await minify(name, text, { module: true, compress: false, mangle: false, codegen: { removeWhitespace: true } });
  if (r.errors?.length) fail(`${name}: ${r.errors.map((e) => e.message ?? e).join('; ')}`);
  return r.code.endsWith(';') || r.code.endsWith('}') ? r.code + '\n' : r.code + ';\n';
};

/** The page's scripts, in order: { attrs, text }. */
function scripts(html) {
  const out = [];
  for (let i = 0; ;) {
    const m = /<script([^>]*)>/g;
    m.lastIndex = i;
    const hit = m.exec(html);
    if (!hit) return out;
    const from = hit.index + hit[0].length, to = html.indexOf('</script>', from);
    out.push({ attrs: hit[1], text: html.slice(from, to) });
    i = to;
  }
}

const pages = new Map(ROOMS.map((id) => [id, scripts(read(`layer-${id}.html`))]));
for (const [id, s] of pages) if (s.length !== 4 || !s[3].attrs.includes('module')) fail(`${id}: its page has changed shape`);
const mods = ROOMS.map((id) => pages.get(id)[3].text);

// what all rooms begin with, cut before the first scene
const scene = mods.map((m) => m.indexOf('// ==== scenes/'));
const start = mods[0].slice(0, scene[0]);
mods.forEach((m, i) => { if (m.slice(0, scene[i]) !== start) fail(`${ROOMS[i]} does not begin like the others: rebuild the rooms`); });
const SHARED = ['phone.js', 'page.js', 'full.js'];

const shared = {};
// three.js and the kit travel as text inside the module (the page makes modules of them): the kit is made small there too
const kit = /const kit = ("(?:[^"\\]|\\.)*")/.exec(start) ?? fail('no kit in the shared part');
const kitText = JSON.parse(kit[1]);
const spec = "'./three.module.js'";
const kitSmall = (await small('kit.js', kitText)).replace(/(["'])\.\/three\.module\.js\1/, spec);
if (kitSmall.split(spec).length !== 2) fail('the kit no longer imports three.js once');
shared.start = put('start', 'js', await small('start.js', start.replace(kit[1], () => JSON.stringify(kitSmall))));
for (const f of SHARED) shared[f] = put(f.replace('.js', ''), 'js', await small(f, read(f)));
const base = pages.get(ROOMS[0])[0].text;
for (const id of ROOMS) if (pages.get(id)[0].text !== base) fail(`${id}: its library bundle differs from the others'`);
if (base.includes('V4_LIBRARIES') || read('page.js').includes('propsLayer')) fail('the workshop still has the old 2D props: copy base.html, engine.js and page.js from design/fidelity and rebuild the rooms');
const lib = put('lib', 'js', await small('lib.js', base));

/** A room's scenes stand in its page's first piece, each file marked with its name: those that build a three.js world, in steps. */
const inSteps = (id, text) => {
  let turned = 0;
  const out = text.split(/(?=^\/\/ ==== )/m).map((file) => {
    if (!/^\/\/ ==== scenes\/\S+3t\.js /.test(file)) return file;
    const t = sceneInSteps(`${id}.js`, file);
    if (t !== file) turned++;
    return t;
  });
  if (!turned) fail(`${id}: none of its scenes builds a world that could be built in steps`);
  return out.join('');
};
const ways = put('descents', 'js', await small('descents.js', read('dive/descents.js')));
// the stills are stills.mjs's: kept as they are
const stills = fs.existsSync(MANIFEST) ? (JSON.parse(fs.readFileSync(MANIFEST, 'utf8')).stills ?? {}) : {};
const manifest = { lib, ways, shell: "", rooms: {}, stills };
/** The page's own small script: which versions of its scene there are, and which one it shows. */
const saysOf = (id) => {
  const m = /^\s*window\.SP_ASSETS = (\{.*\}); window\.SP_ORDER = (\{.*\});?\s*$/.exec(pages.get(id)[2].text) ?? fail(`${id}: its page's settings have changed shape`);
  return { versions: Object.keys(JSON.parse(m[1]).layers[id].versions), order: JSON.parse(m[2])[id] };
};
for (const [n, id] of ROOMS.entries()) {
  let rest = mods[n].slice(scene[n]);
  const parts = [shared.start];
  for (const f of SHARED) {
    const text = read(f);
    let at = rest.indexOf(text), end = at + text.length;
    if (f === 'phone.js') { // a page holds the phone shots there were when it was built; every room gets the file as it is now
      at = rest.indexOf(text.slice(0, text.indexOf('\n')));
      end = rest.indexOf('\nwindow.SP_MODE = ', at);
    }
    if (at < 0 || end < at || (f !== 'phone.js' && rest.indexOf(text, at + 1) >= 0)) fail(`${id}: ${f} is not in its page as it is on disk: rebuild the room`);
    if (rest.slice(0, at).trim()) parts.push(put(`${id}-${parts.length}`, 'js', await small(`${id}.js`, f === SHARED[0] ? inSteps(id, rest.slice(0, at)) : rest.slice(0, at))));
    parts.push(shared[f]);
    if (f === 'phone.js') { // the daily's phone shots are in it; Endless's rooms each have a file of their own after it
      const own = `props3t/${id}.phone.js`;
      if (fs.existsSync(path.join(W, own))) parts.push(put(`${id}-phone`, 'js', await small(own, read(own))));
      else if (!new RegExp(`^\\s*(views\\.|')?${id}'?\\s*[:=]`, 'm').test(text) && !text.includes(`views['${id}']`)) fail(`${id}: no phone shot, in phone.js or in ${own}`);
    }
    rest = rest.slice(end);
  }
  if (rest.trim()) parts.push(put(`${id}-${parts.length}`, 'js', await small(`${id}-end.js`, rest)));
  const w = `dive/ways/${id}.js`;
  manifest.rooms[id] = { ...saysOf(id), parts, way: fs.existsSync(path.join(W, w)) ? put(`way-${id}`, 'js', await small(w, wayInSteps(w, read(w)))) : null };
}

// the page itself: its markup and style, with the room's name to fill in, and no reference pictures
const html = read(`layer-${ROOMS[0]}.html`);
const bare = html.replace(/<script[^>]*>[\s\S]*?<\/script>/g, '');
if (bare.includes('src="') || bare.includes('url(')) fail('the page now loads files of its own');
const hold = pages.get(ROOMS[0])[1].text;
manifest.shell = put('room', 'html', bare.replace(/<title>[^<]*<\/title>/, '<title>nullion</title>').replace('</body>', () => `<script>${hold}</script></body>`));

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (!f.startsWith('still-')) fs.rmSync(path.join(OUT, f));
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
for (const [name, text] of files) fs.writeFileSync(path.join(OUT, name), text);
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
const mb = (names) => (names.reduce((s, n) => s + files.get(n).length, 0) / 1e6).toFixed(2);
console.log(`${files.size} files, ${mb([...files.keys()])} MB; shared by every room ${mb([lib, ...Object.values(shared), ways])} MB`);

// Writes src/render/world3d/cast.json: for each packed 3D room, the keys of the critters and props a player can
// meet there. The Field Manual checks every `cast:<key>` sighting against it (src/game/manual-registry.ts).
//   zsh .lavish/fidelity/tools/props/slot.sh node scripts/world3d/cast.mjs [room...]     (in the repo's root)
//
// Three sources, all in the finished rooms' own pages (.lavish/fidelity/layer-<id>.html): the roster of new critters
// (window.SP_ROSTER), the props (P3.of(layer), but not the walkers, mount 'roam'), and the 2D game's critters that also
// walk the rooms (MINE in play.js). A prop is only known once the page has run, so this opens each page in a headless
// Chrome, one at a time.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '../..');
const W = path.join(ROOT, '.lavish/fidelity');
const OUT = path.join(ROOT, 'src/render/world3d/cast.json');
const ROOMS = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/render/world3d/rooms.json'), 'utf8')).rooms); // every packed room
// some only: the others keep what they have
const only = process.argv.slice(2);
const fail = (m) => { throw new Error(`cast: ${m}`); };

const play = fs.readFileSync(path.join(W, 'play.js'), 'utf8');
const from = play.indexOf('const MINE = {'), to = play.indexOf(', own = MINE[layer]', from);
if (from < 0 || to < 0) fail("play.js no longer declares MINE the way this script reads it");
const MINE = vm.runInNewContext(`(${play.slice(from + 'const MINE = '.length, to)})`);

const { open } = await import(path.join(W, 'dive/cdp.mjs'));
const cast = only.length ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
for (const id of only.length ? only : ROOMS) {
  const page = await open(path.join(W, `layer-${id}.html`));
  try {
    const got = JSON.parse(await page.ev(`JSON.stringify({
      critters: window.SP_ROSTER[${JSON.stringify(id)}].map((c) => c.k),
      props: window.P3.of(${JSON.stringify(id)}).filter((d) => d.mount !== 'roam').map((d) => d.id),
      missing: Object.keys(${JSON.stringify(MINE[id] ?? {})}).filter((k) => !window.P3.defs[k]),
    })`));
    if (page.errs.length) fail(`${id}: ${page.errs[0]}`);
    if (got.missing.length) fail(`${id}: MINE names ${got.missing.join(', ')}, which the room does not have`);
    if (!got.critters.length || !got.props.length) fail(`${id}: an empty roster or no props`);
    const critters = [...Object.keys(MINE[id] ?? {}), ...got.critters], all = [...critters, ...got.props];
    const twice = all.filter((k, i) => all.indexOf(k) !== i || typeof k !== 'string');
    if (twice.length) fail(`${id}: listed twice or without an id: ${twice.join(', ')}`);
    cast[id] = { critters: critters.sort(), props: got.props.sort() };
    console.log(`${id}: ${critters.length} critters, ${got.props.length} props`);
  } finally {
    await page.close();
  }
}
fs.writeFileSync(OUT, JSON.stringify(Object.fromEntries(ROOMS.filter((id) => cast[id]).map((id) => [id, cast[id]])), null, 1) + '\n');

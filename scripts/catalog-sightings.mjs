// Adds the rooms a critter or prop stands in to the page it already has: one `- <layer> · cast:<key>` line per 3D room the
// page does not mention yet (src/render/world/cast.json, after scripts/world/cast.mjs), shallowest first, and moves the
// file when its first room changed. Nothing else on a page is touched: the words are the owner's.
//     node scripts/catalog-sightings.mjs     (in the repo's root)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { runnerImport } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');
const load = async (f) => (await runnerImport(path.join(ROOT, f), { configFile: false, logLevel: 'error' })).module;
const format = await load('src/data/catalog-format.ts');
const { STACK_ORDER } = await load('src/core/layers.ts');
const cast = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/render/world/cast.json'), 'utf8'));
const PAGES = path.join(ROOT, 'writing/catalog');
const rooms = new Map();
for (const [room, c] of Object.entries(cast)) for (const k of [...c.critters, ...c.props]) rooms.set(k, [...(rooms.get(k) ?? []), room]);
let lines = 0, moved = 0;
for (const l of fs.readdirSync(PAGES)) for (const f of fs.readdirSync(path.join(PAGES, l))) {
  const file = `writing/catalog/${l}/${f}`, text = fs.readFileSync(path.join(ROOT, file), 'utf8'), e = format.parseCatalogFile(file, text);
  const add = (rooms.get(e.id) ?? []).filter((r) => !e.sightings.some((s) => s.layer === r));
  if (!add.length) continue;
  const at = text.indexOf('## Sightings\n') + '## Sightings\n'.length, end = text.indexOf('\n\n', at) < 0 ? text.trimEnd().length : text.indexOf('\n\n', at);
  const order = (line) => STACK_ORDER.indexOf(/^- (\S+)/.exec(line)[1]);
  const all = [...text.slice(at, end).split('\n').filter(Boolean), ...add.map((r) => `- ${r} · cast:${e.id}`)].sort((a, b) => order(a) - order(b));
  const next = text.slice(0, at) + all.join('\n') + text.slice(end);
  const to = `writing/catalog/${/^- (\S+)/.exec(all[0])[1]}/${f}`;
  format.parseCatalogFile(to, next); // a page that would not load is not written
  if (to !== file) { fs.mkdirSync(path.dirname(path.join(ROOT, to)), { recursive: true }); execFileSync('git', ['mv', file, to], { cwd: ROOT }); moved++; }
  fs.writeFileSync(path.join(ROOT, to), next);
  lines += add.length;
}
console.log(`${lines} sightings added, ${moved} pages moved`);

// Card Catalog pages for the 3D rooms' critters: writes writing/catalog/<first room>/<key>.md, `status: preliminary`, from
// the drafts in .lavish/catalog-cast/ (in-<n>.json: key, rarity, rooms; out-<n>.json: the words).
//   node scripts/catalog-from-cast.mjs     (in the repo's root)
// A page that exists is never touched, wherever it is filed: the owner rewrites these by hand. What a writer was unsure of
// goes in a comment line under the header.
import fs from 'node:fs';
import path from 'node:path';
import { runnerImport } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');
const D = path.join(ROOT, '.lavish/catalog-cast');
const PAGES = path.join(ROOT, 'writing/catalog');
const { module: format } = await runnerImport(path.join(ROOT, 'src/data/catalog-format.ts'), { configFile: false, logLevel: 'error' });
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const fail = (m) => { throw new Error(`catalog-from-cast: ${m}`); };

const have = new Set();
for (const l of fs.readdirSync(PAGES)) for (const f of fs.readdirSync(path.join(PAGES, l))) {
  const e = format.parseCatalogFile(`writing/catalog/${l}/${f}`, fs.readFileSync(path.join(PAGES, l, f), 'utf8'));
  have.add(e.id);
}
const pages = [];
for (const f of fs.readdirSync(D).filter((f) => /^in-\d+\.json$/.test(f)).sort()) {
  const words = new Map(read(path.join(D, f.replace('in-', 'out-'))).map((o) => [o.key, o]));
  for (const c of read(path.join(D, f))) {
    const w = words.get(c.key) ?? fail(`${c.key} has no words in ${f.replace('in-', 'out-')}`);
    pages.push({
      unsure: w.unsure,
      entry: {
        id: c.key, name: w.name, manTag: w.tag, kind: c.kind ?? 'critter', rarity: c.rarity, status: 'preliminary', blurb: w.blurb, note: w.note,
        sightings: c.rooms.map((layer) => ({ layer, castKey: c.key })),
        ...(w.bugs ? { bugs: w.bugs } : {}), ...(w.rumour ? { rumour: w.rumour } : {}), ...(w.seeAlso?.length ? { seeAlso: w.seeAlso } : {}),
      },
    });
  }
}
let wrote = 0;
for (const { entry, unsure } of pages) {
  if (have.has(entry.id)) continue;
  const file = format.catalogPath(entry);
  const text = format.formatCatalogEntry(entry, ['preliminary: an agent wrote these words (scripts/catalog-from-cast.mjs); rewrite them, then set status: approved', ...(unsure ? [`unsure: ${unsure}`] : [])]);
  format.parseCatalogFile(file, text); // a page that would not load is not written
  fs.mkdirSync(path.dirname(path.join(ROOT, file)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, file), text, { flag: 'wx' });
  wrote++;
}
console.log(`${wrote} pages written, ${pages.length - wrote} already there`);

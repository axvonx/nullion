// Field Manual pages for the 3D rooms' critters: writes writing/manual/<first room>/<key>.md, `status: preliminary`, from
// the drafts in .lavish/manual-cast/ (in-<n>.json: key, rarity, rooms; out-<n>.json: the words).
//   node scripts/manual-from-cast.mjs     (in the repo's root)
// A page that exists is never touched, wherever it is filed: the owner rewrites these by hand. What a writer was unsure of
// goes in a comment line under the header, and so does a SEE ALSO that points at a draft page: drafts do not ship, and a
// shipped page may not send the reader to one.
import fs from 'node:fs';
import path from 'node:path';
import { runnerImport } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');
const D = path.join(ROOT, '.lavish/manual-cast');
const PAGES = path.join(ROOT, 'writing/manual');
const { module: format } = await runnerImport(path.join(ROOT, 'src/data/manual-format.ts'), { configFile: false, logLevel: 'error' });
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const fail = (m) => { throw new Error(`manual-from-cast: ${m}`); };

const have = new Set(), drafts = new Set();
for (const l of fs.readdirSync(PAGES)) for (const f of fs.readdirSync(path.join(PAGES, l))) {
  const e = format.parseManualFile(`writing/manual/${l}/${f}`, fs.readFileSync(path.join(PAGES, l, f), 'utf8'));
  have.add(e.id);
  if (e.status === 'draft') drafts.add(e.id);
}
const pages = [];
for (const f of fs.readdirSync(D).filter((f) => /^in-\d+\.json$/.test(f)).sort()) {
  const words = new Map(read(path.join(D, f.replace('in-', 'out-'))).map((o) => [o.key, o]));
  for (const c of read(path.join(D, f))) {
    const w = words.get(c.key) ?? fail(`${c.key} has no words in ${f.replace('in-', 'out-')}`);
    const later = (w.seeAlso ?? []).filter((id) => drafts.has(id)), now = (w.seeAlso ?? []).filter((id) => !drafts.has(id));
    pages.push({
      unsure: w.unsure,
      later,
      entry: {
        id: c.key, name: w.name, manTag: w.tag, kind: c.kind ?? 'critter', rarity: c.rarity, status: 'preliminary', blurb: w.blurb, note: w.note,
        sightings: c.rooms.map((layer) => ({ layer, castKey: c.key })),
        ...(w.bugs ? { bugs: w.bugs } : {}), ...(w.rumour ? { rumour: w.rumour } : {}), ...(now.length ? { seeAlso: now } : {}),
      },
    });
  }
}
let wrote = 0;
for (const { entry, unsure, later } of pages) {
  if (have.has(entry.id)) continue;
  const file = format.manualPath(entry);
  const text = format.formatManualEntry(entry, ['preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved', ...(unsure ? [`unsure: ${unsure}`] : []), ...(later.length ? [`see also, once it is no longer a draft: ${later.join(', ')}`] : [])]);
  format.parseManualFile(file, text); // a page that would not load is not written
  fs.mkdirSync(path.dirname(path.join(ROOT, file)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, file), text, { flag: 'wx' });
  wrote++;
}
console.log(`${wrote} pages written, ${pages.length - wrote} already there`);

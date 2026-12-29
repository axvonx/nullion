import catalogFiles from 'virtual:catalog-files';
import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { RARITY_IDS, catalogPathParts, parseCatalogFile, type CatalogEntry } from '#src/data/catalog-format';
import cast from '#src/render/world/cast.json';

/**
 * Loads the Card Catalog from writing/catalog/<layer>/<id>.md (grammar: src/data/catalog-format.ts) and checks it against the
 * 3D rooms. `virtual:catalog-files` (vite.config.ts) hands over the files' text.
 */

/** The keys of the critters and props in each layer's 3D room. */
export type RoomCast = ReadonlyMap<LayerId, ReadonlySet<string>>;

/** Who and what stands in each 3D room (scripts/world/cast.mjs writes it from the rooms themselves). */
export const ROOM_CAST: RoomCast = new Map(
  (Object.entries(cast) as [LayerId, { critters: string[]; props: string[] }][]).map(([layer, c]) => [layer, new Set([...c.critters, ...c.props])]),
);

/**
 * Throws (enforce) unless every entry is consistent with the others and with the rooms: unique ids, every sighting is in the
 * cast of that layer's room, no cast key is claimed by two entries, and every SEE ALSO names an entry.
 */
export function validateCatalogEntries(entries: readonly CatalogEntry[], cast: RoomCast): void {
  const ids = new Set<string>();
  for (const e of entries) {
    enforce(!ids.has(e.id), `catalog: two entries have id ${e.id}`);
    ids.add(e.id);
  }
  const claimed = new Map<string, string>();
  for (const e of entries) {
    enforce(e.sightings.length > 0, `catalog: ${e.id} has no sightings`);
    for (const s of e.sightings) {
      enforce(cast.get(s.layer)?.has(s.castKey), `catalog: ${e.id} sights cast ${s.castKey}, which is not in the ${s.layer} room (src/render/world/cast.json)`);
      const other = claimed.get(s.castKey); // one character may stand in several rooms, all on its one page
      enforce(other === undefined || other === e.id, `catalog: cast ${s.castKey} is claimed by both ${other} and ${e.id}`);
      claimed.set(s.castKey, e.id);
    }
    for (const ref of e.seeAlso ?? []) enforce(ids.has(ref), `catalog: ${e.id} lists SEE ALSO ${ref}, which is not an entry`);
  }
}

/**
 * The page order inside a chapter: entries with a `page` first (lowest first), then the rest: approved, preliminary (from
 * common to error), each by id. Files have no order of their own, so this keeps the book's pages stable.
 */
export function compareEntries(a: CatalogEntry, b: CatalogEntry): number {
  if (a.page !== undefined || b.page !== undefined) {
    if (a.page === undefined) return 1;
    if (b.page === undefined) return -1;
    return a.page - b.page;
  }
  const status = (e: CatalogEntry) => ['approved', 'preliminary'].indexOf(e.status);
  const rarity = (e: CatalogEntry) => (e.status === 'preliminary' ? RARITY_IDS.indexOf(e.rarity) : 0);
  return status(a) - status(b) || rarity(a) - rarity(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/** Parse every file in `files` (path to text), in `compareEntries` order. */
export function loadCatalogEntries(files: Readonly<Record<string, string>>): CatalogEntry[] {
  const paths = Object.keys(files).sort();
  enforce(paths.length > 0, 'catalog: no catalog files (writing/catalog/<layer>/<id>.md) found');
  const entries: CatalogEntry[] = [];
  for (const path of paths) {
    enforce(catalogPathParts(path), `catalog: ${path} is not writing/catalog/<layer>/<id>.md`);
    entries.push(parseCatalogFile(path, files[path]!));
  }
  return entries.sort(compareEntries);
}

export const CATALOG_ENTRIES: readonly CatalogEntry[] = loadCatalogEntries(catalogFiles);
validateCatalogEntries(CATALOG_ENTRIES, ROOM_CAST);

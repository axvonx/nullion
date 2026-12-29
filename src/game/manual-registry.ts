import manualFiles from 'virtual:manual-files';
import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { MANUAL_RARITY_IDS, manualPathParts, parseManualFile, type ManualEntry } from '#src/data/manual-format';
import cast from '#src/render/world3d/cast.json';

/**
 * Loads the Field Manual from writing/manual/<layer>/<id>.md (grammar: src/data/manual-format.ts) and checks it against the
 * 3D rooms. `virtual:manual-files` (vite.config.ts) hands over the files' text.
 */

/** The keys of the critters and props in each layer's 3D room. */
export type RoomCast = ReadonlyMap<LayerId, ReadonlySet<string>>;

/** Who and what stands in each 3D room (scripts/world3d/cast.mjs writes it from the rooms themselves). */
export const ROOM_CAST: RoomCast = new Map(
  (Object.entries(cast) as [LayerId, { critters: string[]; props: string[] }][]).map(([layer, c]) => [layer, new Set([...c.critters, ...c.props])]),
);

/**
 * Throws (enforce) unless every entry is consistent with the others and with the rooms: unique ids, every sighting is in the
 * cast of that layer's room, no cast key is claimed by two entries, and every SEE ALSO names an entry.
 */
export function validateManualEntries(entries: readonly ManualEntry[], cast: RoomCast): void {
  const ids = new Set<string>();
  for (const e of entries) {
    enforce(!ids.has(e.id), `manual: two entries have id ${e.id}`);
    ids.add(e.id);
  }
  const claimed = new Map<string, string>();
  for (const e of entries) {
    enforce(e.sightings.length > 0, `manual: ${e.id} has no sightings`);
    for (const s of e.sightings) {
      enforce(cast.get(s.layer)?.has(s.castKey), `manual: ${e.id} sights cast ${s.castKey}, which is not in the ${s.layer} room (src/render/world3d/cast.json)`);
      const other = claimed.get(s.castKey); // one character may stand in several rooms, all on its one page
      enforce(other === undefined || other === e.id, `manual: cast ${s.castKey} is claimed by both ${other} and ${e.id}`);
      claimed.set(s.castKey, e.id);
    }
    for (const ref of e.seeAlso ?? []) enforce(ids.has(ref), `manual: ${e.id} lists SEE ALSO ${ref}, which is not an entry`);
  }
}

/**
 * The page order inside a chapter: entries with a `page` first (lowest first), then the rest: approved, preliminary (from
 * common to error), each by id. Files have no order of their own, so this keeps the book's pages stable.
 */
export function compareEntries(a: ManualEntry, b: ManualEntry): number {
  if (a.page !== undefined || b.page !== undefined) {
    if (a.page === undefined) return 1;
    if (b.page === undefined) return -1;
    return a.page - b.page;
  }
  const status = (e: ManualEntry) => ['approved', 'preliminary'].indexOf(e.status);
  const rarity = (e: ManualEntry) => (e.status === 'preliminary' ? MANUAL_RARITY_IDS.indexOf(e.rarity) : 0);
  return status(a) - status(b) || rarity(a) - rarity(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/** Parse every file in `files` (path to text), in `compareEntries` order. */
export function loadManualEntries(files: Readonly<Record<string, string>>): ManualEntry[] {
  const paths = Object.keys(files).sort();
  enforce(paths.length > 0, 'manual: no manual files (writing/manual/<layer>/<id>.md) found');
  const entries: ManualEntry[] = [];
  for (const path of paths) {
    enforce(manualPathParts(path), `manual: ${path} is not writing/manual/<layer>/<id>.md`);
    entries.push(parseManualFile(path, files[path]!));
  }
  return entries.sort(compareEntries);
}

export const MANUAL_ENTRIES: readonly ManualEntry[] = loadManualEntries(manualFiles);
validateManualEntries(MANUAL_ENTRIES, ROOM_CAST);

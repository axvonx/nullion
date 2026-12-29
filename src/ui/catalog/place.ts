import { STACK_ORDER, type LayerId } from '#src/core/layers';
import { chapterNo } from '#src/game/catalog-layers';
import { InvalidRecord, store, type Codec } from '#src/storage';

/** Where the Card Catalog was left: the layer whose drawer was open last, and the page that lay open on it. */
export interface Place {
  layer: LayerId | null;
  entry: string | null;
}

const NOWHERE: Place = { layer: null, entry: null };
/** The binder's pages that were in no chapter: front matter (i to iv) and the index (I-1, I-2). */
const NO_CHAPTER = /^(i|ii|iii|iv|I-[12])$/;

/** The binder (until 2026-12-25) numbered a page by its chapter, "5b-3", and a chapter is a drawer now. */
function ofFolio(folio: string): Place {
  if (NO_CHAPTER.test(folio)) return NOWHERE;
  const no = /^(\w+)-\d+$/.exec(folio)?.[1], layer = STACK_ORDER.find((l) => chapterNo(l) === no);
  if (!layer) throw new InvalidRecord(`the catalog was left at a page ${folio}`);
  return { layer, entry: null };
}

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

export const PLACE: Codec<Place> = {
  decode(j) {
    if (typeof j === 'string') return ofFolio(j); // before the binder had volumes
    if (!isObject(j)) throw new InvalidRecord('the catalog\'s place was not an object');
    if ('last' in j) {
      // The binder's: the volume last open (null: the shelf), and the page each was left at.
      const { last, pages } = j;
      if ((last !== null && last !== 'daily' && last !== 'endless') || !isObject(pages)) throw new InvalidRecord('the binder\'s place was malformed');
      const folio = last === null ? undefined : pages[last];
      if (folio === undefined) return NOWHERE;
      if (typeof folio !== 'string') throw new InvalidRecord(`the binder was left at a page ${String(folio)}`);
      return ofFolio(folio);
    }
    const { entry } = j, layer = j.layer === null ? null : STACK_ORDER.find((l) => l === j.layer);
    if (layer === undefined) throw new InvalidRecord(`the catalog was left at a layer ${String(j.layer)}`);
    if (entry !== null && typeof entry !== 'string') throw new InvalidRecord(`the catalog was left at an entry ${String(entry)}`);
    return { layer, entry };
  },
};

const record = () => store.record('manual.spread', PLACE);

export function readPlace(): Place {
  const r = record().read();
  return r.kind === 'ok' ? r.value : NOWHERE; // none yet, unavailable, or unreadable, which the store has reported
}

export function writePlace(place: Place): void {
  record().write(place); // unavailable or full: the catalog opens at its first drawer next time
}

import { STACK_ORDER, type LayerId } from '../core/layers';
import { MANUAL_ENTRIES, type ManualEntry } from './manual';
import { chapterNo, homeLayer, layerAliases } from './manual-book';
import { inOrder, visible, type Seen } from './manual-file';

/**
 * The one search of the Field Manual (docs/superpowers/specs/2026-12-25-field-guide-cabinet-design.md, "Finding").
 * Every word of the query must match. A thing not found answers only to its rumour and its reached layers, so a
 * search never gives a name away. No DOM.
 */

const words = (s: string): string[] =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

interface Indexed {
  name: string[];
  tag: string[];
  text: string[];
  rumour: string[];
  /** Rarity and kind, one and many. */
  sort: string[];
  layers: { layer: LayerId; name: string[]; no: string; home: boolean }[];
}

const plural = (w: string) => (w.endsWith('y') ? `${w.slice(0, -1)}ies` : `${w}s`);

const INDEX = new WeakMap<ManualEntry, Indexed>();

function indexed(e: ManualEntry): Indexed {
  let x = INDEX.get(e);
  if (!x) {
    const home = homeLayer(e);
    x = {
      name: words(e.name),
      tag: words(e.manTag.replace(/\(.*\)$/, '') || e.id),
      text: words(`${e.blurb} ${e.note} ${e.bugs ?? ''}`),
      rumour: words(e.rumour ?? ''),
      sort: [e.rarity, e.kind].flatMap((w) => [w, plural(w)]),
      // Only the stack's layers have drawers: a True Endless sighting has no name or number to search.
      layers: e.sightings
        .filter(({ layer }) => STACK_ORDER.includes(layer))
        .map(({ layer }) => ({ layer, name: layerAliases(layer).flatMap(words), no: chapterNo(layer), home: layer === home })),
    };
    INDEX.set(e, x);
  }
  return x;
}

/** Whether `a` is `b` but for one letter more, less, changed, or two swapped. */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (s: string, from: number) => s.slice(from);
  return (
    rest(a, i + 1) === rest(b, i + 1) ||
    rest(a, i) === rest(b, i + 1) ||
    rest(a, i + 1) === rest(b, i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, i + 2) === rest(b, i + 2))
  );
}

/** Its layers that the player can know of. */
const knownLayers = (e: ManualEntry, s: Seen) => indexed(e).layers.filter((l) => s.hasReached(l.layer) || (s.isFound(e.id) && s.hasLayer(e.id, l.layer)));

/** The layer to show something in that was searched for: one the query names, else one it was found in, its home first. None that the player cannot know of. */
export function layerFor(e: ManualEntry, q: string, s: Seen): LayerId | undefined {
  const terms = words(q), named = (l: Indexed['layers'][number]) => terms.some((t) => l.no === t || l.name.some((w) => w.startsWith(t)));
  const rank = (l: Indexed['layers'][number]) => (named(l) ? 4 : 0) + (s.hasLayer(e.id, l.layer) ? 2 : 0) + (l.home ? 1 : 0);
  return knownLayers(e, s).sort((a, b) => rank(b) - rank(a))[0]?.layer;
}

/** How well one query word matches `e`; 0 is not at all. With `typos`, a word over three letters may be one edit out. */
function score(e: ManualEntry, term: string, s: Seen, typos: boolean): number {
  const x = indexed(e);
  const found = s.isFound(e.id);
  const starts = (list: readonly string[]) => list.some((w) => w.startsWith(term));
  let best = 0;
  const up = (v: number) => {
    best = Math.max(best, v);
  };
  const layers = knownLayers(e, s);
  for (const l of layers) {
    if (l.no === term) up(70);
    if (starts(l.name)) up(l.home ? 34 : 24);
  }
  if (found) {
    if (x.name.includes(term)) up(80);
    else if (starts(x.name)) up(60);
    if (starts(x.tag)) up(50);
    if (term.length > 2 && starts(x.sort)) up(45);
    if (term.length > 2 && x.name.some((w) => w.includes(term))) up(25);
    if (term.length > 2 && starts(x.text)) up(10);
  } else if (starts(x.rumour)) up(12);
  if (!best && typos && term.length > 3) {
    const forgiving = [...(found ? [...x.name, ...x.tag, ...x.sort] : x.rumour), ...layers.flatMap((l) => l.name)];
    if (forgiving.some((w) => near(w, term))) up(18);
  }
  return best;
}

export function search(q: string, s: Seen, entries: readonly ManualEntry[] = MANUAL_ENTRIES): ManualEntry[] {
  const asked = words(q);
  if (!asked.length) return [];
  const terms = asked.filter((t) => t !== 'missing' && t !== 'found');
  const from = entries.filter(
    (e) => visible(e, s) && !(asked.includes('missing') && s.isFound(e.id)) && !(asked.includes('found') && !s.isFound(e.id)),
  );
  const usual = inOrder(s);
  if (!terms.length) return from.sort(usual);
  const whole = terms.join(' ');
  const rank = (typos: boolean) =>
    from.flatMap((e) => {
      let sum = 0;
      for (const t of terms) {
        const v = score(e, t, s, typos);
        if (!v) return [];
        sum += v;
      }
      // Found before unfound at the same score, and a name starting with the whole query well ahead.
      if (s.isFound(e.id)) sum += indexed(e).name.join(' ').startsWith(whole) ? 30.5 : 0.5;
      return [{ e, sum }];
    });
  let hits = rank(false);
  if (!hits.length) hits = rank(true);
  return hits.sort((a, b) => b.sum - a.sum || usual(a.e, b.e)).map((h) => h.e);
}

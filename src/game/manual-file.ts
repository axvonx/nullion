import { STACK_ORDER, type LayerId } from '../core/layers';
import { text } from '../text';
import { MANUAL_ENTRIES, MANUAL_RARITIES, type ManualEntry, type ManualRarity } from './manual';
import { chapterNo, isListed, layerName } from './manual-book';
import { fnv } from './rarity';

/** The Field Manual filed into drawers: by layer, A to Z or rarity. No DOM. */

export type Filing = 'layer' | 'name' | 'rarity';

/** What the player has, as filing and search need it. The manual store is one. */
export interface Seen {
  isFound(id: string): boolean;
  hasReached(l: LayerId): boolean;
  /** Whether it was found in that layer. An older save can have this without having reached the layer. */
  hasLayer(id: string, l: LayerId): boolean;
  isUnread(id: string): boolean;
}

export interface Drawer {
  id: string;
  /** The layer's chapter number; empty outside filing by layer. */
  no: string;
  name: string;
  sealed: boolean;
  /** Whether a page in it has a wet stamp. */
  unread: boolean;
  entries: ManualEntry[];
}

const RARITY_IDS = Object.keys(MANUAL_RARITIES) as ManualRarity[];

const bare = (name: string) => name.replace(/^(The|A|An) /, '');

function byName(a: ManualEntry, b: ManualEntry): number {
  return bare(a.name).localeCompare(bare(b.name), 'en');
}

/** How far down the stack the player first meets it; past the end when no drawer of theirs holds it. */
function depth(e: ManualEntry, s: Seen): number {
  const i = STACK_ORDER.findIndex((l) => s.hasReached(l) && e.sightings.some((x) => x.layer === l));
  return i < 0 ? STACK_ORDER.length : i;
}

/**
 * The order of filing and search: found things by name, then the rest. A thing not found is placed by its shallowest
 * reached layer and a hash of its id, so that where its card lies says nothing of its name.
 */
export function inOrder(s: Seen): (a: ManualEntry, b: ManualEntry) => number {
  return (a, b) => {
    const found = s.isFound(a.id);
    if (found !== s.isFound(b.id)) return found ? -1 : 1;
    return found ? byName(a, b) : depth(a, s) - depth(b, s) || fnv(a.id) - fnv(b.id);
  };
}

/** Listed, and found or living in a layer the player has reached. */
export function visible(e: ManualEntry, s: Seen): boolean {
  return isListed(e, (id) => s.isFound(id)) && (s.isFound(e.id) || e.sightings.some((x) => s.hasReached(x.layer)));
}

/** A drawer's cards: found things first, by name or rarest first; then the rest (inOrder). */
export function order(d: Drawer, by: 'name' | 'rarity', s: Seen): ManualEntry[] {
  const rank = (e: ManualEntry) => (by === 'rarity' && s.isFound(e.id) ? RARITY_IDS.indexOf(e.rarity) : 0);
  const usual = inOrder(s);
  return [...d.entries].sort((a, b) => Number(s.isFound(b.id)) - Number(s.isFound(a.id)) || rank(b) - rank(a) || usual(a, b));
}

function drawer(s: Seen, id: string, name: string, entries: ManualEntry[], no = '', sealed = false): Drawer {
  const d: Drawer = { id, no, name, sealed, unread: entries.some((e) => s.isUnread(e.id)), entries };
  return { ...d, entries: order(d, 'name', s) };
}

/** The letter it is filed under; # when its name starts with none. */
export function letter(e: ManualEntry): string {
  const first = bare(e.name).normalize('NFD')[0]!;
  return /[a-z]/i.test(first) ? first.toUpperCase() : '#';
}

export function drawers(how: Filing, s: Seen, entries: readonly ManualEntry[] = MANUAL_ENTRIES): Drawer[] {
  const shown = entries.filter((e) => visible(e, s));
  if (how === 'layer')
    return STACK_ORDER.map((layer) => {
      const sealed = !s.hasReached(layer);
      const inIt = sealed ? [] : shown.filter((e) => e.sightings.some((x) => x.layer === layer));
      return drawer(s, layer, layerName(layer), inIt, chapterNo(layer), sealed);
    });
  const found = shown.filter((e) => s.isFound(e.id));
  const unfound = shown.filter((e) => !s.isFound(e.id));
  const filed =
    how === 'name'
      ? [...new Set(found.map(letter))].sort().map((l) => drawer(s, l, l, found.filter((e) => letter(e) === l)))
      : RARITY_IDS.map((r) => drawer(s, r, MANUAL_RARITIES[r].label, found.filter((e) => e.rarity === r)));
  if (unfound.length) filed.push(drawer(s, 'unfound', text('cabinet.drawer.unfound'), unfound));
  return filed;
}

/** The pages with a wet stamp, in the order of filing and search (inOrder). */
export function unread(s: Seen): ManualEntry[] {
  return MANUAL_ENTRIES.filter((e) => visible(e, s) && s.isUnread(e.id)).sort(inOrder(s));
}

export function sealedCount(s: Seen): number {
  return STACK_ORDER.filter((l) => !s.hasReached(l)).length;
}

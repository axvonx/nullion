import { enforce } from '../core/enforce';
import { ENDLESS_LAYERS, LAYERS, STACK_ORDER, type LayerId } from '../core/layers';
import { text } from '../text';
import { MANUAL_ENTRIES, MANUAL_RARITIES, type ManualEntry, type ManualRarity } from './manual';
import { chapterNo, isListed } from './manual-book';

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

// As the binder's chapters have it: a Daily layer goes by its Daily name.
const LAYER_NAMES = new Map<LayerId, string>([...ENDLESS_LAYERS, ...LAYERS].map((l) => [l.id, l.name]));

export function layerName(layer: LayerId): string {
  const name = LAYER_NAMES.get(layer);
  enforce(name, `manual-file: no layer ${layer}`);
  return name;
}

const RARITY_IDS = Object.keys(MANUAL_RARITIES) as ManualRarity[];

const bare = (name: string) => name.replace(/^(The|A|An) /, '');

export function byName(a: ManualEntry, b: ManualEntry): number {
  return bare(a.name).localeCompare(bare(b.name), 'en');
}

/** Listed, and found or living in a layer the player has reached. */
export function visible(e: ManualEntry, s: Seen): boolean {
  return isListed(e, (id) => s.isFound(id)) && (s.isFound(e.id) || e.sightings.some((x) => s.hasReached(x.layer)));
}

/** A drawer's cards: found things first, by name or rarest first; the rest by name. */
export function order(d: Drawer, by: 'name' | 'rarity', s: Seen): ManualEntry[] {
  const rank = (e: ManualEntry) => (by === 'rarity' && s.isFound(e.id) ? RARITY_IDS.indexOf(e.rarity) : 0);
  return [...d.entries].sort((a, b) => Number(s.isFound(b.id)) - Number(s.isFound(a.id)) || rank(b) - rank(a) || byName(a, b));
}

function drawer(s: Seen, id: string, name: string, entries: ManualEntry[], no = '', sealed = false): Drawer {
  const d: Drawer = { id, no, name, sealed, unread: entries.some((e) => s.isUnread(e.id)), entries };
  return { ...d, entries: order(d, 'name', s) };
}

function letter(e: ManualEntry): string {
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
  if (unfound.length) filed.push(drawer(s, 'unfound', text('binder.drawer.unfound'), unfound));
  return filed;
}

/** The pages with a wet stamp, by name. */
export function unread(s: Seen): ManualEntry[] {
  return MANUAL_ENTRIES.filter((e) => visible(e, s) && s.isUnread(e.id)).sort(byName);
}

export function sealedCount(s: Seen): number {
  return STACK_ORDER.filter((l) => !s.hasReached(l)).length;
}

import { STACK_ORDER, type LayerId } from '../core/layers';
import { text } from '../text';
import { MANUAL_ENTRIES, MANUAL_RARITIES, type ManualEntry, type ManualRarity } from './manual';
import { chapterNo, layerName } from './manual-book';
import { inOrder, letter, visible, type Seen } from './manual-file';
import { layerFor, search } from './manual-search';

/**
 * How the card catalog files the Field Manual: a wall of drawers in rows, each section begun by a drawer with its name. By layer, a creature
 * has a drawer in every layer it lives in; any other way it has one. No DOM.
 */

export const HOWS = ['layer', 'name', 'rarity', 'date'] as const;
export type How = (typeof HOWS)[number];
export const WHICHES = ['all', 'found', 'new'] as const;
export type Which = (typeof WHICHES)[number];

export interface Seeing extends Seen {
  isWet(id: string, l: LayerId): boolean;
  /** When it was first logged anywhere, in ms; null when that was not kept. */
  firstLogged(id: string): number | null;
}

export interface Slot {
  entry: ManualEntry;
  /** The layer this drawer stands for; null when it stands for the creature wherever it lives. */
  layer: LayerId | null;
  /** The layer it is shown as it looks in, if it was found there. */
  look: LayerId | null;
  /** It stands for another layer than the creature's first. */
  visitor: boolean;
  /** What this drawer stands for was found. */
  met: boolean;
  /** And its page not looked at since. */
  fresh: boolean;
}

export interface Section {
  id: string;
  kind: How | 'unfound' | 'results' | 'nothing';
  /** The layer's chapter number; empty for another kind. */
  no: string;
  name: string;
  rarity: ManualRarity | null;
  sealed: boolean;
  slots: Slot[];
}

/** The layers of the stack it lives in, from the top. */
export const homes = (e: ManualEntry): LayerId[] => STACK_ORDER.filter((l) => e.sightings.some((s) => s.layer === l));

function slot(e: ManualEntry, layer: LayerId | null, s: Seeing, look: LayerId | null = layer): Slot {
  const met = layer ? s.hasLayer(e.id, layer) : s.isFound(e.id);
  return { entry: e, layer, look, visitor: layer !== null && layer !== homes(e)[0], met, fresh: met && (layer ? s.isWet(e.id, layer) : s.isUnread(e.id)) };
}

const RARITIES = Object.keys(MANUAL_RARITIES) as ManualRarity[];
const DAY = 86_400_000;
/** The spans of time it was first logged in, newest first. */
const AGES = ['today', 'week', 'month', 'earlier'] as const;
function age(at: number | null, now: number): (typeof AGES)[number] {
  if (at === null) return 'earlier';
  if (new Date(at).toDateString() === new Date(now).toDateString()) return 'today';
  return now - at < 7 * DAY ? 'week' : now - at < 30 * DAY ? 'month' : 'earlier';
}

const section = (kind: Section['kind'], id: string, name: string, slots: Slot[], more: Partial<Section> = {}): Section => ({ id, kind, no: '', name, rarity: null, sealed: false, slots, ...more });

function filed(how: How, s: Seeing, shown: readonly ManualEntry[], now: number): Section[] {
  const usual = inOrder(s);
  if (how === 'layer')
    return STACK_ORDER.map((l) => {
      const sealed = !s.hasReached(l), here = sealed ? [] : shown.filter((e) => e.sightings.some((x) => x.layer === l)).map((e) => slot(e, l, s));
      // what was found here comes first; what is known from elsewhere is told from what is not, for the player knows which it is
      here.sort((a, b) => Number(b.met) - Number(a.met) || usual(a.entry, b.entry));
      return section('layer', l, layerName(l), here, { no: chapterNo(l), sealed });
    });
  const all = [...shown].sort(usual), found = all.filter((e) => s.isFound(e.id)), rest = all.filter((e) => !s.isFound(e.id)), of = (list: ManualEntry[]) => list.map((e) => slot(e, null, s));
  let out: Section[];
  if (how === 'name') out = [...new Set(found.map(letter))].sort().map((l) => section(how, l, l, of(found.filter((e) => letter(e) === l))));
  else if (how === 'rarity') out = RARITIES.map((r) => section(how, r, MANUAL_RARITIES[r].label, of(found.filter((e) => e.rarity === r)), { rarity: r }));
  else {
    const at = new Map(found.map((e) => [e, s.firstLogged(e.id)])), names = { today: text('cabinet.date.today'), week: text('cabinet.date.week'), month: text('cabinet.date.month'), earlier: text('cabinet.date.earlier') };
    const newest = [...found].sort((a, b) => (at.get(b) ?? 0) - (at.get(a) ?? 0) || usual(a, b));
    out = AGES.map((a) => section(how, a, names[a], of(newest.filter((e) => age(at.get(e)!, now) === a))));
  }
  return [...out, section('unfound', 'unfound', text('cabinet.drawer.unfound'), of(rest))];
}

export interface Asked {
  how: How;
  which: Which;
  /** From the other end. */
  turned: boolean;
  /** Words to search for: only what they find is shown. */
  query: string;
}

/** The sections of the wall, as asked. Never none: an empty wall says so. */
export function catalog({ how, which, turned, query }: Asked, s: Seeing, now: number, entries: readonly ManualEntry[] = MANUAL_ENTRIES): Section[] {
  const keep = (x: Slot) => which === 'all' || (which === 'found' ? x.met : x.fresh);
  if (query.trim()) {
    const hits = search(query, s, entries), [only] = hits;
    // one creature that lives in several layers: each of its drawers
    const known = only && hits.length === 1 && s.isFound(only.id) ? homes(only).filter((l) => s.hasReached(l) || s.hasLayer(only.id, l)) : [];
    const slots = known.length > 1 ? known.map((l) => slot(only!, l, s)) : hits.map((e) => slot(e, null, s, layerFor(e, query, s) ?? null));
    const kept = slots.filter(keep);
    return [section(kept.length ? 'results' : 'nothing', `q:${query}`, kept.length ? `“${query.trim()}”` : text('cabinet.wall.nothing'), kept)];
  }
  let all = filed(how, s, entries.filter((e) => visible(e, s)), now);
  if (turned) {
    const last = all.filter((x) => x.kind === 'unfound');
    all = [...all.filter((x) => x.kind !== 'unfound').reverse(), ...last];
    if (how === 'name' || how === 'date') for (const x of all) if (x.kind !== 'unfound') x.slots.reverse();
  }
  const kept = all.map((x) => ({ ...x, slots: x.slots.filter(keep) })).filter((x) => x.slots.length > 0 || (which === 'all' && x.kind === 'layer'));
  return kept.length ? kept : [section('nothing', 'nothing', text('cabinet.wall.nothing'), [])];
}

import { describe, expect, it } from 'vitest';
import { STACK_ORDER, type LayerId } from '#src/core/layers';
import { catalog, homes, type Asked, type Seeing } from './catalog-file';
import { CATALOG_ENTRIES, catalogEntryById, type CatalogEntry } from './catalog';

const NOW = new Date(2026, 11, 28, 12).getTime(), DAY = 86_400_000;
const many = CATALOG_ENTRIES.find((e) => homes(e).length >= 4)!, [first, second] = homes(many) as [LayerId, LayerId];

/** A player who found these, each in these layers, so many days ago. */
function player(found: Record<string, { in: LayerId[]; ago?: number; wet?: LayerId[] }>, reached: readonly LayerId[] = STACK_ORDER): Seeing {
  return {
    isFound: (id) => id in found,
    hasReached: (l) => reached.includes(l),
    hasLayer: (id, l) => found[id]?.in.includes(l) ?? false,
    isUnread: (id) => (found[id]?.wet?.length ?? 0) > 0,
    isWet: (id, l) => found[id]?.wet?.includes(l) ?? false,
    firstLogged: (id) => (found[id]?.ago === undefined ? null : NOW - found[id].ago * DAY),
  };
}
const asked = (over: Partial<Asked> = {}): Asked => ({ how: 'layer', which: 'all', turned: false, query: '', ...over });
const by = (how: Asked['how'], n: number) => CATALOG_ENTRIES.filter((e) => homes(e).length === 1 && (how !== 'rarity' || e.rarity === 'common')).slice(0, n);
const everywhere = (list: readonly CatalogEntry[]) => Object.fromEntries(list.map((e) => [e.id, { in: homes(e) }]));

describe('the wall by layer', () => {
  it('gives a creature a drawer in every layer it lives in, a visitor in all but its first', () => {
    const slots = catalog(asked(), player({ [many.id]: { in: homes(many) } }), NOW).flatMap((s) => s.slots.filter((x) => x.entry === many).map((x) => [s.id, x.layer, x.visitor]));
    expect(slots).toEqual(homes(many).map((l, i) => [l, l, i > 0]));
  });
  it('shows it as met only where it was found', () => {
    const all = catalog(asked(), player({ [many.id]: { in: [first] } }), NOW), at = (l: LayerId) => all.find((s) => s.id === l)!.slots.find((x) => x.entry === many)!;
    expect([at(first).met, at(second).met]).toEqual([true, false]);
  });
  it('keeps a layer not reached as one sealed drawer', () => {
    const all = catalog(asked(), player({}, ['internet']), NOW);
    expect(all.map((s) => s.id)).toEqual([...STACK_ORDER]);
    expect(all.filter((s) => !s.sealed).map((s) => s.id)).toEqual(['internet']);
    expect(all.filter((s) => s.sealed).every((s) => s.slots.length === 0)).toBe(true);
  });
  it('turned, begins at the deep end', () => {
    expect(catalog(asked({ turned: true }), player({}), NOW).map((s) => s.id)).toEqual([...STACK_ORDER].reverse());
  });
});

describe('the wall filed otherwise', () => {
  it('has one drawer for a creature, wherever it lives', () => {
    for (const how of ['name', 'rarity', 'date'] as const) {
      const mine = catalog(asked({ how }), player({ [many.id]: { in: homes(many) } }), NOW).flatMap((s) => s.slots).filter((x) => x.entry === many);
      expect(mine.map((x) => [x.layer, x.visitor])).toEqual([[null, false]]);
    }
  });
  it('keeps what was not found at the end, turned or not', () => {
    const s = player(everywhere(by('name', 6)));
    for (const how of ['name', 'rarity', 'date'] as const) for (const turned of [false, true]) expect(catalog(asked({ how, turned }), s, NOW).at(-1)!.kind).toBe('unfound');
  });
  it('files by date, newest first, and what has no date last', () => {
    const [a, b, c, d] = by('date', 4) as [CatalogEntry, CatalogEntry, CatalogEntry, CatalogEntry];
    const s = player({ [a.id]: { in: homes(a), ago: 90 }, [b.id]: { in: homes(b), ago: 0 }, [c.id]: { in: homes(c), ago: 3 }, [d.id]: { in: homes(d) } });
    const ids = (turned: boolean) => catalog(asked({ how: 'date', which: 'found', turned }), s, NOW).map((x) => [x.id, x.slots.map((y) => y.entry.id)]);
    expect(ids(false)).toEqual([['today', [b.id]], ['week', [c.id]], ['earlier', [a.id, d.id]]]);
    expect(ids(true)).toEqual([['earlier', [d.id, a.id]], ['week', [c.id]], ['today', [b.id]]]);
  });
});

describe('what is left out', () => {
  it('shows only what is new, and says so when nothing is', () => {
    const s = player({ [many.id]: { in: [first, second], wet: [second] } });
    expect(catalog(asked({ which: 'new' }), s, NOW).flatMap((x) => x.slots.map((y) => [y.entry.id, y.layer]))).toEqual([[many.id, second]]);
    expect(catalog(asked({ which: 'new' }), player({}), NOW).map((x) => x.kind)).toEqual(['nothing']);
  });
  it('finds one creature in each of its layers, and says when nothing is found', () => {
    const e = catalogEntryById(many.id)!, s = player({ [e.id]: { in: homes(e) } }), hit = catalog(asked({ query: e.name }), s, NOW);
    expect(hit).toHaveLength(1);
    if (new Set(hit[0]!.slots.map((x) => x.entry)).size === 1) expect(hit[0]!.slots.map((x) => x.layer)).toEqual(homes(e));
    expect(catalog(asked({ query: 'zzzzqqqq' }), s, NOW).map((x) => x.kind)).toEqual(['nothing']);
  });
});

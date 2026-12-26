import { describe, expect, it } from 'vitest';
import { STACK_ORDER, type LayerId } from '../core/layers';
import { openStore } from '../storage';
import { MANUAL_ENTRIES, ManualStore, isInRooms, type ManualEntry } from './manual';
import { homeLayer, manTag, ratePer } from './manual-book';
import { drawers, order, sealedCount, unread, visible, type Seen } from './manual-file';

const seen = (found: readonly string[], reached: readonly LayerId[], wet: readonly string[] = []): Seen => ({
  isFound: (id) => found.includes(id),
  hasReached: (l) => reached.includes(l),
  hasLayer: () => false,
  isUnread: (id) => wet.includes(id),
});
const EVERY = MANUAL_ENTRIES.map((e) => e.id);
const all = seen(EVERY, STACK_ORDER);
const none = seen([], STACK_ORDER);
const entry = (id: string): ManualEntry => {
  const e = MANUAL_ENTRIES.find((x) => x.id === id);
  if (!e) throw new Error(`no entry ${id}`);
  return e;
};
const ids = (es: readonly ManualEntry[]) => es.map((e) => e.id);
const RARITY_DRAWERS = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error'];
const holding = (s: Seen, id: string) => drawers('layer', s).filter((d) => d.entries.some((e) => e.id === id)).map((d) => d.id);

describe('home layer and rate', () => {
  it('homes an entry in its first Daily layer, else its first Endless one', () => {
    expect(homeLayer(entry('golem-firmware'))).toBe('kernel');
    expect(homeLayer(entry('possum-internet'))).toBe('application');
    expect(homeLayer(entry('br-cors-turnstile'))).toBe('browser');
  });
  it('counts days for anything in a Daily layer, else runs', () => {
    expect(ratePer(entry('possum-internet'))).toBe('days');
    expect(ratePer(entry('br-cors-turnstile'))).toBe('runs');
  });
  it('leaves man tags as they were', () => {
    expect(manTag(entry('crit-sentinel'))).toBe('POST-BOT(7)');
  });
});

describe('filing by layer', () => {
  it('has a drawer for each layer of the stack, top to bottom', () => {
    expect(drawers('layer', all).map((d) => d.id)).toEqual([...STACK_ORDER]);
    expect(drawers('layer', all).find((d) => d.id === 'firmware')).toMatchObject({ no: '7', name: 'Firmware', sealed: false });
  });
  it('gives a thing a card in each of its layers', () => {
    expect(holding(all, 'golem-firmware')).toEqual(['kernel', 'kernel-block', 'firmware']);
  });
  it('seals an unreached layer: the drawer stays, without cards', () => {
    expect(drawers('layer', seen([], ['application'])).find((d) => d.id === 'ring-3')).toMatchObject({ sealed: true, entries: [] });
    expect(sealedCount(seen([], ['application']))).toBe(STACK_ORDER.length - 1);
    expect(sealedCount(all)).toBe(0);
  });
  it('shows a thing of a reached and a sealed layer in the reached drawer only', () => {
    const s = seen([], ['firmware']);
    expect(visible(entry('golem-firmware'), s)).toBe(true);
    expect(holding(s, 'golem-firmware')).toEqual(['firmware']);
  });
  it('keeps a found thing visible with every layer sealed, but not in a sealed drawer', () => {
    const s = seen(['golem-firmware'], []);
    expect(visible(entry('golem-firmware'), s)).toBe(true);
    expect(visible(entry('golem-firmware'), seen([], []))).toBe(false);
    expect(holding(s, 'golem-firmware')).toEqual([]);
    expect(ids(drawers('rarity', s).find((d) => d.id === 'mythic')!.entries)).toEqual(['golem-firmware']);
  });
  it('leaves out a page no room holds until it is logged', () => {
    const old = MANUAL_ENTRIES.find((e) => !isInRooms(e))!;
    expect(visible(old, none)).toBe(false);
    expect(visible(old, seen([old.id], STACK_ORDER))).toBe(true);
  });
  it('marks a drawer holding an unread page', () => {
    const s = seen(['golem-firmware'], STACK_ORDER, ['golem-firmware']);
    expect(drawers('layer', s).filter((d) => d.unread).map((d) => d.id)).toEqual(['kernel', 'kernel-block', 'firmware']);
    expect(ids(unread(s))).toEqual(['golem-firmware']);
  });
});

describe('filing by name and rarity', () => {
  it('files under the first letter, ignoring "The"', () => {
    expect(ids(drawers('name', all).find((d) => d.id === 'G')!.entries)).toContain('golem-firmware');
    expect(drawers('name', all).map((d) => d.id)).not.toContain('unfound');
  });
  it('files a name starting with no letter under #', () => {
    const e = { ...entry('golem-firmware'), name: 'The 500-mile golem' };
    expect(drawers('name', all, [e]).map((d) => d.id)).toEqual(['#']);
  });
  it('puts everything not found in one last drawer', () => {
    const s = seen(['golem-firmware'], STACK_ORDER);
    expect(drawers('name', s).map((d) => d.id)).toEqual(['G', 'unfound']);
    const last = drawers('name', s).at(-1)!;
    expect(last.name).toBe('Not found');
    expect(ids(last.entries)).not.toContain('golem-firmware');
  });
  it('always has the seven rarity steps, and the unfound drawer only when there is something in it', () => {
    expect(drawers('rarity', all).map((d) => d.id)).toEqual(RARITY_DRAWERS);
    expect(drawers('rarity', none).map((d) => d.id)).toEqual([...RARITY_DRAWERS, 'unfound']);
    expect(drawers('rarity', none).slice(0, -1).every((d) => d.entries.length === 0)).toBe(true);
    expect(drawers('rarity', all)[4]).toMatchObject({ name: 'Legendary', no: '', sealed: false });
  });
});

describe('order in a drawer', () => {
  const found = ['golem-firmware', 'possum-internet', 'teapot-418-browser'];
  const s = seen(found, STACK_ORDER);
  const d = { id: 'x', no: '', name: '', sealed: false, unread: false, entries: ['crit-sentinel', 'teapot-418-browser', 'possum-internet', 'golem-firmware'].map(entry) };
  it('puts found things first, by name without "The"', () => {
    // Error 418, The golem, Masquerade opossum
    expect(ids(order(d, 'name', s))).toEqual(['teapot-418-browser', 'golem-firmware', 'possum-internet', 'crit-sentinel']);
  });
  it('puts the rarest first', () => {
    expect(ids(order(d, 'rarity', s))).toEqual(['golem-firmware', 'teapot-418-browser', 'possum-internet', 'crit-sentinel']);
  });
});

describe('the order of things not found', () => {
  const drawer = (entries: ManualEntry[]) => ({ id: 'x', no: '', name: '', sealed: false, unread: false, entries });
  const pair = (first: string, second: string) => [
    { ...entry('golem-firmware'), id: 'one', name: first },
    { ...entry('golem-firmware'), id: 'two', name: second },
  ];
  it('goes by neither name nor rarity', () => {
    const got = ids(order(drawer(pair('Aardvark', 'Zebra')), 'name', none));
    expect(ids(order(drawer(pair('Zebra', 'Aardvark')), 'name', none))).toEqual(got);
    expect(ids(order(drawer(pair('Aardvark', 'Zebra').reverse()), 'rarity', none))).toEqual(got);
    // One of the two namings has the names running against the order.
    const names = [pair('Aardvark', 'Zebra'), pair('Zebra', 'Aardvark')].map((p) => order(drawer(p), 'name', none).map((e) => e.name));
    expect(names).toContainEqual(['Zebra', 'Aardvark']);
  });
  it('goes by the shallowest reached layer first', () => {
    const living = (id: string, ...layers: LayerId[]): ManualEntry => ({ ...entry('golem-firmware'), id, sightings: layers.map((layer) => ({ ...entry('golem-firmware').sightings[0]!, layer })) });
    const two = drawer([living('both', 'application', 'firmware'), living('kernel', 'kernel')]);
    expect(ids(order(two, 'name', none))).toEqual(['both', 'kernel']);
    // With the application sealed, the first is met only in the firmware, below the kernel.
    expect(ids(order(two, 'name', seen([], ['kernel', 'firmware'])))).toEqual(['kernel', 'both']);
  });
  it('does not follow the names over the whole registry', () => {
    const lying = drawers('name', none).at(-1)!.entries;
    const depth = (e: ManualEntry) => STACK_ORDER.findIndex((l) => e.sightings.some((x) => x.layer === l));
    let pairs = 0;
    let rising = 0;
    for (let i = 1; i < lying.length; i++) {
      const [a, b] = [lying[i - 1]!, lying[i]!];
      expect(depth(a)).toBeLessThanOrEqual(depth(b));
      if (depth(a) !== depth(b)) continue;
      pairs++;
      if (a.name.replace(/^(The|A|An) /, '').localeCompare(b.name.replace(/^(The|A|An) /, ''), 'en') < 0) rising++;
    }
    expect(pairs).toBeGreaterThan(500);
    expect(rising / pairs).toBeGreaterThan(0.4);
    expect(rising / pairs).toBeLessThan(0.6);
  });
  it('is the same on every call, however the entries come in', () => {
    const lying = () => ids(drawers('name', none).at(-1)!.entries);
    expect(lying()).toEqual(lying());
    expect(ids(drawers('name', none, [...MANUAL_ENTRIES].reverse()).at(-1)!.entries)).toEqual(lying());
  });
});

it('is satisfied by the manual store', () => {
  const store: Seen = new ManualStore(openStore(null, false));
  expect(sealedCount(store)).toBe(STACK_ORDER.length - 2);
});

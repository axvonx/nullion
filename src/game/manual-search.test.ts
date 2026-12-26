import { describe, expect, it } from 'vitest';
import { STACK_ORDER, type LayerId } from '../core/layers';
import { MANUAL_ENTRIES } from './manual';
import { drawers, type Seen } from './manual-file';
import { layerFor, search } from './manual-search';

const seen = (found: readonly string[], reached: readonly LayerId[], foundIn: readonly LayerId[] = []): Seen => ({
  isFound: (id) => found.includes(id),
  hasReached: (l) => reached.includes(l),
  hasLayer: (id, l) => found.includes(id) && foundIn.includes(l),
  isUnread: () => false,
});
const all = seen(MANUAL_ENTRIES.map((e) => e.id), STACK_ORDER);
const none = seen([], STACK_ORDER);
const ids = (q: string, s: Seen = all) => search(q, s).map((e) => e.id);

describe('the layer something is shown in', () => {
  const sentinel = MANUAL_ENTRIES.find((e) => e.id === 'crit-sentinel')!; // at home in Firmware, and lives in Hypervisor too
  it('is one the query names, else one it was found in, else its home', () => {
    expect(layerFor(sentinel, 'sentinel', all)).toBe('firmware');
    expect(layerFor(sentinel, 'hyperv', all)).toBe('ring-1');
    expect(layerFor(sentinel, 'sentinel', seen(['crit-sentinel'], STACK_ORDER, ['ring-1']))).toBe('ring-1');
    expect(layerFor(sentinel, 'uefi', seen(['crit-sentinel'], STACK_ORDER, ['ring-1']))).toBe('firmware');
  });
  it('is none that the player does not know of', () => {
    expect(layerFor(sentinel, 'firmware', seen([], ['ring-1']))).toBe('ring-1');
    expect(layerFor(sentinel, 'firmware', seen([], []))).toBeUndefined();
  });
});

describe('search', () => {
  it('finds by name, tag, rarity and kind', () => {
    expect(ids('golem')[0]).toBe('golem-firmware');
    expect(ids('MASQ')).toContain('possum-internet');
    expect(ids('legendary')).toContain('teapot-418-browser');
    expect(ids('critters golem')).toContain('golem-firmware');
    expect(ids('gólem')[0]).toBe('golem-firmware');
  });
  it('finds through a tag alone', () => {
    expect(ids('BOOT-GOLEM')[0]).toBe('golem-firmware');
    expect(ids('notify')).toContain('bell-bird-application'); // the word is nowhere else in its page
    expect(ids('notify', none)).toEqual([]);
  });
  it('takes a rarity or kind by its first three letters or its plural, for found things', () => {
    expect(ids('leg')).toContain('teapot-418-browser');
    expect(ids('legendaries')).toContain('teapot-418-browser');
    expect(ids('crit golem')).toContain('golem-firmware');
    expect(ids('critters golem')).toContain('golem-firmware');
    expect(ids('anomalies').length).toBeGreaterThan(0);
    expect(ids('legendary', none)).toEqual([]);
    expect(ids('critters', none)).toEqual([]);
    expect(ids('my golem')).toEqual([]); // two letters are not enough
  });
  it('knows a layer by both its names', () => {
    expect(ids('UEFI golem')).toEqual(['golem-firmware']);
    expect(ids('firmware golem')).toEqual(['golem-firmware']);
    expect(ids('UEFI', none)).toEqual(ids('Firmware', none));
    expect(ids('Hypervisor', none).length).toBeGreaterThan(0);
    const atRing1 = seen([], ['ring-1']);
    expect(ids('Hypervisor', atRing1)).toEqual(ids('Ring −1', atRing1));
    expect(ids('Hypervisor', seen([], ['application']))).toEqual([]);
    expect(drawers('layer', all).find((d) => d.id === 'firmware')!.name).toBe('Firmware');
  });
  it('forgives one typo in a tag, a layer name, a rarity, a kind or a rumour', () => {
    expect(ids('notifz')).toContain('bell-bird-application');
    expect(ids('firmwar golem')).toEqual(['golem-firmware']);
    expect(ids('firmwqre golem')).toEqual(['golem-firmware']);
    expect(ids('hypervisr', none).sort()).toEqual(ids('hypervisor', none).sort());
    expect(ids('legendery')).toContain('teapot-418-browser');
    expect(ids('critler golem')).toEqual(['golem-firmware']);
    expect(ids('forehed', none)).toEqual(['golem-firmware']);
  });
  it('lets no typo reach a sealed layer or an unfound name', () => {
    expect(ids('golen', none)).toEqual([]);
    expect(ids('legendery', none)).toEqual([]);
    expect(ids('forehed', seen([], ['application']))).toEqual([]);
    expect(ids('hypervisr', seen([], ['application']))).toEqual([]);
    expect(ids('hypervisr', seen(['golem-firmware'], ['application']))).toEqual([]);
  });
  it('lists unfound things in the order their drawer does, alone or as ties', () => {
    const missing = ids('missing', none);
    expect(missing).toEqual(drawers('name', none).at(-1)!.entries.map((e) => e.id));
    const hits = ids('forehead', none);
    expect(hits).toEqual(missing.filter((id) => hits.includes(id)));
    // Equal scores: every unfound thing whose rumour alone matches "the".
    const tied = ids('the', none);
    expect(tied.length).toBeGreaterThan(5);
    expect(tied).toEqual(missing.filter((id) => tied.includes(id)));
  });
  it('finds by layer name and number', () => {
    expect(ids('firmware golem')).toEqual(['golem-firmware']);
    expect(ids('5d golem')).toEqual(['golem-firmware']);
  });
  it('wants every word matched', () => {
    expect(ids('golem teapot')).toEqual([]);
  });
  it('forgives one typo, when nothing else matches', () => {
    expect(ids('oposum')).toContain('possum-internet');
    expect(ids('glem')).toContain('golem-firmware');
    expect(search('zzzz', all)).toEqual([]);
  });
  it('gives nothing for no words', () => {
    expect(search('  ?! ', all)).toEqual([]);
  });
  it('filters on "missing" and "found"', () => {
    expect(search('missing', all)).toEqual([]);
    const s = seen(['golem-firmware'], STACK_ORDER);
    expect(ids('found', s)).toEqual(['golem-firmware']);
    expect(ids('missing golem', s)).toEqual([]);
    const missing = ids('missing', s);
    expect(missing).not.toContain('golem-firmware');
    expect(missing.length).toBeGreaterThan(500);
  });
  it('matches an unfound thing by its rumour and layers only', () => {
    expect(search('golem', none)).toEqual([]);
    expect(ids('forehead', none)).toEqual(['golem-firmware']);
    expect(ids('boot forehead', none)).toEqual([]); // tag
    expect(ids('clay forehead', none)).toEqual([]); // blurb
    expect(ids('signature forehead', none)).toEqual([]); // note
    expect(ids('mythic forehead', none)).toEqual([]);
    expect(ids('critter forehead', none)).toEqual([]);
    expect(ids('kernel forehead', none)).toEqual(['golem-firmware']);
    expect(ids('7 forehead', none)).toEqual(['golem-firmware']);
  });
  it('gives nothing away from a sealed layer', () => {
    expect(search('forehead', seen([], ['application']))).toEqual([]);
    const firmwareOnly = seen([], ['firmware']);
    expect(ids('firmware forehead', firmwareOnly)).toEqual(['golem-firmware']);
    expect(ids('kernel forehead', firmwareOnly)).toEqual([]);
    expect(ids('5d forehead', firmwareOnly)).toEqual([]);
    expect(ids('kernel golem', seen(['golem-firmware'], ['firmware']))).toEqual([]);
  });
  it('has nothing to say about True Endless layers, which have no drawer', () => {
    expect(ids('kabin crontower')).toEqual([]);
  });
  it('matches a sealed layer the thing was found in', () => {
    expect(ids('kernel golem', seen(['golem-firmware'], [], ['kernel']))).toEqual(['golem-firmware']);
  });
});

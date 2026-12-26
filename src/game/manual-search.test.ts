import { describe, expect, it } from 'vitest';
import { STACK_ORDER, type LayerId } from '../core/layers';
import { MANUAL_ENTRIES } from './manual';
import type { Seen } from './manual-file';
import { search } from './manual-search';

const seen = (found: readonly string[], reached: readonly LayerId[], foundIn: readonly LayerId[] = []): Seen => ({
  isFound: (id) => found.includes(id),
  hasReached: (l) => reached.includes(l),
  hasLayer: (id, l) => found.includes(id) && foundIn.includes(l),
  isUnread: () => false,
});
const all = seen(MANUAL_ENTRIES.map((e) => e.id), STACK_ORDER);
const none = seen([], STACK_ORDER);
const ids = (q: string, s: Seen = all) => search(q, s).map((e) => e.id);

describe('search', () => {
  it('finds by name, tag, rarity and kind', () => {
    expect(ids('golem')[0]).toBe('golem-firmware');
    expect(ids('MASQ')).toContain('possum-internet');
    expect(ids('legendary')).toContain('teapot-418-browser');
    expect(ids('critters golem')).toContain('golem-firmware');
    expect(ids('gólem')[0]).toBe('golem-firmware');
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

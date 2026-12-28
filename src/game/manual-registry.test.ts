import { describe, expect, it } from 'vitest';
import { ManualFormatError, formatManualEntry, type ManualEntry } from '../data/manual-format';
import { ROOM_CAST, compareEntries, loadManualEntries, validateManualEntries, type RoomCast } from './manual-registry';
import { styleProblems } from './manual-style';
import manualFiles from 'virtual:manual-files';
import { ENDLESS_LAYERS, LAYERS } from '../core/layers';
import { entryForCast } from './manual';

/**
 * Style problems the hand-written entries that predate the style guide still have. The test below requires each
 * entry's problems to equal this table exactly: a new problem fails, and so does a fixed one that is still listed,
 * so the debt can only shrink. Delete an entry's row when its page is brought up to the guide.
 */
const LEGACY_STYLE_DEBT: Record<string, readonly string[]> = {
  'crit-daemon': [
    "manTag says chapter 8 but the home chapter (first Daily sighting, \"userspace\") is 4",
  ],
  'crit-threadbot': [
    "manTag says chapter 0 but the home chapter (first Daily sighting, \"kernel\") is 5",
  ],
  'crit-beetle': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"drivers\") is 6",
  ],
  'crit-sentinel': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"firmware\") is 7",
  ],
  'crit-wisp': [
    "manTag suffix \"(−1)\" must be the chapter number like (4); the manual adds it, so write the base alone",
  ],
  'crit-ghost': [
    "manTag suffix \"(−2)\" must be the chapter number like (4); the manual adds it, so write the base alone",
    "blurb must be exactly one sentence (found 2)",
  ],
  'crit-mote': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the manual adds it, so write the base alone",
  ],
  'silicon-heart': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the manual adds it, so write the base alone",
  ],
  'master-key': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the manual adds it, so write the base alone",
  ],
  'interrupt-flag': [
    "manTag suffix \"(4)\" on an Endless-only entry; write the base alone",
  ],
  'spinner-wheel': [
    "blurb must be exactly one sentence (found 2)",
  ],
  'trash-bin': [
    "blurb addresses the reader as \"you\"",
  ],
  'oscilloscope': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"drivers\") is 6",
  ],
  'floppy-relic': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"firmware\") is 7",
  ],
  'frozen-metro': [
    "manTag suffix \"(−2)\" must be the chapter number like (4); the manual adds it, so write the base alone",
  ],
  'rf-tower': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the manual adds it, so write the base alone",
  ],
};

const SAMPLE: ManualEntry = {
  id: 'prop-sample',
  name: 'Sample Prop',
  manTag: 'SAMPLE-PROP(1)',
  kind: 'prop',
  rarity: 'common',
  status: 'approved',
  blurb: 'A sample prop on the desktop.',
  note: 'Samples stand in for real things.',
  sightings: [{ layer: 'application', castKey: 'app-clock' }],
};


describe('the shipped Field Manual files', () => {
  it('loads: every file parses and every sighting is in its room', () => {
    const all = loadManualEntries(manualFiles);
    expect(all.filter((e) => e.status === 'approved').length).toBeGreaterThanOrEqual(23);
    expect(all.filter((e) => e.status === 'preliminary').length).toBeGreaterThanOrEqual(597);
    expect(() => validateManualEntries(all, ROOM_CAST)).not.toThrow();
  });

  it('keeps approved entries to their known style debt and preliminary ones to every rule', () => {
    const all = loadManualEntries(manualFiles);
    for (const e of all) expect(styleProblems(e, all), `${e.id} (${e.status})`).toEqual((e.status === 'approved' && LEGACY_STYLE_DEBT[e.id]) || []);
    for (const id of Object.keys(LEGACY_STYLE_DEBT)) expect(all.some((e) => e.id === id && e.status === 'approved'), `${id} is in LEGACY_STYLE_DEBT but is not an approved entry`).toBe(true);
  });

  it('orders approved pages by their page numbers, each its own, then preliminary ones', () => {
    const all = loadManualEntries(manualFiles), pages = all.filter((e) => e.status === 'approved').map((e) => e.page!);
    expect(pages).toEqual([...new Set(pages)].sort((a, b) => a - b));
    expect(all.slice(pages.length).every((e) => e.status === 'preliminary')).toBe(true);
  });

  it('gives every critter and prop of the 3D rooms a page that ships', () => {
    for (const [room, keys] of ROOM_CAST) for (const k of keys) expect(entryForCast(k, room), `${k} in ${room}`).toBeDefined();
    expect(new Set(ROOM_CAST.keys())).toEqual(new Set([...LAYERS, ...ENDLESS_LAYERS].map((l) => l.id)));
  });
});

describe('loadManualEntries', () => {
  it('names the file and line of a malformed entry', () => {
    const bad = { 'writing/manual/application/prop-sample.md': formatManualEntry(SAMPLE).replace('## Sightings', '## Sighting') };
    expect(() => loadManualEntries(bad)).toThrow(ManualFormatError);
    expect(() => loadManualEntries(bad)).toThrow(/manual\/application\/prop-sample\.md:\d+: expected "## Sightings"/);
  });

  it('refuses an empty manual and a stray path', () => {
    expect(() => loadManualEntries({})).toThrow(/no manual/);
    expect(() => loadManualEntries({ 'notes/readme.md': 'x' })).toThrow(/not writing\/manual\/<layer>\/<id>\.md/);
  });

  it('orders by page, then approved before preliminary by rarity, then id', () => {
    const page = (id: string, more: Partial<ManualEntry>): ManualEntry => ({ ...SAMPLE, id, ...more });
    const right = [page('b-two', { page: 1 }), page('a-one', { page: 2 }), page('c-three', {}), page('d-four', {}), ...(['common', 'epic', 'error'] as const).map((rarity) => page(`a-${rarity}`, { status: 'preliminary', rarity }))];
    expect([...right].reverse().sort(compareEntries)).toEqual(right);
  });
});

describe('validateManualEntries', () => {
  const world: RoomCast = new Map([['application', new Set(['app-clock', 'app-trash', 'crab'])], ['runtime', new Set(['crab'])]]);
  const other: ManualEntry = { ...SAMPLE, id: 'prop-other', name: 'Other Prop', manTag: 'OTHER-PROP(1)', sightings: [{ layer: 'application', castKey: 'app-trash' }] };

  it('accepts entries that resolve', () => {
    expect(() => validateManualEntries([SAMPLE, other], world)).not.toThrow();
  });

  it('throws on what is not in the room', () => {
    expect(() => validateManualEntries([{ ...SAMPLE, sightings: [{ layer: 'runtime', castKey: 'app-clock' }] }], world)).toThrow(/not in the runtime room/);
    expect(() => validateManualEntries([{ ...SAMPLE, sightings: [{ layer: 'application', castKey: 'app-gone' }] }], world)).toThrow(/app-gone/);
  });

  it('throws on a duplicate id, double claim and dangling SEE ALSO', () => {
    expect(() => validateManualEntries([SAMPLE, { ...other, id: SAMPLE.id }], world)).toThrow(/two entries have id/);
    expect(() => validateManualEntries([SAMPLE, { ...other, sightings: SAMPLE.sightings }], world)).toThrow(/claimed by both/);
    const crab: ManualEntry = { ...SAMPLE, id: 'crab', kind: 'critter', sightings: [{ layer: 'application', castKey: 'crab' }, { layer: 'runtime', castKey: 'crab' }] };
    expect(() => validateManualEntries([crab], world)).not.toThrow();
    expect(() => validateManualEntries([crab, { ...crab, id: 'crab-two' }], world)).toThrow(/cast crab is claimed by both/);
    expect(() => validateManualEntries([{ ...crab, sightings: [{ layer: 'kernel', castKey: 'crab' }] }], world)).toThrow(/not in the kernel room/);
    expect(() => validateManualEntries([{ ...SAMPLE, seeAlso: ['prop-missing'] }], world)).toThrow(/SEE ALSO prop-missing/);
  });
});

import { describe, expect, it } from 'vitest';
import { ManualFormatError, formatManualEntry, type ManualEntry } from '../data/manual-format';
import { ROOM_CAST, compareEntries, currentWorld, loadManualEntries, validateManualEntries, type ManualWorld } from './manual-registry';
import { styleProblems } from './manual-style';
import manualFiles from 'virtual:manual-files';
import { ENDLESS_LAYERS, ALL_LAYER_IDS, LAYERS, type LayerId } from '../core/layers';
import { buildLookups, entryForCast } from './manual';
import { V4_LIBRARIES } from '../render/v4/libraries';

/**
 * World things with no Field Manual page yet (2026-12-02): props named nowhere in the naming desk, the True Endless
 * layers (never inventoried), and the two True Endless critters. The coverage test below requires the unpaged set to
 * equal this table exactly, so a new prop without a page fails, and so does a paged one still listed: the list can
 * only shrink. Page one by naming it in the desk (npm run naming) and running scripts/manual-from-desk.py, then delete
 * it here. A borrowed copy is never listed: it goes on its donor's page as a sighting line (the failure names it).
 */
const KNOWN_UNPAGED: Partial<Record<LayerId, readonly string[]>> = {
  'application': ['app-mail', 'app-printer', 'ev-503', 'ev-cart-error', 'ev-throbber'],
  'drivers': ['dr-hotplug'],
  'kernel': ['kr-dentry', 'kr-elevator', 'kr-sysrq'],
  // The Endless kernel split and Microcode (2026-12-06): picked on the layer-split sheet, not yet named in the desk.
  'kernel-vfs': ['kv-inode-rack', 'kv-pathwalk', 'kv-fileops', 'kv-eloop', 'kv-dentry-drawer', 'kv-kr-dentry', 'kv-superblock'],
  'kernel-mm': ['km-pagecache', 'km-readahead', 'km-writeback', 'km-swaptank'],
  'kernel-block': ['kb-bio', 'kb-plug', 'kb-tagboard', 'kb-split', 'kb-wbt', 'kb-kr-elevator'],
  'kernel-sched': ['ks-vruntime', 'ks-nice', 'ks-balance', 'ks-idle', 'ks-switchto', 'ks-rrwheel'],
  'microcode': ['mc-cartridge', 'mc-fdiv', 'mc-patchram', 'mc-seal', 'mc-fuse', 'mc-camshaft'],
  'kthread-kabin': ['kabin-antlers', 'kabin-hearth-anchor', 'kabin-kettle', 'kabin-lantern', 'kabin-pine', 'kabin-rocker', 'kabin-stump', 'kabin-woodpile', 'critter'],
  'libraries': ['lib-bookdrop'],
  'ring-1': ['r1-vmxon'],
  'ring-2': ['r2-clock', 'r2-smrr'],
  'ring-3': ['r3-bga', 'r3-fusebank', 'r3-microswitch'],
  'runtime': ['rt-alarm', 'rt-profiler'],
  'slab-spa': ['spa-bamboo', 'spa-basin', 'spa-bucket', 'spa-candle', 'spa-fountain', 'spa-gong', 'spa-incense', 'spa-lantern', 'spa-mat', 'spa-oil', 'spa-pillow', 'spa-pool-anchor', 'spa-robe', 'spa-rocks', 'spa-sauna', 'spa-screen', 'spa-slab', 'spa-slippers', 'spa-stool', 'spa-teapot', 'spa-towels', 'critter'],
  'smram': ['sm-r2-clock'],
  'userspace': ['ev-dead-rack', 'ev-server-fire', 'us-swaptrunk', 'us-ulimit', 'us-velvet'],
};

/**
 * Style problems the 38 hand-written entries that predate the style guide still have. The test below requires each
 * entry's problems to equal this table exactly: a new problem fails, and so does a fixed one that is still listed,
 * so the debt can only shrink. Delete an entry's row when its page is brought up to the guide.
 */
const LEGACY_STYLE_DEBT: Record<string, readonly string[]> = {
  'crit-songbird': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-helper': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-bookworm': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-daemon': [
    "manTag says chapter 8 but the home chapter (first Daily sighting, \"userspace\") is 4",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-threadbot': [
    "manTag says chapter 0 but the home chapter (first Daily sighting, \"kernel\") is 5",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-beetle': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"drivers\") is 6",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-sentinel': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"firmware\") is 7",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-wisp': [
    "manTag suffix \"(−1)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-ghost': [
    "manTag suffix \"(−2)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "blurb must be exactly one sentence (found 2)",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'crit-mote': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'small-ben': [
    "manTag says chapter 2 but the home chapter (first Daily sighting, \"application\") is 1",
    "blurb addresses the reader as \"you\"",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'lock-ness': [
    "manTag suffix \"(−2)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'chrono-glass': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'silicon-heart': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'master-key': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'cooling-spinner': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"drivers\") is 6",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'watchdog-timer': [
    "manTag says chapter 0 but the home chapter (first Daily sighting, \"kernel\") is 5",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'interrupt-flag': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"drivers\") is 6",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'spinner-wheel': [
    "blurb must be exactly one sentence (found 2)",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'trash-bin': [
    "blurb addresses the reader as \"you\"",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'gc-sweeper': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'stack-frame': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'quill-ink': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'card-cat': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'mailbox-ipc': [
    "manTag says chapter 8 but the home chapter (first Daily sighting, \"userspace\") is 4",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'kernel-furnace': [
    "manTag says chapter 0 but the home chapter (first Daily sighting, \"kernel\") is 5",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'oscilloscope': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"drivers\") is 6",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'floppy-relic': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"firmware\") is 7",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'vault-keeper': [
    "manTag says chapter 4 but the home chapter (first Daily sighting, \"firmware\") is 7",
    "note addresses the reader as \"you\"",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'twin-masks': [
    "manTag suffix \"(−1)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'hypervisor-eye': [
    "manTag suffix \"(−1)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'frozen-metro': [
    "manTag suffix \"(−2)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'frozen-drop': [
    "manTag suffix \"(−2)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'rf-tower': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'transistor-node': [
    "manTag suffix \"(−3)\" must be the chapter number like (4); the binder adds it, so write the base alone",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'anom-bst': [
    "manTag says chapter 7 but the home chapter (first Daily sighting, \"application\") is 1",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'anom-sort': [
    "manTag says chapter 7 but the home chapter (first Daily sighting, \"runtime\") is 2",
    "rumour is missing; every entry needs a hand-written locked-page rumour",
  ],
  'anom-crypto': [
    "rumour is missing; every entry needs a hand-written locked-page rumour",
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
  sightings: [{ layer: 'application', entityId: 'app-clock' }],
};

const FILES = (...es: ManualEntry[]) => Object.fromEntries(es.map((e) => [`writing/manual/${e.sightings[0]!.layer}/${e.id}.md`, formatManualEntry(e)]));

describe('the shipped Field Manual files', () => {
  it('loads (every file parses and every sighting resolves) in debug and production views', () => {
    const all = loadManualEntries(manualFiles, true);
    const shipped = loadManualEntries(manualFiles, false);
    expect(shipped.filter((e) => e.status === 'approved').length).toBeGreaterThanOrEqual(38);
    expect(shipped.filter((e) => e.status === 'preliminary').length).toBeGreaterThanOrEqual(271);
    expect(shipped.some((e) => e.status === 'draft')).toBe(false);
    expect(all.length).toBeGreaterThan(shipped.length);
    expect(() => validateManualEntries(all, currentWorld())).not.toThrow();
    // On their own too: a shipped page may not send the reader to a draft.
    expect(() => validateManualEntries(shipped, currentWorld())).not.toThrow();
  });

  it('keeps approved entries to their known style debt, preliminary ones to every rule and drafts to the style rules that apply to drafts', () => {
    const all = loadManualEntries(manualFiles, true);
    for (const e of all) {
      const problems = styleProblems(e, all);
      if (e.status === 'approved') expect(problems, `${e.id}`).toEqual(LEGACY_STYLE_DEBT[e.id] ?? []);
      else expect(problems, `${e.id} (${e.status})`).toEqual([]);
    }
    for (const id of Object.keys(LEGACY_STYLE_DEBT)) expect(all.some((e) => e.id === id && e.status === 'approved'), `${id} is in LEGACY_STYLE_DEBT but is not an approved entry`).toBe(true);
  });

  it('orders approved pages by their page numbers, then preliminary ones, then drafts', () => {
    const all = loadManualEntries(manualFiles, true);
    const approved = all.filter((e) => e.status === 'approved');
    expect(approved.map((e) => e.page)).toEqual(approved.map((_, i) => i + 1));
    const rest = all.slice(approved.length).map((e) => e.status);
    expect(rest).toEqual([...rest].sort().reverse()); // every preliminary before every draft
  });

  it('gives every critter and prop of the 3D rooms a page that ships', () => {
    const lookup = buildLookups(loadManualEntries(manualFiles, false));
    const shipped = new Set([...lookup.byCast.values(), ...lookup.byEntity.values(), ...lookup.byCritter.values()].map((h) => h.entry.id));
    for (const [room, keys] of ROOM_CAST) for (const k of keys) expect(shipped.has(entryForCast(k, room)?.entry.id ?? ''), `${k} in ${room}`).toBe(true);
    expect(new Set(ROOM_CAST.keys())).toEqual(new Set([...LAYERS, ...ENDLESS_LAYERS].map((l) => l.id)));
  });
});

describe('loadManualEntries', () => {
  const draft: ManualEntry = { ...SAMPLE, id: 'prop-draft', name: 'Draft Prop', manTag: 'DRAFT-PROP(1)', status: 'draft', sightings: [{ layer: 'application', entityId: 'app-trash' }] };

  it('leaves drafts out unless asked', () => {
    const files = FILES(SAMPLE, draft);
    expect(loadManualEntries(files, false).map((e) => e.id)).toEqual(['prop-sample']);
    expect(loadManualEntries(files, true).map((e) => e.id)).toEqual(['prop-sample', 'prop-draft']);
  });

  it('names the file and line of a malformed entry', () => {
    const bad = { 'writing/manual/application/prop-sample.md': formatManualEntry(SAMPLE).replace('## Sightings', '## Sighting') };
    expect(() => loadManualEntries(bad, true)).toThrow(ManualFormatError);
    expect(() => loadManualEntries(bad, true)).toThrow(/manual\/application\/prop-sample\.md:\d+: expected "## Sightings"/);
  });

  it('refuses an empty manual and a stray path', () => {
    expect(() => loadManualEntries({}, true)).toThrow(/no manual/);
    expect(() => loadManualEntries({ 'notes/readme.md': 'x' }, true)).toThrow(/not writing\/manual\/<layer>\/<id>\.md/);
  });

  it('ships a preliminary page and puts it between approved and draft, by rarity', () => {
    const pre = (id: string, rarity: ManualEntry['rarity']): ManualEntry => ({ ...SAMPLE, id, status: 'preliminary', rarity });
    expect(loadManualEntries(FILES(SAMPLE, { ...draft, status: 'preliminary' }), false).map((e) => e.id)).toEqual(['prop-sample', 'prop-draft']);
    expect([draft, pre('a', 'error'), pre('b', 'epic'), pre('c', 'common'), SAMPLE].sort(compareEntries).map((e) => e.id)).toEqual(['prop-sample', 'c', 'b', 'a', 'prop-draft']);
  });

  it('orders by page, then approved before draft, then id', () => {
    const a = { ...SAMPLE, id: 'a-one', page: 2 };
    const b = { ...SAMPLE, id: 'b-two', page: 1 };
    const c = { ...SAMPLE, id: 'c-three' };
    const d = { ...SAMPLE, id: 'a-draft', status: 'draft' as const };
    expect([c, d, a, b].sort(compareEntries).map((e) => e.id)).toEqual(['b-two', 'a-one', 'c-three', 'a-draft']);
  });
});

describe('validateManualEntries', () => {
  const world: ManualWorld = {
    entities: new Map([['application', new Set(['app-clock', 'app-trash'])]]),
    critterLayers: new Set(['application']),
    topicIds: new Set(['tp-dsa-tree']),
    cast: new Map([['application', new Set(['crab'])], ['runtime', new Set(['crab'])]]),
  } as ManualWorld;
  const other: ManualEntry = { ...SAMPLE, id: 'prop-other', name: 'Other Prop', manTag: 'OTHER-PROP(1)', sightings: [{ layer: 'application', entityId: 'app-trash' }] };

  it('accepts entries that resolve', () => {
    expect(() => validateManualEntries([SAMPLE, other], world)).not.toThrow();
  });

  it('throws on an entity missing from the layer library', () => {
    expect(() => validateManualEntries([{ ...SAMPLE, sightings: [{ layer: 'runtime', entityId: 'app-clock' }] }], world)).toThrow(/not in the runtime library/);
    expect(() => validateManualEntries([{ ...SAMPLE, sightings: [{ layer: 'application', entityId: 'app-gone' }] }], world)).toThrow(/app-gone/);
  });

  it('throws on a missing critter species, topic, duplicate id, double claim and dangling SEE ALSO', () => {
    expect(() => validateManualEntries([{ ...SAMPLE, kind: 'critter', sightings: [{ layer: 'runtime', critterLayer: 'runtime' }] }], world)).toThrow(/no species/);
    expect(() => validateManualEntries([{ ...SAMPLE, kind: 'anomaly', sightings: [{ layer: 'application', topicId: 'tp-nope' }] }], world)).toThrow(/tp-nope/);
    expect(() => validateManualEntries([SAMPLE, { ...other, id: SAMPLE.id }], world)).toThrow(/two entries have id/);
    expect(() => validateManualEntries([SAMPLE, { ...other, sightings: SAMPLE.sightings }], world)).toThrow(/claimed by both/);
    const crab: ManualEntry = { ...SAMPLE, id: 'crab', kind: 'critter', sightings: [{ layer: 'application', castKey: 'crab' }, { layer: 'runtime', castKey: 'crab' }] };
    expect(() => validateManualEntries([crab], world)).not.toThrow();
    expect(() => validateManualEntries([crab, { ...crab, id: 'crab-two' }], world)).toThrow(/cast crab is claimed by both/);
    expect(() => validateManualEntries([{ ...crab, sightings: [{ layer: 'kernel', castKey: 'crab' }] }], world)).toThrow(/not in the kernel room/);
    expect(() => validateManualEntries([{ ...SAMPLE, seeAlso: ['prop-missing'] }], world)).toThrow(/SEE ALSO prop-missing/);
  });
});

describe('Field Manual coverage', () => {
  it('pages every prop, anchor and core critter in the world, except the known unpaged ones', () => {
    const entries = loadManualEntries(manualFiles, true);
    const claimed = new Map<string, ManualEntry>();
    for (const e of entries)
      for (const s of e.sightings) {
        if (s.entityId) claimed.set(`${s.layer}/${s.entityId}`, e);
        if (s.critterLayer) claimed.set(`${s.critterLayer}/critter`, e);
      }
    const unpaged: string[] = [];
    const copies: string[] = [];
    for (const layer of ALL_LAYER_IDS) {
      const lib = V4_LIBRARIES[layer];
      for (const d of [...lib.near, ...lib.anchors]) {
        if (claimed.has(`${layer}/${d.id}`)) continue;
        const donor = d.copyOf && claimed.get(`${d.copyOf.layer}/${d.copyOf.id}`);
        if (donor && d.copyOf)
          copies.push(`writing/manual/<first sighting>/${donor.id}.md needs the sighting line "- ${layer} · ${d.id}" (a copy of ${d.copyOf.layer} · ${d.copyOf.id})`);
        else unpaged.push(`${layer}/${d.id}`);
      }
      if (!claimed.has(`${layer}/critter`)) unpaged.push(`${layer}/critter`);
    }
    expect(copies, 'borrowed copies missing from their donor page').toEqual([]);
    const known = Object.entries(KNOWN_UNPAGED).flatMap(([layer, ids]) => (ids ?? []).map((id) => `${layer}/${id}`));
    expect(
      unpaged.filter((k) => !known.includes(k)),
      'new world things with no Field Manual page (name them in the desk, then run scripts/manual-from-desk.py)',
    ).toEqual([]);
    expect(known.filter((k) => !unpaged.includes(k)), 'paged now: delete these from KNOWN_UNPAGED').toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import { openStore } from '#src/storage';
import { CATALOG_ENTRIES, CatalogStore } from './catalog';
import { drawers, unread } from './cabinet-file';

/** An in-memory Storage. */
function mem(init: Record<string, string> = {}) {
  const m = new Map(Object.entries(init));
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
    raw: m,
  };
}

const NOW = Date.UTC(2026, 10, 26, 18, 0);
/** The keys as a production store names them: v1 predates the build prefix and was shared by both builds. */
const CATALOG_V1_KEY = 'nullion.manual.v1';
const CATALOG_V2_KEY = 'nullion.manual.v2';
const prod = (m: ReturnType<typeof mem> | null) => openStore(m, false);

describe('Card Catalog save v2', () => {
  it('records first sightings with date, puzzle and prompt; later sightings never overwrite the stamp', () => {
    const s = mem();
    let t = NOW;
    const store = new CatalogStore(prod(s), { now: () => t, migrateV1: false });
    store.setContext(() => ({ puzzle: 12, prompt: 'Name a type of lock' }));
    store.log('crit-threadbot', 'kernel');
    t += 86_400_000;
    store.setContext(() => ({ puzzle: 13 }));
    store.log('crit-threadbot', 'kernel');
    store.log('crit-threadbot', 'kernel-mm');
    expect(store.firstSeen('crit-threadbot', 'kernel')).toEqual({ at: NOW, puzzle: 12, prompt: 'Name a type of lock' });
    expect(store.firstSeen('crit-threadbot', 'kernel-mm')).toEqual({ at: NOW + 86_400_000, puzzle: 13 });
    expect(store.firstSeen('crit-threadbot', 'kernel-sched')).toBeUndefined();
  });

  it('keeps fresh stamps wet until the page is viewed, per appearance', () => {
    const store = new CatalogStore(prod(mem()), { now: () => NOW, migrateV1: false });
    store.log('crit-threadbot', 'kernel');
    store.log('crit-threadbot', 'kernel-mm');
    expect(store.isWet('crit-threadbot', 'kernel')).toBe(true);
    expect(store.isUnread('crit-threadbot')).toBe(true);
    store.markRead('crit-threadbot');
    expect(store.isWet('crit-threadbot', 'kernel')).toBe(false);
    expect(store.isUnread('crit-threadbot')).toBe(false);
    store.log('crit-threadbot', 'kernel-sched');
    expect(store.isWet('crit-threadbot', 'kernel-sched')).toBe(true);
    expect(store.isWet('crit-threadbot', 'kernel-mm')).toBe(false);
  });

  it('round-trips through storage', () => {
    const s = mem();
    const a = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
    a.setContext(() => ({ puzzle: 12, prompt: 'Name a type of lock' }));
    a.log('crit-threadbot', 'kernel');
    a.log('crit-songbird', 'application');
    a.markRead('crit-songbird');
    const b = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(b.takeLoadNotice()).toBeUndefined();
    expect(b.firstSeen('crit-threadbot', 'kernel')).toEqual({ at: NOW, puzzle: 12, prompt: 'Name a type of lock' });
    expect(b.isWet('crit-threadbot', 'kernel')).toBe(true);
    expect(b.isFound('crit-songbird')).toBe(true);
    expect(b.isUnread('crit-songbird')).toBe(false);
  });

  it('migrates a v1 save once: undated sightings, unread entries wet, v1 key removed', () => {
    const s = mem({ [CATALOG_V1_KEY]: JSON.stringify({ found: { 'crit-threadbot': ['kernel', 'kernel-mm'], 'crit-songbird': ['application'] }, unread: ['crit-threadbot'] }) });
    const store = new CatalogStore(prod(s), { now: () => NOW, migrateV1: true });
    expect(store.firstSeen('crit-threadbot', 'kernel-mm')).toEqual({ at: null, puzzle: null });
    expect(store.isWet('crit-threadbot', 'kernel')).toBe(true);
    expect(store.isUnread('crit-songbird')).toBe(false);
    expect(s.raw.has(CATALOG_V1_KEY)).toBe(false);
    expect(s.raw.has(CATALOG_V2_KEY)).toBe(true);
    expect(store.takeLoadNotice()).toBeUndefined();
  });

  it('a corrupt save is quarantined and reported, never silently reset', () => {
    for (const bad of ['{not json', JSON.stringify({ v: 2, seen: 'nope', wet: [] }), JSON.stringify({ v: 7 })]) {
      const s = mem({ [CATALOG_V2_KEY]: bad });
      const store = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
      expect(store.foundCount()).toBe(0);
      expect(s.raw.has(CATALOG_V2_KEY)).toBe(false);
      expect(s.raw.get('nullion.quarantine.manual.v2')).toBe(bad);
      expect(store.takeLoadNotice(), bad).toMatch(/Card Catalog/);
      expect(store.takeLoadNotice()).toBeUndefined(); // reported once
    }
  });

  describe('of pages that were taken out (the 2D world, 2026-12-28)', () => {
    const stamp = (puzzle: number) => ({ at: NOW, puzzle });
    const old = {
      v: 2,
      // Lock Ness has no page any more; the master key's stands in Firmware alone; the interrupt flag's no longer in Drivers.
      seen: { 'lock-ness': { kernel: stamp(3), 'ring-3': stamp(4) }, 'master-key': { firmware: stamp(5), cmos: stamp(6) }, 'silicon-heart': { drivers: stamp(7) }, 'crit-songbird': { application: stamp(8) } },
      wet: ['lock-ness|kernel', 'master-key|cmos', 'crit-songbird|application'],
      reached: ['kernel', 'slab-spa'],
    };
    const load = (s: ReturnType<typeof mem>) => new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });

    it('shows and counts the pages there are, and says nothing', () => {
      const a = load(mem({ [CATALOG_V2_KEY]: JSON.stringify(old) }));
      expect(a.takeLoadNotice()).toBeUndefined();
      expect(a.foundLayers('master-key')).toEqual(['firmware']);
      expect(a.isFound('lock-ness')).toBe(false);
      expect([a.foundCount(), a.unreadCount()]).toEqual([3, 1]);
      expect(a.recentSightings(9).map((x) => x.entryId).sort()).toEqual(['crit-songbird', 'master-key', 'silicon-heart']);
      expect(unread(a).map((e) => e.id)).toEqual(['crit-songbird']);
    });

    it('keeps a page found only where it no longer stands: it is shown where it does', () => {
      const a = load(mem({ [CATALOG_V2_KEY]: JSON.stringify(old) })), [first] = CATALOG_ENTRIES.find((e) => e.id === 'silicon-heart')!.sightings;
      expect(first!.layer).not.toBe('drivers');
      expect(a.foundLayers('silicon-heart')).toEqual([first!.layer]);
      expect(a.firstSeen('silicon-heart', first!.layer)).toEqual(stamp(7));
    });

    it('writes back all it held of them, however often it is saved', () => {
      const s = mem({ [CATALOG_V2_KEY]: JSON.stringify(old) });
      load(s).log('crit-mote', 'ring-3');
      const b = load(s);
      b.markRead('crit-songbird');
      const now = JSON.parse(s.raw.get(CATALOG_V2_KEY)!) as typeof old;
      expect(now.seen).toMatchObject(old.seen);
      expect(now.wet.sort()).toEqual(['crit-mote|ring-3', 'lock-ness|kernel', 'master-key|cmos']);
      expect(b.foundCount()).toBe(4);
      b.reset();
      expect(JSON.parse(s.raw.get(CATALOG_V2_KEY)!)).toEqual({ v: 2, seen: {}, wet: [], reached: [] });
    });
  });

  it('keeps every sighting there is', () => {
    const s = mem();
    const a = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
    for (const e of CATALOG_ENTRIES) for (const x of e.sightings) a.log(e.id, x.layer);
    const b = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(b.takeLoadNotice()).toBeUndefined();
    for (const e of CATALOG_ENTRIES) expect(b.foundLayers(e.id), e.id).toEqual(e.sightings.map((x) => x.layer));
    const listed = new Set(drawers('layer', b).flatMap((d) => d.entries));
    expect(CATALOG_ENTRIES.filter((e) => !listed.has(e)).map((e) => e.id), 'logged pages missing from the drawers').toEqual([]);
  });

  it('without storage it still works for the session and never throws', () => {
    const store = new CatalogStore(prod(null), { now: () => NOW, migrateV1: false });
    expect(store.log('crit-threadbot', 'kernel').isNewEntry).toBe(true);
    expect(store.isFound('crit-threadbot')).toBe(true);
  });

  it('remembers reached layers (sealed chapters), and logging something in a layer counts as reaching it', () => {
    const s = mem();
    const a = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(a.hasReached('application')).toBe(true);
    expect(a.hasReached('kernel')).toBe(false);
    a.noteReached('kernel');
    a.log('golem-firmware', 'firmware');
    const b = new CatalogStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(b.hasReached('kernel')).toBe(true);
    expect(b.hasReached('firmware')).toBe(true);
    expect(b.hasReached('ring-2')).toBe(false);
  });
});

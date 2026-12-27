import { describe, expect, it, vi } from 'vitest';
import { openStore } from '../storage';
import { MANUAL_ENTRIES, ManualStore } from './manual';
import { drawers } from './manual-file';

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
const MANUAL_V1_KEY = 'nullion.manual.v1';
const MANUAL_V2_KEY = 'nullion.manual.v2';
const prod = (m: ReturnType<typeof mem> | null) => openStore(m, false);

describe('Field Manual save v2', () => {
  it('records first sightings with date, puzzle and prompt; later sightings never overwrite the stamp', () => {
    const s = mem();
    let t = NOW;
    const store = new ManualStore(prod(s), { now: () => t, migrateV1: false });
    store.setContext(() => ({ puzzle: 12, prompt: 'Name a type of lock' }));
    store.log('lock-ness', 'kernel');
    t += 86_400_000;
    store.setContext(() => ({ puzzle: 13 }));
    store.log('lock-ness', 'kernel');
    store.log('lock-ness', 'firmware');
    expect(store.firstSeen('lock-ness', 'kernel')).toEqual({ at: NOW, puzzle: 12, prompt: 'Name a type of lock' });
    expect(store.firstSeen('lock-ness', 'firmware')).toEqual({ at: NOW + 86_400_000, puzzle: 13 });
    expect(store.firstSeen('lock-ness', 'ring-2')).toBeUndefined();
  });

  it('keeps fresh stamps wet until the page is viewed, per appearance', () => {
    const store = new ManualStore(prod(mem()), { now: () => NOW, migrateV1: false });
    store.log('lock-ness', 'kernel');
    store.log('lock-ness', 'firmware');
    expect(store.isWet('lock-ness', 'kernel')).toBe(true);
    expect(store.isUnread('lock-ness')).toBe(true);
    store.markRead('lock-ness');
    expect(store.isWet('lock-ness', 'kernel')).toBe(false);
    expect(store.isUnread('lock-ness')).toBe(false);
    store.log('lock-ness', 'ring-2');
    expect(store.isWet('lock-ness', 'ring-2')).toBe(true);
    expect(store.isWet('lock-ness', 'firmware')).toBe(false);
  });

  it('round-trips through storage', () => {
    const s = mem();
    const a = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    a.setContext(() => ({ puzzle: 12, prompt: 'Name a type of lock' }));
    a.log('lock-ness', 'kernel');
    a.log('crit-songbird', 'application');
    a.markRead('crit-songbird');
    const b = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(b.takeLoadNotice()).toBeUndefined();
    expect(b.firstSeen('lock-ness', 'kernel')).toEqual({ at: NOW, puzzle: 12, prompt: 'Name a type of lock' });
    expect(b.isWet('lock-ness', 'kernel')).toBe(true);
    expect(b.isFound('crit-songbird')).toBe(true);
    expect(b.isUnread('crit-songbird')).toBe(false);
  });

  it('migrates a v1 save once: undated sightings, unread entries wet, v1 key removed', () => {
    const s = mem({ [MANUAL_V1_KEY]: JSON.stringify({ found: { 'lock-ness': ['kernel', 'firmware'], 'crit-songbird': ['application'] }, unread: ['lock-ness'] }) });
    const store = new ManualStore(prod(s), { now: () => NOW, migrateV1: true });
    expect(store.firstSeen('lock-ness', 'firmware')).toEqual({ at: null, puzzle: null });
    expect(store.isWet('lock-ness', 'kernel')).toBe(true);
    expect(store.isUnread('crit-songbird')).toBe(false);
    expect(s.raw.has(MANUAL_V1_KEY)).toBe(false);
    expect(s.raw.has(MANUAL_V2_KEY)).toBe(true);
    expect(store.takeLoadNotice()).toBeUndefined();
  });

  it('a corrupt save is quarantined and reported, never silently reset', () => {
    for (const bad of ['{not json', JSON.stringify({ v: 2, seen: 'nope', wet: [] }), JSON.stringify({ v: 7 })]) {
      const s = mem({ [MANUAL_V2_KEY]: bad });
      const store = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
      expect(store.foundCount()).toBe(0);
      expect(s.raw.has(MANUAL_V2_KEY)).toBe(false);
      expect(s.raw.get('nullion.quarantine.manual.v2')).toBe(bad);
      expect(store.takeLoadNotice(), bad).toMatch(/Field Manual/);
      expect(store.takeLoadNotice()).toBeUndefined(); // reported once
    }
  });

  it('drops sightings of entries or layers that no longer exist, and says so', () => {
    const s = mem({
      [MANUAL_V2_KEY]: JSON.stringify({
        v: 2,
        seen: { 'lock-ness': { application: { at: NOW, puzzle: 3 }, kernel: { at: NOW, puzzle: 3 } }, 'renamed-thing': { kernel: { at: NOW, puzzle: 3 } } },
        wet: ['renamed-thing|kernel'],
      }),
    });
    const store = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(store.foundLayers('lock-ness')).toEqual(['kernel']);
    expect(store.takeLoadNotice()).toMatch(/renamed-thing/);
    // The cleaned save is written back, so the notice doesn't repeat on the next load.
    expect(new ManualStore(prod(s), { now: () => NOW, migrateV1: false }).takeLoadNotice()).toBeUndefined();
  });

  // Bug (checked in the game, 2026-12-26): it named every page, covered the title and Start, and had its Dismiss below the screen.
  it('names a few of the pages that are gone, and counts them, however many they are', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const load = (n: number) => {
      const seen = Object.fromEntries(Array.from({ length: n }, (_, i) => [`gone-${i}`, { kernel: { at: NOW, puzzle: 3 } }]));
      return new ManualStore(prod(mem({ [MANUAL_V2_KEY]: JSON.stringify({ v: 2, seen, wet: [] }) })), { now: () => NOW, migrateV1: false }).takeLoadNotice()!;
    };
    expect(load(3)).toContain('gone-0 (kernel), gone-1 (kernel), gone-2 (kernel)');
    for (const n of [4, 600]) {
      const said = load(n);
      expect(said).toContain(String(n));
      expect(said).toContain('gone-2');
      expect(said).not.toContain('gone-3');
      expect(said.length).toBeLessThan(200);
      expect(vi.mocked(console.warn).mock.lastCall!.join(' ')).toContain(`gone-${n - 1} (kernel)`); // the log has them all
    }
    vi.restoreAllMocks();
  });

  it('keeps every sighting of the 2D world, also of pages the 3D rooms no longer hold', () => {
    const s = mem();
    const a = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    for (const e of MANUAL_ENTRIES) for (const x of e.sightings) a.log(e.id, x.layer);
    const b = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(b.takeLoadNotice()).toBeUndefined();
    for (const e of MANUAL_ENTRIES) expect(b.foundLayers(e.id), e.id).toEqual(e.sightings.map((x) => x.layer));
    const listed = new Set(drawers('layer', b).flatMap((d) => d.entries));
    expect(MANUAL_ENTRIES.filter((e) => !listed.has(e)).map((e) => e.id), 'logged pages missing from the drawers').toEqual([]);
  });

  it('without storage it still works for the session and never throws', () => {
    const store = new ManualStore(prod(null), { now: () => NOW, migrateV1: false });
    expect(store.log('lock-ness', 'kernel').isNewEntry).toBe(true);
    expect(store.isFound('lock-ness')).toBe(true);
  });

  it('remembers reached layers (sealed chapters), and logging something in a layer counts as reaching it', () => {
    const s = mem();
    const a = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(a.hasReached('application')).toBe(true);
    expect(a.hasReached('kernel')).toBe(false);
    a.noteReached('kernel');
    a.log('lock-ness', 'firmware');
    const b = new ManualStore(prod(s), { now: () => NOW, migrateV1: false });
    expect(b.hasReached('kernel')).toBe(true);
    expect(b.hasReached('firmware')).toBe(true);
    expect(b.hasReached('ring-2')).toBe(false);
  });
});

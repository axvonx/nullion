import { describe, expect, it } from 'vitest';
import { openStore } from '#src/storage';
import { CATALOG_ENTRIES, CatalogStore, entryForCast } from './catalog';
import type { LayerId } from '#src/core/layers';
import { ROOM_CAST } from './catalog-registry';

describe('Card Catalog registry & store', () => {
  it('tracks multi-layer sightings, defaults highest layer, manages unread glow, and supports debug unlock-all', () => {
    const store = new CatalogStore(openStore(null, true));
    expect(store.foundCount()).toBe(0);
    expect(store.unreadCount()).toBe(0);

    // Log Cerberus in Ring -2 first, then in Application (higher layer).
    const first = store.log('cerberus-kernel-entry', 'ring-2');
    expect(first).toEqual({ isNewEntry: true, isNewLayer: true });
    expect(store.isFound('cerberus-kernel-entry')).toBe(true);
    expect(store.isUnread('cerberus-kernel-entry')).toBe(true);
    expect(store.highestFoundLayer('cerberus-kernel-entry')).toBe('ring-2');

    // Marking read clears unread glow.
    store.markRead('cerberus-kernel-entry');
    expect(store.isUnread('cerberus-kernel-entry')).toBe(false);

    // Spotting Cerberus in Application logs a new layer, re-lights unread, and promotes highestFoundLayer.
    const second = store.log('cerberus-kernel-entry', 'application');
    expect(second).toEqual({ isNewEntry: false, isNewLayer: true });
    expect(store.isUnread('cerberus-kernel-entry')).toBe(true);
    expect(store.highestFoundLayer('cerberus-kernel-entry')).toBe('application');
    expect(store.foundLayers('cerberus-kernel-entry')).toEqual(['application', 'ring-2']);

    // Duplicate sighting on an already-logged layer is a no-op.
    store.markRead('cerberus-kernel-entry');
    const dup = store.log('cerberus-kernel-entry', 'application');
    expect(dup).toEqual({ isNewEntry: false, isNewLayer: false });
    expect(store.isUnread('cerberus-kernel-entry')).toBe(false);

    // Debug unlock-all reveals everything without mutating underlying discoveries.
    store.setDebugUnlockAll(true);
    expect(store.foundCount()).toBe(CATALOG_ENTRIES.length);
    expect(store.isFound('crit-mote')).toBe(true);
    store.setDebugUnlockAll(false);
    expect(store.foundCount()).toBe(1);
    expect(store.isFound('crit-mote')).toBe(false);
  });

  it('lists the most recently logged entries, one photo each, newest first', () => {
    let clock = 0;
    const store = new CatalogStore(openStore(null, true), { now: () => ++clock, migrateV1: false });
    const mote = CATALOG_ENTRIES.find((e) => e.id === 'crit-mote')!.sightings[0]!.layer;
    expect(store.recentSightings(3)).toEqual([]);
    store.log('cerberus-kernel-entry', 'ring-2');
    store.log('crit-mote', mote);
    store.log('cerberus-kernel-entry', 'application');
    // Cerberus's newest appearance stands for it; it is not listed twice.
    expect(store.recentSightings(5)).toEqual([
      { entryId: 'cerberus-kernel-entry', layer: 'application' },
      { entryId: 'crit-mote', layer: mote },
    ]);
    expect(store.recentSightings(1)).toEqual([{ entryId: 'cerberus-kernel-entry', layer: 'application' }]);
  });

  it('leads each kind of 3D room cast to its page, in the room it was met', () => {
    const at = (key: string, room: LayerId) => entryForCast(key, room)?.id;
    // New critters, one of them in several rooms; props under another name; the layers' own species, visitors included.
    expect(at('hermit-window', 'application')).toBe('hermit-window');
    expect(at('heisenbug-runtime', 'kernel')).toBe('heisenbug-runtime');
    expect(at('lib-hourglass', 'libraries')).toBe('chrono-glass');
    expect(at('floppy-relic', 'firmware')).toBe('floppy-relic');
    expect(at('km-reclaim', 'kernel')).toBe('km-reclaim');
    expect(at('crit-songbird', 'application')).toBe('crit-songbird');
    expect(at('crit-beetle@drivers', 'drivers')).toBe('crit-beetle');
    expect(at('r1-beetle', 'ring-1')).toBe('crit-beetle');
    expect(at('r1-wisp', 'ring-1')).toBe('crit-wisp');
    expect(() => entryForCast('hermit-window', 'kernel')).toThrow(/not in the kernel room/);
    // What it returns can be logged as it is.
    const store = new CatalogStore(openStore(null, true));
    for (const [room, keys] of ROOM_CAST) for (const k of keys) {
      const { id } = entryForCast(k, room)!;
      store.log(id, room);
      expect(store.hasLayer(id, room), `${k} in ${room}`).toBe(true);
    }
  });
});


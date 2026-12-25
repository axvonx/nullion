import { describe, expect, it } from 'vitest';
import { openStore } from '../storage';
import {
  MANUAL_ENTRIES,
  MANUAL_RARITIES,
  ManualStore,
  buildLookups,
  castKeyOf,
  entryForCast,
  entryForCritter,
  entryForEntity,
  entryForTopic,
} from './manual';
import type { LayerId } from '../core/layers';
import { ROOM_CAST } from './manual-registry';
import { DEBUG } from '../keys';
import { V4_LIBRARIES } from '../render/v4/libraries';
import { TOPIC_PROPS } from '../render/v4/topics';

describe('Field Manual registry & store', () => {
  it('has unique entry IDs, valid rarities, and every sighting exists in V4_LIBRARIES or TOPIC_PROPS', () => {
    const ids = new Set<string>();
    const topicIds = new Set(TOPIC_PROPS.map((p) => p.id));

    for (const entry of MANUAL_ENTRIES) {
      expect(ids.has(entry.id)).toBe(false);
      ids.add(entry.id);
      expect(MANUAL_RARITIES[entry.rarity]).toBeDefined();
      expect(entry.sightings.length).toBeGreaterThan(0);

      for (const s of entry.sightings) {
        if (s.entityId) {
          const lib = V4_LIBRARIES[s.layer];
          const found =
            lib.near.some((d) => d.id === s.entityId) || lib.anchors.some((d) => d.id === s.entityId);
          expect(found, `${entry.id}: entity '${s.entityId}' missing in V4_LIBRARIES['${s.layer}']`).toBe(true);
        }
        if (s.topicId) {
          expect(topicIds.has(s.topicId), `${entry.id}: topic '${s.topicId}' missing in TOPIC_PROPS`).toBe(true);
        }
      }
    }
  });

  it('tracks multi-layer sightings, defaults highest layer, manages unread glow, and supports debug unlock-all', () => {
    const store = new ManualStore(openStore(null, true));
    expect(store.foundCount()).toBe(0);
    expect(store.unreadCount()).toBe(0);

    // Log Small Ben in Ring -2 first, then in Application (higher layer).
    const first = store.log('small-ben', 'ring-2');
    expect(first).toEqual({ isNewEntry: true, isNewLayer: true });
    expect(store.isFound('small-ben')).toBe(true);
    expect(store.isUnread('small-ben')).toBe(true);
    expect(store.highestFoundLayer('small-ben')).toBe('ring-2');

    // Marking read clears unread glow.
    store.markRead('small-ben');
    expect(store.isUnread('small-ben')).toBe(false);

    // Spotting Small Ben in Application logs a new layer, re-lights unread, and promotes highestFoundLayer.
    const second = store.log('small-ben', 'application');
    expect(second).toEqual({ isNewEntry: false, isNewLayer: true });
    expect(store.isUnread('small-ben')).toBe(true);
    expect(store.highestFoundLayer('small-ben')).toBe('application');
    expect(store.foundLayers('small-ben')).toEqual(['application', 'ring-2']);

    // Duplicate sighting on an already-logged layer is a no-op.
    store.markRead('small-ben');
    const dup = store.log('small-ben', 'application');
    expect(dup).toEqual({ isNewEntry: false, isNewLayer: false });
    expect(store.isUnread('small-ben')).toBe(false);

    // Debug unlock-all reveals everything without mutating underlying discoveries.
    store.setDebugUnlockAll(true);
    expect(store.foundCount()).toBe(MANUAL_ENTRIES.length);
    expect(store.isFound('crit-mote')).toBe(true);
    store.setDebugUnlockAll(false);
    expect(store.foundCount()).toBe(1);
    expect(store.isFound('crit-mote')).toBe(false);
  });

  it('lists the most recently logged entries, one photo each, newest first', () => {
    let clock = 0;
    const store = new ManualStore(openStore(null, true), { now: () => ++clock, migrateV1: false });
    const mote = MANUAL_ENTRIES.find((e) => e.id === 'crit-mote')!.sightings[0]!.layer;
    expect(store.recentSightings(3)).toEqual([]);
    store.log('small-ben', 'ring-2');
    store.log('crit-mote', mote);
    store.log('small-ben', 'application');
    // Small Ben's newest appearance stands for him; he is not listed twice.
    expect(store.recentSightings(5)).toEqual([
      { entryId: 'small-ben', layer: 'application' },
      { entryId: 'crit-mote', layer: mote },
    ]);
    expect(store.recentSightings(1)).toEqual([{ entryId: 'small-ben', layer: 'application' }]);
  });

  it('leads each kind of 3D room cast to its page, in the room it was met', () => {
    const at = (key: string, room: LayerId) => {
      const hit = entryForCast(key, room);
      return hit && [hit.entry.id, hit.layer];
    };
    // New critters, one of them in several rooms; props under another name; the layers' own species, visitors included.
    expect(at('hermit-window', 'application')).toEqual(['hermit-window', 'application']);
    expect(at('heisenbug-runtime', 'kernel')).toEqual(['heisenbug-runtime', 'kernel']);
    expect(at('lib-hourglass', 'libraries')).toEqual(['chrono-glass', 'libraries']);
    expect(at('floppy-relic', 'firmware')).toEqual(['floppy-relic', 'firmware']);
    expect(at('km-reclaim', 'kernel')).toEqual(['km-reclaim', 'kernel']);
    expect(at('crit-songbird', 'application')).toEqual(['crit-songbird', 'application']);
    expect(at('crit-beetle@drivers', 'drivers')).toEqual(['crit-beetle', 'drivers']);
    expect(at('r1-beetle', 'ring-1')).toEqual(['crit-beetle', 'ring-1']);
    expect(at('r1-wisp', 'ring-1')).toEqual(['crit-wisp', 'ring-1']);
    expect(() => entryForCast('hermit-window', 'kernel')).toThrow(/not in the kernel room/);
    // What it returns can be logged as it is.
    const store = new ManualStore(openStore(null, true));
    for (const [room, keys] of ROOM_CAST) for (const k of keys) {
      const hit = entryForCast(k, room)!;
      store.log(hit.entry.id, hit.layer);
      expect(store.hasLayer(hit.entry.id, room), `${k} in ${room}`).toBe(true);
    }
  });

  it('knows what each sighting is in its room, however the page writes it', () => {
    for (const [room, keys] of ROOM_CAST) for (const k of keys) {
      const { entry } = entryForCast(k, room)!;
      expect(castKeyOf(entry.sightings.find((s) => s.layer === room)!), `${k} in ${room}`).toBe(k);
    }
    const nessie = MANUAL_ENTRIES.find((e) => e.id === 'lock-ness')!;
    expect(castKeyOf(nessie.sightings[0]!)).toBeUndefined();
  });

  it('resolves entity, critter, and topic lookups cleanly', () => {
    expect(entryForEntity('r2-clocktower', 'ring-2')?.entry.id).toBe('small-ben');
    expect(entryForEntity('r3-ringosc', 'ring-3')?.entry.id).toBe('lock-ness');
    expect(entryForCritter('application')?.entry.id).toBe('crit-songbird');
    // An Endless layer without its own critter entry shows its Daily layer's species; a draft entry (debug builds) takes over.
    const approved = buildLookups(MANUAL_ENTRIES.filter((e) => e.status === 'approved'));
    expect(entryForCritter('smram', approved)?.entry.id).toBe('crit-ghost');
    expect(entryForCritter('smram')?.entry.id).toBe(DEBUG ? 'crit-smram' : 'crit-ghost');
    expect(entryForTopic('tp-dsa-tree')?.entry.id).toBe('anom-bst');
  });
});

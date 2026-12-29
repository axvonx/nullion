// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { ManualStore, manualEntryById } from '#src/game/manual';
import { layerName } from '#src/game/manual-book';
import { drawers } from '#src/game/manual-file';
import { MANUAL_V2 } from '#src/game/manual-save';
import { openStore } from '#src/storage';
import { MemStorage } from '#src/test-support/mem-storage';
import BINDER from '#src/ui/manual/fixtures/binder-save.json';

// The fixture was made by the binder itself, the day it was replaced (2026-12-25): what it listed with every third entry logged and every layer
// reached, and the save it left. It cannot be made again. The pages of the 2D world's critters and props were taken out on 2026-12-28: the save
// still has them, and they are neither shown nor counted.
vi.mock('#src/render/models/files', async (real) => ({ ...(await real<typeof import('#src/render/models/files')>()), loadModel: () => new Promise(() => undefined) }));
vi.mock('#src/render/models/look', () => ({ ModelLook: class { lost = false; dispose() {} draw() {} } }));

const stays = (id: string) => manualEntryById(id) !== undefined;
const seen = MANUAL_V2.decode((BINDER.save as Record<string, unknown>)['nullion.debug.manual.v2']).seen;
const FOUND = Object.keys(seen).filter(stays);

const q = (sel: string) => document.querySelector<HTMLElement>(sel)!;

describe('a save made with the binder', () => {
  const V2 = 'nullion.debug.manual.v2', SPREAD = 'nullion.debug.manual.spread', saved = BINDER.save as Record<string, unknown>;

  it('has every page the binder had, in some drawer', () => {
    const kept = new MemStorage();
    kept.setItem(V2, JSON.stringify(saved[V2]));
    const mine = new ManualStore(openStore(kept, true));
    const known = new Set(BINDER.known); // pages written since are not the binder's
    const reach = new Set(drawers('layer', mine).flatMap((d) => d.entries.map((e) => e.id)).filter((id) => known.has(id)));
    expect([...reach].sort()).toEqual(BINDER.listed.filter(stays));
    expect(FOUND.length).toBeLessThan(BINDER.found);
    expect(FOUND.filter((id) => !mine.isFound(id))).toEqual([]);
    expect([mine.foundCount(), mine.unreadCount()]).toEqual([FOUND.length, 104]);
  });

  it('is the same after the manual was opened and closed, but for the place', async () => {
    vi.resetModules(); // the store reads the save as it is imported
    localStorage.setItem(V2, JSON.stringify(saved[V2]));
    localStorage.setItem(SPREAD, JSON.stringify(saved[SPREAD]));
    const { FieldManual } = await import('./manual'), { manualStore: loaded } = await import('#src/game/manual');
    const m = new FieldManual(document.body);
    m.open();
    await vi.dynamicImportSettled();
    expect(q('.mn-drawer-name').textContent).toBe(layerName('kernel-vfs')); // where the binder was left
    q('.mn-wheel').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    q('.mn-it:nth-child(2)').click();
    m.close();
    m.dispose();
    expect(JSON.parse(localStorage.getItem(V2)!)).toEqual(saved[V2]);
    expect(MANUAL_V2.decode(JSON.parse(localStorage.getItem(V2)!)).seen).toEqual(MANUAL_V2.decode(saved[V2]).seen);
    expect([loaded.foundCount(), loaded.unreadCount()]).toEqual([FOUND.length, 104]);
  });
});

// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { EDITION } from '../../game/manual-book';
import { MANUAL_ENTRIES, manualStore } from '../../game/manual';
import { FieldManualBinder } from './binder';

describe('Field Manual binder', () => {
  // Bug (owner, 2026-12-03): in the debug build's Endless edition, every page seen only in Endless threw on render
  // (the binder drew from Daily appearances only), so the book stuck on the chapter divider.
  it('opens at every page, unfound and found, in this build’s edition', () => {
    expect(EDITION).toBe('endless'); // vitest runs as a dev build
    const binder = new FieldManualBinder(document.body);
    for (const e of MANUAL_ENTRIES) expect(() => binder.open(e.id), `${e.id} unfound`).not.toThrow();
    // Log everything with the binder closed (an open binder re-renders on every log), then open each page found.
    binder.close();
    for (const e of MANUAL_ENTRIES) for (const s of e.sightings) manualStore.log(e.id, s.layer);
    for (const e of MANUAL_ENTRIES) expect(() => binder.open(e.id), `${e.id} found`).not.toThrow();
    binder.close();
    binder.dispose();
  }, 60_000);
});

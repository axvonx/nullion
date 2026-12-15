// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { MANUAL_ENTRIES, manualStore } from '../../game/manual';
import { store } from '../../storage';
import { FieldManualBinder, PLACE } from './binder';

// Each test mounts a fresh binder on a cleared body, so queries see only it.
const q = (sel: string) => document.querySelector<HTMLElement>(sel);
const qa = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)];
beforeEach(() => document.body.replaceChildren());

describe('Field Manual binder', () => {
  // Bug (owner, 2026-12-03): every page seen only in Endless threw on render (the binder drew from Daily
  // appearances only), so the book stuck on the chapter divider. Each page now opens in its home volume.
  it('opens at every page, unfound and found, in its home volume', () => {
    const binder = new FieldManualBinder(document.body);
    for (const e of MANUAL_ENTRIES) expect(() => binder.open(e.id), `${e.id} unfound`).not.toThrow();
    // Log everything with the binder closed (an open binder re-renders on every log), then open each page found.
    binder.close();
    for (const e of MANUAL_ENTRIES) for (const s of e.sightings) manualStore.log(e.id, s.layer);
    for (const e of MANUAL_ENTRIES) expect(() => binder.open(e.id), `${e.id} found`).not.toThrow();
    binder.close();
    binder.dispose();
  }, 60_000);

  it('opens at the shelf the first time, with two volumes to pull and a blank third spine', () => {
    store.record('manual.spread', PLACE).remove();
    const binder = new FieldManualBinder(document.body);
    binder.open();
    expect(q('.bd-shelf')!.hidden).toBe(false);
    expect(q('.bd-sheet')!.hidden).toBe(true);
    const spines = qa('.bd-spine') as HTMLButtonElement[];
    expect(spines.map((s) => s.disabled)).toEqual([false, false, true]);
    expect(spines[2]!.querySelector('.bd-spine-title')).toBeNull();
    // Pull Volume II: its title page, and the shelf is remembered as left for that volume.
    spines[1]!.click();
    expect(q('.bd-sheet')!.hidden).toBe(false);
    expect(q('.bd-t-vol')!.textContent).toContain('II');
    binder.close();
    binder.open();
    expect(q('.bd-t-vol')!.textContent).toContain('II');
    // Out to the shelf by the bookmark.
    q('.bd-sticky.to-shelf')!.click();
    expect(q('.bd-shelf')!.hidden).toBe(false);
    binder.close();
    binder.dispose();
  });

  it('opens at the chapter of the layer the player is at, in the volume that holds it', () => {
    for (const e of MANUAL_ENTRIES) for (const s of e.sightings) manualStore.noteReached(s.layer);
    const binder = new FieldManualBinder(document.body);
    binder.open(undefined, 'internet');
    expect(q('.bd-div-num')!.textContent).toBe('0a');
    binder.open(undefined, 'firmware');
    expect(q('.bd-div-num')!.textContent).toBe('7');
    expect(q('.bd-t-vol')).toBeNull();
    // A True Endless layer: the Void has no book, so the shelf.
    binder.open(undefined, 'kthread-kabin');
    expect(q('.bd-shelf')!.hidden).toBe(false);
    binder.close();
    binder.dispose();
  });

  it('a Volume II stub and the spine mark cross into the volume where the pages are', () => {
    for (const e of MANUAL_ENTRIES) for (const s of e.sightings) manualStore.log(e.id, s.layer);
    const binder = new FieldManualBinder(document.body);
    // Volume II's chapter 1 (Application) lists only stubs into Volume I.
    binder.open(undefined, 'internet');
    q('.bd-sticky.to-title')!.click();
    const row = qa('.bd-ct-row').find((r) => r.querySelector('.bd-ct-n')?.textContent === '1')!;
    expect(row.textContent).toContain('see Vol. I');
    row.click();
    const stub = q('.bd-ct-row.stub')!;
    expect(stub.textContent).toMatch(/\(1\), Vol\. I/);
    stub.click();
    expect(q('.bd-spinemark .bd-sm.here')!.textContent).toBe('I');
    // Small Ben: home in Volume I, also seen in Internet (Volume II, a link) and the Kabin (Volume III: lit, sealed).
    binder.open('small-ben');
    const marks = qa('.bd-spinemark .bd-sm') as HTMLButtonElement[];
    expect(marks.map((m) => [m.textContent, m.className.replace('bd-sm', '').trim(), m.disabled])).toEqual([
      ['I', 'here', true],
      ['II', 'on', false],
      ['III', 'on', true],
    ]);
    // II jumps to Volume II's chapter 0a (Internet, its first appearance there), where its stub is.
    marks[1]!.click();
    expect(q('.bd-div-num')!.textContent).toBe('0a');
    expect(qa('.bd-ct-row.stub').some((r) => r.textContent!.includes('Small Ben'))).toBe(true);
    binder.close();
    binder.dispose();
  });

  it('reads the one-book place saved before volumes as a page of Volume I', () => {
    expect(PLACE.decode('5-3')).toEqual({ last: 'daily', pages: { daily: '5-3' } });
    expect(PLACE.decode({ last: null, pages: { endless: '0a-1' } })).toEqual({ last: null, pages: { endless: '0a-1' } });
    expect(() => PLACE.decode({ last: 'nowhere', pages: {} })).toThrow();
  });
});

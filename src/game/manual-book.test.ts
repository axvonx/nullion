import { describe, expect, it } from 'vitest';
import { ENDLESS_LAYERS, LAYERS, STACK_ORDER } from '../core/layers';
import { MANUAL_ENTRIES } from './manual';
import { buildBook, bookChapters, kwicRows, manTag } from './manual-book';

describe('Field Manual book structure', () => {
  const chapters = bookChapters(MANUAL_ENTRIES, 'daily');

  it('has one chapter per Daily layer, numbered 1–10 in descent order', () => {
    expect(chapters.map((c) => c.layer)).toEqual(LAYERS.map((l) => l.id));
    expect(chapters.map((c) => c.no)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
  });

  it('files each entry in the chapter of its shallowest Daily appearance, with stubs in the deeper ones', () => {
    for (const e of MANUAL_ENTRIES) {
      const daily = e.sightings.filter((s) => LAYERS.some((l) => l.id === s.layer));
      if (!daily.length) continue;
      const homes = chapters.filter((c) => c.entries.includes(e));
      expect(homes.map((c) => c.layer), e.id).toEqual([daily[0]!.layer]);
      const stubs = chapters.filter((c) => c.stubs.some((s) => s.entry === e)).map((c) => c.layer);
      expect(stubs, e.id).toEqual(daily.slice(1).map((s) => s.layer));
    }
    // Lock Ness: home in the Kernel (chapter 5), stubs in Firmware, Ring −2 and Ring −3.
    expect(manTag(MANUAL_ENTRIES.find((e) => e.id === 'lock-ness')!, chapters)).toBe('LOCK-NESS(5)');
  });

  it('the Endless edition (debug builds) gives every page a home, in a chapter of every Endless layer', () => {
    const endless = bookChapters(MANUAL_ENTRIES, 'endless');
    // Endless's layers, and Daily's Kernel (which Endless splits) filed before System call entry.
    expect(endless.map((c) => c.layer)).toEqual(STACK_ORDER);
    expect(STACK_ORDER.filter((id) => !ENDLESS_LAYERS.some((l) => l.id === id))).toEqual(['kernel']);
    expect(endless.filter((c) => LAYERS.some((l) => l.id === c.layer)).map((c) => c.no)).toEqual(chapters.map((c) => c.no));
    expect(new Set(endless.map((c) => c.no)).size).toBe(endless.length);
    for (const e of MANUAL_ENTRIES) {
      if (!e.sightings.some((s) => ENDLESS_LAYERS.some((l) => l.id === s.layer))) continue;
      expect(endless.filter((c) => c.entries.includes(e)).length, e.id).toBe(1);
      // An entry seen in a Daily layer keeps its Daily home, so its man tag is the same in both editions.
      expect(manTag(e, endless), e.id).toBe(chapters.some((c) => c.entries.includes(e)) ? manTag(e, chapters) : manTag(e, endless));
    }
    // The bug this fixes (2026-12-03): the Preflight Turnstile, seen only in Browser, had no page to open.
    const turnstile = MANUAL_ENTRIES.find((e) => e.id === 'br-cors-turnstile')!;
    expect(chapters.some((c) => c.entries.includes(turnstile))).toBe(false);
    expect(manTag(turnstile, endless)).toMatch(/\(0b\)$/);
    const book = buildBook(() => false, endless);
    const folios = book.flatMap((s) => s.folios);
    expect(new Set(folios).size).toBe(folios.length);
  });

  it('lays out front matter, chapters and the index as spreads with unique section-style folios', () => {
    const book = buildBook(() => false, chapters);
    expect(book[0]!.left.kind).toBe('title');
    expect(book.at(-1)!.left.kind).toBe('index');
    const folios = book.flatMap((s) => s.folios);
    expect(new Set(folios).size).toBe(folios.length);
    const lock = book.find((s) => s.left.kind === 'plate' && s.left.entry.id === 'lock-ness')!;
    expect(lock.folios[0]).toMatch(/^5-\d+$/);
  });

  it('a sealed chapter keeps its divider but none of its entry pages', () => {
    const sealed = buildBook((layer) => layer === 'firmware', chapters);
    const fw = sealed.filter((s) => s.chapter === '7');
    expect(fw.map((s) => s.left.kind)).toEqual(['divider']);
    expect(sealed.length).toBeLessThan(buildBook(() => false, chapters).length);
  });

  it('the permuted index rotates every word of each NAME line to the keyword column, alphabetised', () => {
    const rows = kwicRows([{ tag: 'LOCK-NESS(4)', line: 'lock-ness — a padlock that keeps resurfacing', target: 'lock-ness' }]);
    expect(rows.map((r) => r.key.split(' ')[0])).toEqual(['keeps', 'lock-ness', 'padlock', 'resurfacing']);
    const padlock = rows.find((r) => r.key.startsWith('padlock'))!;
    expect(padlock.before).toBe('lock-ness — a');
    expect(padlock.key).toBe('padlock that keeps resurfacing');
  });
});

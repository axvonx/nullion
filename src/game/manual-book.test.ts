import { describe, expect, it } from 'vitest';
import { ENDLESS_LAYERS, LAYERS, STACK_ORDER } from '../core/layers';
import { MANUAL_ENTRIES, entryForCast, isInRooms } from './manual';
import { ROOM_CAST } from './manual-registry';
import { buildBook, bookChapters, homeVolume, isListed, isVolumeOpen, kwicRows, listedChapters, manTag, volumeOfLayer, volumesOf } from './manual-book';

describe('Field Manual book structure', () => {
  const chapters = bookChapters('daily', MANUAL_ENTRIES);

  it('Volume I has one chapter per Daily layer, numbered 1–10 in descent order', () => {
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
    expect(manTag(MANUAL_ENTRIES.find((e) => e.id === 'lock-ness')!)).toBe('LOCK-NESS(5)');
  });

  it('every entry has exactly one home, in one volume: I if it is seen in any Daily layer, else II', () => {
    const endless = bookChapters('endless', MANUAL_ENTRIES);
    for (const e of MANUAL_ENTRIES) {
      const homes = [...chapters, ...endless].filter((c) => c.entries.includes(e));
      expect(homes.length, e.id).toBe(1);
      const daily = e.sightings.some((s) => LAYERS.some((l) => l.id === s.layer));
      expect(homeVolume(e).id, e.id).toBe(daily ? 'daily' : 'endless');
      expect((daily ? chapters : endless).includes(homes[0]!), e.id).toBe(true);
    }
  });

  it('Volume II keeps a chapter for every layer of the stack; its Daily chapters hold only stubs into Volume I', () => {
    const endless = bookChapters('endless', MANUAL_ENTRIES);
    // Endless's layers, and Daily's Kernel (which Endless splits) filed before System call entry.
    expect(endless.map((c) => c.layer)).toEqual(STACK_ORDER);
    expect(STACK_ORDER.filter((id) => !ENDLESS_LAYERS.some((l) => l.id === id))).toEqual(['kernel']);
    expect(endless.filter((c) => LAYERS.some((l) => l.id === c.layer)).map((c) => c.no)).toEqual(chapters.map((c) => c.no));
    expect(new Set(endless.map((c) => c.no)).size).toBe(endless.length);
    for (const c of endless) {
      if (!LAYERS.some((l) => l.id === c.layer)) continue;
      expect(c.entries, c.layer).toEqual([]);
      expect(c.stubs.every((s) => s.home === 'daily'), c.layer).toBe(true);
      // Every Volume I entry seen in this layer has its stub here.
      const seen = MANUAL_ENTRIES.filter((e) => e.sightings.some((s) => s.layer === c.layer));
      expect(c.stubs.map((s) => s.entry.id).sort(), c.layer).toEqual(seen.map((e) => e.id).sort());
    }
    // A Volume I entry's man tag is its Daily one everywhere.
    const lock = MANUAL_ENTRIES.find((e) => e.id === 'lock-ness')!;
    expect(manTag(lock)).toBe('LOCK-NESS(5)');
    // The Preflight Turnstile, seen only in Browser, lives in Volume II's chapter 0b and nowhere in Volume I.
    const turnstile = MANUAL_ENTRIES.find((e) => e.id === 'br-cors-turnstile')!;
    expect(chapters.some((c) => c.entries.includes(turnstile) || c.stubs.some((s) => s.entry === turnstile))).toBe(false);
    expect(manTag(turnstile)).toMatch(/\(0b\)$/);
    const book = buildBook('endless', () => false, endless);
    const folios = book.flatMap((s) => s.folios);
    expect(new Set(folios).size).toBe(folios.length);
  });

  it('Volume III has no book yet: its spine mark lights, but nothing can live there', () => {
    expect(isVolumeOpen('void')).toBe(false);
    expect(() => bookChapters('void', MANUAL_ENTRIES)).toThrow(/no book yet/);
    // Small Ben is seen in Application, Internet and the Kthread Kabin (True Endless): all three volumes light, and
    // its home is Volume I.
    const ben = MANUAL_ENTRIES.find((e) => e.id === 'small-ben')!;
    expect(volumesOf(ben)).toEqual(['daily', 'endless', 'void']);
    expect(homeVolume(ben).id).toBe('daily');
    expect(volumeOfLayer('kthread-kabin').id).toBe('void');
    expect(volumeOfLayer('kernel').id).toBe('daily');
    expect(volumeOfLayer('kernel-entry').id).toBe('endless');
  });

  it('lays out front matter, chapters and the index as spreads with unique section-style folios', () => {
    const book = buildBook('daily', () => false, chapters);
    expect(book[0]!.left.kind).toBe('title');
    expect(book.at(-1)!.left.kind).toBe('index');
    const folios = book.flatMap((s) => s.folios);
    expect(new Set(folios).size).toBe(folios.length);
    const lock = book.find((s) => s.left.kind === 'plate' && s.left.entry.id === 'lock-ness')!;
    expect(lock.folios[0]).toMatch(/^5-\d+$/);
  });

  it('Volume I lists what the 3D rooms hold and what the player has logged, and hides an old page that is neither', () => {
    const none = () => false;
    for (const [room, keys] of ROOM_CAST)
      for (const k of keys) {
        const hit = entryForCast(k, room);
        expect(hit, `${k} in ${room} has no page`).toBeDefined();
        expect(isListed(hit!.entry, none), k).toBe(true);
      }
    const lock = MANUAL_ENTRIES.find((e) => e.id === 'lock-ness')!;
    expect(isInRooms(lock)).toBe(false);
    expect(isListed(lock, none)).toBe(false);
    expect(isListed(lock, (id) => id === 'lock-ness')).toBe(true);
    const ids = (found: (id: string) => boolean) => listedChapters('daily', found).flatMap((c) => c.entries.map((e) => e.id));
    expect(ids(none)).not.toContain('lock-ness');
    expect(ids((id) => id === 'lock-ness')).toContain('lock-ness');
    // Volume II is still the 2D world: all of its own pages are listed.
    const own = (cs: ReturnType<typeof bookChapters>) => cs.flatMap((c) => c.entries.map((e) => e.id));
    expect(own(listedChapters('endless', none))).toEqual(own(bookChapters('endless')));
  });

  it('a sealed chapter keeps its divider but none of its entry pages', () => {
    const sealed = buildBook('daily', (layer) => layer === 'firmware', chapters);
    const fw = sealed.filter((s) => s.chapter === '7');
    expect(fw.map((s) => s.left.kind)).toEqual(['divider']);
    expect(sealed.length).toBeLessThan(buildBook('daily', () => false, chapters).length);
  });

  it('the permuted index rotates every word of each NAME line to the keyword column, alphabetised', () => {
    const rows = kwicRows([{ tag: 'LOCK-NESS(4)', line: 'lock-ness — a padlock that keeps resurfacing', target: 'lock-ness' }]);
    expect(rows.map((r) => r.key.split(' ')[0])).toEqual(['keeps', 'lock-ness', 'padlock', 'resurfacing']);
    const padlock = rows.find((r) => r.key.startsWith('padlock'))!;
    expect(padlock.before).toBe('lock-ness — a');
    expect(padlock.key).toBe('padlock that keeps resurfacing');
  });
});

import { enforce } from '../core/enforce';
import { ENDLESS_LAYERS, LAYERS, STACK_ORDER, type LayerId } from '../core/layers';
import { DEBUG } from '../keys';
import { MANUAL_ENTRIES, type ManualEntry } from './manual';

/**
 * The Field Manual as a book (docs/field-manual.md): front matter, one chapter per Daily layer (1 = Application …
 * 10 = Ring −3), and the permuted index. Pure: the binder UI (src/ui/binder/) renders what this lays out.
 * - An entry lives in the chapter of its shallowest Daily appearance; each deeper appearance gets a stub there.
 * - A chapter the player hasn't reached is sealed: its divider stays, its pages don't.
 * - Folios are section-style, as in the old manuals: chapter 4, page 6 is "4-6".
 * - Two editions. The Daily edition (production) has the 10 Daily chapters, and a page seen only in Endless has no
 *   place in it. The Endless edition (debug builds, until it ships) adds a chapter for each of the 19 Endless-only
 *   layers, numbered as docs/field-manual.md's "The Endless edition" says, so every page can be reached. Daily
 *   chapter numbers and man tags are the same in both: an entry seen in any Daily layer stays home there.
 */

export type Edition = 'daily' | 'endless';
/** Debug builds show the Endless edition, so pages seen only in Endless can be read and reviewed. */
export const EDITION: Edition = DEBUG ? 'endless' : 'daily';

/** Chapter numbers of the Endless-only layers (docs/field-manual.md, "The Endless edition"). */
export const ENDLESS_CHAPTER_NO: Readonly<Partial<Record<LayerId, string>>> = {
  internet: '0a',
  browser: '0b',
  bytecode: '2a',
  jit: '2b',
  linker: '3a',
  'kernel-entry': '5a',
  'kernel-vfs': '5b',
  'kernel-mm': '5c',
  'kernel-block': '5d',
  'kernel-sched': '5e',
  'kernel-arch': '5f',
  'bus-fabric': '6a',
  vmm: '8a',
  ept: '8b',
  smram: '9a',
  'me-minix-user': '10a',
  'me-minix-kern': '10b',
  microcode: '11',
  uarch: '12',
  rtl: '13',
  cmos: '14',
  litho: '15',
  bandgap: '16',
  landauer: '17',
};

export interface Chapter {
  no: string;
  layer: LayerId;
  name: string;
  /** Entries whose home is this chapter. */
  entries: ManualEntry[];
  /** Deeper appearances of entries that live in an earlier chapter. */
  stubs: { entry: ManualEntry; layer: LayerId }[];
}

export type Leaf =
  | { kind: 'title' }
  | { kind: 'intro' }
  | { kind: 'contents' }
  | { kind: 'notes' }
  | { kind: 'divider'; chapter: Chapter }
  | { kind: 'chapter-list'; chapter: Chapter }
  | { kind: 'sealed'; chapter: Chapter }
  | { kind: 'plate'; entry: ManualEntry; chapter: Chapter }
  | { kind: 'text'; entry: ManualEntry; chapter: Chapter }
  | { kind: 'index'; half: 0 | 1 };

export interface Spread {
  left: Leaf;
  right: Leaf;
  /** Page numbers of the left and right leaves. */
  folios: [string, string];
  /** The chapter number this spread belongs to, if any. */
  chapter?: string;
}

/** The Endless edition's layers: STACK_ORDER, so a Daily layer Endless splits (Kernel) keeps its chapter and man tags. */
function endlessBookLayers(): readonly { id: LayerId; name: string }[] {
  return STACK_ORDER.map((id) => {
    const l = [...ENDLESS_LAYERS, ...LAYERS].find((x) => x.id === id);
    enforce(l, `manual-book: no layer ${id}`);
    return l;
  });
}

export function bookChapters(entries: readonly ManualEntry[] = MANUAL_ENTRIES, edition: Edition = EDITION): Chapter[] {
  const dailyNo = new Map(LAYERS.map((l, i) => [l.id, String(i + 1)]));
  const layers = edition === 'daily' ? LAYERS : endlessBookLayers();
  const chapters: Chapter[] = layers.map((l) => {
    const no = dailyNo.get(l.id) ?? ENDLESS_CHAPTER_NO[l.id];
    enforce(no, `manual-book: Endless layer ${l.id} has no chapter number in ENDLESS_CHAPTER_NO`);
    return { no, layer: l.id, name: l.name, entries: [], stubs: [] };
  });
  const byLayer = new Map(chapters.map((c) => [c.layer, c]));
  for (const e of entries) {
    const shown = e.sightings.filter((s) => byLayer.has(s.layer));
    if (!shown.length) continue; // Daily edition: a page seen only in Endless has no chapter.
    // Home: the shallowest Daily appearance when there is one (so man tags match between editions), else the shallowest.
    const home = shown.find((s) => dailyNo.has(s.layer)) ?? shown[0]!;
    byLayer.get(home.layer)!.entries.push(e);
    for (const s of shown) if (s !== home) byLayer.get(s.layer)!.stubs.push({ entry: e, layer: s.layer });
  }
  return chapters;
}

/** The entry's man tag: its name and its home chapter number, e.g. LOCK-NESS(4). */
export function manTag(e: ManualEntry, chapters: readonly Chapter[] = CHAPTERS): string {
  const home = chapters.find((c) => c.entries.includes(e));
  const base = e.manTag.replace(/\(.*\)$/, '') || e.id.toUpperCase();
  return `${base}(${home ? home.no : '?'})`;
}

const CHAPTERS = bookChapters();

/** The layers this build's book has chapters for: the Daily ten, or all of Endless in debug builds (EDITION). */
export const BOOK_LAYERS: ReadonlySet<LayerId> = new Set(CHAPTERS.map((c) => c.layer));

/** A layer's chapter number in the book ("5", or "0b" in the Endless edition). */
export function chapterNo(layer: LayerId, chapters: readonly Chapter[] = CHAPTERS): string {
  const c = chapters.find((x) => x.layer === layer);
  enforce(c, `manual-book: no chapter for layer ${layer}`);
  return c.no;
}

export function buildBook(isSealed: (layer: LayerId) => boolean, chapters: readonly Chapter[] = CHAPTERS): Spread[] {
  const book: Spread[] = [
    { left: { kind: 'title' }, right: { kind: 'intro' }, folios: ['i', 'ii'] },
    { left: { kind: 'contents' }, right: { kind: 'notes' }, folios: ['iii', 'iv'] },
  ];
  for (const c of chapters) {
    const f = (n: number) => `${c.no}-${n}`;
    if (isSealed(c.layer)) {
      book.push({ left: { kind: 'divider', chapter: c }, right: { kind: 'sealed', chapter: c }, folios: [f(1), f(2)], chapter: c.no });
      continue;
    }
    book.push({ left: { kind: 'divider', chapter: c }, right: { kind: 'chapter-list', chapter: c }, folios: [f(1), f(2)], chapter: c.no });
    c.entries.forEach((entry, k) => {
      book.push({ left: { kind: 'plate', entry, chapter: c }, right: { kind: 'text', entry, chapter: c }, folios: [f(3 + 2 * k), f(4 + 2 * k)], chapter: c.no });
    });
  }
  book.push({ left: { kind: 'index', half: 0 }, right: { kind: 'index', half: 1 }, folios: ['I-1', 'I-2'] });
  return book;
}

/** The spread index where `entryId`'s pages are, if its chapter isn't sealed. */
export function spreadOf(book: readonly Spread[], entryId: string): number {
  return book.findIndex((s) => s.left.kind === 'plate' && s.left.entry.id === entryId);
}

export interface KwicRow {
  before: string;
  key: string;
  tag: string;
  target: string;
}

const STOP = new Set(['a', 'an', 'the', 'that', 'of', 'in', 'on', 'to', 'and', 'or', 'for', 'with', 'its', 'it', 'is', 'by', 'from', 'at', 'as', 'into', 'than', 'then']);

/**
 * A permuted (KWIC) index, as old Unix manuals printed one: every significant word of every NAME line rotated
 * into the keyword column, alphabetised. `target` is what a row opens.
 */
export function kwicRows(lines: readonly { tag: string; line: string; target: string }[]): KwicRow[] {
  const rows: KwicRow[] = [];
  for (const { tag, line, target } of lines) {
    const words = line.split(/\s+/).filter(Boolean);
    words.forEach((w, i) => {
      const bare = w.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, '');
      if (bare.length < 3 || STOP.has(bare)) return;
      rows.push({ before: words.slice(0, i).join(' '), key: words.slice(i).join(' '), tag, target });
    });
  }
  return rows.sort((a, b) => a.key.toLowerCase().localeCompare(b.key.toLowerCase()) || a.tag.localeCompare(b.tag));
}

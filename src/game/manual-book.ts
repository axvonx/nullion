import { enforce } from '../core/enforce';
import { ENDLESS_LAYERS, LAYERS, STACK_ORDER, TRUE_ENDLESS_LAYERS, type LayerId } from '../core/layers';
import { MANUAL_ENTRIES, isInRooms, type ManualEntry, type ManualSighting } from './manual';

/**
 * The Field Manual as books on a shelf (docs/field-manual.md, "Volumes"): Volume I (Daily), Volume II (Endless) and
 * Volume III (the Nulland Void, sealed until the Void exists). One registry underneath, and every entry has exactly
 * one home volume: the first whose own layers it appears in. Pure: the binder UI (src/ui/binder/) renders it.
 * - Each volume is a book: front matter, one chapter per layer, the permuted index. Folios are section-style, as in
 *   the old manuals: chapter 4, page 6 is "4-6".
 * - Within a volume an entry lives in the chapter of its shallowest appearance in that volume's own layers; each
 *   other appearance in the volume's layers gets a stub. Volume II keeps a chapter for every layer of its stack, so
 *   the stack reads in order; its Daily chapters hold only stubs, which jump to Volume I.
 * - A chapter the player hasn't reached is sealed: its divider stays, its pages don't.
 * - Daily chapter numbers and man tags are the same everywhere: an entry seen in any Daily layer stays home in I.
 */

export type VolumeId = 'daily' | 'endless' | 'void';

export interface Volume {
  id: VolumeId;
  numeral: 'I' | 'II' | 'III';
  /** The layers this volume has chapters for, top to bottom. */
  layers: readonly LayerId[];
  /** The layers that make an entry this volume's own (an entry's home is the first volume that owns one of its). */
  owns: ReadonlySet<LayerId>;
  /** Whether its rarity figures count days (Daily) or runs (Endless). */
  per: 'days' | 'runs';
}

const DAILY_IDS = LAYERS.map((l) => l.id);
const DAILY_SET = new Set<LayerId>(DAILY_IDS);

export const VOLUMES: readonly Volume[] = [
  { id: 'daily', numeral: 'I', layers: DAILY_IDS, owns: DAILY_SET, per: 'days' },
  { id: 'endless', numeral: 'II', layers: STACK_ORDER, owns: new Set(STACK_ORDER.filter((id) => !DAILY_SET.has(id))), per: 'runs' },
  // The Void's pages (natives, arrival cards) are not designed yet: its spine stays blank and it has no book.
  { id: 'void', numeral: 'III', layers: TRUE_ENDLESS_LAYERS.map((l) => l.id), owns: new Set(TRUE_ENDLESS_LAYERS.map((l) => l.id)), per: 'runs' },
];

export function volume(id: VolumeId): Volume {
  const v = VOLUMES.find((x) => x.id === id);
  enforce(v, `manual-book: no volume ${id}`);
  return v;
}

/** Volumes a player can open. The Void's stays sealed until the Void exists (docs/decisions.md, True Endless). */
export function isVolumeOpen(id: VolumeId): boolean {
  return id !== 'void';
}

/** The volume whose own layers include `layer` (Daily's Kernel is Volume I's, though Endless files it too). */
export function volumeOfLayer(layer: LayerId): Volume {
  const v = VOLUMES.find((x) => x.owns.has(layer));
  enforce(v, `manual-book: layer ${layer} belongs to no volume`);
  return v;
}

/** The entry's home volume: the first whose own layers it appears in. */
export function homeVolume(e: ManualEntry): Volume {
  const v = VOLUMES.find((x) => e.sightings.some((s) => x.owns.has(s.layer)));
  enforce(v, `manual-book: ${e.id} appears in no volume's layers`);
  enforce(isVolumeOpen(v.id), `manual-book: ${e.id} would live in Volume ${v.numeral}, which has no book yet`);
  return v;
}

/** The volumes an entry appears in by their own layers, in shelf order: what the I · II · III spine mark lights. */
export function volumesOf(e: ManualEntry): VolumeId[] {
  return VOLUMES.filter((v) => e.sightings.some((s) => v.owns.has(s.layer))).map((v) => v.id);
}

/** The entry's appearances in its home volume's layers: the figures its pages show. */
export function homeSightings(e: ManualEntry): ManualSighting[] {
  const v = homeVolume(e);
  return e.sightings.filter((s) => v.layers.includes(s.layer));
}

/** Chapter numbers of the Endless-only layers (docs/field-manual.md, "Volume II"). */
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

export interface Stub {
  entry: ManualEntry;
  layer: LayerId;
  /** The volume the entry's pages are in: a stub in Volume II's Daily chapters jumps to Volume I. */
  home: VolumeId;
}

export interface Chapter {
  no: string;
  layer: LayerId;
  name: string;
  /** Entries whose home is this chapter. */
  entries: ManualEntry[];
  /** Other appearances in this layer of entries that live in another chapter (or another volume). */
  stubs: Stub[];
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

const LAYER_NAMES = new Map<LayerId, string>([...ENDLESS_LAYERS, ...TRUE_ENDLESS_LAYERS, ...LAYERS].map((l) => [l.id, l.name]));

/** The name a layer's chapter goes by: a Daily layer's Daily one. */
export function layerName(layer: LayerId): string {
  const name = LAYER_NAMES.get(layer);
  enforce(name, `manual-book: no layer ${layer}`);
  return name;
}

/** Every name players see the layer under: Daily and Endless call some differently (Firmware, UEFI). */
export function layerAliases(layer: LayerId): string[] {
  return [...new Set([...ENDLESS_LAYERS, ...TRUE_ENDLESS_LAYERS, ...LAYERS].filter((l) => l.id === layer).map((l) => l.name))];
}

function chapterNumber(layer: LayerId): string {
  const i = DAILY_IDS.indexOf(layer);
  const no = i >= 0 ? String(i + 1) : ENDLESS_CHAPTER_NO[layer];
  enforce(no, `manual-book: layer ${layer} has no chapter number in ENDLESS_CHAPTER_NO`);
  return no;
}

/** A volume's chapters, one per layer of its stack, with each entry filed at home or as a stub. */
export function bookChapters(vol: VolumeId, entries: readonly ManualEntry[] = MANUAL_ENTRIES): Chapter[] {
  const v = volume(vol);
  enforce(isVolumeOpen(vol), `manual-book: Volume ${v.numeral} has no book yet`);
  const chapters: Chapter[] = v.layers.map((layer) => ({ no: chapterNumber(layer), layer, name: layerName(layer), entries: [], stubs: [] }));
  const byLayer = new Map(chapters.map((c) => [c.layer, c]));
  for (const e of entries) {
    const shown = e.sightings.filter((s) => byLayer.has(s.layer));
    if (!shown.length) continue;
    const home = homeVolume(e).id;
    // At home: the chapter of the shallowest appearance in this volume's own layers (sightings run shallowest first).
    const at = home === vol ? shown.find((s) => v.owns.has(s.layer)) : undefined;
    if (at) byLayer.get(at.layer)!.entries.push(e);
    for (const s of shown) if (s !== at) byLayer.get(s.layer)!.stubs.push({ entry: e, layer: s.layer, home });
  }
  return chapters;
}

/**
 * Whether the binder has a page for `e`. Volumes I and II list what the 3D rooms hold, and any page the player has
 * already logged; an old page that is neither can no longer be met, so it stays out (nothing saved is touched, and the
 * page comes in the moment it is logged).
 */
export function isListed(e: ManualEntry, isFound: (entryId: string) => boolean): boolean {
  return isInRooms(e) || isFound(e.id);
}

/** A volume's chapters over the loaded registry, for a player who has logged what `isFound` says. */
export function listedChapters(vol: VolumeId, isFound: (entryId: string) => boolean): Chapter[] {
  return bookChapters(vol, MANUAL_ENTRIES.filter((e) => isListed(e, isFound)));
}

/** The layer the entry is at home in: its shallowest appearance in its home volume's own layers. */
export function homeLayer(e: ManualEntry): LayerId {
  const v = homeVolume(e);
  return e.sightings.find((s) => v.owns.has(s.layer))!.layer;
}

/** Whether the entry's rarity figures count days (it is seen in a Daily layer) or runs. */
export function ratePer(e: ManualEntry): Volume['per'] {
  return homeVolume(e).per;
}

/** The number of the entry's home chapter: its shallowest appearance in its home volume's own layers. */
export function homeChapterNo(e: ManualEntry): string {
  return chapterNumber(homeLayer(e));
}

/** The entry's man tag: its name and its home chapter number, e.g. LOCK-NESS(4) or TURNSTILE(0b). */
export function manTag(e: ManualEntry): string {
  return `${e.manTag.replace(/\(.*\)$/, '') || e.id.toUpperCase()}(${homeChapterNo(e)})`;
}

/** A layer's chapter number ("5", or "0b" in Volume II). */
export function chapterNo(layer: LayerId): string {
  return chapterNumber(layer);
}

/** A volume as spreads. Volume I opens with the intro ("how to read this manual"); later volumes with their contents. */
export function buildBook(vol: VolumeId, isSealed: (layer: LayerId) => boolean, chapters: readonly Chapter[]): Spread[] {
  const book: Spread[] =
    vol === 'daily'
      ? [
          { left: { kind: 'title' }, right: { kind: 'intro' }, folios: ['i', 'ii'] },
          { left: { kind: 'contents' }, right: { kind: 'notes' }, folios: ['iii', 'iv'] },
        ]
      : [{ left: { kind: 'title' }, right: { kind: 'contents' }, folios: ['i', 'ii'] }];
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

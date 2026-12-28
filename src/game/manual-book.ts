import { enforce } from '../core/enforce';
import { ENDLESS_LAYERS, LAYERS, STACK_ORDER, TRUE_ENDLESS_LAYERS, type LayerId } from '../core/layers';
import { isInRooms, type ManualEntry } from './manual';

/**
 * How the Field Manual numbers and names its chapters, one for each layer, and which of them an entry is at home in (docs/field-manual.md).
 * Daily chapter numbers and man tags are the same everywhere: an entry seen in any Daily layer has its home in the first of those.
 */

const DAILY_IDS = LAYERS.map((l) => l.id);
const DAILY_SET = new Set<LayerId>(DAILY_IDS);

/** Chapter numbers of the Endless-only layers. */
const ENDLESS_CHAPTER_NO: Readonly<Partial<Record<LayerId, string>>> = {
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

/** A layer's chapter number, which older saves keep their place by (ui/manual/place.ts) and nobody sees: "5", or "0b" for one that is only in Endless. */
export function chapterNo(layer: LayerId): string {
  const i = DAILY_IDS.indexOf(layer);
  const no = i >= 0 ? String(i + 1) : ENDLESS_CHAPTER_NO[layer];
  enforce(no, `manual-book: layer ${layer} has no chapter number in ENDLESS_CHAPTER_NO`);
  return no;
}

/**
 * Whether the manual has a page for `e`. It lists what the 3D rooms hold, and any page the player has already logged; an old page that is
 * neither can no longer be met, so it stays out (nothing saved is touched, and the page comes in the moment it is logged).
 */
export function isListed(e: ManualEntry, isFound: (entryId: string) => boolean): boolean {
  return isInRooms(e) || isFound(e.id);
}

/** The layer the entry is at home in: its shallowest appearance in the Daily, else in Endless. */
export function homeLayer(e: ManualEntry): LayerId {
  const home = e.sightings.find((s) => DAILY_SET.has(s.layer)) ?? e.sightings.find((s) => STACK_ORDER.includes(s.layer));
  enforce(home, `manual-book: ${e.id} appears in no layer of the stack`);
  return home.layer;
}

/** Old names that were a phrase and not a thing, so nothing is "the" one. */
const PHRASES = new Set(['Shapeless', 'Single word, every lever', 'Nothing to see here', 'Picture over safe', 'Sixteen again', 'Set in stone', 'Three out of order', 'Never-settles']);
/** Old names that name somebody, whose capitals stay. */
const PEOPLE = /\bSilent Bob\b/;

/**
 * A name it had before, as running text: "Drawer Ghost" is "the drawer ghost". A word with a capital past its first letter (ELOOP, NaN, I/O) or a
 * digit stays as written, as does a person's name; a phrase and what ends in a number have no article (error 418).
 */
export function oldName(also: string): string {
  if (PEOPLE.test(also)) return also; // "Silent Bob's guard dog" is already somebody's
  const said = also.replace(/[\p{L}\p{N}/]+/gu, (w) => (/\p{N}|^.+\p{Lu}/u.test(w) ? w : w.toLowerCase()));
  return PHRASES.has(also) || /\p{N}$/u.test(said) ? said : `the ${said}`;
}

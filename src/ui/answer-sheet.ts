import { normalize, promptSubject } from '#src/core/match';
import type { CategoryEntry } from '#src/core/match';
import { TIER_IDS, type TierId } from '#src/core/tiers';

/**
 * The end-of-day answer sheet for one prompt: every answer of the loaded set grouped by its own tier, deepest
 * first (Works on my machine is its own group, last). Each group shows a few answers chosen deterministically
 * from the puzzle number and question id, so everyone sees the same ones, and keeps the rest behind "+N more".
 */

export const SHEET_TIER_ORDER: readonly TierId[] = ['bitflip', 'heisenbug', 'race', 'leak', 'npe', 'off-by-one', 'womm'];
export const SHEET_SHOWN = 8;

export interface SheetGroup {
  tier: TierId;
  total: number;
  /** The up-to-SHEET_SHOWN picks (always including the player's own answer), alphabetical. */
  shown: CategoryEntry[];
  /** The whole tier, alphabetical: what "+N more" expands to. */
  all: CategoryEntry[];
}

/** FNV-1a, 32 bit: a stable string hash for the seeded pick. */
function fnv(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const byName = (a: CategoryEntry, b: CategoryEntry) => a.name.localeCompare(b.name);

/** Groups with at least one answer, in SHEET_TIER_ORDER. `own` is the player's answer, kept visible in its group. */
export function answerSheet(entries: readonly CategoryEntry[], puzzle: number, questionId: string, own?: string): SheetGroup[] {
  const groups: SheetGroup[] = [];
  for (const tier of SHEET_TIER_ORDER) {
    const all = entries.filter((e) => e.tier === tier).sort(byName);
    if (all.length === 0) continue;
    const ownEntry = all.find((e) => e.name === own);
    const pool = all.filter((e) => e !== ownEntry).sort((a, b) => fnv(`${puzzle}|${questionId}|${a.name}`) - fnv(`${puzzle}|${questionId}|${b.name}`));
    const shown = [...(ownEntry ? [ownEntry] : []), ...pool.slice(0, SHEET_SHOWN - (ownEntry ? 1 : 0))].sort(byName);
    groups.push({ tier, total: all.length, shown, all });
  }
  return groups;
}

/**
 * The tier-column sheet (look `answerSheet: column`): one tab per tier down the left, shallow at the top and the
 * rarest at the bottom, as the stack descends; a search box over it searches every tier at once.
 */
export const SHEET_COLUMN: readonly TierId[] = TIER_IDS;

/** Answers per tier (every tier present, 0 where it has none). */
export function tierCounts(entries: readonly CategoryEntry[]): Map<TierId, number> {
  const m = new Map<TierId, number>(SHEET_COLUMN.map((t) => [t, 0]));
  for (const e of entries) m.set(e.tier, m.get(e.tier)! + 1);
  return m;
}

/** One tier's answers, alphabetical. */
export function tierAnswers(entries: readonly CategoryEntry[], tier: TierId): CategoryEntry[] {
  return entries.filter((e) => e.tier === tier).sort(byName);
}

/**
 * The tab a sheet opens on: the player's own tier when it has other answers (what else counted as a Memory leak?),
 * else the deepest tier that has any. Undefined only for an empty sheet.
 */
export function openingTier(entries: readonly CategoryEntry[], own?: TierId): TierId | undefined {
  const n = tierCounts(entries);
  if (own && n.get(own)! > 0) return own;
  return [...SHEET_COLUMN].reverse().find((t) => n.get(t)! > 0);
}

export interface SheetHit {
  entry: CategoryEntry;
  /** The alias or other spelling that matched, when the name itself didn't ("rbtree" for Red–black tree). */
  via?: string;
}

/**
 * Search across every tier: the query, normalized as answers are, against each entry's name and every key it
 * answers to, so an alias finds its entry. Deepest tier first; within a tier, names that start with the query first.
 */
export function searchSheet(entries: readonly CategoryEntry[], query: string): SheetHit[] {
  const q = normalize(query);
  if (!q) return [];
  const depth = (t: TierId) => SHEET_COLUMN.indexOf(t);
  const hits: (SheetHit & { prefix: boolean })[] = [];
  for (const e of entries) {
    const name = normalize(e.name);
    if (name.includes(q)) {
      hits.push({ entry: e, prefix: name.startsWith(q) });
      continue;
    }
    if (!e.keys.some((k) => k.includes(q))) continue;
    const via = e.forms?.find((f) => normalize(f).includes(q)) ?? e.keys.find((k) => k.includes(q));
    hits.push({ entry: e, via, prefix: false });
  }
  hits.sort((a, b) => depth(b.entry.tier) - depth(a.entry.tier) || Number(b.prefix) - Number(a.prefix) || byName(a.entry, b.entry));
  return hits.map(({ entry, via }) => (via === undefined ? { entry } : { entry, via }));
}

/**
 * The search for what a prompt means in computing: its subject, and a one-word subject ("lock", "bug") is ambiguous,
 * so it asks for the computing sense. (Answers carry their own queries, bank/search/<id>.json.)
 */
export function questionQuery(prompt: string): string {
  const s = promptSubject(prompt);
  return /\s/.test(s) ? s : `${s} (computer science)`;
}

export { promptSubject };

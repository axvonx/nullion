import { normalize } from '../core/match';
import type { TierId } from '../core/tiers';
import { playTier, type BankEntry } from './bank-format';

/**
 * The hint after two misses is the category's Accepts line, whose examples in brackets were written to scope the
 * harvest, not to help a player: 22 of 222 named a Memory leak-or-deeper or Works on my machine answer (owner,
 * 2026-12-06: "Name an emulator" handed out UAE, a Heisenbug). The hint keeps the sentence and its examples, minus
 * any example that is a deeper answer; a bracket left empty goes with its space. Dropped, not swapped for a common
 * answer: an example often illustrates an edge case ("plus cancelled projects (Longhorn, Cairo)"), which a swap
 * would make false. Tiers are read at load, so a re-score never reopens a leak.
 */
export const HINT_TIERS: ReadonlySet<TierId> = new Set(['off-by-one', 'npe']);

/** Every bracket: an item that is no answer of the category ("(any era)", "(One UI)" as an exclusion) is kept. */
const LIST_RE = /\(([^()]*)\)/g;

function tierIndex(entries: readonly BankEntry[]): Map<string, BankEntry> {
  const out = new Map<string, BankEntry>();
  for (const e of entries) for (const n of [e.name, ...e.aliases]) if (!out.has(normalize(n))) out.set(normalize(n), e);
  return out;
}

/** The answers a text names that the hint must not give away (deeper than Null pointer). */
export function deepAnswersNamed(text: string, entries: readonly BankEntry[]): BankEntry[] {
  const byKey = tierIndex(entries);
  const out: BankEntry[] = [];
  for (const m of text.matchAll(LIST_RE)) {
    for (const item of m[1]!.split(',')) {
      const e = byKey.get(normalize(item));
      if (e && !HINT_TIERS.has(playTier(e))) out.push(e);
    }
  }
  return out;
}

/** The Accepts line without its deeper examples (see above). */
export function safeHint(accepts: string, entries: readonly BankEntry[]): string {
  const byKey = tierIndex(entries);
  return accepts.replace(/ ?\(([^()]*)\)/g, (all, list: string) => {
    const items = list.split(',').map((x) => x.trim()).filter((item) => {
      const e = byKey.get(normalize(item));
      return !e || HINT_TIERS.has(playTier(e));
    });
    if (items.length === list.split(',').length) return all;
    return items.length ? `${all.startsWith(' ') ? ' ' : ''}(${items.join(', ')})` : '';
  });
}

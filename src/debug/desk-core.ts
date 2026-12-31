import type { AnswerSet, AnswerSetSource, Question } from '#src/core/answers';
import { enforce } from '#src/core/enforce';
import { CategoryIndex, isNonCanonical, normalize } from '#src/core/match';
import { TIERS, type TierId } from '#src/core/tiers';
import { BANK_INDEX, bankAcceptsFor, loadBankCategory } from '#src/data/bank';
import type { Status } from '#src/data/bank-format';

/**
 * Debug build only: the prompt desk's logic, DOM-free (the view is desk.ts). A guess is judged by the game's own
 * answer set, the one play uses, so the desk can't drift from the game. A rejected guess is then looked up in
 * this prompt's Inbox and in every other category of the bank (drafts and retired ones too), so a miss says
 * whether it is unplayed (Inbox), elsewhere (another category's answer), or nowhere. Owner, 2026-12-07.
 */

export interface InboxHit {
  name: string;
  suggested?: TierId;
}

export interface Elsewhere {
  id: string;
  prompt: string;
  status: Status;
  /** The answer's tier there, or 'inbox' when it is only in that category's Inbox. */
  where: TierId | 'inbox';
  name: string;
}

export type Verdict =
  | { kind: 'accepted'; name: string; tier: TierId; frames: number; corrected: boolean; confirm: boolean }
  | { kind: 'rejected'; inbox: InboxHit[]; elsewhere: Elsewhere[] };

interface Lookup {
  id: string;
  prompt: string;
  status: Status;
  tiers: CategoryIndex;
  /** Normalized name or alias -> the Inbox lines that carry it. */
  inbox: Map<string, InboxHit[]>;
}

/** Only exact hits count elsewhere (a name, an alias or one of its phrasings): a typo across 300 prompts is noise. */
function exactIn(l: Lookup, guess: string): { where: TierId | 'inbox'; name: string }[] {
  const r = l.tiers.check(guess);
  if (r.kind === 'accepted' && !r.corrected) return [{ where: r.entry.tier, name: r.entry.name }];
  return (l.inbox.get(normalize(guess)) ?? []).map((h) => ({ where: 'inbox' as const, name: h.name }));
}

export class Desk {
  private readonly sets = new Map<string, Promise<AnswerSet>>();
  private lookups: Promise<readonly Lookup[]> | undefined;

  constructor(private readonly source: AnswerSetSource) {}

  /** Every prompt the desk can ask: the source's pool, the same one Endless draws from. */
  get pool(): readonly Question[] {
    return this.source.pool;
  }

  /** One prompt drawn evenly from the pool. `rand` is in [0, 1). */
  random(rand: () => number = Math.random): Question {
    const q = this.pool[Math.floor(rand() * this.pool.length)];
    enforce(q, 'desk: empty question pool');
    return q;
  }

  /** Prompts whose text or id contains every word of the query (case-insensitive), in pool order. */
  search(query: string, max = 12): Question[] {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return this.pool.filter((q) => words.every((w) => `${q.prompt} ${q.id}`.toLowerCase().includes(w))).slice(0, max);
  }

  /** The prompt's scope (its bank file's `>` line), once its category is loaded; undefined when it has none. */
  async scope(q: Question): Promise<string | undefined> {
    await this.set(q);
    return bankAcceptsFor(q.id);
  }

  async judge(q: Question, guess: string): Promise<Verdict> {
    enforce(normalize(guess), 'desk: judge an empty guess');
    const set = await this.set(q);
    const r = set.check(q.id, guess);
    if (r.kind === 'accepted') {
      return { kind: 'accepted', name: r.entry.name, tier: r.entry.tier, frames: TIERS[r.entry.tier].frames, corrected: r.corrected, confirm: isNonCanonical(guess, r) };
    }
    const all = await this.allLookups();
    const own = all.find((l) => l.id === q.id);
    enforce(own, `desk: ${q.id} is not in bank/index.md`);
    const inbox = own.inbox.get(normalize(guess)) ?? [];
    const elsewhere = all.filter((l) => l.id !== q.id).flatMap((l) => exactIn(l, guess).map((h) => ({ id: l.id, prompt: l.prompt, status: l.status, ...h })));
    return { kind: 'rejected', inbox, elsewhere };
  }

  private set(q: Question): Promise<AnswerSet> {
    let s = this.sets.get(q.id);
    if (!s) {
      s = this.source.load([q]);
      this.sets.set(q.id, s);
    }
    return s;
  }

  /** Every category in the bank, loaded once on the first rejected guess. */
  private allLookups(): Promise<readonly Lookup[]> {
    this.lookups ??= Promise.all(
      BANK_INDEX.map(async (row) => {
        const c = await loadBankCategory(row.id);
        // Drafts are unvalidated: a name may normalize to nothing ("$" in vim-command) or to another line's key
        // (":w" and "w"). The first line keeps a shared key and empty ones are skipped. Approved categories never
        // have either (the game's own index throws on both), so for them this stays strict.
        const claimed = new Set<string>();
        const keysOf = (names: readonly string[]) => {
          const keys = [...new Set(names.map(normalize))];
          if (c.status === 'approved') return keys;
          const free = keys.filter((k) => k && !claimed.has(k));
          for (const k of free) claimed.add(k);
          return free;
        };
        const tiers = new CategoryIndex(
          c.entries
            .map((e) => ({ name: e.name, tier: e.tier, keys: keysOf([e.name, ...e.aliases]), forms: [e.name, ...e.aliases] }))
            .filter((e) => e.keys.length > 0),
          c.prompt,
          c.strip,
          [],
          c.lead,
          c.people,
        );
        const inbox = new Map<string, InboxHit[]>();
        for (const e of c.inbox) {
          for (const k of keysOf([e.name, ...e.aliases])) {
            inbox.set(k, [...(inbox.get(k) ?? []), { name: e.name, ...(e.suggested ? { suggested: e.suggested } : {}) }]);
          }
        }
        return { id: c.id, prompt: c.prompt, status: c.status, tiers, inbox };
      }),
    );
    return this.lookups;
  }
}

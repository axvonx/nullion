import type { TierId } from './tiers';
import type { Topic } from './topics';
import { enforce } from './enforce';
import { CategoryIndex, normalize, type CategoryEntry, type CheckResult } from './match';

/**
 * A term is stored once; each tag it belongs to carries that term's tier *for that category* (e.g. "heisenbug" is a
 * Works-on-my-machine answer to "Name a type of bug").
 */
export interface Term {
  name: string;
  aliases?: string[];
  tags: Partial<Record<string, TierId>>;
  note?: string;
}

export interface Question {
  id: string;
  /** The category tag this question queries. */
  tag: string;
  /** Rendered as code: name_a(type_of_lock). */
  call: string;
  prompt: string;
  /** Plain-English scope line from the bank file (`> Accepts:`), shown gently after repeated rejections. */
  accepts?: string;
  /** Extra nouns a guess may drop off the end (the bank file's `strip:` line); see CategoryIndex. */
  strip?: readonly string[];
  /** Words a guess may drop off the front (the bank file's `lead:` line); see CategoryIndex. */
  lead?: readonly string[];
  /** The answers are people's names (the bank file's `names: people` line); see CategoryIndex. */
  people?: boolean;
  /** Known names never corrected into this category's answers (bank/near/<id>.json); see CategoryIndex. */
  refuse?: readonly string[];
  /** What pooled runs (Endless) draw by (src/core/topics.ts). */
  topic?: Topic;
  /** Entry level 1-5 (bank/entry.md); pooled runs draw by it. */
  entry?: number;
}

/**
 * An answer set is one swappable source of truth (hand sample, Wikidata-derived, LLM-generated, union…).
 * The debug menu switches between registered sets so they can be compared in play.
 */
export interface AnswerSet {
  id: string;
  label: string;
  questions: readonly Question[];
  check(questionId: string, guess: string): CheckResult;
  entries(questionId: string): readonly CategoryEntry[];
  /** Whether a question's answers are here. Those of a whole set always are; a growing set's once prepared. */
  has(questionId: string): boolean;
  /** Have these questions' answers here. `onPart` is told the share done. Rejects when some could not be fetched; asking again tries again. */
  prepare(questionIds: readonly string[], onPart?: (share: number) => void): Promise<void>;
}

/**
 * Where an answer set comes from. Categories load lazily, so a source builds a set for just the questions a
 * game will ask (the day's 7, or the whole pool for Endless).
 */
export interface AnswerSetSource {
  id: string;
  label: string;
  /** Every question this source can ask (Endless draws from all of them). */
  pool: readonly Question[];
  /** The questions a given puzzle asks. */
  daily(puzzle: number): readonly Question[];
  load(questions: readonly Question[]): Promise<AnswerSet>;
  /** The whole pool as a growing set: nothing is fetched until it is asked for. */
  open(): AnswerSet;
}

/** One question's answers, ready to judge guesses. `entries`: the terms under its tag. */
function indexOf(q: Question, entries: readonly CategoryEntry[] | undefined): CategoryIndex {
  enforce(entries && entries.length > 0, `question ${q.id} queries tag ${q.tag} with no terms`);
  const bitflips = entries.filter((e) => e.tier === 'bitflip');
  enforce(bitflips.length === 1, `question ${q.id} must have exactly one Bit Flip answer, has ${bitflips.length}`);
  return new CategoryIndex(entries, q.prompt, q.strip, q.refuse, q.lead, q.people);
}

function entriesByTag(terms: readonly Term[]): Map<string, CategoryEntry[]> {
  const byTag = new Map<string, CategoryEntry[]>();
  for (const t of terms) {
    for (const [tag, tier] of Object.entries(t.tags)) {
      enforce(tier, `term ${t.name} has empty tier for ${tag}`);
      const keys = [...new Set([t.name, ...(t.aliases ?? [])].map(normalize))];
      const list = byTag.get(tag) ?? [];
      list.push({ name: t.name, tier, keys, forms: [t.name, ...(t.aliases ?? [])], ...(t.note ? { note: t.note } : {}) });
      byTag.set(tag, list);
    }
  }
  return byTag;
}

export function buildAnswerSet(id: string, label: string, terms: readonly Term[], questions: readonly Question[]): AnswerSet {
  const byTag = entriesByTag(terms);
  const indexes = new Map(questions.map((q) => [q.id, indexOf(q, byTag.get(q.tag))]));
  return answerSet(id, label, questions, indexes, async (qid) => enforce(false, `unknown question ${qid}`));
}

/** What a growing set fetches for one question: its answers, and the question with what its category's file adds (`strip`, `lead`, `refuse`). */
export interface Fetched {
  terms: readonly Term[];
  question: Question;
}

/** A set whose questions are all known and whose answers come one question at a time, when a game is about to ask it. */
export function growingAnswerSet(id: string, label: string, questions: readonly Question[], fetch: (q: Question) => Promise<Fetched>): AnswerSet {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const indexes = new Map<string, CategoryIndex>();
  return answerSet(id, label, questions, indexes, async (qid) => {
    const q = byId.get(qid);
    enforce(q, `unknown question ${qid}`);
    const { terms, question } = await fetch(q);
    indexes.set(qid, indexOf(question, entriesByTag(terms).get(q.tag)));
  });
}

function answerSet(id: string, label: string, questions: readonly Question[], indexes: ReadonlyMap<string, CategoryIndex>, fetch: (qid: string) => Promise<void>): AnswerSet {
  const idx = (qid: string) => {
    const i = indexes.get(qid);
    enforce(i, `no answers here for question ${qid} (unknown, or not prepared)`);
    return i;
  };
  const coming = new Map<string, Promise<void>>();
  const come = (qid: string) => {
    let p = coming.get(qid);
    if (!p) coming.set(qid, (p = fetch(qid).finally(() => coming.delete(qid))));
    return p;
  };
  return {
    id,
    label,
    questions,
    check: (qid, guess) => idx(qid).check(guess),
    entries: (qid) => idx(qid).entries,
    has: (qid) => indexes.has(qid),
    async prepare(ids, onPart) {
      const missing = [...new Set(ids)].filter((x) => !indexes.has(x));
      let n = 0;
      await Promise.all(missing.map((x) => come(x).then(() => onPart?.(++n / missing.length))));
      onPart?.(1);
    },
  };
}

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
}

export function buildAnswerSet(id: string, label: string, terms: readonly Term[], questions: readonly Question[]): AnswerSet {
  const steps = answerSetSteps(id, label, terms, questions);
  for (;;) {
    const s = steps.next();
    if (s.done) return s.value;
  }
}

/** `buildAnswerSet` in short steps, each giving the share done: Endless's whole pool takes over a second, and a page that shows it loading has to go on drawing. */
export function* answerSetSteps(id: string, label: string, terms: readonly Term[], questions: readonly Question[]): Generator<number, AnswerSet> {
  const byTag = new Map<string, CategoryEntry[]>();
  let n = 0;
  for (const t of terms) {
    if (++n % 200 === 0) yield (0.4 * n) / terms.length;
    for (const [tag, tier] of Object.entries(t.tags)) {
      enforce(tier, `term ${t.name} has empty tier for ${tag}`);
      const keys = [...new Set([t.name, ...(t.aliases ?? [])].map(normalize))];
      const list = byTag.get(tag) ?? [];
      list.push({ name: t.name, tier, keys, forms: [t.name, ...(t.aliases ?? [])], ...(t.note ? { note: t.note } : {}) });
      byTag.set(tag, list);
    }
  }

  const indexes = new Map<string, CategoryIndex>();
  for (const q of questions) {
    const entries = byTag.get(q.tag);
    enforce(entries && entries.length > 0, `question ${q.id} queries tag ${q.tag} with no terms`);
    const bitflips = entries.filter((e) => e.tier === 'bitflip');
    enforce(bitflips.length === 1, `question ${q.id} must have exactly one Bit Flip answer, has ${bitflips.length}`);
    indexes.set(q.id, new CategoryIndex(entries, q.prompt, q.strip, q.refuse, q.lead));
    yield 0.4 + (0.6 * indexes.size) / questions.length;
  }

  const idx = (qid: string) => {
    const i = indexes.get(qid);
    enforce(i, `unknown question ${qid}`);
    return i;
  };

  return {
    id,
    label,
    questions,
    check: (qid, guess) => idx(qid).check(guess),
    entries: (qid) => idx(qid).entries,
  };
}

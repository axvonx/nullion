import { describe, expect, it } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { BANK_INDEX, BANK_QUESTIONS, categoryTerms, loadBankCategory, loadBankTerms } from './bank';

/**
 * The head of every category: the ~30 answers ordinary players type first (scripts/bank/obvious/<id>.json).
 * Mining and precision checks all look at the deep end; this is the check that the obvious end is complete.
 * A missing "list" for "Name a data structure" rejects far more players than any missing deep cut.
 * Edit the JSON files to curate; every listed name (and alias) must be accepted by the real matcher.
 */
const OBVIOUS = import.meta.glob('../../scripts/bank/obvious/*.json', { eager: true, import: 'default' }) as Record<
  string,
  { name: string; aliases?: string[] }[]
>;

describe('obvious answers are all accepted', () => {
  const approved = new Set(BANK_QUESTIONS.map((q) => q.id));

  it('every approved category has an obvious-answer list, and every list names an approved category', () => {
    const listed = new Set(Object.keys(OBVIOUS).map((p) => /([^/]+)\.json$/.exec(p)![1]!));
    expect([...approved].filter((id) => !listed.has(id)), 'approved categories without scripts/bank/obvious/<id>.json').toEqual([]);
    expect([...listed].filter((id) => !approved.has(id)), 'obvious lists for categories that are not approved').toEqual([]);
  });

  for (const [path, answers] of Object.entries(OBVIOUS)) {
    const id = /([^/]+)\.json$/.exec(path)![1]!;
    it(`${id}: every obvious answer is accepted`, async () => {
      const qs = BANK_QUESTIONS.filter((q) => q.id === id);
      const set = buildAnswerSet('bank', 'Bank', await loadBankTerms([id]), qs);
      const misses = answers.flatMap((a) => [a.name, ...(a.aliases ?? [])]).filter((g) => set.check(id, g).kind !== 'accepted');
      expect(misses, `${id}: obvious answers the bank rejects`).toEqual([]);
    });
  }
});

/**
 * A draft's list, checked by the same matcher, only when asked: the pipeline's obvious-coverage gate
 * (scripts/bank/pipeline.py, apply_obvious) runs `NULLION_OBVIOUS_DRAFTS=<id> vitest run src/data/obvious.test.ts`.
 * The gate used to pass a group when ANY of its names matched, by Python keys; approval then failed on aliases the
 * real matcher rejects (2026-11-30: five lists). Drafts are not in `npm test`: they are work in progress.
 */
const OBVIOUS_DRAFT = import.meta.glob('../../scripts/bank/obvious-draft/*.json', { eager: true, import: 'default' }) as Record<
  string,
  { name: string; aliases?: string[] }[]
>;
const ASKED = (process.env.NULLION_OBVIOUS_DRAFTS ?? '').split(',').filter(Boolean);

describe.runIf(ASKED.length > 0)('draft obvious answers (pipeline gate)', () => {
  for (const id of ASKED) {
    it(`${id} (draft): every obvious answer is accepted`, async () => {
      // The pipeline's order (obvious_path): the approved list, else the draft. Both is a leftover: say so.
      const approved = OBVIOUS[`../../scripts/bank/obvious/${id}.json`];
      const draft = OBVIOUS_DRAFT[`../../scripts/bank/obvious-draft/${id}.json`];
      expect(approved && draft, `${id} has both obvious/ and obvious-draft/ lists: delete the stale draft`).toBeFalsy();
      const answers = approved ?? draft;
      expect(answers, `no obvious list for ${id}`).toBeDefined();
      const row = BANK_INDEX.find((r) => r.id === id);
      expect(row, `${id} is not in bank/index.md`).toBeDefined();
      const q = { id, tag: id, call: `name_a(${id.replaceAll('-', '_')})`, prompt: row!.prompt };
      const set = buildAnswerSet('bank', 'Bank', categoryTerms(await loadBankCategory(id)), [q]);
      const misses = answers!.flatMap((a) => [a.name, ...(a.aliases ?? [])]).filter((g) => set.check(id, g).kind !== 'accepted');
      // The pipeline reads this test's verdict by its title from vitest's JSON report, and the reject list from this
      // marker (URL-encoded: no name can break it).
      expect(misses, `OBVIOUS-REJECTED ${encodeURIComponent(JSON.stringify(misses))} END`).toEqual([]);
    });
  }
});

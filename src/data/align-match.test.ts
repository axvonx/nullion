import { readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { BANK_QUESTIONS, loadBankTerms, withBankStrip } from './bank';

/**
 * The game's own matcher for scripts/bank/align.py (docs/category-card.md): ALIGN_MATCH=<in.json> ALIGN_OUT=<out.json>
 * reads {category id: [guess, ...]} and writes {category id: {guess: result}}, where result is "accepted:<name>",
 * "corrected:<name>" (a typo correction, waits for Enter in play) or "rejected". Every id must be an approved
 * category. Without ALIGN_MATCH only the result shape is checked, on two real answers.
 */
type Results = Record<string, Record<string, string>>;

async function run(input: Record<string, string[]>): Promise<Results> {
  const ids = Object.keys(input);
  const qs = BANK_QUESTIONS.filter((q) => ids.includes(q.id));
  const missing = ids.filter((id) => !qs.some((q) => q.id === id));
  expect(missing, 'align-match: not approved categories').toEqual([]);
  const terms = await loadBankTerms(ids);
  const set = buildAnswerSet('bank', 'bank', terms, withBankStrip(qs));
  // Prototype-less objects: on a plain {} an answer named "__proto__" (a JavaScript one) set the prototype instead of a
  // key and vanished from the output (hybrids.py, 2026-12-14).
  const out: Results = Object.create(null) as Results;
  for (const id of ids) {
    const row: Record<string, string> = (out[id] = Object.create(null) as Record<string, string>);
    for (const g of input[id]!) {
      const v = set.check(id, g);
      row[g] = v.kind === 'accepted' ? `${v.corrected ? 'corrected' : 'accepted'}:${v.entry.name}` : 'rejected';
    }
  }
  return out;
}

describe('align matcher entry point', () => {
  it.runIf(!!process.env.ALIGN_MATCH)('matches the guesses in ALIGN_MATCH', async () => {
    const out = process.env.ALIGN_OUT;
    expect(out, 'ALIGN_OUT must name the output file').toBeTruthy();
    const input = JSON.parse(readFileSync(process.env.ALIGN_MATCH!, 'utf8')) as Record<string, string[]>;
    writeFileSync(out!, JSON.stringify(await run(input), null, 1) + '\n');
  }, 600_000); // a script's batch (hybrids.py: every sibling answer of every pair) outruns vitest's 5 s default

  it('reports accepted, corrected and rejected guesses', async () => {
    const id = 'web-attack';
    const r = (await run({ [id]: ['SQL injection', 'SQL injectoin', 'Phishing'] }))[id]!;
    expect(r['SQL injection']).toMatch(/^accepted:/);
    expect(r['SQL injectoin']).toMatch(/^corrected:/);
    expect(r['Phishing']).toBe('rejected');
  });

  it('keeps a guess named like an Object prototype key (a JavaScript answer, __proto__)', async () => {
    const r = (await run({ 'web-attack': ['__proto__', 'constructor'] }))['web-attack']!;
    expect(Object.keys(r).sort()).toEqual(['__proto__', 'constructor']);
  });
});

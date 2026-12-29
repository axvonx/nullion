import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { BANK_QUESTIONS, loadBankTerms, withBankStrip } from './bank';

/**
 * Every answer a category's own rule gives as an example (`## Examples` in scripts/bank/scopes/<id>.md) is accepted as
 * typed, without a correction. The rules and the bank are written apart, and nothing compared them: 109 examples were
 * rejected on 2026-12-27, "foreach" and "float" among them, and "Tesla V100" was corrected to the P100. When this
 * fails, either the bank misses the answer (add it) or the example is not one by the rule (correct the rule).
 */
const TIER = /^- (?:off-by-one|womm|npe|leak|race|heisenbug|bitflip): (.+)$/;

function examples(scope: string): string[] {
  const body = /^## Examples\n([\s\S]*?)(?=^## |$(?![\s\S]))/m.exec(scope)?.[1] ?? '';
  return body.split('\n').flatMap((l) => TIER.exec(l)?.[1]?.split(/[,;](?![^(]*\))/) ?? [])
    .map((x) => x.trim().replace(/\.$/, '')).filter((x) => x.length > 0);
}

it("accepts every example of every category's rule, as typed", async () => {
  const lists = BANK_QUESTIONS.flatMap((q) => {
    const file = `scripts/bank/scopes/${q.id}.md`;
    return existsSync(file) ? [{ id: q.id, names: examples(readFileSync(file, 'utf8')) }] : []; // older categories have no rule file
  });
  expect(lists.reduce((n, l) => n + l.names.length, 0)).toBeGreaterThan(7000); // the parser still reads them
  const ids = lists.map((l) => l.id);
  const set = buildAnswerSet('bank', 'bank', await loadBankTerms(ids), withBankStrip(BANK_QUESTIONS.filter((q) => ids.includes(q.id))));
  const wrong = lists.flatMap(({ id, names }) => names.flatMap((g) => {
    const v = set.check(id, g);
    if (v.kind === 'accepted' && !v.corrected) return [];
    return [`${id}: "${g}" is ${v.kind === 'accepted' ? `corrected to "${v.entry.name}"` : 'rejected'}`];
  }));
  expect(wrong.join('\n')).toBe('');
}, 60_000);

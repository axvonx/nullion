import { readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildAnswerSet } from '../core/answers';
import { BANK_QUESTIONS, loadBankTerms } from './bank';

/**
 * The prompt vet's matcher (scripts/bank/vet.py): scores simulated players' guesses with the game's own matcher, so
 * "would this guess score?" means exactly what it means in play. Opt-in, read-only, not part of `npm test`:
 * `NULLION_VET_GUESSES=<in.json> NULLION_VET_OUT=<out.json> vitest run src/data/vet-match.test.ts`.
 * In: {"<category id>": ["guess", ...]}. Out: {"<id>": {"<guess>": "<tier id>" | null}}.
 */
const IN = process.env.NULLION_VET_GUESSES;
const OUT = process.env.NULLION_VET_OUT;

describe.runIf(Boolean(IN))('prompt vet: score guesses with the game matcher', () => {
  it('scores every guess of every asked category', async () => {
    expect(OUT, 'NULLION_VET_OUT must name the output file').toBeTruthy();
    const asked = JSON.parse(readFileSync(IN!, 'utf8')) as Record<string, string[]>;
    const ids = Object.keys(asked);
    const qs = BANK_QUESTIONS.filter((q) => ids.includes(q.id));
    const missing = ids.filter((id) => !qs.some((q) => q.id === id));
    expect(missing, 'asked categories that are not approved').toEqual([]);
    const set = buildAnswerSet('bank', 'Bank', await loadBankTerms(ids), qs);
    const out: Record<string, Record<string, string | null>> = {};
    for (const id of ids) {
      out[id] = {};
      for (const g of asked[id]!) {
        const r = set.check(id, g);
        out[id][g] = r.kind === 'accepted' ? r.entry.tier : null;
      }
    }
    writeFileSync(OUT!, JSON.stringify(out, null, 1) + '\n');
  });
});

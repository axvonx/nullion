import { readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { BANK_INDEX, categoryTerms, loadBankCategory } from './bank';

/**
 * The prompt vet's matcher (scripts/bank/vet.py): scores simulated players' guesses with the game's own matcher, so
 * "would this guess score?" means exactly what it means in play. Opt-in, read-only, not part of `npm test`:
 * `NULLION_VET_GUESSES=<in.json> NULLION_VET_OUT=<out.json> vitest run src/data/vet-match.test.ts`.
 * In: {"<category id>": ["guess", ...]}, approved or draft (a draft is vetted before approval). Out: {"<id>": {"<guess>":
 * "<tier id>" | null}}.
 */
const IN = process.env.NULLION_VET_GUESSES;
const OUT = process.env.NULLION_VET_OUT;

describe.runIf(Boolean(IN))('prompt vet: score guesses with the game matcher', () => {
  it('scores every guess of every asked category', async () => {
    expect(OUT, 'NULLION_VET_OUT must name the output file').toBeTruthy();
    const asked = JSON.parse(readFileSync(IN!, 'utf8')) as Record<string, string[]>;
    const out: Record<string, Record<string, string | null>> = {};
    for (const id of Object.keys(asked)) {
      const row = BANK_INDEX.find((r) => r.id === id);
      expect(row, `${id} is not in bank/index.md`).toBeDefined();
      const q = { id, tag: id, call: `name_a(${id.replaceAll('-', '_')})`, prompt: row!.prompt };
      const set = buildAnswerSet('bank', 'Bank', categoryTerms(await loadBankCategory(id)), [q]);
      out[id] = {};
      for (const g of asked[id]!) {
        const r = set.check(id, g);
        out[id][g] = r.kind === 'accepted' ? r.entry.tier : null;
      }
    }
    writeFileSync(OUT!, JSON.stringify(out, null, 1) + '\n');
  });
});

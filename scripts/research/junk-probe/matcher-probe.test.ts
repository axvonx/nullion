/**
 * Opt-in research probe (like NULLION_OBVIOUS_DRAFTS in src/data/obvious.test.ts): how often a first name or a random
 * dictionary word lands on a real answer through the game's own matcher, in every approved category. This is the
 * James method (docs/research/live-answer-judging.md). Skipped unless JUNK_PROBE=1:
 *   JUNK_PROBE=1 npx vitest run scripts/research/junk-probe/matcher-probe.test.ts
 * Prints a summary; writes the full hit list to $JUNK_PROBE_OUT when set.
 */
import { test } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { buildAnswerSet } from '../../../src/core/answers';
import { BANK_QUESTIONS, loadBankTerms } from '../../../src/data/bank';

const KRILLION = ['james', 'earl', 'marl', 'merle', 'sonos', 'bonos', 'ronos', 'baris', 'malas', 'cares', 'balls', 'bates', 'alams'];

/** A small seeded generator, so the dictionary sample is the same every run. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

test.skipIf(!process.env.JUNK_PROBE)('junk probe: names and words through the matcher', async () => {
  const names = [...new Set([...readFileSync('/usr/share/dict/propernames', 'utf8').split('\n'), ...KRILLION]
    .map((s) => s.trim().toLowerCase()).filter(Boolean))];
  const rnd = seeded(20261205);
  const all = readFileSync('/usr/share/dict/words', 'utf8').split('\n').map((s) => s.trim())
    .filter((w) => /^[a-z]{4,9}$/.test(w));
  const words = Array.from({ length: 2000 }, () => all[Math.floor(rnd() * all.length)]);
  const ids = BANK_QUESTIONS.map((q) => q.id);
  const set = buildAnswerSet('bank', 'Answer bank', await loadBankTerms(ids), BANK_QUESTIONS);
  const hits: { id: string; kind: string; guess: string; as: string; tier: string; corrected: boolean }[] = [];
  for (const id of ids) for (const [kind, list] of [['names', names], ['words', words]] as const) for (const g of list) {
    const r = set.check(id, g);
    if (r.kind === 'accepted') hits.push({ id, kind, guess: g, as: r.entry.name, tier: r.entry.tier, corrected: r.corrected });
  }
  const deep = new Set(['race', 'heisenbug', 'bitflip', 'womm']);
  for (const kind of ['names', 'words']) {
    const c = hits.filter((h) => h.kind === kind && h.corrected);
    console.log(`${kind}: ${new Set(c.map((h) => h.guess)).size} distinct guesses land by typo correction, ` +
      `${c.length} hits, ${c.filter((h) => deep.has(h.tier)).length} at Race condition or deeper, ` +
      `${c.filter((h) => h.tier === 'bitflip').length} Bit Flips (${ids.length} categories)`);
  }
  if (process.env.JUNK_PROBE_OUT) writeFileSync(process.env.JUNK_PROBE_OUT, JSON.stringify(hits, null, 1));
}, 600_000);

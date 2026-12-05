# Junk probe

A benchmark for the deterministic junk barrier that would sit in front of a live answer judge
(`docs/research/live-answer-judging.md`). Research only: nothing here ships, and the barrier the game would ship goes
in `src/core` once it's built. There's no traffic yet, so junk is synthetic: one generator per known strategy
(krillion's floods and the ones a judge invites). Real answers are the must-pass sets.

- `bench.py`: the string checks and the session ideas, scored against the must-pass sets (held-out bank names,
  real misses triaged into an Inbox, `data/probe-real.json`) and every junk strategy. About 2 minutes; needs
  `~/nullion-corpora`. Writes a Markdown report:
  `python3 -I scripts/research/junk-probe/bench.py --out design/junk-probe/<date>.md`
- `matcher-probe.test.ts`: the James method against the game's own matcher, for first names and dictionary words
  in every approved category. Opt-in, and skipped in `npm test`:
  `JUNK_PROBE=1 npx vitest run scripts/research/junk-probe/matcher-probe.test.ts --silent=false`
- `data/probe-real.json`: real answers found missing from the bank on 2026-12-05 (must pass).
  `data/probe-invented.json`: hand-written invented names (junk).

Reading the numbers: a flagged guess goes to the nightly batch, not the live model, so for real answers every
percentage is a delay, not a rejection. Two checks are circular by construction: the first-name generator and the
given-name check share `/usr/share/dict/propernames`, and the puffery generator and check share one word list. Their
catch rates say the code works, not that attackers are caught; name-like non-words ("baris") get past them.

When a check is added or changed, rerun both and keep the report for the date beside the older ones.

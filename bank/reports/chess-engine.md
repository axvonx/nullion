# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: chess.

## chess-engine

3 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Chesmac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chess (Dietrich Prinz) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video Chess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 1k zx chess, alphazero, belle, chaos, chess 4.x, chess genius, chess tiger, chessmaster, colossus chess, crafty, critter, cuckoochess, deep blue, delfi, fritz, fruit, glaurung, gnu chess, hiarcs, hitech, houdini, ikarus, ippolit, jonny, junior, kaissa, knightcap, komodo, kotok-mccarthy, leela chess zero, los alamos chess, mac hack, mchess pro, microchess, mittens, naum, rebel, rybka, sargon, scorpio, shredder, sjeng, sloppy, smarthink, socrates, spike, stockfish, strelka, toga ii, turochamp, zappa

## chess-engine
_Name a chess engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 1 |
| aliases | done | 8 |
| recall | failed | 66 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:11 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 5/8 well-known probe answers playable (62%, bar 80% for claude-sonnet-5-5); all depths 30/63 (48%); 33 Inbox-only, 0 added to the Inbox; misses: Ethereal, Berserk, Komodo Dragon, Senpai, Igel, Koivisto, Texel, Arasan, Viridithas, Maia, Fat Fritz, Allie ... (design/reca**

Needs a human look:
- scripts/bank/plans/chess-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 5, pass B kept 5 of 299 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | FAIL | head 5/8 well-known probe answers playable (62%, bar 80% for claude-sonnet-5-5); all depths 30/63 (48%); 33 Inbox-only, 0 added to the Inbox; misses: Ethereal, Berserk, Komodo Dragon, Senpai, Igel, Koivisto, Texel, Arasan, Viridithas, Maia, Fat Fritz, Allie ... (design/recall/chess-engine-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 56 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | common-password: 18/56 (32%) already score there, e.g. komodo, fritz, houdini, fruit, junior (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 14 | 14 |
| Race condition | 20 | 20 |
| Heisenbug | 6 | 6 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 33 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/chess-engine.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## chess-engine
_Name a chess engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 1 |
| aliases | done | 8 |
| recall | failed | 10 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

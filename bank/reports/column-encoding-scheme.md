# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: encoding.

## column-encoding-scheme

15 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| run-length encoding | 4 | 165 | 113 | 1.00 | off-by-one | counts | off-by-one | — |
| dictionary encoding | 0 | 14 | 28 | 0.80 | npe | counts | off-by-one | — |
| delta encoding | 0 | 56 | 24 | 0.80 | npe | counts | off-by-one | — |
| ALP ⚠ counts said npe | 1 | 3 | 12 | 0.72 | race | judge (override) | race | — |
| bit packing | 3 | 1 | 9 | 0.59 | off-by-one | judge | off-by-one | — |
| Gorilla | 0 | 0 | 3 | 0.17 | womm | pin | npe | — |
| Pco | 0 | 0 | 3 | 0.17 | race | judge | race | — |
| FPC | 0 | 0 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| FSST | 0 | 0 | 1 | 0.09 | womm | pin | leak | — |
| Patas | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| patched frame of reference ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| double delta encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| T64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FFOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pseudodecimal encoding | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ALP (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## Pipeline report

Generated 2026-11-29 07:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 13/48 real probe answers playable (27%); 0 Inbox-only, 35 added to the Inbox; misses: Delta-of-delta encoding, Front coding, Variable-byte encoding, Byte stream split, Delta-length byte array, RLE/bit-packing hybrid, Simple-8b, Elias-Fano, Bitshuffle, Chimp, ORC RLE v2, ORC**

Needs a human look:
- scripts/bank/plans/column-encoding-scheme.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (pseudodecimal encoding; Gorilla, FSST): the owner vets them
- scripts/bank/obvious-draft/column-encoding-scheme.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 17 of 1500 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | FAIL | 13/48 real probe answers playable (27%); 0 Inbox-only, 35 added to the Inbox; misses: Delta-of-delta encoding, Front coding, Variable-byte encoding, Byte stream split, Delta-length byte array, RLE/bit-packing hybrid, Simple-8b, Elias-Fano, Bitshuffle, Chimp, ORC RLE v2, ORC RLE v1 ... (design/recall/column-encoding-scheme-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 16 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 2 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 2 | 2 |
| Race condition | 3 | 3 |
| Heisenbug | 3 | 3 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 35.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## column-encoding-scheme
_Name a column encoding scheme_

Works on my machine:
- [ ] FSST
- [ ] Gorilla
- [ ] ALP
- [ ] patched frame of reference
- [ ] delta encoding
- [ ] run-length encoding
- [ ] other: 

Bit Flip:
- [ ] Patas
- [ ] FPC
- [ ] T64
- [ ] pseudodecimal encoding
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 12 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 9 |
| obvious | done | 13 |
| recall | failed | 135 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

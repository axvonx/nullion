# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: processor, microprocessor, CPU, chip.

## microprocessor

49 candidates; 26 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| POWER9 ⚠ counts said off-by-one | 26 | 16 | 14 | 1.00 | leak | judge (override) | leak | — |
| Zen | 8 | 8 | 19 | 0.93 | off-by-one | counts | off-by-one | — |
| Nios II ⚠ counts said off-by-one | 6 | 13 | 6 | 0.89 | leak | judge (override) | leak | — |
| MicroBlaze | 3 | 15 | 8 | 0.87 | womm | pin | leak | — |
| PACE ⚠ counts said npe | 2 | 6 | 77 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| Xtensa | 4 | 5 | 9 | 0.78 | womm | pin | leak | — |
| Clipper | 0 | 11 | 1 | 0.48 | leak | counts | leak | — |
| 68000 | 0 | 10 | 1 | 0.47 | leak | counts | npe | — |
| 8086 | 2 | 7 | 0 | 0.43 | off-by-one | judge | off-by-one | — |
| i860 | 0 | 9 | 0 | 0.35 | race | judge | race | — |
| 6502 | 1 | 2 | 1 | 0.34 | off-by-one | judge | off-by-one | — |
| 80386 | 1 | 2 | 1 | 0.34 | npe | judge | npe | — |
| Z80 | 0 | 8 | 0 | 0.33 | npe | judge | npe | — |
| 6800 | 0 | 3 | 1 | 0.31 | leak | judge | leak | — |
| 8085 | 0 | 6 | 0 | 0.29 | npe | judge | npe | — |
| ARM7 | 0 | 4 | 0 | 0.24 | npe | judge | npe | — |
| UltraSPARC IIIi | 2 | 1 | 0 | 0.22 | heisenbug | judge | heisenbug | — |
| 8008 | 1 | 1 | 0 | 0.18 | leak | judge | leak | — |
| Am29000 | 0 | 2 | 0 | 0.17 | race | judge | race | — |
| Z8000 | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| ROMP | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| V60 | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| MIPS-X | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| H16 | 0 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| 6809 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| i960 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Z180 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 65816 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| H6280 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M88000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP1610 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RCA 1802 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Signetics 2650 | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| TMS9900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LR35902 | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Fairchild F8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National SC/MP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PPS-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| V30MZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| V810 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WE32000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NS32000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PPS-41 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LH5801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MCS-40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TLCS-900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MN10300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National 8x300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Nios II (counts said off-by-one, now leak), POWER9 (counts said off-by-one, now leak), PACE (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## microprocessor
_Name a microprocessor_

Works on my machine:
- [ ] Xtensa
- [ ] MicroBlaze
- [ ] ROMP
- [ ] T-11
- [ ] Signetics 2650
- [ ] other: 

Bit Flip:
- [ ] T11
- [ ] Fairchild F8
- [ ] LH5801
- [ ] National 8x300
- [ ] LR35902
- [ ] WE 32000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 268 |
| harvest | done | 12 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 11 |
| obvious | done | 33 |
| recall | failed | 82 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 16:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/microprocessor.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (LR35902; Xtensa, MicroBlaze, Signetics 2650): the owner vets them
- scripts/bank/obvious-draft/microprocessor.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 44, pass B kept 45 of 365 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/microprocessor-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 83/92 answers have a verified link (90%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 92 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 11 | 11 |
| Race condition | 19 | 19 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## microprocessor
_Name a microprocessor_

Works on my machine:
- [ ] Xtensa
- [ ] MicroBlaze
- [ ] ROMP
- [ ] T-11
- [ ] Signetics 2650
- [ ] other: 

Bit Flip:
- [ ] T11
- [ ] Fairchild F8
- [ ] LH5801
- [ ] National 8x300
- [ ] LR35902
- [ ] WE 32000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 268 |
| harvest | done | 12 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 11 |
| obvious | done | 33 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 80 |
| precision | done | 39 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:13 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): iAPX 432 (Intel's iAPX 432 was a multi-chip processor set, not a single-chip CPU, so it falls outside the category's 'single-chip' requirement. The Wikipedia article is the only evidence.))

- Accepted into their suggested tiers as (auto), no source names them (5): Ricoh 2A03, Sandy Bridge, Bulldozer, Golden Cove, Firestorm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: GPU.

## gpu-microarchitecture

38 candidates; 14 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hopper | 8 | 20 | 108 | 1.00 | off-by-one | counts | off-by-one | — |
| Ampere | 17 | 12 | 68 | 0.90 | off-by-one | counts | off-by-one | — |
| Blackwell | 4 | 9 | 114 | 0.85 | npe | counts | off-by-one | — |
| Tesla ⚠ counts said npe | 1 | 11 | 181 | 0.79 | race | judge (override) | race | — |
| Kepler ⚠ counts said npe | 1 | 35 | 33 | 0.76 | race | judge (override) | race | — |
| Turing | 4 | 9 | 33 | 0.75 | npe | counts | off-by-one | — |
| Pascal | 0 | 14 | 79 | 0.73 | npe | counts | off-by-one | — |
| Volta | 0 | 16 | 46 | 0.70 | npe | counts | npe | — |
| Fermi | 0 | 23 | 30 | 0.69 | npe | counts | leak | — |
| Maxwell | 0 | 15 | 38 | 0.68 | npe | counts | npe | — |
| Adreno | 1 | 6 | 11 | 0.53 | leak | counts | leak | — |
| CDNA | 1 | 4 | 8 | 0.46 | race | judge | race | — |
| Feynman | 0 | 4 | 11 | 0.42 | leak | counts | leak | — |
| RDNA | 1 | 3 | 3 | 0.36 | off-by-one | judge | off-by-one | — |
| TeraScale | 0 | 2 | 5 | 0.30 | womm | pin | heisenbug | — |
| Intel Xe | 9 | 1 | 0 | 0.29 | npe | judge | npe | — |
| Celsius | 4 | 0 | 2 | 0.24 | heisenbug | judge | heisenbug | — |
| Rubin ⚠ counts said race | 0 | 0 | 14 | 0.23 | npe | judge (override) | npe | — |
| Kelvin | 0 | 0 | 6 | 0.17 | womm | pin | heisenbug | — |
| Ada Lovelace | 0 | 0 | 5 | 0.15 | leak | judge | leak | — |
| Graphics Core Next | 1 | 0 | 1 | 0.12 | leak | judge | leak | — |
| Evergreen | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Southern Islands | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| RDNA 4 | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| Curie | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Rankine | 0 | 0 | 1 | 0.06 | bitflip | pin | heisenbug | — |
| Northern Islands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RDNA 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RDNA 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Larrabee | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Sea Islands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R520 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Kepler (counts said npe, now race), Rubin (counts said race, now npe), Tesla (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## gpu-microarchitecture
_Name a GPU microarchitecture_

Works on my machine:
- [ ] Larrabee
- [ ] Kelvin
- [ ] Cayman
- [ ] TeraScale
- [ ] other: 

Bit Flip:
- [ ] Sea Islands
- [ ] Northern Islands
- [ ] Feynman
- [ ] Rankine
- [ ] Celsius
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 66 |
| harvest | done | 10 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 11 |
| obvious | done | 15 |
| recall | failed | 89 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:29 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/gpu-microarchitecture.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Rankine; Larrabee, TeraScale, Kelvin): the owner vets them
- scripts/bank/obvious-draft/gpu-microarchitecture.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 37, pass B kept 34 of 403 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/gpu-microarchitecture-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 62/72 answers have a verified link (86%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 72 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 7 | 7 |
| Race condition | 14 | 14 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## gpu-microarchitecture
_Name a GPU microarchitecture_

Works on my machine:
- [ ] Larrabee
- [ ] Kelvin
- [ ] Cayman
- [ ] TeraScale
- [ ] other: 

Bit Flip:
- [ ] Sea Islands
- [ ] Northern Islands
- [ ] Feynman
- [ ] Rankine
- [ ] Celsius
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 66 |
| harvest | done | 10 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 11 |
| obvious | done | 15 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 35 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Graphics Synthesizer.
- Folded into an existing answer as an alias (2): GCN 5 -> Graphics Core Next, GCN 3 -> Graphics Core Next.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

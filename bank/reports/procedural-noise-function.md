# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## procedural-noise-function

20 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| cellular noise | 12 | 27802 | 6965 | 1.00 | off-by-one | counts | npe | — |
| ridged multifractal ⚠ counts said off-by-one | 3 | 1772 | 1910 | 0.98 | leak | judge (override) | leak | — |
| turbulence | 0 | 3726 | 1844 | 0.80 | npe | counts | leak | — |
| Simplex noise | 0 | 1910 | 1583 | 0.77 | womm | pin | off-by-one | — |
| Worley noise | 0 | 2756 | 941 | 0.76 | womm | pin | off-by-one | — |
| Gradient noise | 0 | 53 | 341 | 0.51 | leak | counts | leak | — |
| ping-pong noise | 4 | 17 | 9 | 0.47 | leak | counts | race | — |
| fBm ⚠ counts said leak | 0 | 66 | 87 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| Perlin noise ⚠ counts said leak | 0 | 42 | 37 | 0.38 | off-by-one | judge (override) | off-by-one | — |
| Wavelet noise ⚠ counts said race | 0 | 15 | 6 | 0.24 | npe | judge (override) | npe | — |
| domain warping ⚠ counts said race | 0 | 13 | 5 | 0.23 | npe | judge (override) | npe | — |
| Value noise | 0 | 0 | 19 | 0.16 | womm | pin | off-by-one | — |
| billow noise | 0 | 2 | 2 | 0.11 | race | judge | race | — |
| Weierstrass–Mandelbrot function | 0 | 1 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Diamond-square algorithm | 0 | 1 | 1 | 0.07 | leak | judge | leak | — |
| OpenSimplex | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| OpenSimplex2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| value cubic noise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenSimplex2S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| psrdnoise | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Perlin noise (counts said leak, now off-by-one), Wavelet noise (counts said race, now npe), ridged multifractal (counts said off-by-one, now leak), fBm (counts said leak, now off-by-one), domain warping (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 1 |
| filter | done | 0 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 9 |
| filter | done | 7 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 19 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 6 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 13 |
| precision | failed | 35 |
| report | pending |  |

## Precision sample

15/15 sampled answers are members (100%); 14/15 also have an acceptable tier. Not members: none.

## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 13 |
| precision | done | 26 |
| report | running |  |

## Pipeline report

Generated 2026-11-29 16:07 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 17/42 real probe answers playable (40%); 25 Inbox-only, 0 added to the Inbox; misses: Domain warping, Gabor noise, Worley F1 noise, Worley F2 noise, Worley F2-F1 noise, Spot noise, Sparse convolution noise, Hybrid multifractal, Jenkins hash noise, PCG hash noise, Permutatio**

Needs a human look:
- scripts/bank/plans/procedural-noise-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- no new candidates to merge: later stages check the answers already in the bank

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | WARN | pass A kept 0, pass B kept 0 of 79 harvested lines: nothing new beyond the 19 answers already in the bank |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | FAIL | 17/42 real probe answers playable (40%); 25 Inbox-only, 0 added to the Inbox; misses: Domain warping, Gabor noise, Worley F1 noise, Worley F2 noise, Worley F2-F1 noise, Spot noise, Sparse convolution noise, Hybrid multifractal, Jenkins hash noise, PCG hash noise, Permutation-table hash noise, Curl noise ... (design/recall/procedural-noise-function-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 19 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 0 | 0 |
| Race condition | 0 | 0 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 25.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## procedural-noise-function
_Name a procedural noise function_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 5 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

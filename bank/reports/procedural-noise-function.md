# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## procedural-noise-function

7 candidates; 6 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Worley noise (F1) ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Worley noise (F2) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Worley noise (F2-F1) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hybrid multifractal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heterogeneous multifractal ⚠ no evidence | 0 | 1 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blender Original ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Multifractal | 0 | 745 | 100 | 0.00 | heisenbug | counts | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: billow noise, cellular noise, diamond-square algorithm, fbm, gradient noise, opensimplex, opensimplex2, opensimplex2s, perlin noise, ping-pong noise, psrdnoise, ridged multifractal, simplex noise, turbulence, value cubic noise, value noise, wavelet noise, weierstrass–mandelbrot function, worley noise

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
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 145 |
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
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-11-29 16:33 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 17/23 real probe answers playable (74%); 6 Inbox-only, 0 added to the Inbox; misses: Domain warping, Spot noise, Sparse convolution noise, Curl noise, Flow noise, Heterogeneous multifractal (design/recall/procedural-noise-function-probe.md): below 85%; promote the Inbox lin**

Needs a human look:
- scripts/bank/plans/procedural-noise-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 6, pass B kept 7 of 95 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | FAIL | 17/23 real probe answers playable (74%); 6 Inbox-only, 0 added to the Inbox; misses: Domain warping, Spot noise, Sparse convolution noise, Curl noise, Flow noise, Heterogeneous multifractal (design/recall/procedural-noise-function-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 23 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 0 | 0 |
| Race condition | 0 | 0 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 31.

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
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

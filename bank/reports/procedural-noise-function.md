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

## Precision sample

16/20 sampled answers are members (80%); 15/20 also have an acceptable tier. Not members: Simplex noise (Gustavson) (Gustavson's GLSL port of simplex noise is a shader port/implementation (out of scope); it duplicates the Simplex noise entry, which is off-by-one, not race.), Inigo Quilez derivative noise (Author-attributed variant of gradient noise with no source line or article; unsure it is a named kind rather than an author's technique write-up. Heisenbug is plausible for IQ-specific material.), Worley noise (F1) (F1 is a distance-mode parameter of Worley noise (scope names Worley noise with F1/F2/F2-F1 distances as one kind), so it duplicates Worley noise. Off-by-one is the right tier for Worley, not NPE.), Worley noise (F2-F1) (F2-F1 is a distance-mode variant of Worley noise (one kind in scope), so it duplicates Worley noise. Race is not the right tier for Worley.).

## Pipeline report

Generated 2026-11-29 15:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 80% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py procedural-noise-function` exited 1: procedural-noise-function: below 90%; fix the source plan or the filter before approving**

Needs a human look:
- scripts/bank/plans/procedural-noise-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- no new candidates to merge: later stages check the answers already in the bank

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | WARN | pass A kept 0, pass B kept 0 of 79 harvested lines: nothing new beyond the 19 answers already in the bank |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 42/42 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses: Smooth value noise (design/recall/procedural-noise-function-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'OpenSimplex2S' duplicates 'OpenSimplex2' |
| link coverage | WARN | 19/44 answers have a verified link (43%); prompt link yes |
| precision | FAIL | precision 80% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py procedural-noise-function` exited 1: procedural-noise-function: below 90%; fix the source plan or the filter before approving |
| answer count | PASS | 44 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 6 | 6 |
| Race condition | 11 | 11 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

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
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 13 |
| precision | failed | 35 |
| report | pending |  |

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

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:51 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Wavelet turbulence (Wavelet turbulence (Kim et al. 2008) is a fluid-simulation detail-synthesis method that uses wavelet noise. It is not itself a noise function, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (12): domain warping, Flow noise, Gaussian random field, Sparse convolution noise, Perlin-Worley noise, Lévy noise, Fourier-synthesis noise, curl noise, Spot noise, Heterogeneous multifractal, Voronoise, Phasor noise.
- Folded into an existing answer as an alias (7): Worley noise (F1) -> Worley noise, Worley noise (F2) -> Worley noise, Worley noise (F2-F1) -> Worley noise, Cellular texture basis -> Worley noise, Permutation-table hash noise -> Perlin noise, Perlin permutation-table noise -> Perlin noise, Simplex noise 4D -> Simplex noise.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 0.
- Left for you in the Inbox: 12 (10 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:10 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): Wavelet turbulence (Real named technique (Kim et al., SIGGRAPH 2008) that synthesizes turbulence detail with wavelet noise, but it is a simulation enhancement method rather than a noise function, so it falls outside the scope's In rule. No batch source line.))

- Accepted into their suggested tiers as (auto), no source names them (3): Jenkins hash noise, Inigo Quilez gradient noise, Spectral noise synthesis.
- Folded into an existing answer as an alias (1): Iterated domain warping -> domain warping.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 0.
- Left for you in the Inbox: 8 (6 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:10 UTC (Sonnet; precision check 0/2; flagged (stayed in the Inbox): Wavelet turbulence (Wavelet Turbulence (Kim et al. 2008) is a real technique, but it is a fluid-simulation upsampling method that uses wavelet noise to add detail. It is not a noise function itself, and the real entry is Wavelet noise (Cook and DeRose). Evidence is only a model's memory, with no source.); Inigo Quilez derivative noise (Not an established named kind. Quilez wrote about analytic derivatives of value and gradient noise, but this is a function or implementation variant, and the scope spec lists only 'Inigo Quilez gradient noise' as a named entry. Evidence is only a reconstructed 'where found not recorded', so it confirms nothing.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Heterogeneous terrain multifractal -> ridged multifractal.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 0.
- Left for you in the Inbox: 8 (6 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:17 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Wavelet turbulence (No source line names it, so this rests on memory. Wavelet Turbulence (Kim et al. 2008) is a fluid-simulation upsampling technique that uses wavelet noise to add detail. It is not itself a noise function, and the actual noise family, wavelet noise, is a separate entry. The race tier would fit if it were accepted.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): TYPE_PERLIN -> Perlin noise, TYPE_SIMPLEX -> simplex noise, TYPE_VALUE -> value noise.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 5.
- Left for you in the Inbox: 8 (6 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:33 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 1/2; flagged (stayed in the Inbox): PCG hash noise (PCG is a PRNG/hash family; scope lists 'PCG-based hash' only when used as the named noise, but 'PCG hash noise' is not an established named noise kind, no source or article, and it is a hash/implementation choice rather than a noise algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (1): Wavelet turbulence.
- Folded into an existing answer as an alias (3): Inigo Quilez derivative noise -> Inigo Quilez gradient noise, Matérn random field -> Gaussian random field, Smooth Voronoi noise -> Worley noise.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 0.
- Left for you in the Inbox: 4 (2 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:47 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 4/5; flagged (stayed in the Inbox): Jordan turbulence (Not a known noise function by that name; 'Jordan' only appears as a Musgrave-style multifractal ('Jordan' variant in some terrain work), unsure it exists as a named noise. Unsure, so false.))

- Accepted into their suggested tiers as (auto), no source names them (4): Local random-phase noise, Squirrel noise, Swiss turbulence, Texton noise.
- Folded into an existing answer as an alias (6): Anisotropic Gabor noise -> Gabor noise, Gabor noise by example -> Gabor noise, Gustavson classic noise -> Perlin noise, Improved Perlin noise -> Perlin noise, OpenSimplex2F -> OpenSimplex2, SuperSimplex noise -> OpenSimplex2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 2.
- Left for you in the Inbox: 4 (2 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:16 UTC (Sonnet; its 22 unsure to Opus, which answered 14; precision check 4/10, second sample 4/6; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Naki noise (Not sure it exists as a named noise. Source line is empty and only model memory supports it.); VL noise (Not sure it exists as a named noise. The name is too vague, the source line is empty and only model memory supports it.); Displaced turbulence (I cannot confirm it exists as a named noise. Source line is empty and only model memory supports it. It reads like a description of a technique.); Blistered turbulence (I cannot confirm it exists as a published named noise. Source line is empty and only model memory supports it.); Luka noise (Not sure it exists as a named noise. Only model memory supports it and I cannot verify it.); Nutous noise (Not sure it exists as a named noise. Only model memory supports it and I cannot verify it.); Buya noise (No source and I cannot confirm that a noise named Buya exists; unsure, so reject.); Musgrave noise (Musgrave is a Blender texture node/author name for fBm/multifractal variants, not a distinct noise algorithm; the real kinds are ridged multifractal, hybrid multifractal and fBm, so this is an alias.))

- Accepted into their suggested tiers as (auto), no source names them (8): Jordan turbulence, Alligator noise, Anisotropic noise, Better gradient noise, Bitangent noise, Cyclostationary Gabor noise, Lattice convolution noise, Uber noise.
- Folded into an existing answer as an alias (9): Chebyshev cellular noise -> Worley noise, Derivative fBm -> fBm, Fractional Brownian surface -> fBm, Inverted Worley noise -> Worley noise, Manhattan cellular noise -> Worley noise, Simplex flow noise -> flow noise, Tileable Perlin noise -> Perlin noise, Tileable Worley noise -> Worley noise, Worley fBm -> Worley noise.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (2): Divergence-free noise -> curl noise, Simplex curl noise -> curl noise.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 4.
- Left for you in the Inbox: 21 (17 unsure, 2 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/procedural-noise-function.md: 9.
- Left for you in the Inbox: 12 (8 unsure, 2 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 12/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:52 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/procedural-noise-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 6, pass B kept 7 of 95 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | head 22/22 common and mid probe answers playable (100%); all depths 23/23 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/procedural-noise-function-probe.md) |
| link coverage | PASS | 16/35 answers have an article (0 found now) (46%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 12/20 with acceptable tier |
| answer count | WARN | 35 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 2 | 2 |
| Race condition | 4 | 4 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 12.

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
| aliases | done | 13 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 27 |
| search | done | 0 |
| report | running |  |

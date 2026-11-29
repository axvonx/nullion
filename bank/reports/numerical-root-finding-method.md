# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: root, roots.

## numerical-root-finding-method

2 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Anderson acceleration | 0 | 0 | 7 | 0.40 | race | judge | race | — |
| Quasi-Newton method | 0 | 0 | 19 | 0.40 | leak | counts | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: aberth method, bairstow's method, bernoulli's method, bisection method, brent's method, broyden's method, durand–kerner method, false position method, fixed-point iteration, graeffe's method, halley's method, householder's method, illinois algorithm, inverse quadratic interpolation, itp method, jenkins–traub algorithm, laguerre's method, lehmer–schur algorithm, muller's method, newton's method, newton–krylov method, powell's dogleg method, ridders' method, secant method, sidi's generalized secant method, splitting circle method, steffensen's method, wilf's global bisection algorithm

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-11-29 07:38 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage obvious failed: expected a JSON list of 15 to 60 answer groups**

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 2, pass B kept 0 of 360 harvested lines |
| answer count | WARN | 28 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 3 | 3 |
| Race condition | 4 | 4 |
| Heisenbug | 7 | 7 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

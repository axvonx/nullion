# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: quadrature.

## numerical-quadrature-rule

12 candidates; 2 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Gauss–Hermite quadrature | 0 | 30 | 33 | 0.80 | npe | counts | leak | — |
| Gauss–Legendre quadrature | 0 | 25 | 56 | 0.80 | npe | counts | leak | — |
| sparse-grid quadrature | 0 | 19 | 19 | 0.74 | womm | pin | race | — |
| Gauss–Jacobi quadrature ⚠ counts said npe | 0 | 17 | 19 | 0.73 | race | judge (override) | race | — |
| Gauss–Laguerre quadrature | 0 | 12 | 16 | 0.66 | npe | counts | leak | — |
| trapezoidal rule | 0 | 6 | 69 | 0.66 | npe | counts | off-by-one | — |
| Gauss–Kronrod | 0 | 13 | 4 | 0.53 | leak | counts | race | — |
| tanh–sinh quadrature | 0 | 1 | 3 | 0.25 | womm | pin | heisenbug | — |
| sinh–sinh quadrature | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| exp–sinh quadrature | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| van den Bos quadrature | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Ooura Fourier integral quadrature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Gauss–Jacobi quadrature (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## numerical-quadrature-rule
_Name a numerical quadrature rule_

Works on my machine:
- [ ] tanh–sinh quadrature
- [ ] sparse-grid quadrature
- [ ] van den Bos quadrature
- [ ] tanh-sinh quadrature
- [ ] Ooura Fourier integral quadrature
- [ ] sparse grid quadrature
- [ ] other: 

Bit Flip:
- [ ] van den Bos quadrature
- [ ] exp–sinh quadrature
- [ ] sinh–sinh quadrature
- [ ] exp-sinh quadrature
- [ ] sinh-sinh quadrature
- [ ] van den Bos rule
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 10 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 5 |
| obvious | done | 6 |
| recall | failed | 76 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:46 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/numerical-quadrature-rule.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (exp–sinh quadrature; tanh–sinh quadrature, sparse-grid quadrature, van den Bos quadrature): the owner vets them
- scripts/bank/obvious-draft/numerical-quadrature-rule.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 10, pass B kept 12 of 21 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/numerical-quadrature-rule-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 33/64 answers have a verified link (52%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 64 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 5 | 5 |
| Race condition | 21 | 21 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## numerical-quadrature-rule
_Name a numerical quadrature rule_

Works on my machine:
- [ ] tanh–sinh quadrature
- [ ] sparse-grid quadrature
- [ ] van den Bos quadrature
- [ ] tanh-sinh quadrature
- [ ] Ooura Fourier integral quadrature
- [ ] sparse grid quadrature
- [ ] other: 

Bit Flip:
- [ ] van den Bos quadrature
- [ ] exp–sinh quadrature
- [ ] sinh–sinh quadrature
- [ ] exp-sinh quadrature
- [ ] sinh-sinh quadrature
- [ ] van den Bos rule
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 10 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 5 |
| obvious | done | 6 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 17 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:25 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Adaptive Simpson's method, Chebyshev quadrature, Chebyshev–Radau quadrature, Gregory's formula, Lebedev quadrature, Patterson quadrature, Rectangle rule, Romberg's method, Woolhouse's Formulas.
- Folded into an existing answer as an alias (3): Composite Simpson's rule -> Simpson's rule, Composite trapezoidal rule -> trapezoidal rule, Double-exponential quadrature -> tanh–sinh quadrature.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 7.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 12.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 6.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 4 unsure to Opus, which answered 3; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Bayesian quadrature, Riemann sum, Sparse grids, Recursive Monotone Stable Quadrature.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:44 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Corrected trapezoidal rule, Cowper triangle rules, Gander–Gautschi adaptive Lobatto, Hardy's rule, Levin method, Smolyak–Gauss–Patterson.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:11 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): unscented transform (A method for propagating mean and covariance through nonlinear maps (Kalman filtering). Related to Gaussian quadrature but not named as an integral rule for definite integrals; the scope is quadrature rules, so it's a neighbouring concept.))

- Accepted into their suggested tiers as (auto), no source names them (20): Ooura–Mori quadrature, Alpert quadrature, Bažant–Oh rules, Filon–Clenshaw–Curtis rule, Duffy transformation quadrature, Durand's rule, Gauss–Turán quadrature, Kapur–Rokhlin quadrature, Longman's method, McLaren's rule, Milne's rule, Padua points cubature, Shovelton's rule, Telles quadrature, WSABI, adaptive Gauss–Hermite quadrature, kernel herding, kernel quadrature, polynomial lattice rule, spherical-radial cubature rule.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 3.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Stroud's cube rules.
- Folded into an existing answer as an alias (3): Gauss-Jacobi mechanical quadrature -> Gaussian quadrature, Chebyshev–Gauss -> Gauss–Chebyshev quadrature, Ooura–Mori method -> Ooura–Mori quadrature.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-quadrature-rule.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

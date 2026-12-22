# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: optimizer, gradient.

## gradient-based-optimizer

11 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ADOPT ⚠ counts said npe | 1 | 138 | 11612 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| DoG ⚠ counts said npe | 0 | 29 | 143 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Sharpness-Aware Minimization | 0 | 25 | 223 | 0.78 | npe | counts | leak | — |
| Barzilai–Borwein method ⚠ counts said npe | 0 | 49 | 54 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| GaLore ⚠ counts said leak | 2 | 7 | 36 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| AdEMAMix | 0 | 3 | 6 | 0.32 | heisenbug | judge | heisenbug | — |
| MoMo | 0 | 2 | 8 | 0.31 | heisenbug | judge | heisenbug | — |
| Landweber iteration | 0 | 0 | 12 | 0.21 | heisenbug | counts | heisenbug | — |
| COCOB | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| ACProp | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| D-Adaptation AdamW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ADOPT (counts said npe, now heisenbug), Barzilai–Borwein method (counts said npe, now heisenbug), DoG (counts said npe, now heisenbug), GaLore (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: adabelief, adabound, adadelta, adafactor, adagrad, adagrad-norm, adahessian, adam, adam-mini, adamax, adamw, adan, amsgrad, apollo, asgd, bfgs, conjugate gradient, coordinate descent, d-adaptation, diffgrad, frank-wolfe, fromage, ftrl, gauss-newton, hessian-free optimization, k-fac, l-bfgs, lamb, lars, levenberg-marquardt, lion, lookahead, madgrad, mirror descent, momentum, muon, nadam, natural gradient, nesterov accelerated gradient, newton's method, nonlinear conjugate gradient, novograd, prodigy, proximal gradient descent, qhadam, radam, ranger, rmsprop, rprop, schedule-free adamw, sgd, shampoo, signsgd, soap, sophia, sparseadam, yogi

## Pipeline report

Generated 2026-11-30 06:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage search failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/source-names.py gradient-based-optimizer` exited 1:     counts, total = attribute(p, cid)
                    ~~~~~~~~~^^^^^^^^
  File "/Users/axvon/nullion/scripts/bank/source-names.py", line 479, in attribute
    fo**

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 23, pass B kept 28 of 113 harvested lines |
| link coverage | PASS | 31/67 answers have an article (2 found now) (46%); score.py looks up the rest itself |
| answer count | PASS | 67 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 3 | 3 |
| Race condition | 5 | 5 |
| Heisenbug | 47 | 47 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## gradient-based-optimizer
_Name a gradient-based optimizer_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | pending |  |
| harvest | done | 2 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 7 |
| aliases | done | 19 |
| recall | pending |  |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## Re-source report

2026-11-30 06:31 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 57 -> 67 (10 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 59): 40 -> 40 playable. Still missed (no source names them; add by hand if they belong): YellowFin, Quasi-hyperbolic momentum, SVRG, SAGA, Padam, AdaMod, AdaShift, Signum, iRprop+, iRprop-, LARC, NVLAMB, SM3, Distributed Shampoo, Kron, Eva, GGT, M-FAC, Full-matrix AdaGrad.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Gradient methods, google-deepmind/optax/optax/contrib; scope Main sources written: google-deepmind/optax/optax/contrib, keras-team/keras/keras/src/optimizers, Gradient methods, pytorch/pytorch/torch/optim.
- Cost: 8 calls, 31,463 tokens in, 36,595 out; 178 s wall (scope 15s, memory 73s, sources 15s, pipeline 35s, names 29s, precision 10s).

### Added, by tier

- **Null pointer exception** (1): Sharpness-Aware Minimization
- **Heisenbug** (9): AdEMAMix, ADOPT, Barzilai–Borwein method, COCOB, DoG, GaLore, MoMo, ACProp, Landweber iteration

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (2): Signum, SM3.
- Folded into an existing answer as an alias (2): Polyak SGD -> SGD, D-Adaptation AdamW -> D-Adaptation.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 0.
- Left for you in the Inbox: 3.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): AdamaxW -> Adamax, NAdamW -> NAdam.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:20 UTC (Sonnet; precision check 4/6; flagged (stayed in the Inbox): Noisy SGD (Optax's noisy_sgd is a gradient transform (SGD with injected gradient noise, Neelakantan et al.), but no source line or article shows it as a named kind; it's a library function symbol, not a recognized optimizer name. Unsure it counts.); ProximalGradientDescentOptimizer (This is the TF class-name symbol for proximal gradient descent, a framework API symbol; the kind itself is proximal gradient descent, which is a different entry.))

- Accepted into their suggested tiers as (auto), no source names them (4): AdagradDA, AddSign, PowerSign, Proximal Adagrad.
- Folded into an existing answer as an alias (2): FtrlOptimizer -> FTRL, GradientDescentOptimizer -> SGD.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:30 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Noisy SGD (No source line; optax.noisy_sgd is a gradient transformation (adds noise), an API symbol rather than a widely named optimizer; from memory, unsure it is a named kind.))

- Accepted into their suggested tiers as (auto), no source names them (6): Optimistic Gradient Descent, DoWG, Mechanic, MoMo-Adam, DP-SGD, Schedule-Free SGD.
- Folded into an existing answer as an alias (4): ProximalGradientDescentOptimizer -> proximal gradient descent, Centered RMSProp -> RMSProp, MomentumOptimizer -> SGD, Simplified AdEMAMix -> AdEMAMix.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 7.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): Random coordinate descent (Gradient-free-capable coordinate descent is a generic optimization scheme, not a named gradient-based optimizer; listed in Gradient methods category but not a named parameter-update optimizer like Adam. Tier 'race' also too high for its generality.))

- Accepted into their suggested tiers as (auto), no source names them (3): Quickprop, Stochastic gradient Langevin dynamics, Subgradient method.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 2.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:29 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 1/3; flagged (stayed in the Inbox): Random coordinate descent (Wikipedia article exists under Gradient methods, but it is a coordinate descent method that does not use gradient-based parameter updates as a named ML optimizer; it is a general optimization algorithm rather than a named gradient optimizer. Out of scope.); Noisy SGD (No source line; optax.noisy_sgd is a gradient-transformation API symbol (noise-adding wrapper), not a named optimizer from a paper. Likely alias/API symbol.))

- Accepted into their suggested tiers as (auto), no source names them (1): Kron.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:30 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 9/10; flagged (stayed in the Inbox): iRprop+ (Improved Rprop with weight-backtracking (Igel & Hüsken), a named variant of Rprop; but the variant's own name and spelling make it a hair away from the Rprop entry. Keep as variant with its own name: counts under 'named variants', so member true is defensible. Judged as a distinct named variant.))

- Accepted into their suggested tiers as (auto), no source names them (11): AMSBound, AdamP, EKFAC, Full-matrix Adagrad, GGT, LARC, Nero, Padam, SAG, SAGA, SVRG.
- Folded into an existing answer as an alias (1): Optimistic Adam v2 -> Adam.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gradient-based-optimizer.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

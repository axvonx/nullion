# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: matrix.

## matrix-factorization

34 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| non-negative matrix factorization | 0 | 1532 | 459 | 0.80 | npe | counts | npe | — |
| SVD++ | 0 | 92 | 800 | 0.80 | npe | counts | leak | — |
| singular value decomposition | 0 | 75 | 782 | 0.78 | npe | counts | off-by-one | — |
| eigendecomposition | 0 | 41 | 240 | 0.69 | npe | counts | off-by-one | — |
| Cholesky decomposition | 0 | 31 | 203 | 0.65 | npe | counts | off-by-one | — |
| QR decomposition | 0 | 31 | 191 | 0.65 | npe | counts | off-by-one | — |
| probabilistic matrix factorization | 0 | 115 | 36 | 0.64 | npe | counts | leak | — |
| LU decomposition | 0 | 26 | 139 | 0.61 | npe | counts | off-by-one | — |
| alternating least squares ⚠ counts said npe | 0 | 27 | 99 | 0.59 | race | judge (override) | race | — |
| bidiagonal reduction ⚠ counts said npe | 0 | 24 | 79 | 0.57 | race | judge (override) | race | — |
| polar decomposition | 0 | 19 | 63 | 0.54 | leak | counts | npe | — |
| truncated SVD | 0 | 10 | 141 | 0.53 | leak | counts | leak | — |
| rank factorization | 0 | 7 | 168 | 0.52 | leak | counts | race | — |
| CUR decomposition | 0 | 12 | 66 | 0.50 | leak | counts | leak | — |
| Schur decomposition | 0 | 11 | 29 | 0.44 | leak | counts | npe | — |
| generalized singular value decomposition | 0 | 8 | 33 | 0.42 | leak | counts | race | — |
| interpolative decomposition | 0 | 6 | 31 | 0.40 | leak | counts | race | — |
| dynamic mode decomposition | 0 | 2 | 68 | 0.37 | leak | counts | race | — |
| Jordan normal form | 0 | 5 | 17 | 0.35 | womm | pin | race | — |
| rank-revealing QR | 0 | 3 | 20 | 0.32 | leak | counts | leak | — |
| LDL decomposition ⚠ counts said race | 0 | 3 | 14 | 0.30 | npe | judge (override) | npe | — |
| Hessenberg reduction | 0 | 1 | 9 | 0.21 | npe | judge | npe | — |
| CS decomposition | 0 | 1 | 8 | 0.20 | bitflip | pin | heisenbug | — |
| Takagi factorization | 0 | 0 | 5 | 0.12 | heisenbug | judge | heisenbug | — |
| Funk SVD | 0 | 0 | 4 | 0.10 | heisenbug | judge | heisenbug | — |
| complete orthogonal decomposition | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| RQ decomposition | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Crout decomposition | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Doolittle decomposition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QL decomposition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| two-dimensional singular-value decomposition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bunch–Kaufman factorization | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Birkhoff factorization ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BiasSVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): LDL decomposition (counts said race, now npe), alternating least squares (counts said npe, now race), bidiagonal reduction (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## matrix-factorization
_Name a matrix factorization_

Works on my machine:
- [ ] Jordan normal form
- [ ] interpolative decomposition
- [ ] rank factorization
- [ ] Crout decomposition
- [ ] Bunch-Kaufman factorization
- [ ] Doolittle decomposition
- [ ] other: 

Bit Flip:
- [ ] CS decomposition
- [ ] Takagi factorization
- [ ] Birkhoff factorization
- [ ] Funk SVD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 57 |
| harvest | done | 10 |
| filter | done | 98 |
| compare | done | 0 |
| escalate | done | 35 |
| merge | done | 9 |
| obvious | done | 18 |
| recall | failed | 146 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## matrix-factorization
_Name a matrix factorization_

Works on my machine:
- [ ] Jordan normal form
- [ ] interpolative decomposition
- [ ] rank factorization
- [ ] Crout decomposition
- [ ] Bunch-Kaufman factorization
- [ ] Doolittle decomposition
- [ ] other: 

Bit Flip:
- [ ] CS decomposition
- [ ] Takagi factorization
- [ ] Birkhoff factorization
- [ ] Funk SVD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 57 |
| harvest | done | 10 |
| filter | done | 98 |
| compare | done | 0 |
| escalate | done | 35 |
| merge | done | 9 |
| obvious | done | 18 |
| recall | done | 12 |
| dupes | done | 0 |
| links | failed | 24 |
| precision | pending |  |
| report | pending |  |

## matrix-factorization
_Name a matrix factorization_

Works on my machine:
- [ ] Jordan normal form
- [ ] interpolative decomposition
- [ ] rank factorization
- [ ] Crout decomposition
- [ ] Bunch-Kaufman factorization
- [ ] Doolittle decomposition
- [ ] other: 

Bit Flip:
- [ ] CS decomposition
- [ ] Takagi factorization
- [ ] Birkhoff factorization
- [ ] Funk SVD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 57 |
| harvest | done | 10 |
| filter | done | 98 |
| compare | done | 0 |
| escalate | done | 35 |
| merge | done | 9 |
| obvious | done | 18 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 28 |
| precision | failed | 35 |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 12/20 also have an acceptable tier. Not members: Orthogonal NMF (A constrained variant of NMF, which is already in the bank, so it counts as a version of another answer.), Bayesian probabilistic matrix factorization (A Bayesian version of probabilistic matrix factorization, which is already in the bank, so it is a version variant of that answer.).

## Pipeline report

Generated 2026-11-29 16:34 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/matrix-factorization.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (CS decomposition; Jordan normal form, Bunch–Kaufman factorization, Crout decomposition): the owner vets them
- scripts/bank/obvious-draft/matrix-factorization.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 33 of 621 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 57/60 real probe answers playable (95%); 3 Inbox-only, 0 added to the Inbox; misses: Jordan-Chevalley decomposition, Quotient singular value decomposition, Block Cholesky decomposition (design/recall/matrix-factorization-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 31/61 answers have a verified link (51%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 12/20 with acceptable tier |
| answer count | PASS | 54 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 10 | 10 |
| Race condition | 9 | 9 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## matrix-factorization
_Name a matrix factorization_

Works on my machine:
- [ ] Jordan normal form
- [ ] interpolative decomposition
- [ ] rank factorization
- [ ] Crout decomposition
- [ ] Bunch-Kaufman factorization
- [ ] Doolittle decomposition
- [ ] other: 

Bit Flip:
- [ ] CS decomposition
- [ ] Takagi factorization
- [ ] Birkhoff factorization
- [ ] Funk SVD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 57 |
| harvest | done | 10 |
| filter | done | 98 |
| compare | done | 0 |
| escalate | done | 35 |
| merge | done | 9 |
| obvious | done | 18 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): LDU decomposition.
- Folded into an existing answer as an alias (7): Quotient singular value decomposition -> generalized singular value decomposition, Block Cholesky decomposition -> Cholesky decomposition, LUP decomposition -> LU decomposition, Householder QR decomposition -> QR decomposition, Complex Schur decomposition -> Schur decomposition, Real Schur decomposition -> Schur decomposition, Pivoted Cholesky decomposition -> Cholesky decomposition.
- Rejected to design/inbox-rejected/matrix-factorization.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): QZ decomposition.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/matrix-factorization.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Jordan–Chevalley decomposition (Wikipedia article in Category:Matrix decompositions, but it splits an operator or matrix into semisimple plus nilpotent parts as a sum, not a product of structured matrices. It is also not among the scope's listed kinds. The Jordan normal form already covers that ground.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Sparse NMF -> non-negative matrix factorization.
- Rejected to design/inbox-rejected/matrix-factorization.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Jordan–Chevalley decomposition (Wikipedia lists it under Matrix decompositions, but it splits an endomorphism into semisimple plus nilpotent parts as a sum, not a product of structured matrices. Still, it is a named decomposition in the category; borderline. Rejected as an additive decomposition, not a factorization.))

- Accepted into their suggested tiers as (auto), no source names them (11): Hermite decomposition, Polynomial matrix spectral factorization, Rank decomposition, Smith normal form, LDLᵀ, LQ, UL decomposition, Pivoted Cholesky, Generalized Schur (QZ), RZ factorization, Schmidt decomposition.
- Folded into an existing answer as an alias (9): Generalized Schur decomposition -> Schur decomposition, Jordan decomposition -> Jordan normal form, Givens QR -> QR decomposition, Bunch-Kaufman -> Bunch–Kaufman factorization, Cholesky -> Cholesky decomposition, Generalized SVD -> generalized singular value decomposition, pivoted QR decomposition -> rank-revealing QR, QR with column pivoting -> rank-revealing QR, Generalized singular value decomposition (GGSVD3) -> generalized singular value decomposition.
- Rejected to design/inbox-rejected/matrix-factorization.md: 9.
- Left for you in the Inbox: 20 (3 unsure, 17 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): LQ factorization.
- Folded into an existing answer as an alias (2): Generalized eigendecomposition -> eigendecomposition, LU reduction -> LU decomposition.
- Rejected to design/inbox-rejected/matrix-factorization.md: 1.
- Left for you in the Inbox: 20 (3 unsure, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:31 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/3; flagged (stayed in the Inbox): Archetypal analysis (A statistical/ML data-representation method (convex-combination factorization) but not a standard named matrix factorization; evidence lists only a generic Wikipedia article, no matrix-decomposition category. Out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (2): Jordan–Chevalley decomposition, Tomasi–Kanade factorization.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/matrix-factorization.md: 0.
- Left for you in the Inbox: 18 (1 unsure, 0 proposed aliases, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:39 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Symplectic SVD, ULV decomposition, Williamson normal form.
- Folded into an existing answer as an alias (4): LU decomposition with complete pivoting -> LU decomposition, Non-negative matrix tri-factorization -> non-negative matrix factorization, Rook pivoting LDL -> LDL decomposition, Thin SVD -> singular value decomposition.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/matrix-factorization.md: 0.
- Left for you in the Inbox: 18 (1 unsure, 0 proposed aliases, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:09 UTC (Sonnet; its 15 unsure to Opus, which answered 15; precision check 5/10, second sample 8/10; below 90%: every accepted line reviewed (9 more, 1 more flagged); flagged (stayed in the Inbox): Iwasawa decomposition (Wikipedia article is about Lie group decomposition (KAN), not a numerical matrix factorization in this scope; it is a group-level concept, though it can be applied to matrices.); Nyström approximation (A low-rank approximation method for kernel matrices, not a named decomposition into structured factors; generic approximation method rather than factorization.); Factorized sparse approximate inverse (A preconditioner (FSAI) that approximates an inverse with factors; a preconditioning technique, not a named decomposition of the matrix.); Hermite normal form (Wikipedia article in Matrix normal forms; it is a canonical form (A=UH with unimodular U over integers) rather than a commonly named factorization in this scope; borderline, rejected as a normal form.); Adaptive cross approximation (An algorithm producing low-rank approximations of matrices (ACA), a method rather than a named decomposition form; not clearly a factorization kind.); Cartan decomposition (Lie group/algebra decomposition (G=KAK), not a matrix factorization in the numerical linear algebra sense; the Wikipedia article is about Lie theory.); Monarch factorization (Monarch matrices are a structured matrix class from ML (Dao et al.); the 'factorization' is a parametrization or projection, not an established named decomposition. Unsure it exists as named.); HODLR factorization (HODLR is a matrix structure/format (hierarchically off-diagonal low-rank) with associated fast solvers, not a standard named decomposition; memory-only evidence.))

- Accepted into their suggested tiers as (auto), no source names them (21): Bloch–Messiah decomposition, Generalized RQ factorization, Geometric mean decomposition, Graph regularized nonnegative matrix factorization, Nonsmooth nonnegative matrix factorization, Penalized matrix decomposition, PureSVD, Separable nonnegative matrix factorization, Sinkhorn normal form, Symmetric nonnegative matrix factorization, Symplectic QR decomposition, URV decomposition, Uniform channel decomposition, Weierstrass canonical form, Butterfly factorization, Collective matrix factorization, Generalized QR factorization, Hierarchically semiseparable factorization, Logistic matrix factorization, Maximum-margin matrix factorization, Skeleton decomposition.
- Folded into an existing answer as an alias (8): ILU(0) -> incomplete LU factorization (ILU), ILUT -> incomplete LU factorization (ILU), Modified incomplete LU -> incomplete LU factorization (ILU), Randomized QR with column pivoting -> rank-revealing QR, Weighted regularized matrix factorization -> alternating least squares, Implicit alternating least squares -> alternating least squares, Modified incomplete Cholesky -> incomplete Cholesky factorization (IC), Supernodal Cholesky factorization -> Cholesky decomposition.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/matrix-factorization.md: 5.
- Left for you in the Inbox: 26 (9 unsure, 0 proposed aliases, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (10): bidiagonal reduction (gebrd) -> bidiagonal reduction, Schur decomposition (gees) -> Schur decomposition, eigendecomposition (geev) -> eigendecomposition, Hessenberg reduction (gehrd) -> Hessenberg reduction, LQ decomposition (gelqf) -> LQ decomposition, QL decomposition (geqlf) -> QL decomposition, QR with column pivoting (geqp3) -> rank-revealing QR, QR decomposition (geqrf) -> QR decomposition, RQ decomposition (gerqf) -> RQ decomposition, singular value decomposition (gesdd) -> singular value decomposition.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/matrix-factorization.md: 9.
- Left for you in the Inbox: 7 (0 unsure, 0 proposed aliases, 7 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

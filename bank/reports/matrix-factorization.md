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

## Precision sample

15/20 sampled answers are members (75%); 12/20 also have an acceptable tier. Not members: two-dimensional singular-value decomposition (2DSVD (Ye 2004/2005) is a projection-based image-matrix approximation, a PCA-like dimensionality reduction. The scope excludes methods that use a factorization but are not one. Close call, but it is not a named decomposition in the scope's sense.), Weyr canonical form (A similarity canonical form, not a named factorization. It is not in the scope's spectral sub-kinds, and experts do not usually call it a decomposition.), Sparse NMF (NMF with a sparsity constraint (Hoyer 2004), a constrained variant of NMF rather than a distinct named factorization. The scope lists NMF only, not its constrained variants.), Orthogonal NMF (NMF with an orthogonality constraint (Ding et al. 2006), a constrained variant of NMF rather than a distinct named factorization. Same reasoning as Sparse NMF.), Hierarchical alternating least squares (HALS) (A coordinate-descent solver for NMF (Cichocki et al.), not a distinct factorization: the object is still NMF. Close call, since ALS is a scope kind, but ALS is named there as a learned model and HALS is a solver for it.).

## Pipeline report

Generated 2026-11-29 02:13 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 75% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py matrix-factorization` exited 1: matrix-factorization: below 90%; fix the source plan or the filter before approving**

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
| precision | FAIL | precision 75% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py matrix-factorization` exited 1: matrix-factorization: below 90%; fix the source plan or the filter before approving |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 13 | 13 |
| Race condition | 11 | 11 |
| Heisenbug | 22 | 22 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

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
| precision | failed | 35 |
| report | pending |  |

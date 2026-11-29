# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computational geometry, geometric, polygon.

## computational-geometry-algorithm

39 candidates; 18 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Geometric hashing ⚠ counts said npe | 0 | 81 | 6 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| Ramer–Douglas–Peucker algorithm | 0 | 1 | 7 | 0.65 | off-by-one | judge | off-by-one | — |
| Sweep line algorithm | 0 | 1 | 11 | 0.65 | npe | counts | npe | — |
| De Casteljau's algorithm | 0 | 1 | 5 | 0.60 | npe | judge | npe | — |
| Prune and search | 0 | 1 | 3 | 0.52 | heisenbug | judge | heisenbug | — |
| Gilbert–Johnson–Keerthi distance algorithm | 0 | 1 | 2 | 0.46 | leak | judge | leak | — |
| Greedy geometric spanner | 0 | 2 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Laplacian smoothing | 0 | 0 | 7 | 0.40 | leak | judge | leak | — |
| Marching triangles | 0 | 2 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Graham scan | 0 | 1 | 1 | 0.39 | off-by-one | judge | off-by-one | — |
| Andrew's monotone chain | 0 | 1 | 1 | 0.39 | npe | judge | npe | — |
| Quickhull | 0 | 0 | 3 | 0.27 | off-by-one | judge | off-by-one | — |
| Lloyd's algorithm | 0 | 0 | 3 | 0.27 | leak | judge | leak | — |
| Cone algorithm | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Akl–Toussaint heuristic | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Fortune's algorithm | 0 | 0 | 1 | 0.13 | leak | judge | leak | — |
| Rotating calipers | 0 | 0 | 1 | 0.13 | womm | pin | leak | — |
| Farthest-first traversal | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Progressive-iterative approximation method | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Gift wrapping algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Chan's algorithm | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Melkman's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kirkpatrick–Seidel algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bykat's algorithm | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Eddy's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visvalingam–Whyatt algorithm | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Bowyer–Watson algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bentley–Ottmann algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Expanding polytope algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minkowski Portal Refinement ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Möller–Trumbore intersection algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Badouel intersection algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| De Boor's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Slab method ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Delaunay tessellation field estimator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Even–odd rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nonzero-rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fan triangulation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Paden–Kahan subproblems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Geometric hashing (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## computational-geometry-algorithm
_Name a computational geometry algorithm_

Works on my machine:
- [ ] Gift wrapping algorithm
- [ ] Rotating calipers
- [ ] Visvalingam–Whyatt algorithm
- [ ] Chan's algorithm
- [ ] Melkman's algorithm
- [ ] Akl–Toussaint heuristic
- [ ] other: 

Bit Flip:
- [ ] Akl–Toussaint heuristic
- [ ] Bykat's algorithm
- [ ] Minkowski Portal Refinement
- [ ] Eddy's algorithm
- [ ] Teknomo–Fernandez algorithm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 31 |
| harvest | done | 17 |
| filter | done | 103 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 10 |
| obvious | done | 20 |
| recall | failed | 100 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 16/20 also have an acceptable tier. Not members: Incremental Delaunay insertion (A descriptive family phrase ('incremental insertion') rather than a name. Scope lists it as a sub-kind, but the named members (Bowyer–Watson, Lawson flip) are the answers. Tier would also be wrong for a generic approach. Conflicts with the scope list; the owner should rule.), Nievergelt–Preparata sweep (Nievergelt and Preparata (1982) wrote a plane-sweep paper, but the name 'Nievergelt–Preparata sweep' is not a standard method name. Unsure it is used as a named kind; the sweep paradigm is covered by Bentley–Ottmann and Shamos–Hoey.).

## Pipeline report

Generated 2026-11-29 02:46 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/computational-geometry-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Bykat's algorithm; Rotating calipers, Visvalingam–Whyatt algorithm, Chan's algorithm): the owner vets them
- scripts/bank/obvious-draft/computational-geometry-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 34, pass B kept 35 of 1232 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/computational-geometry-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 40/78 answers have a verified link (51%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 16/20 with acceptable tier |
| answer count | PASS | 78 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 8 | 8 |
| Race condition | 18 | 18 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computational-geometry-algorithm
_Name a computational geometry algorithm_

Works on my machine:
- [ ] Gift wrapping algorithm
- [ ] Rotating calipers
- [ ] Visvalingam–Whyatt algorithm
- [ ] Chan's algorithm
- [ ] Melkman's algorithm
- [ ] Akl–Toussaint heuristic
- [ ] other: 

Bit Flip:
- [ ] Akl–Toussaint heuristic
- [ ] Bykat's algorithm
- [ ] Minkowski Portal Refinement
- [ ] Eddy's algorithm
- [ ] Teknomo–Fernandez algorithm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 31 |
| harvest | done | 17 |
| filter | done | 103 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 10 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 32 |
| precision | done | 28 |
| report | running |  |

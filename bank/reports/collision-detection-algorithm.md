# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: collision, intersection, overlap, convex.

## collision-detection-algorithm

20 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| AABB tree | 0 | 21 | 24 | 0.80 | npe | counts | npe | — |
| octree | 0 | 17 | 40 | 0.80 | womm | pin | race | — |
| RAPID ⚠ counts said npe | 0 | 42 | 781 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| quadtree | 0 | 11 | 20 | 0.72 | npe | counts | off-by-one | — |
| GJK | 0 | 7 | 10 | 0.59 | npe | counts | off-by-one | — |
| uniform grid | 0 | 2 | 20 | 0.53 | leak | counts | npe | — |
| spatial hash | 0 | 6 | 6 | 0.51 | womm | pin | race | — |
| interval tree | 0 | 4 | 6 | 0.46 | heisenbug | judge | heisenbug | — |
| k-d tree | 0 | 1 | 8 | 0.37 | leak | judge | leak | — |
| separating axis theorem | 0 | 1 | 4 | 0.30 | off-by-one | judge | off-by-one | — |
| sweep and prune | 0 | 6 | 0 | 0.27 | off-by-one | judge | off-by-one | — |
| OBB tree | 0 | 1 | 2 | 0.23 | leak | judge | leak | — |
| conservative advancement | 0 | 1 | 1 | 0.18 | womm | pin | race | — |
| V-Clip | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| expanding polytope algorithm | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| Dobkin–Kirkpatrick hierarchy | 0 | 0 | 1 | 0.09 | bitflip | pin | heisenbug | — |
| Minkowski portal refinement ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lin–Canny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| swept AABB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Möller triangle–triangle intersection test ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): RAPID (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## collision-detection-algorithm
_Name a collision detection algorithm_

Works on my machine:
- [ ] octree
- [ ] spatial hash
- [ ] conservative advancement
- [ ] Lin-Canny closest features
- [ ] V-Clip
- [ ] RAPID
- [ ] other: 

Bit Flip:
- [ ] V-Clip
- [ ] Dobkin–Kirkpatrick hierarchy
- [ ] Lin–Canny
- [ ] Dobkin-Kirkpatrick hierarchy
- [ ] Minkowski portal refinement
- [ ] Möller triangle-triangle intersection test
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 15 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 8 |
| obvious | done | 10 |
| recall | failed | 234 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: Binary space partitioning (A general spatial partitioning tree whose purpose is partitioning and visibility, not collision detection. It is not in the scope's sub-kinds, and its tier would be wrong anyway.), interval tree (A general 1D stabbing and overlap data structure, not a named contact-detection method. Its purpose is generic interval querying, not geometric collision, and it is not in the scope's sub-kinds.).

## Pipeline report

Generated 2026-11-29 03:03 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/collision-detection-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Dobkin–Kirkpatrick hierarchy; octree, spatial hash, conservative advancement): the owner vets them
- scripts/bank/obvious-draft/collision-detection-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 20, pass B kept 21 of 219 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 48/51 real probe answers playable (94%); 0 Inbox-only, 3 added to the Inbox; misses: Verlet list, Time of impact, Bounding volume test tree (design/recall/collision-detection-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 16/46 answers have a verified link (35%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 46 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 6 | 6 |
| Race condition | 8 | 8 |
| Heisenbug | 20 | 20 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## collision-detection-algorithm
_Name a collision detection algorithm_

Works on my machine:
- [ ] octree
- [ ] spatial hash
- [ ] conservative advancement
- [ ] Lin-Canny closest features
- [ ] V-Clip
- [ ] RAPID
- [ ] other: 

Bit Flip:
- [ ] V-Clip
- [ ] Dobkin–Kirkpatrick hierarchy
- [ ] Lin–Canny
- [ ] Dobkin-Kirkpatrick hierarchy
- [ ] Minkowski portal refinement
- [ ] Möller triangle-triangle intersection test
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 15 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 8 |
| obvious | done | 10 |
| recall | done | 24 |
| dupes | done | 0 |
| links | done | 23 |
| precision | done | 37 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Verlet list.
- Folded into an existing answer as an alias (1): Time of impact -> conservative advancement.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:19 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Gilbert–Johnson–Keerthi distance algorithm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 4.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Dynamic Plane Shifting BSP Traversal.
- Folded into an existing answer as an alias (1): Lin-Canny Closest Features Algorithm -> Lin–Canny.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:14 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 7/8; flagged (stayed in the Inbox): O'Rourke convex polygon intersection (O'Rourke's algorithm computes the intersection region of two convex polygons, not an overlap or collision test; it is a computational geometry construction, so out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (7): Box pruning, Bridson continuous collision detection, Devillers–Guigue triangle test, Muller–Preparata algorithm, Multi-SAP, Speculative contacts, Voxmap-PointShell.
- Folded into an existing answer as an alias (3): Cameron's enhanced GJK -> GJK, Gottschalk OBB overlap test -> separating axis theorem, Optimized spatial hashing -> spatial hash.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:03 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 0/1; flagged (stayed in the Inbox): O'Rourke convex polygon intersection (O'Rourke's linear-time convex polygon intersection is a real algorithm (Computational Geometry in C), but it computes the intersection region of two polygons, and it is a single pairwise test rather than a named collision detection method. No source line or article supports it, and the evidence is only a model's memory. The scope also excludes single pair tests.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:56 UTC (Sonnet; its 29 unsure to Opus, which answered 29; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (40): O'Rourke convex polygon intersection, Additive CCD, Automatic box pruning, BVTT front tracking, Bernstein sign classification, BoxTree, C2A, CInDeR, DCOL, Growth distance, Guigue-Devillers triangle-triangle test, H-COLLIDE, H-Walk, HPCCD, Image-space collision detection, Inner sphere tree, Interval root finder, Multi box pruning, NBS contact detection, Normal cone culling, OPCODE, PIVOT, Provot's cubic CCD, Q-Collide, Quick-CULLIDE, QuickCD, RECODE, RSS tree, Representative triangles, SOLID, Signed distance field collision, Signed volumes method, TightCCD, gProximity, openGJK, DEFORMCD, Discrete Voronoi Diagrams (DVD), IMMPACT, Self-CCD, SWIFT++.
- Folded into an existing answer as an alias (7): Enhanced GJK -> GJK, Hierarchical grid -> uniform grid, Incremental sweep and prune -> sweep and prune, gSaP -> sweep and prune, Adaptive k-d tree -> k-d tree, Dynamic BVH -> AABB tree, Implicit k-d tree -> k-d tree.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 15.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Interval root finder CCD -> Interval root finder.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/collision-detection-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

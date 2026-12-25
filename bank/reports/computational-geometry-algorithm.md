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
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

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

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:20 UTC (Sonnet; precision check 6/10; flagged (stayed in the Inbox): Kabsch algorithm (Kabsch computes the optimal rotation aligning two point sets (RMSD), and is listed under Computational geometry on Wikipedia. It operates on point sets, so it is a member. Tier: known to bioinformatics/graphics people, so Leak is a bit high but plausible.); Warnock algorithm (Warnock is a hidden-surface/visibility rendering algorithm using area subdivision; it is a graphics rendering method, not computational geometry as scoped.); Newell's algorithm (Newell's algorithm is a painter's-style hidden-surface rendering method; it is a graphics visibility algorithm, out of scope despite the list placement.); Beam tracing (Beam tracing is a rendering/acoustics method for propagating beams, a graphics algorithm rather than a computational geometry method on points, segments or polygons; out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (6): Nicholl–Lee–Nicholl algorithm, marching cubes, marching squares, marching tetrahedra, Jump-and-Walk algorithm, Sweep and prune.
- Folded into an existing answer as an alias (1): Cohen–Sutherland line clipping -> Cohen–Sutherland algorithm.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 21.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 12:23 UTC (Sonnet; precision check 4/10; flagged (stayed in the Inbox): Newell's algorithm (Painter's-style hidden-surface rendering algorithm; graphics visibility, out of scope.); Beam tracing (Graphics rendering technique (Wikipedia Computer graphics algorithms category); not a geometric computation on points/segments/polygons per scope; raster/shading-adjacent.); Best bin first (Approximate nearest-neighbour search over kd-trees (used in SIFT); not a geometric algorithm on points/polygons as scoped, mostly a data-structure search without geometry-algorithm standing.); Warnock algorithm (Hidden-surface/area subdivision rendering algorithm; raster/graphics visibility, not a computational geometry algorithm per scope.); Kirkpatrick's point location algorithm (Kirkpatrick's hierarchy is a real point location method (scope sub-kind), but this entry's evidence is the hull listing 'Kirkpatrick' and Kirkpatrick–Seidel; duplicates/conflates with the Kirkpatrick–Seidel entry and the alias is a bare surname.); Kabsch algorithm (Optimal rotation alignment of point sets (RMSD); listed under Wikipedia computational geometry list, but it is point set registration, borderline. Accepting as a method on points: treat as member is arguable; judged out as not a classic geometric problem.))

- Accepted into their suggested tiers as (auto), no source names them (4): Graham–Yao algorithm, Monotone polygon triangulation, Snap Rounding, Kirkpatrick–Seidel convex hull algorithm.
- Folded into an existing answer as an alias (1): Vatti clipping algorithm -> Vatti clipping.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 140.
- Left for you in the Inbox: 26 (26 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Best bin first, Bitonic tour, Kabsch algorithm, Kirkpatrick's point location algorithm, Newell's algorithm, Boustrophedon cell decomposition, Catmull–Clark subdivision, Delaunay refinement, Greedy triangulation, Greiner–Hormann clipping, Iterative closest point, Kinetic closest pair, Kinetic convex hull, Kinetic smallest enclosing disk, Loop subdivision, Newest vertex bisection, Progressive meshes, Tutte embedding.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 2.
- Left for you in the Inbox: 30 (30 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:26 UTC (Sonnet; its 22 unsure to Opus, which answered 21; precision check 7/10, second sample 2/2; flagged (stayed in the Inbox): RANSAC (Random sample consensus is a general robust model-fitting method from statistics and vision, not a geometric algorithm on points, segments, polygons or meshes, though it is listed under Computational geometry in the Wikipedia list of algorithms. Borderline, but it is a general estimation method.); Local convex hull (Wikipedia article is about a hull object (a local convex hull of a point set), not clearly a named method; the object named alone is out per the scope.); Warnock algorithm (Hidden-surface area subdivision algorithm in graphics; it is a raster/visibility rendering method, not a geometric computation on points, segments or polygons in the sense of the scope. Leaning out.))

- Accepted into their suggested tiers as (auto), no source names them (9): Beam tracing, Ray casting, Optimal Transportation Curve Reconstruction, Kinetic space partition, Seidel's algorithm, Kinetic Surface Reconstruction, Discrete skeleton evolution, Grassfire transform, Jump flooding algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 16.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:16 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 7/10, second sample 7/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Mulmuley's segment intersection (Mulmuley's randomized incremental intersection algorithm exists but this is a descriptive phrase, not a name experts use as such; unsure.); Megiddo's algorithm (Ambiguous: Megiddo's prune-and-search covers linear programming in fixed dimension and parametric search, not a single geometric algorithm name; unsure it is a distinct geometric entry.); Zhao–Saalfeld (Zhao–Saalfeld is a known line-clipping algorithm for polygon clipping with a Wikipedia mention? Not certain; unsure it exists as a named algorithm, so reject.); Sloan's algorithm (Sloan's algorithm is a graph/matrix bandwidth and profile reordering algorithm, not computational geometry. Sloan also has a Delaunay-related paper, but the name refers to the reordering.))

- Accepted into their suggested tiers as (auto), no source names them (14): Warnock algorithm, Kinetic Shape Partition, Chaikin's algorithm, Chazelle–Edelsbrunner algorithm, Clarkson–Shor algorithm, Lang simplification, Lee–Preparata chain method, Maillot clipping, O'Rourke's minimum bounding box, Opheim simplification, Quadric error metrics, Ritter's bounding sphere, Sarnak–Tarjan persistent point location, Seidel's triangulation algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 2.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:59 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (67): Clarkson–Shor segment intersection, Zhao–Saalfeld, 4-Points Congruent Sets, Akenine-Möller triangle-box overlap test, As-Rigid-As-Possible deformation (ARAP), Baldwin–Weber, Bern–Eppstein–Gilbert quadtree meshing, Butterfly subdivision, Chazelle's linear-time polygon triangulation, Chen–Han algorithm, Clarkson's randomized linear programming, Cocone, Crust algorithm, Cubical marching squares, Curless–Levoy, DistMesh, Doo–Sabin subdivision, Dual marching cubes, Extended marching cubes, Fast marching method, Felkel–Obdržálek straight skeleton, Flying edges, Go-ICP, Greedy projection triangulation, Guibas–Hershberger shortest path, Guigue–Devillers, Heat method, Hershberger–Suri shortest path, Least squares conformal maps, Lee's visibility graph algorithm, Lindstrom–Turk simplification, Li–Openshaw, Lo–Matoušek–Steiger ham sandwich algorithm, MMP algorithm, Marching Cubes 33, Martínez–Rueda clipping, Matoušek–Sharir–Welzl algorithm, Möller triangle–triangle test, Overmars–Welzl visibility graph, Poisson surface reconstruction, Power Crust, Schneider's curve fitting algorithm, Screened Poisson surface reconstruction, Super4PCS, Taubin smoothing, Tight Cocone, Transvoxel algorithm, Umeyama's method, Vector heat method, Wang–Müller, Woop's watertight ray-triangle intersection, Xin–Wang algorithm, Zhao–Saalfeld simplification, Advancing front method, Ball-pivoting algorithm, Coherent point drift, Conservative advancement, Dual contouring, Funnel algorithm, Generalized ICP, k-nearest concave hull, Normal distributions transform, Paving, Polylabel, Sliver exudation, Surface nets, Topological sweep.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Chazelle's linear-time polygon triangulation.
- Folded into an existing answer as an alias (2): 4PCS -> 4-Points Congruent Sets, Watertight ray-triangle intersection -> Woop's watertight ray-triangle intersection.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-geometry-algorithm.md: 5.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

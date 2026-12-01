# Scoring: computational-geometry-algorithm (Name a computational geometry algorithm)

77 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 5 (6%) | 6 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 3 (4%) | 3 | 0 |
| heisenbug | 65 (84%) | 64 | 0 |

Same tier as today: 76/77 (99%).

## Off-by-one (2)

Graham scan 3.4 [933c 34q 0f 0s], Crossing number test 2.6 [1610c 0q 0f 0s]

## Null pointer exception (5)

Even–odd rule 2.4 [449c 0q 0f 0s], Gift wrapping algorithm 2.3 [624c 0q 0f 0s], Cohen–Sutherland algorithm 2.1 [620c 0q 0f 0s], Winding number test 2.0 [2085c 0q 0f 0s], Sweep line algorithm 2.0* [0c 2q 0f 0s]

## Memory leak (2)

Ramer–Douglas–Peucker algorithm 1.7 [5981c 20q 0f 0s], Cox–de Boor algorithm 0.6 [6061c 0q 0f 0s]

## Race condition (3)

Möller–Trumbore intersection algorithm 1.4 [1597c 0q 0f 0s], Minkowski sum collision test 1.3 [2504c 0q 0f 0s], Gilbert–Johnson–Keerthi distance algorithm 1.0 [1506c 0q 0f 0s]

## Heisenbug (65)

Quickhull 1.7 [460c 0q 0f 0s], Fortune's algorithm 1.7 [754c 0q 0f 0s], Sutherland–Hodgman algorithm 1.7 [1156c 0q 0f 0s], Nonzero-rule 1.6 [0c 0q 0f 0s], Lloyd's algorithm 1.6 [1433c 0q 0f 0s], Ear clipping 1.6 [0c 0q 0f 0s], Rotating calipers 1.5 [511c 0q 0f 0s], Liang–Barsky algorithm 1.5 [427c 0q 0f 0s], Cyrus–Beck 1.4 [116c 0q 0f 0s], Incremental Delaunay insertion 1.4 [0c 0q 0f 0s], Fan triangulation 1.4 [0c 0q 0f 0s], Slab method 1.3 [667c 0q 0f 0s], Andrew's monotone chain 1.3 [0c 0q 0f 0s], Bentley–Ottmann algorithm 1.3 [457c 0q 0f 0s], Welzl's algorithm 1.2 [735c 0q 0f 0s], Farthest-first traversal 1.2 [143c 0q 0f 0s], Laplacian smoothing 1.2 [418c 0q 0f 0s], Prune and search 1.2 [0c 0q 0f 0s], Marching triangles 1.1 [0c 0q 0f 0s], Geometric hashing 1.1 [210c 0q 0f 0s], De Casteljau's algorithm 1.0 [1316c 0q 0f 0s], Chan's algorithm 1.0 [368c 0q 0f 0s], Bowyer–Watson algorithm 0.9 [649c 0q 0f 0s], Lawson flip 0.9 [0c 0q 0f 0s], Weiler–Atherton 0.9 [269c 0q 0f 0s], Lin–Canny 0.8 [0c 0q 0f 0s], Cone algorithm 0.8 [0c 0q 0f 0s], V-Clip 0.8 [0c 0q 1f 0s], Minkowski Portal Refinement 0.8 [0c 0q 0f 0s], Ruppert's refinement 0.8 [0c 0q 0f 0s], Vatti clipping 0.8 [193c 0q 0f 0s], Expanding polytope algorithm 0.8 [0c 0q 0f 0s], Akl–Toussaint heuristic 0.7 [0c 0q 0f 0s], Visvalingam–Whyatt algorithm 0.7 [620c 0q 0f 0s], Greedy geometric spanner 0.7 [0c 0q 0f 0s], Hertel–Mehlhorn 0.7 [0c 0q 0f 0s], Melkman's algorithm 0.6 [0c 0q 0f 0s], Shamos-Hoey 0.6 [0c 0q 0f 0s], Garey–Johnson–Preparata–Tarjan triangulation 0.6 [0c 0q 0f 0s], Seidel's linear programming 0.6 [0c 0q 0f 0s], Nievergelt–Preparata sweep 0.6 [0c 0q 0f 0s], Greiner–Hormann 0.6 [198c 0q 0f 0s], Balaban's segment intersection 0.6 [0c 0q 0f 0s], Imai–Iri 0.6 [0c 0q 0f 0s], De Boor's algorithm 0.6 [767c 0q 0f 0s], Delaunay tessellation field estimator 0.6 [149c 0q 0f 0s], Lee–Schachter 0.6 [0c 0q 0f 0s], Megiddo's prune and search 0.6 [0c 0q 0f 0s], Chazelle's triangulation 0.5 [0c 0q 0f 0s], Guibas–Stolfi 0.5 [0c 0q 0f 0s], Seidel's trapezoidal decomposition 0.5 [0c 0q 0f 0s], Kirkpatrick–Seidel algorithm 0.5 [0c 0q 0f 0s], Eddy's algorithm 0.5 [0c 0q 0f 0s], Kirkpatrick's hierarchy 0.4 [0c 0q 0f 0s], Overmars–van Leeuwen 0.4 [0c 0q 0f 0s], Preparata–Hong 0.4 [0c 0q 0f 0s], Reumann–Witkam 0.3 [0c 0q 0f 0s], Badouel intersection algorithm 0.3 [0c 0q 0f 0s], Dwyer's algorithm 0.3 [0c 0q 0f 0s], Chew's first algorithm 0.3 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

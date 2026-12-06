# Scoring: computational-geometry-algorithm (Name a computational geometry algorithm)

77 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 5 (6%) | 5 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 67 (87%) | 67 | 0 |

Same tier as today: 77/77 (100%).

## Off-by-one (2)

Graham scan 3.4 [933c 34q 0f 0s 0p], crossing number test 2.6 [0c 0q 0f 0s 0p]

## Null pointer exception (5)

even–odd rule 2.4 [449c 0q 0f 0s 0p], gift wrapping algorithm 2.3 [624c 0q 0f 0s 0p], Cohen–Sutherland algorithm 2.1 [620c 0q 0f 0s 0p], winding number test 2.0 [0c 0q 0f 0s 0p], sweep line algorithm 2.0* [0c 2q 0f 0s 0p]

## Memory leak (1)

Ramer–Douglas–Peucker algorithm 1.7 [5981c 20q 0f 0s 9p]

## Race condition (2)

Möller–Trumbore intersection algorithm 1.4 [1597c 0q 0f 0s 0p], Gilbert–Johnson–Keerthi distance algorithm 1.0 [1506c 0q 0f 0s 1p]

## Heisenbug (67)

Quickhull 1.7 [460c 0q 0f 0s 0p], Fortune's algorithm 1.7 [754c 0q 0f 0s 0p], Sutherland–Hodgman algorithm 1.7 [1156c 0q 0f 0s 3p], nonzero-rule 1.6 [0c 0q 0f 0s 0p], Lloyd's algorithm 1.6 [1433c 0q 0f 0s 0p], ear clipping 1.6 [0c 0q 0f 0s 5p], rotating calipers 1.5 [511c 0q 0f 0s 0p], Liang–Barsky algorithm 1.5 [427c 0q 0f 0s 0p], Cyrus–Beck 1.4 [116c 0q 0f 0s 0p], incremental Delaunay insertion 1.4 [0c 0q 0f 0s 0p], fan triangulation 1.4 [0c 0q 0f 0s 0p], slab method 1.3 [667c 0q 0f 0s 0p], Andrew's monotone chain 1.3 [0c 0q 0f 0s 0p], Bentley–Ottmann algorithm 1.3 [457c 0q 0f 0s 1p], Minkowski sum collision test 1.3 [0c 0q 0f 0s 0p], Welzl's algorithm 1.2 [735c 0q 0f 0s 1p], farthest-first traversal 1.2 [143c 0q 0f 0s 0p], Laplacian smoothing 1.2 [418c 0q 0f 0s 0p], prune and search 1.2 [0c 0q 0f 0s 0p], marching triangles 1.1 [0c 0q 0f 0s 1p], geometric hashing 1.1 [210c 0q 0f 0s 0p], De Casteljau's algorithm 1.0 [1316c 0q 0f 0s 10p], Chan's algorithm 1.0 [368c 0q 0f 0s 0p], Bowyer–Watson algorithm 0.9 [649c 0q 0f 0s 1p], Lawson flip 0.9 [0c 0q 0f 0s 0p], Weiler–Atherton 0.9 [269c 0q 0f 0s 0p], Lin–Canny 0.8 [0c 0q 0f 0s 0p], cone algorithm 0.8 [0c 0q 0f 0s 0p], V-Clip 0.8 [0c 0q 1f 0s 0p], Minkowski Portal Refinement 0.8 [0c 0q 0f 0s 0p], Bykat's algorithm 0.8 [0c 0q 0f 0s 0p], Ruppert's refinement 0.8 [0c 0q 0f 0s 0p], Vatti clipping 0.8 [193c 0q 0f 0s 0p], expanding polytope algorithm 0.8 [0c 0q 0f 0s 0p], Akl–Toussaint heuristic 0.7 [0c 0q 0f 0s 0p], Visvalingam–Whyatt algorithm 0.7 [620c 0q 0f 0s 1p], greedy geometric spanner 0.7 [0c 0q 0f 0s 0p], Hertel–Mehlhorn 0.7 [0c 0q 0f 0s 0p], Melkman's algorithm 0.6 [0c 0q 0f 0s 0p], Shamos-Hoey 0.6 [0c 0q 0f 0s 0p], Cox–de Boor algorithm 0.6 [0c 0q 0f 0s 0p], Garey–Johnson–Preparata–Tarjan triangulation 0.6 [0c 0q 0f 0s 0p], Seidel's linear programming 0.6 [0c 0q 0f 0s 0p], Nievergelt–Preparata sweep 0.6 [0c 0q 0f 0s 0p], Greiner–Hormann 0.6 [198c 0q 0f 0s 0p], Balaban's segment intersection 0.6 [0c 0q 0f 0s 0p], Imai–Iri 0.6 [0c 0q 0f 0s 0p], De Boor's algorithm 0.6 [767c 0q 0f 0s 0p], Delaunay tessellation field estimator 0.6 [149c 0q 0f 0s 0p], Lee–Schachter 0.6 [0c 0q 0f 0s 0p], Megiddo's prune and search 0.6 [0c 0q 0f 0s 0p], Guibas–Stolfi 0.5 [0c 0q 0f 0s 0p], Seidel's trapezoidal decomposition 0.5 [0c 0q 0f 0s 0p], Kirkpatrick–Seidel algorithm 0.5 [0c 0q 0f 0s 0p], Eddy's algorithm 0.5 [0c 0q 0f 0s 0p], Kirkpatrick's hierarchy 0.4 [0c 0q 0f 0s 0p], Overmars–van Leeuwen 0.4 [0c 0q 0f 0s 0p], Preparata–Hong 0.4 [0c 0q 0f 0s 0p], Reumann–Witkam 0.3 [0c 0q 0f 0s 0p], Badouel intersection algorithm 0.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

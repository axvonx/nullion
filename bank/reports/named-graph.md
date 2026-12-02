# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graph, vertices, network.

## named-graph

310 candidates; 88 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| tree | 49 | 8097 | 11950 | 1.00 | off-by-one | counts | off-by-one | — |
| spanning tree | 6 | 1070 | 1265 | 0.83 | npe | counts | npe | — |
| expander graph ⚠ counts said npe | 3 | 746 | 5027 | 0.83 | race | judge (override) | race | — |
| dependency graph | 12 | 773 | 792 | 0.82 | npe | counts | npe | — |
| knowledge graph | 0 | 16362 | 7181 | 0.80 | npe | counts | leak | — |
| directed acyclic graph | 3 | 757 | 1930 | 0.78 | npe | counts | off-by-one | — |
| mesh network | 2 | 5638 | 346 | 0.77 | npe | counts | npe | — |
| call graph | 9 | 376 | 437 | 0.76 | npe | counts | npe | — |
| directed graph | 0 | 2652 | 3178 | 0.74 | npe | counts | npe | — |
| bipartite graph | 0 | 2948 | 2349 | 0.73 | npe | counts | off-by-one | — |
| planar graph | 0 | 3427 | 1764 | 0.73 | npe | counts | npe | — |
| Erdős–Rényi model | 0 | 2234 | 2023 | 0.71 | npe | counts | npe | — |
| forest | 0 | 1383 | 3123 | 0.71 | npe | counts | npe | — |
| hypergraph | 0 | 1688 | 2093 | 0.70 | npe | counts | npe | — |
| regular graph | 0 | 1746 | 840 | 0.66 | npe | counts | npe | — |
| star graph | 2 | 701 | 257 | 0.66 | npe | counts | npe | — |
| complete graph | 0 | 1040 | 987 | 0.65 | npe | counts | off-by-one | — |
| factor graph ⚠ counts said npe | 0 | 960 | 881 | 0.64 | race | judge (override) | race | — |
| ring topology | 3 | 648 | 92 | 0.63 | npe | counts | npe | — |
| collaboration graph ⚠ counts said npe | 0 | 1412 | 475 | 0.63 | race | judge (override) | race | — |
| oriented graph ⚠ counts said npe | 2 | 353 | 185 | 0.61 | race | judge (override) | race | — |
| control flow graph | 0 | 845 | 533 | 0.61 | npe | counts | npe | — |
| citation graph | 0 | 562 | 663 | 0.60 | npe | counts | leak | — |
| scale-free network | 0 | 607 | 543 | 0.59 | npe | counts | npe | — |
| chordal graph | 0 | 676 | 420 | 0.59 | npe | counts | leak | — |
| line graph | 0 | 744 | 367 | 0.58 | npe | counts | leak | — |
| interval graph | 0 | 652 | 399 | 0.58 | npe | counts | leak | — |
| intersection graph ⚠ counts said npe | 0 | 584 | 430 | 0.58 | race | judge (override) | race | — |
| hypercube graph | 0 | 625 | 374 | 0.58 | npe | counts | npe | — |
| molecular graph ⚠ counts said npe | 0 | 404 | 554 | 0.57 | race | judge (override) | race | — |
| complete bipartite graph | 0 | 502 | 392 | 0.57 | npe | counts | npe | — |
| Cayley graph ⚠ counts said npe | 0 | 843 | 217 | 0.56 | race | judge (override) | race | — |
| cubic graph | 0 | 681 | 225 | 0.56 | leak | counts | leak | — |
| signed graph ⚠ counts said leak | 0 | 615 | 221 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| two-graph ⚠ counts said leak | 0 | 150 | 685 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| small-world network | 0 | 372 | 256 | 0.53 | leak | counts | npe | — |
| grid graph | 0 | 333 | 283 | 0.53 | leak | counts | npe | — |
| Steiner tree | 0 | 262 | 350 | 0.53 | leak | counts | race | — |
| outerplanar graph | 0 | 405 | 194 | 0.53 | leak | counts | race | — |
| stochastic block model | 0 | 115 | 635 | 0.52 | leak | counts | leak | — |
| split graph | 0 | 237 | 262 | 0.51 | leak | counts | race | — |
| perfect graph | 0 | 386 | 143 | 0.51 | leak | counts | leak | — |
| multigraph | 0 | 143 | 337 | 0.50 | leak | counts | npe | — |
| random geometric graph | 0 | 205 | 208 | 0.50 | leak | counts | leak | — |
| unit disk graph | 0 | 285 | 150 | 0.50 | leak | counts | race | — |
| triangle-free graph | 0 | 271 | 150 | 0.50 | leak | counts | race | — |
| claw-free graph | 0 | 388 | 95 | 0.49 | leak | counts | race | — |
| permutation graph | 0 | 254 | 125 | 0.48 | leak | counts | race | — |
| de Bruijn graph | 0 | 295 | 105 | 0.48 | leak | counts | leak | — |
| multipartite graph | 0 | 315 | 98 | 0.48 | leak | counts | leak | — |
| tournament | 0 | 118 | 258 | 0.48 | leak | counts | leak | — |
| path graph | 0 | 204 | 149 | 0.48 | leak | counts | npe | — |
| cluster graph | 0 | 172 | 167 | 0.48 | leak | counts | race | — |
| mixed graph ⚠ counts said leak | 0 | 227 | 110 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| series–parallel graph | 0 | 209 | 105 | 0.47 | leak | counts | race | — |
| binary tree ⚠ counts said leak | 0 | 99 | 209 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| cactus graph | 0 | 144 | 142 | 0.46 | leak | counts | race | — |
| circular-arc graph | 0 | 213 | 85 | 0.46 | leak | counts | race | — |
| comparability graph | 0 | 125 | 139 | 0.46 | leak | counts | race | — |
| random regular graph | 0 | 159 | 106 | 0.45 | leak | counts | race | — |
| circulant graph | 0 | 288 | 56 | 0.45 | leak | counts | race | — |
| Tanner graph | 0 | 80 | 194 | 0.45 | leak | counts | race | — |
| cograph | 0 | 80 | 189 | 0.45 | leak | counts | race | — |
| strongly regular graph | 0 | 187 | 80 | 0.45 | leak | counts | race | — |
| block graph | 0 | 140 | 104 | 0.45 | leak | counts | race | — |
| threshold graph | 0 | 153 | 88 | 0.44 | leak | counts | race | — |
| bond graph | 0 | 399 | 32 | 0.44 | leak | counts | race | — |
| symmetric graph ⚠ counts said leak | 0 | 215 | 58 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| syntax tree | 0 | 41 | 289 | 0.44 | leak | counts | npe | — |
| Petersen graph | 0 | 219 | 51 | 0.44 | leak | counts | npe | — |
| Hamiltonian graph | 0 | 200 | 48 | 0.43 | leak | counts | race | — |
| Reeb graph | 0 | 140 | 68 | 0.43 | leak | counts | race | — |
| configuration model | 0 | 51 | 181 | 0.43 | leak | counts | leak | — |
| circle graph | 0 | 119 | 73 | 0.42 | leak | counts | race | — |
| distance-hereditary graph | 0 | 140 | 61 | 0.42 | leak | counts | race | — |
| distance-regular graph | 0 | 291 | 29 | 0.42 | leak | counts | race | — |
| quantum graph ⚠ counts said leak | 0 | 114 | 68 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| Kneser graph | 0 | 160 | 41 | 0.41 | leak | counts | race | — |
| fat tree | 0 | 114 | 57 | 0.41 | leak | counts | leak | — |
| Hamming graph | 0 | 114 | 52 | 0.41 | leak | counts | race | — |
| cycle graph ⚠ counts said leak | 0 | 60 | 89 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| caterpillar tree | 0 | 50 | 100 | 0.40 | leak | counts | race | — |
| Ramanujan graph | 0 | 93 | 54 | 0.40 | leak | counts | race | — |
| trie | 1 | 20 | 59 | 0.39 | leak | counts | npe | — |
| median graph | 0 | 128 | 34 | 0.39 | leak | counts | race | — |
| vertex-transitive graph | 0 | 126 | 33 | 0.39 | leak | counts | race | — |
| flip graph ⚠ counts said leak | 0 | 59 | 64 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| random tree | 0 | 31 | 114 | 0.38 | leak | counts | race | — |
| Johnson graph | 0 | 80 | 41 | 0.38 | leak | counts | race | — |
| arborescence | 0 | 30 | 102 | 0.38 | leak | counts | race | — |
| signal-flow graph | 0 | 97 | 32 | 0.38 | leak | counts | race | — |
| generalized Petersen graph | 0 | 155 | 19 | 0.37 | leak | counts | race | — |
| k-tree ⚠ counts said leak | 0 | 66 | 43 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Halin graph | 0 | 100 | 27 | 0.37 | leak | counts | race | — |
| Bianconi–Barabási model ⚠ counts said leak | 0 | 22 | 114 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Clos network | 0 | 176 | 14 | 0.37 | leak | counts | race | — |
| bidirected graph ⚠ counts said leak | 0 | 58 | 42 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| program dependence graph | 0 | 67 | 32 | 0.36 | leak | counts | race | — |
| asteroidal triple-free graph ⚠ counts said leak | 0 | 68 | 28 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| chordal bipartite graph ⚠ counts said leak | 0 | 45 | 41 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| strongly chordal graph ⚠ counts said leak | 0 | 49 | 37 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| convex bipartite graph ⚠ counts said leak | 0 | 61 | 29 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Eulerian graph | 0 | 66 | 26 | 0.35 | leak | counts | race | — |
| modular graph ⚠ counts said leak | 0 | 43 | 38 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| toroidal graph ⚠ counts said leak | 0 | 80 | 20 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| zero-divisor graph ⚠ counts said leak | 0 | 112 | 14 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| well-covered graph ⚠ counts said leak | 0 | 58 | 26 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| snark | 0 | 29 | 51 | 0.34 | leak | counts | race | — |
| linear forest ⚠ counts said leak | 0 | 39 | 38 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| wheel graph | 0 | 35 | 27 | 0.32 | leak | counts | npe | — |
| pancake graph ⚠ counts said leak | 0 | 90 | 10 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| Kronecker graph | 0 | 34 | 26 | 0.32 | race | counts | race | — |
| polytree | 0 | 20 | 43 | 0.32 | race | counts | race | — |
| asymmetric graph | 0 | 39 | 22 | 0.32 | race | counts | heisenbug | — |
| Merkle tree ⚠ counts said race | 0 | 20 | 42 | 0.32 | npe | judge (override) | npe | — |
| commuting graph | 0 | 56 | 15 | 0.32 | race | counts | heisenbug | — |
| hypertree | 0 | 13 | 54 | 0.31 | race | counts | heisenbug | — |
| Grassmann graph | 0 | 40 | 18 | 0.31 | race | counts | heisenbug | — |
| even-hole-free graph | 0 | 34 | 21 | 0.31 | race | counts | heisenbug | — |
| shuffle-exchange network | 0 | 96 | 7 | 0.31 | race | counts | race | — |
| data dependence graph | 0 | 31 | 21 | 0.31 | race | counts | race | — |
| friendship graph | 0 | 27 | 23 | 0.30 | race | counts | race | — |
| Chang graphs | 0 | 13 | 43 | 0.30 | race | counts | heisenbug | — |
| Paley graph | 0 | 40 | 14 | 0.30 | race | counts | race | — |
| word-representable graph | 0 | 24 | 22 | 0.30 | race | counts | heisenbug | — |
| arrangement graph | 0 | 81 | 6 | 0.30 | race | counts | heisenbug | — |
| apex graph | 0 | 14 | 33 | 0.29 | race | counts | heisenbug | — |
| complement graph | 0 | 15 | 30 | 0.29 | race | counts | leak | — |
| and-inverter graph | 0 | 13 | 34 | 0.29 | race | counts | race | — |
| gain graph | 0 | 35 | 12 | 0.29 | race | counts | heisenbug | — |
| Mycielskian | 0 | 66 | 6 | 0.29 | race | counts | heisenbug | — |
| ladder graph | 0 | 24 | 17 | 0.28 | race | counts | race | — |
| Laman graph | 0 | 27 | 15 | 0.28 | race | counts | heisenbug | — |
| hierarchical navigable small world | 0 | 8 | 48 | 0.28 | race | counts | race | — |
| B-tree | 0 | 11 | 30 | 0.28 | race | counts | leak | — |
| B+ tree | 0 | 11 | 30 | 0.28 | race | counts | leak | — |
| Apollonian network | 0 | 20 | 16 | 0.27 | race | counts | race | — |
| Sierpiński graph | 0 | 49 | 6 | 0.27 | race | counts | heisenbug | — |
| Moore graph | 0 | 36 | 8 | 0.27 | race | counts | heisenbug | — |
| partial cube | 0 | 16 | 18 | 0.27 | race | counts | race | — |
| cop-win graph | 0 | 20 | 14 | 0.27 | race | counts | heisenbug | — |
| biregular graph | 0 | 20 | 14 | 0.27 | race | counts | heisenbug | — |
| odd graph | 0 | 36 | 7 | 0.26 | race | counts | race | — |
| geodetic graph | 0 | 23 | 11 | 0.26 | race | counts | heisenbug | — |
| disjunctive graph | 0 | 22 | 11 | 0.26 | race | counts | heisenbug | — |
| Trémaux tree | 0 | 9 | 26 | 0.26 | race | counts | heisenbug | — |
| null graph | 0 | 4 | 51 | 0.26 | race | counts | race | — |
| Hanoi graph | 0 | 30 | 7 | 0.26 | race | counts | heisenbug | — |
| Turán graph | 0 | 16 | 13 | 0.26 | race | counts | race | — |
| quiver | 0 | 5 | 36 | 0.25 | race | counts | race | — |
| game tree ⚠ counts said race | 0 | 7 | 26 | 0.25 | npe | judge (override) | npe | — |
| self-complementary graph | 0 | 43 | 4 | 0.25 | race | counts | heisenbug | — |
| binary search tree ⚠ counts said race | 0 | 4 | 40 | 0.25 | npe | judge (override) | npe | — |
| edge-transitive graph | 0 | 22 | 8 | 0.25 | race | counts | heisenbug | — |
| trivially perfect graph | 0 | 7 | 24 | 0.25 | race | counts | heisenbug | — |
| dually chordal graph | 0 | 18 | 9 | 0.24 | race | counts | heisenbug | — |
| dominator tree | 0 | 7 | 20 | 0.24 | race | counts | race | — |
| implication graph | 0 | 14 | 10 | 0.24 | race | counts | race | — |
| hypohamiltonian graph | 0 | 22 | 6 | 0.24 | race | counts | heisenbug | — |
| supersingular isogeny graph | 0 | 23 | 5 | 0.23 | race | counts | heisenbug | — |
| fan graph | 0 | 16 | 7 | 0.23 | race | counts | race | — |
| folded cube graph | 0 | 24 | 4 | 0.22 | race | counts | heisenbug | — |
| distance-transitive graph | 0 | 29 | 3 | 0.22 | race | counts | heisenbug | — |
| cube-connected cycles | 0 | 28 | 3 | 0.22 | race | counts | heisenbug | — |
| tadpole graph | 0 | 9 | 10 | 0.22 | heisenbug | counts | race | — |
| queen's graph | 0 | 21 | 4 | 0.22 | heisenbug | counts | race | — |
| bus topology | 1 | 8 | 2 | 0.21 | npe | judge | npe | — |
| Ptolemaic graph | 0 | 15 | 5 | 0.21 | heisenbug | counts | heisenbug | — |
| partial k-tree | 0 | 15 | 5 | 0.21 | heisenbug | counts | heisenbug | — |
| parity graph | 0 | 23 | 3 | 0.21 | heisenbug | counts | heisenbug | — |
| lollipop graph | 0 | 10 | 7 | 0.21 | heisenbug | counts | race | — |
| voltage graph | 0 | 16 | 4 | 0.21 | heisenbug | counts | heisenbug | — |
| pancyclic graph | 0 | 27 | 2 | 0.21 | heisenbug | counts | heisenbug | — |
| rook's graph | 0 | 10 | 6 | 0.20 | heisenbug | counts | race | — |
| Hasse diagram ⚠ counts said heisenbug | 0 | 2 | 22 | 0.20 | leak | judge (override) | leak | — |
| book graph | 0 | 7 | 7 | 0.19 | race | judge | race | — |
| flower snark | 0 | 9 | 5 | 0.19 | heisenbug | judge | heisenbug | — |
| Meyniel graph | 0 | 10 | 4 | 0.19 | heisenbug | counts | heisenbug | — |
| crown graph | 0 | 5 | 8 | 0.19 | race | judge | race | — |
| butterfly graph | 0 | 17 | 2 | 0.19 | heisenbug | counts | race | — |
| walk-regular graph | 0 | 14 | 2 | 0.18 | heisenbug | counts | heisenbug | — |
| pseudoforest | 0 | 1 | 20 | 0.17 | heisenbug | counts | heisenbug | — |
| nut graph | 0 | 13 | 2 | 0.17 | heisenbug | counts | heisenbug | — |
| multitree | 0 | 4 | 7 | 0.17 | race | judge | race | — |
| Möbius ladder | 0 | 7 | 4 | 0.17 | race | judge | race | — |
| Bethe lattice | 0 | 2 | 11 | 0.17 | heisenbug | counts | heisenbug | — |
| Heawood graph | 0 | 5 | 5 | 0.17 | race | judge | race | — |
| Kautz graph | 0 | 17 | 1 | 0.17 | heisenbug | counts | heisenbug | — |
| Diamond graph | 0 | 6 | 4 | 0.17 | race | judge | race | — |
| prism graph | 0 | 16 | 1 | 0.16 | heisenbug | counts | race | — |
| Rado graph | 0 | 10 | 2 | 0.16 | heisenbug | counts | heisenbug | — |
| medial graph | 0 | 4 | 5 | 0.16 | race | judge | race | — |
| king's graph | 0 | 6 | 3 | 0.16 | race | judge | race | — |
| starlike tree | 0 | 4 | 4 | 0.15 | heisenbug | judge | heisenbug | — |
| random recursive tree | 0 | 2 | 7 | 0.15 | race | judge | race | — |
| conference graph | 0 | 2 | 7 | 0.15 | heisenbug | judge | heisenbug | — |
| expression tree ⚠ counts said heisenbug | 0 | 0 | 22 | 0.15 | npe | judge (override) | npe | — |
| Coxeter graph | 0 | 6 | 2 | 0.14 | race | judge | race | — |
| Gray graph | 0 | 6 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| AVL tree | 0 | 4 | 3 | 0.14 | leak | judge | leak | — |
| Fibonacci cube | 0 | 3 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| cage graph | 0 | 3 | 3 | 0.13 | race | judge | race | — |
| Schreier coset graph | 0 | 3 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| Zachary's karate club | 0 | 0 | 14 | 0.13 | womm | pin | race | — |
| Sudoku graph | 0 | 2 | 4 | 0.13 | race | judge | race | — |
| red-black tree | 1 | 1 | 1 | 0.12 | npe | judge | npe | — |
| simplex graph | 0 | 1 | 6 | 0.12 | heisenbug | judge | heisenbug | — |
| Folkman graph | 0 | 3 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Henson graph | 0 | 5 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Shrikhande graph | 0 | 1 | 4 | 0.11 | race | judge | race | — |
| quartic graph | 0 | 9 | 0 | 0.11 | race | judge | race | — |
| Pappus graph | 0 | 2 | 2 | 0.10 | race | judge | race | — |
| McLaughlin graph | 0 | 3 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| LFR benchmark graph | 0 | 0 | 6 | 0.09 | heisenbug | judge | heisenbug | — |
| wait-for graph | 0 | 6 | 0 | 0.09 | race | judge | race | — |
| half-transitive graph | 0 | 6 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| interval tree | 0 | 0 | 5 | 0.08 | leak | judge | leak | — |
| Wells graph | 0 | 0 | 5 | 0.08 | heisenbug | judge | heisenbug | — |
| Desargues graph | 0 | 1 | 2 | 0.08 | race | judge | race | — |
| Wagner graph | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Sylvester graph | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| squaregraph | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Bratteli diagram | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Grötzsch graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Higman–Sims graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| antiprism graph | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| Cameron graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Schläfli graph | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| Clebsch graph | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| Foster graph | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Frankl–Rödl graph | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Hoffman–Singleton graph | 0 | 3 | 0 | 0.06 | race | judge | race | — |
| Möbius–Kantor graph | 0 | 3 | 0 | 0.06 | race | judge | race | — |
| Hall–Janko graph | 0 | 3 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| well-colored graph | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Klein graphs | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Moser spindle | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| knight's graph | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Tutte–Coxeter graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Blanuša snarks | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| subhamiltonian graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| maximum-entropy random graph model | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Hanan grid | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Bivariegated graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Frucht graph | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| bishop's graph | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Gewirtz graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Suzuki graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Perkel graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Robertson graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Tietze's graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| McKay–Miller–Širáň graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Andrásfai graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| semi-symmetric graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Chvátal graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tutte graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| McGee graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Franklin graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gosset graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dyck graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nauru graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Herschel graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Golomb graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bull graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Krackhardt kite graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| maple tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| transpose graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| halved cube graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goldner–Harary graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dürer graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Errera graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Livingstone graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Biggs–Smith graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brinkmann graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harries graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harries–Wong graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meredith graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meringer graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ljubljana graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Holt graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walther graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sousselier graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poussin graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bidiakis cube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dejter graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ellingham–Horton graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balaban 10-cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balaban 11-cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tutte 12-cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foster cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barnette–Bosák–Lederberg graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berlekamp–Van Lint–Seidel graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brouwer–Haemers graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robertson–Wegner graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiener–Araya graph | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Kittell graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Descartes snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Szekeres snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Watkins snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loupekine snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| double-star snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 110-vertex Iofinova–Ivanov graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F26A graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M22 graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 26-fullerene graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laves graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lévy family of graphs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zero-symmetric graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Young–Fibonacci lattice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| overfull graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): cycle graph (counts said leak, now off-by-one), binary tree (counts said leak, now off-by-one), Hasse diagram (counts said heisenbug, now leak), game tree (counts said race, now npe), Cayley graph (counts said npe, now race), expander graph (counts said npe, now race), pancake graph (counts said leak, now heisenbug), k-tree (counts said leak, now heisenbug), signed graph (counts said leak, now heisenbug), factor graph (counts said npe, now race), quantum graph (counts said leak, now heisenbug), zero-divisor graph (counts said leak, now heisenbug), binary search tree (counts said race, now npe), Merkle tree (counts said race, now npe), expression tree (counts said heisenbug, now npe), oriented graph (counts said npe, now race), molecular graph (counts said npe, now race), intersection graph (counts said npe, now race), collaboration graph (counts said npe, now race), two-graph (counts said leak, now heisenbug), modular graph (counts said leak, now heisenbug), strongly chordal graph (counts said leak, now heisenbug), chordal bipartite graph (counts said leak, now heisenbug), convex bipartite graph (counts said leak, now heisenbug), asteroidal triple-free graph (counts said leak, now heisenbug), well-covered graph (counts said leak, now heisenbug), symmetric graph (counts said leak, now heisenbug), toroidal graph (counts said leak, now heisenbug), linear forest (counts said leak, now heisenbug), mixed graph (counts said leak, now heisenbug), bidirected graph (counts said leak, now heisenbug), Bianconi–Barabási model (counts said leak, now heisenbug), flip graph (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## named-graph
_Name a named graph or graph family_

Works on my machine:
- [ ] Petersen graph
- [ ] de Bruijn graph
- [ ] Cayley graph
- [ ] Erdős–Rényi model
- [ ] radix tree
- [ ] Merkle tree
- [ ] AVL tree
- [ ] other: 

Bit Flip:
- [ ] Rado graph
- [ ] Moser spindle
- [ ] Krackhardt kite graph
- [ ] maple tree
- [ ] oriented graph
- [ ] interval tree
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 13 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 64 |
| merge | done | 28 |
| aliases | done | 78 |
| recall | failed | 69 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## named-graph
_Name a named graph or graph family_

Works on my machine:
- [ ] Petersen graph
- [ ] de Bruijn graph
- [ ] Cayley graph
- [ ] Erdős–Rényi model
- [ ] radix tree
- [ ] Merkle tree
- [ ] AVL tree
- [ ] other: 

Bit Flip:
- [ ] Rado graph
- [ ] Moser spindle
- [ ] Krackhardt kite graph
- [ ] maple tree
- [ ] oriented graph
- [ ] interval tree
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 13 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 64 |
| merge | done | 28 |
| aliases | done | 78 |
| recall | done | 66 |
| links | done | 0 |
| precision | done | 19 |
| search | done | 3 |
| report | running |  |

## Pipeline report

Generated 2026-12-02 23:44 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 35/47 well-known probe answers playable (74%, bar 75% for claude-sonnet-5-5); all depths 89/114 (78%); 5 Inbox-only, 20 added to the Inbox; misses: line digraph, torus, Beneš network, Cartesian product of graphs, dual graph, Les Misérables co-appearance network, comple**

Needs a human look:
- scripts/bank/plans/named-graph.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Wiener–Araya graph; Zachary's karate club): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 180, pass B kept 330 of 1820 harvested lines |
| obvious coverage | PASS | 38/38 obvious answers accepted; skipped: Forest (its names match 2 different answers) |
| head recall | FAIL | head 35/47 well-known probe answers playable (74%, bar 75% for claude-sonnet-5-5); all depths 89/114 (78%); 5 Inbox-only, 20 added to the Inbox; misses: line digraph, torus, Beneš network, Cartesian product of graphs, dual graph, Les Misérables co-appearance network, complete binary tree, lobster graph, balanced tree, transitive closure graph, transitive tournament, Cayley digraph ... (design/recall/named-graph-probe.md): below 75%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 309 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 37 | 37 |
| Memory leak | 59 | 59 |
| Race condition | 88 | 88 |
| Heisenbug | 120 | 120 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 27 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/named-graph.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Wiener–Araya graph**: A real 42-vertex planar hypohamiltonian graph from a 2009 paper, listed on Wikipedia, and almost no player would think of it.
- **Works on my machine: Zachary's karate club** (insider): Network scientists tease each other about it: it is the dataset every community-detection paper uses, and the 'Zachary Karate Club Club' gives a prize to the first paper at each conference that doesn't use it.

Contenders:

- Bit Flip: Kittell graph: A real small planar graph with 23 vertices from the Wikipedia lists, but it is very obscure and little known.
- Bit Flip: Sousselier graph: A real hypohamiltonian graph with 16 vertices, tied to a puzzle in a Sousselier-Pósa problem, and almost no one would type it.
- Bit Flip: Krackhardt kite graph: A real 10-vertex graph used in social network centrality examples and shipped in NetworkX, but it is obscure outside network science.
- Works on my machine: Petersen graph: Graph theorists joke that it is the counterexample to everything, but most tech-literate players would type it sincerely, so it likely fails the second test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## named-graph
_Name a named graph or graph family_

Works on my machine:
- [ ] Petersen graph
- [ ] de Bruijn graph
- [ ] Cayley graph
- [ ] Erdős–Rényi model
- [ ] radix tree
- [ ] Merkle tree
- [ ] AVL tree
- [ ] other: 

Bit Flip:
- [ ] Rado graph
- [ ] Moser spindle
- [ ] Krackhardt kite graph
- [ ] maple tree
- [ ] oriented graph
- [ ] interval tree
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 13 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 64 |
| merge | done | 28 |
| aliases | done | 78 |
| recall | failed | 62 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

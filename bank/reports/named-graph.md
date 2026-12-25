# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graph, vertices, network.

## named-graph

375 candidates; 121 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| tree | 49 | 8097 | 11950 | 1.00 | off-by-one | counts | off-by-one | — |
| spanning tree | 6 | 1070 | 1265 | 0.83 | npe | counts | npe | — |
| expander graph | 3 | 746 | 5027 | 0.83 | npe | counts | leak | — |
| dependency graph | 12 | 773 | 792 | 0.82 | npe | counts | npe | — |
| knowledge graph | 0 | 16362 | 7181 | 0.80 | npe | counts | leak | — |
| directed acyclic graph | 3 | 757 | 1930 | 0.78 | npe | counts | off-by-one | — |
| mesh network | 2 | 5685 | 417 | 0.78 | npe | counts | leak | — |
| call graph | 9 | 376 | 437 | 0.76 | npe | counts | npe | — |
| directed graph | 0 | 2652 | 3178 | 0.74 | npe | counts | off-by-one | — |
| bipartite graph | 0 | 2919 | 2321 | 0.73 | npe | counts | off-by-one | — |
| planar graph | 0 | 3427 | 1764 | 0.73 | npe | counts | npe | — |
| complement graph | 1 | 381 | 3909 | 0.72 | npe | counts | npe | — |
| Erdős–Rényi graph | 0 | 2264 | 2211 | 0.72 | npe | counts | npe | — |
| forest | 0 | 1383 | 3123 | 0.71 | npe | counts | npe | — |
| hypergraph | 0 | 1688 | 2093 | 0.70 | npe | counts | npe | — |
| regular graph | 0 | 1746 | 840 | 0.66 | npe | counts | npe | — |
| complete graph | 0 | 941 | 951 | 0.64 | npe | counts | off-by-one | — |
| factor graph ⚠ counts said npe | 0 | 960 | 881 | 0.64 | race | judge (override) | race | — |
| ring topology | 3 | 648 | 92 | 0.63 | npe | counts | leak | — |
| tree topology | 1 | 625 | 251 | 0.62 | npe | counts | leak | — |
| oriented graph ⚠ counts said npe | 2 | 353 | 185 | 0.61 | race | judge (override) | race | — |
| control-flow graph | 0 | 845 | 533 | 0.61 | npe | counts | npe | — |
| citation graph | 0 | 562 | 663 | 0.60 | npe | counts | leak | — |
| complete bipartite graph | 0 | 557 | 667 | 0.60 | npe | counts | npe | — |
| scale-free network | 0 | 568 | 479 | 0.58 | npe | counts | leak | — |
| line graph | 0 | 744 | 367 | 0.58 | npe | counts | leak | — |
| interval graph ⚠ counts said npe | 0 | 652 | 399 | 0.58 | race | judge (override) | race | — |
| intersection graph ⚠ counts said npe | 0 | 584 | 430 | 0.58 | race | judge (override) | race | — |
| chordal graph | 0 | 629 | 399 | 0.58 | npe | counts | leak | — |
| hypercube graph | 0 | 625 | 374 | 0.58 | npe | counts | npe | — |
| molecular graph ⚠ counts said npe | 0 | 404 | 554 | 0.57 | race | judge (override) | race | — |
| Cayley graph ⚠ counts said npe | 0 | 843 | 217 | 0.56 | race | judge (override) | race | — |
| dense graph | 0 | 328 | 480 | 0.56 | leak | counts | npe | — |
| cubic graph | 0 | 681 | 225 | 0.56 | leak | counts | leak | — |
| signed graph | 0 | 615 | 221 | 0.55 | leak | counts | race | — |
| two-graph ⚠ counts said leak | 0 | 150 | 685 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| dual graph | 0 | 435 | 229 | 0.54 | leak | counts | leak | — |
| Watts–Strogatz graph | 0 | 372 | 256 | 0.53 | leak | counts | leak | — |
| grid graph | 0 | 333 | 283 | 0.53 | leak | counts | npe | — |
| Steiner tree | 0 | 262 | 350 | 0.53 | leak | counts | leak | — |
| outerplanar graph | 0 | 405 | 194 | 0.53 | leak | counts | race | — |
| ordered graph ⚠ counts said leak | 0 | 359 | 216 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| integral graph ⚠ counts said leak | 0 | 226 | 338 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| stochastic block model | 0 | 115 | 635 | 0.52 | leak | counts | race | — |
| Cartesian product of graphs | 0 | 368 | 183 | 0.52 | leak | counts | race | — |
| split graph | 0 | 237 | 262 | 0.51 | leak | counts | race | — |
| perfect graph | 0 | 386 | 143 | 0.51 | leak | counts | leak | — |
| star graph | 0 | 391 | 128 | 0.50 | leak | counts | npe | — |
| multigraph | 0 | 143 | 337 | 0.50 | leak | counts | npe | — |
| random geometric graph | 0 | 205 | 208 | 0.50 | leak | counts | race | — |
| unit disk graph | 0 | 285 | 150 | 0.50 | leak | counts | race | — |
| triangle-free graph | 0 | 271 | 150 | 0.49 | leak | counts | race | — |
| claw-free graph | 0 | 388 | 95 | 0.49 | leak | counts | race | — |
| permutation graph | 0 | 254 | 125 | 0.48 | leak | counts | race | — |
| de Bruijn graph | 0 | 295 | 105 | 0.48 | leak | counts | leak | — |
| multipartite graph | 0 | 315 | 98 | 0.48 | leak | counts | leak | — |
| tournament | 0 | 118 | 258 | 0.48 | leak | counts | leak | — |
| path graph | 0 | 204 | 149 | 0.48 | leak | counts | npe | — |
| critical graph ⚠ counts said leak | 0 | 477 | 64 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| cluster graph | 0 | 172 | 167 | 0.48 | leak | counts | race | — |
| mixed graph | 0 | 227 | 110 | 0.47 | leak | counts | race | — |
| web graph | 0 | 187 | 124 | 0.47 | leak | counts | leak | — |
| series–parallel graph | 0 | 209 | 105 | 0.47 | leak | counts | race | — |
| binary tree ⚠ counts said leak | 0 | 99 | 209 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| circular-arc graph ⚠ counts said leak | 0 | 213 | 85 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| comparability graph | 0 | 125 | 139 | 0.46 | leak | counts | race | — |
| random regular graph | 0 | 159 | 106 | 0.45 | leak | counts | race | — |
| circulant graph | 0 | 288 | 56 | 0.45 | leak | counts | race | — |
| Tanner graph | 0 | 80 | 194 | 0.45 | leak | counts | race | — |
| strongly regular graph | 0 | 187 | 80 | 0.45 | leak | counts | race | — |
| block graph ⚠ counts said leak | 0 | 140 | 104 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| cograph ⚠ counts said leak | 0 | 76 | 188 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| threshold graph ⚠ counts said leak | 0 | 153 | 88 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| bond graph ⚠ counts said leak | 0 | 399 | 32 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| symmetric graph | 0 | 215 | 58 | 0.44 | leak | counts | race | — |
| homogeneous graph ⚠ counts said leak | 0 | 73 | 163 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| star topology | 1 | 46 | 66 | 0.44 | leak | counts | npe | — |
| Petersen graph | 0 | 219 | 51 | 0.43 | leak | counts | npe | — |
| universal graph ⚠ counts said leak | 0 | 147 | 75 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| constraint graph | 0 | 110 | 99 | 0.43 | leak | counts | race | — |
| collaboration graph | 0 | 123 | 81 | 0.43 | leak | counts | race | — |
| Hamiltonian graph | 0 | 200 | 48 | 0.43 | leak | counts | npe | — |
| Reeb graph ⚠ counts said leak | 0 | 140 | 68 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| configuration model | 0 | 51 | 181 | 0.43 | leak | counts | race | — |
| circle graph ⚠ counts said leak | 0 | 119 | 73 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| cactus graph | 0 | 105 | 82 | 0.42 | leak | counts | race | — |
| distance-hereditary graph ⚠ counts said leak | 0 | 140 | 61 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| distance-regular graph | 0 | 291 | 29 | 0.42 | leak | counts | race | — |
| Kneser graph | 0 | 160 | 41 | 0.41 | leak | counts | race | — |
| map graph ⚠ counts said leak | 0 | 66 | 98 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| fat tree | 0 | 114 | 57 | 0.41 | leak | counts | leak | — |
| contact graph ⚠ counts said leak | 0 | 82 | 73 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Hamming graph | 0 | 114 | 52 | 0.41 | leak | counts | race | — |
| cage ⚠ counts said leak | 0 | 62 | 94 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| string graph ⚠ counts said leak | 0 | 88 | 63 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| abstract syntax tree | 0 | 27 | 197 | 0.40 | leak | counts | npe | — |
| cycle graph ⚠ counts said leak | 0 | 60 | 89 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| caterpillar tree | 0 | 50 | 100 | 0.40 | leak | counts | race | — |
| Ramanujan graph | 0 | 93 | 54 | 0.40 | leak | counts | race | — |
| median graph ⚠ counts said leak | 0 | 128 | 34 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| vertex-transitive graph | 0 | 126 | 33 | 0.39 | leak | counts | race | — |
| bound graph ⚠ counts said leak | 0 | 69 | 59 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| rooted graph | 1 | 32 | 33 | 0.39 | leak | counts | race | — |
| trie | 1 | 18 | 56 | 0.39 | leak | counts | leak | — |
| flip graph ⚠ counts said leak | 0 | 59 | 64 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| random tree | 0 | 31 | 114 | 0.38 | leak | counts | race | — |
| trellis graph | 0 | 55 | 63 | 0.38 | leak | counts | race | — |
| Johnson graph | 0 | 80 | 41 | 0.38 | leak | counts | race | — |
| indifference graph | 0 | 64 | 50 | 0.38 | leak | counts | race | — |
| arborescence | 0 | 30 | 102 | 0.38 | leak | counts | race | — |
| signal-flow graph | 0 | 97 | 32 | 0.38 | leak | counts | race | — |
| generalized Petersen graph | 0 | 155 | 19 | 0.37 | leak | counts | race | — |
| k-tree | 0 | 66 | 43 | 0.37 | leak | counts | race | — |
| Halin graph ⚠ counts said leak | 0 | 100 | 27 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Clos network | 0 | 176 | 14 | 0.37 | leak | counts | race | — |
| bidirected graph ⚠ counts said leak | 0 | 58 | 42 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| common graph ⚠ counts said leak | 0 | 20 | 100 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| tolerance graph ⚠ counts said leak | 0 | 83 | 24 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| asteroidal triple-free graph ⚠ counts said leak | 0 | 68 | 28 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| chordal bipartite graph ⚠ counts said leak | 0 | 45 | 41 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| strongly chordal graph ⚠ counts said leak | 0 | 49 | 37 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| convex bipartite graph ⚠ counts said leak | 0 | 61 | 29 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| code property graph ⚠ counts said leak | 0 | 35 | 50 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Eulerian graph | 0 | 66 | 26 | 0.35 | leak | counts | npe | — |
| modular graph ⚠ counts said leak | 0 | 43 | 38 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| toroidal graph | 0 | 80 | 20 | 0.35 | leak | counts | race | — |
| zero-divisor graph ⚠ counts said leak | 0 | 112 | 14 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| well-covered graph ⚠ counts said leak | 0 | 58 | 26 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| snark | 0 | 29 | 51 | 0.34 | leak | counts | race | — |
| linear forest ⚠ counts said leak | 0 | 39 | 38 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| ancestral graph ⚠ counts said leak | 0 | 34 | 42 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| wheel graph | 0 | 35 | 27 | 0.32 | leak | counts | npe | — |
| pancake graph ⚠ counts said leak | 0 | 90 | 10 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| trapezoid graph ⚠ counts said leak | 0 | 54 | 17 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| Kronecker graph | 0 | 34 | 26 | 0.32 | race | counts | race | — |
| polytree | 0 | 20 | 43 | 0.32 | race | counts | race | — |
| asymmetric graph | 0 | 39 | 22 | 0.32 | race | counts | heisenbug | — |
| Merkle tree | 0 | 20 | 42 | 0.32 | race | counts | leak | — |
| commuting graph | 0 | 56 | 15 | 0.32 | race | counts | heisenbug | — |
| hypertree | 0 | 13 | 54 | 0.31 | race | counts | heisenbug | — |
| Grassmann graph | 0 | 40 | 18 | 0.31 | race | counts | heisenbug | — |
| even-hole-free graph | 0 | 34 | 21 | 0.31 | race | counts | heisenbug | — |
| shuffle-exchange network | 0 | 96 | 7 | 0.31 | race | counts | heisenbug | — |
| biased graph | 0 | 33 | 18 | 0.30 | race | counts | heisenbug | — |
| triangle graph ⚠ counts said race | 0 | 39 | 15 | 0.30 | npe | judge (override) | npe | — |
| biconnected graph | 0 | 22 | 26 | 0.30 | race | counts | leak | — |
| Chang graphs | 0 | 13 | 43 | 0.30 | race | counts | heisenbug | — |
| Paley graph | 0 | 40 | 14 | 0.30 | race | counts | heisenbug | — |
| pairwise compatibility graph | 0 | 38 | 14 | 0.30 | race | counts | heisenbug | — |
| word-representable graph | 0 | 24 | 22 | 0.30 | race | counts | heisenbug | — |
| arrangement graph | 0 | 81 | 6 | 0.30 | race | counts | heisenbug | — |
| friendship graph | 0 | 22 | 23 | 0.29 | race | counts | race | — |
| apex graph | 0 | 14 | 33 | 0.29 | race | counts | heisenbug | — |
| leaf power | 0 | 19 | 24 | 0.29 | race | counts | heisenbug | — |
| and-inverter graph | 0 | 13 | 34 | 0.29 | race | counts | race | — |
| gain graph | 0 | 35 | 12 | 0.29 | race | counts | heisenbug | — |
| Mycielskian | 0 | 66 | 6 | 0.29 | race | counts | heisenbug | — |
| ladder graph ⚠ counts said race | 0 | 24 | 17 | 0.28 | npe | judge (override) | npe | — |
| Laman graph | 0 | 27 | 15 | 0.28 | race | counts | heisenbug | — |
| B+ tree ⚠ counts said race | 0 | 11 | 30 | 0.28 | npe | judge (override) | npe | — |
| B-tree ⚠ counts said race | 0 | 11 | 30 | 0.28 | npe | judge (override) | npe | — |
| Beneš network | 0 | 53 | 6 | 0.28 | race | counts | race | — |
| Apollonian network | 0 | 20 | 16 | 0.27 | race | counts | heisenbug | — |
| Sierpiński graph | 0 | 49 | 6 | 0.27 | race | counts | heisenbug | — |
| Moore graph | 0 | 36 | 8 | 0.27 | race | counts | heisenbug | — |
| partial cube | 0 | 16 | 18 | 0.27 | race | counts | heisenbug | — |
| biregular graph | 0 | 20 | 14 | 0.27 | race | counts | heisenbug | — |
| odd graph | 0 | 36 | 7 | 0.26 | race | counts | heisenbug | — |
| geodetic graph | 0 | 23 | 11 | 0.26 | race | counts | heisenbug | — |
| disjunctive graph | 0 | 22 | 11 | 0.26 | race | counts | heisenbug | — |
| null graph | 0 | 4 | 51 | 0.26 | race | counts | leak | — |
| Hanoi graph | 0 | 30 | 7 | 0.26 | race | counts | race | — |
| Turán graph | 0 | 16 | 13 | 0.25 | race | counts | race | — |
| quiver | 0 | 5 | 36 | 0.25 | race | counts | race | — |
| half graph | 0 | 12 | 16 | 0.25 | race | counts | heisenbug | — |
| cop-win graph | 0 | 16 | 12 | 0.25 | race | counts | heisenbug | — |
| game tree ⚠ counts said race | 0 | 7 | 26 | 0.25 | npe | judge (override) | npe | — |
| self-complementary graph | 0 | 43 | 4 | 0.25 | race | counts | heisenbug | — |
| Barabási–Albert graph | 0 | 3 | 52 | 0.25 | race | counts | leak | — |
| m-ary tree | 0 | 9 | 20 | 0.25 | race | counts | leak | — |
| binary search tree ⚠ counts said race | 0 | 4 | 40 | 0.25 | npe | judge (override) | npe | — |
| edge-transitive graph | 0 | 22 | 8 | 0.25 | race | counts | race | — |
| trivially perfect graph | 0 | 7 | 24 | 0.25 | race | counts | heisenbug | — |
| dually chordal graph | 0 | 18 | 9 | 0.24 | race | counts | heisenbug | — |
| dominator tree | 0 | 7 | 20 | 0.24 | race | counts | leak | — |
| implication graph | 0 | 14 | 10 | 0.24 | race | counts | race | — |
| hypohamiltonian graph | 0 | 22 | 6 | 0.24 | race | counts | heisenbug | — |
| graph of a polytope | 0 | 22 | 6 | 0.24 | race | counts | heisenbug | — |
| factor-critical graph | 0 | 31 | 4 | 0.24 | race | counts | heisenbug | — |
| supersingular isogeny graph | 0 | 23 | 5 | 0.23 | race | counts | heisenbug | — |
| fan graph | 0 | 16 | 7 | 0.23 | race | counts | race | — |
| quasi-bipartite graph | 0 | 10 | 11 | 0.23 | race | counts | heisenbug | — |
| distance-transitive graph | 0 | 29 | 3 | 0.22 | race | counts | heisenbug | — |
| cube-connected cycles | 0 | 28 | 3 | 0.22 | race | counts | heisenbug | — |
| tadpole graph | 0 | 9 | 10 | 0.22 | heisenbug | counts | heisenbug | — |
| bus topology | 1 | 8 | 2 | 0.21 | npe | judge | npe | — |
| torus graph ⚠ counts said heisenbug | 0 | 11 | 7 | 0.21 | leak | judge (override) | leak | — |
| Ptolemaic graph | 0 | 15 | 5 | 0.21 | heisenbug | counts | heisenbug | — |
| partial k-tree | 0 | 15 | 5 | 0.21 | heisenbug | counts | heisenbug | — |
| parity graph | 0 | 23 | 3 | 0.21 | heisenbug | counts | heisenbug | — |
| icosahedral graph | 0 | 6 | 12 | 0.21 | heisenbug | counts | race | — |
| bisplit graph | 0 | 12 | 6 | 0.21 | heisenbug | counts | heisenbug | — |
| lollipop graph | 0 | 10 | 7 | 0.21 | heisenbug | counts | race | — |
| voltage graph | 0 | 16 | 4 | 0.21 | heisenbug | counts | heisenbug | — |
| pancyclic graph | 0 | 27 | 2 | 0.21 | heisenbug | counts | heisenbug | — |
| Lancichinetti–Fortunato–Radicchi benchmark | 0 | 3 | 19 | 0.20 | heisenbug | counts | heisenbug | — |
| fullerene graph | 0 | 25 | 2 | 0.20 | heisenbug | counts | heisenbug | — |
| lobster | 0 | 5 | 11 | 0.20 | heisenbug | counts | heisenbug | — |
| unigraph | 0 | 7 | 8 | 0.20 | heisenbug | judge | heisenbug | — |
| Hasse diagram ⚠ counts said heisenbug | 0 | 2 | 22 | 0.20 | leak | judge (override) | leak | — |
| book graph | 0 | 7 | 7 | 0.19 | heisenbug | judge | heisenbug | — |
| flower snark | 0 | 9 | 5 | 0.19 | heisenbug | judge | heisenbug | — |
| gear graph | 0 | 9 | 5 | 0.19 | heisenbug | judge | heisenbug | — |
| Meyniel graph | 0 | 10 | 4 | 0.19 | heisenbug | counts | heisenbug | — |
| crown graph | 0 | 5 | 8 | 0.19 | heisenbug | judge | heisenbug | — |
| butterfly graph | 0 | 17 | 2 | 0.19 | heisenbug | counts | race | — |
| forcing graph | 0 | 7 | 5 | 0.18 | heisenbug | judge | heisenbug | — |
| walk-regular graph | 0 | 14 | 2 | 0.18 | heisenbug | counts | heisenbug | — |
| pseudoforest | 0 | 1 | 20 | 0.17 | heisenbug | counts | heisenbug | — |
| Nut graph | 0 | 13 | 2 | 0.17 | heisenbug | counts | heisenbug | — |
| multitree | 0 | 4 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| Möbius ladder | 0 | 7 | 4 | 0.17 | race | judge | race | — |
| Bethe lattice | 0 | 2 | 11 | 0.17 | heisenbug | counts | heisenbug | — |
| dodecahedral graph | 0 | 3 | 8 | 0.17 | race | judge | race | — |
| Heawood graph | 0 | 5 | 5 | 0.17 | race | judge | race | — |
| Kautz graph | 0 | 17 | 1 | 0.17 | heisenbug | counts | heisenbug | — |
| diamond graph | 0 | 6 | 4 | 0.17 | race | judge | race | — |
| prism graph | 0 | 16 | 1 | 0.16 | heisenbug | counts | race | — |
| Rado graph | 0 | 10 | 2 | 0.16 | heisenbug | counts | heisenbug | — |
| rook's graph | 0 | 7 | 3 | 0.16 | race | judge | race | — |
| medial graph | 0 | 4 | 5 | 0.16 | heisenbug | judge | heisenbug | — |
| Hoffman graph | 0 | 6 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| starlike tree | 0 | 4 | 4 | 0.15 | heisenbug | judge | heisenbug | — |
| random recursive tree | 0 | 2 | 7 | 0.15 | heisenbug | judge | heisenbug | — |
| conference graph | 0 | 2 | 7 | 0.15 | heisenbug | judge | heisenbug | — |
| expression tree ⚠ counts said heisenbug | 0 | 0 | 22 | 0.15 | npe | judge (override) | npe | — |
| Coxeter graph | 0 | 6 | 2 | 0.14 | race | judge | race | — |
| Gray graph | 0 | 6 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| polygon-circle graph | 0 | 3 | 4 | 0.14 | heisenbug | judge | heisenbug | — |
| AVL tree | 0 | 4 | 3 | 0.14 | npe | judge | npe | — |
| windmill graph | 0 | 5 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| skew-symmetric graph | 0 | 5 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| queen's graph | 0 | 8 | 1 | 0.13 | race | judge | race | — |
| perfectly orderable graph | 0 | 17 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| Schreier coset graph | 0 | 3 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| Fibonacci cube | 0 | 3 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| Zachary's karate club | 0 | 0 | 14 | 0.13 | womm | pin | leak | — |
| Sudoku graph | 0 | 2 | 4 | 0.13 | race | judge | race | — |
| red-black tree | 1 | 1 | 1 | 0.12 | npe | judge | npe | — |
| radix tree | 0 | 2 | 3 | 0.12 | leak | judge | leak | — |
| king's graph | 0 | 3 | 2 | 0.12 | race | judge | race | — |
| Folkman graph | 0 | 3 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| octahedral graph | 0 | 3 | 2 | 0.12 | race | judge | race | — |
| Henson graph | 0 | 5 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Shrikhande graph | 0 | 1 | 4 | 0.11 | race | judge | race | — |
| quartic graph | 0 | 9 | 0 | 0.11 | race | judge | race | — |
| Pappus graph | 0 | 2 | 2 | 0.10 | race | judge | race | — |
| truncated octahedron | 0 | 1 | 3 | 0.10 | heisenbug | judge | heisenbug | — |
| McLaughlin graph | 0 | 3 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| wait-for graph | 0 | 6 | 0 | 0.09 | leak | judge | leak | — |
| half-transitive graph | 0 | 6 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| helm graph | 0 | 6 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Wells graph | 0 | 0 | 5 | 0.08 | heisenbug | judge | heisenbug | — |
| interval tree | 0 | 0 | 5 | 0.08 | leak | judge | leak | — |
| squaregraph | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Bratteli diagram | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Desargues graph | 0 | 1 | 2 | 0.08 | race | judge | race | — |
| Sylvester graph | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Wagner graph | 0 | 1 | 2 | 0.08 | race | judge | race | — |
| bipartite double cover | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| antiprism graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Grötzsch graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Higman–Sims graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Cameron graph | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| highly irregular graph | 0 | 5 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Schläfli graph | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| Bianconi–Barabási model | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Frankl–Rödl graph | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Clebsch graph | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| Foster graph | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Möbius–Kantor graph | 0 | 3 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Hoffman–Singleton graph | 0 | 3 | 0 | 0.06 | race | judge | race | — |
| Hall–Janko graph | 0 | 3 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Archimedean graph | 0 | 3 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Klein graph | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| line perfect graph | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| subhamiltonian graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Hanan grid | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| knight's graph | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| bouquet graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Moser spindle | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Blanuša snarks | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| truncated icosahedral graph | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Heawood family | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Tutte–Coxeter graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| truncated cube | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| bivariegated graph | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| semi-symmetric graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Andrásfai graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Frucht graph | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Perkel graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Gewirtz graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Suzuki graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Robertson graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Tietze's graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| McKay–Miller–Širáň graph | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Petersen family | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| zero-symmetric graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strangulated graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| overfull graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unrooted binary tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trémaux tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bishop's graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| folded cube graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| halved cube graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dipole graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lévy family of graphs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tutte graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chvátal graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nauru graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dyck graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Biggs–Smith graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ljubljana graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tutte 12-cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balaban 10-cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balaban 11-cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foster cage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harries graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harries–Wong graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brouwer–Haemers graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gosset graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Livingstone graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berlekamp–Van Lint–Seidel graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bidiakis cube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brinkmann graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bull graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dürer graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ellingham–Horton graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Errera graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Franklin graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goldner–Harary graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Golomb graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Herschel graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Holt graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Horton graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kittell graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Markström graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| McGee graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meredith graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meringer graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sousselier graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poussin graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiener–Araya graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walther graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krackhardt kite graph | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Barnette–Bosák–Lederberg graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iofinova–Ivanov graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dejter graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F26A graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Descartes snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Double-star snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loupekine snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Szekeres snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Watkins snark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Young–Fibonacci graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| maple tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Laves graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| transpose graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robertson–Wegner graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| truncated tetrahedron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| truncated dodecahedron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nested triangles graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coates graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shannon multigraph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| locally linear graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): cycle graph (counts said leak, now off-by-one), binary tree (counts said leak, now off-by-one), factor graph (counts said npe, now race), Hasse diagram (counts said heisenbug, now leak), torus graph (counts said heisenbug, now leak), Cayley graph (counts said npe, now race), cograph (counts said leak, now heisenbug), interval graph (counts said npe, now race), threshold graph (counts said leak, now heisenbug), circle graph (counts said leak, now heisenbug), circular-arc graph (counts said leak, now heisenbug), block graph (counts said leak, now heisenbug), distance-hereditary graph (counts said leak, now heisenbug), tolerance graph (counts said leak, now heisenbug), trapezoid graph (counts said leak, now heisenbug), string graph (counts said leak, now heisenbug), intersection graph (counts said npe, now race), median graph (counts said leak, now heisenbug), modular graph (counts said leak, now heisenbug), Halin graph (counts said leak, now heisenbug), asteroidal triple-free graph (counts said leak, now heisenbug), well-covered graph (counts said leak, now heisenbug), critical graph (counts said leak, now heisenbug), strongly chordal graph (counts said leak, now heisenbug), chordal bipartite graph (counts said leak, now heisenbug), convex bipartite graph (counts said leak, now heisenbug), integral graph (counts said leak, now heisenbug), universal graph (counts said leak, now heisenbug), two-graph (counts said leak, now heisenbug), bidirected graph (counts said leak, now heisenbug), linear forest (counts said leak, now heisenbug), game tree (counts said race, now npe), Reeb graph (counts said leak, now heisenbug), molecular graph (counts said npe, now race), zero-divisor graph (counts said leak, now heisenbug), ladder graph (counts said race, now npe), pancake graph (counts said leak, now heisenbug), cage (counts said leak, now heisenbug), binary search tree (counts said race, now npe), B+ tree (counts said race, now npe), B-tree (counts said race, now npe), expression tree (counts said heisenbug, now npe), oriented graph (counts said npe, now race), homogeneous graph (counts said leak, now heisenbug), ordered graph (counts said leak, now heisenbug), bond graph (counts said leak, now heisenbug), code property graph (counts said leak, now heisenbug), triangle graph (counts said race, now npe), common graph (counts said leak, now heisenbug), map graph (counts said leak, now heisenbug), contact graph (counts said leak, now heisenbug), bound graph (counts said leak, now heisenbug), flip graph (counts said leak, now heisenbug), ancestral graph (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 14/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:44 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Krackhardt kite graph; Zachary's karate club): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 362, pass B kept 361 of 1947 harvested lines |
| obvious coverage | PASS | 38/38 obvious answers accepted; skipped: Forest (its names match 2 different answers) |
| head recall | PASS | head 27/28 well-known probe answers playable (96%, bar 80% for claude-sonnet-5-5); all depths 69/71 (97%); 2 Inbox-only, 0 added to the Inbox; misses: line digraph, dragonfly topology (design/recall/named-graph-probe.md) |
| link coverage | PASS | 167/377 answers have an article (167 found now) (44%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 14/20 with acceptable tier |
| answer count | PASS | 377 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 41 | 41 |
| Memory leak | 68 | 68 |
| Race condition | 85 | 85 |
| Heisenbug | 178 | 178 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 27.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/named-graph.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Krackhardt kite graph**: A real 10-vertex social-network example graph (shipped in NetworkX) that almost no one would type.
- **Works on my machine: Zachary's karate club** (joke): Network scientists run the in-joke of the 'Zachary Karate Club Club', which gives a prize to the first speaker to show this graph, so typing it is a wink at that tradition.

Contenders:

- Bit Flip: Wiener–Araya graph: A real 42-vertex planar hypohamiltonian graph with a Wikipedia entry that almost no one would name.
- Bit Flip: Kittell graph: A real 23-vertex planar graph made of triangles, known only to specialists.
- Bit Flip: Moser spindle: A real 7-vertex unit-distance graph from the Hadwiger–Nelson problem, but graph theorists do know it.
- Works on my machine: Petersen graph: It has the in-joke reputation of being the counterexample to everything, but every tech-literate player would type it sincerely, so it signals nothing.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## named-graph
_Name a named graph or graph family_

Works on my machine:
- [ ] Petersen graph
- [ ] de Bruijn graph
- [ ] Heawood graph
- [ ] Merkle tree
- [ ] radix tree
- [ ] maple tree
- [ ] red-black tree
- [ ] other: 

Bit Flip:
- [ ] Krackhardt kite graph
- [ ] Moser spindle
- [ ] Rado graph
- [ ] oriented graph
- [ ] maple tree
- [ ] interval tree
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 13 |
| filter | done | 94 |
| compare | done | 0 |
| escalate | done | 35 |
| merge | done | 26 |
| aliases | done | 78 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (123): maximum-entropy random graph model, line digraph, Les Misérables co-appearance network, complete binary tree, lobster graph, transitive closure graph, transitive tournament, Cayley digraph, Kleinberg small-world graph, Chung–Lu model, Holme–Kim graph, dragonfly topology, omega network, Slim Fly, Jellyfish topology, BCube, Kronecker product graph, strong product of graphs, lexicographic product of graphs, subdivision graph, crossbar network, Coates graph, contact graph, bound graph, C24 fullerene, C70 fullerene, Alkane graph, Beineke graphs, Bicubic graph, Biplanar graph, Bishop graph, Bouwer graph, Bridged graph, Bruhat graph, Caveman graph, Coprime graph, Cubical graph, Cuboctahedral graph, Domination perfect graph, Doob graph, Fritsch graph, Giraffe graph, Goldberg graph, Haar graph, Hadamard graph, Harary graph, Harborth graph, Hexagonal truncated trapezohedral graph, Icosidodecahedral graph, Jahangir graph, Keller graphs, King's graphs, Knight's graphs, Knödel graphs, Ladder graphs, Laman graphs, Leaper graphs, Lobster graphs, Lollipop graphs, Map graphs, Necklace graph, Octahedron graph, Pan graph, Peisert graph, Pell graph, Platonic graph, Polyhex graph, Quintic graph, Rhombicosidodecahedral graph, Rhombicuboctahedral graph, Schurian graph, Septic graph, Sextic graph, Simplex graph, Snub cube graph, Snub dodecahedron graph, Spider graph, Sun graph, Sunlet graph, Taylor graph, Tetrahedral graph, Theta graph, Truncated cubical graph, Truncated cuboctahedral graph, Truncated dodecahedral graph, Truncated icosidodecahedral graph, Truncated octahedral graph, Truncated tetrahedral graph, Tutte fragment, Weak snark, Wreath graph, Binomial tree, Chordal cycle graph, Circular ladder graph, Complete multipartite graph, Connected caveman graph, Davis Southern women graph, Dorogovtsev–Goltsev–Mendes graph, Duplication–divergence graph, Expected degree graph, hexagonal lattice graph, house graph, house X graph, random intersection graph, Les Misérables graph, Margulis–Gabber–Galil graph, navigable small-world graph, Newman–Watts–Strogatz graph, partial duplication graph, planted partition graph, polyhedral graph, Powerlaw cluster graph, k-out graph, Relaxed caveman graph, Ring of cliques, Sedgewick maze graph, Soft random geometric graph, Thresholded random geometric graph, Triangular lattice graph, Trivial graph, Uniform random intersection graph, Visibility graph, Waxman graph.
- Folded into an existing answer as an alias (17): Cycle graph C3 -> cycle graph, Cycle graph C4 -> cycle graph, Cycle graph C5 -> cycle graph, Cycle graph C6 -> cycle graph, Complete graph K1 -> complete graph, Complete graph K2 -> complete graph, Complete graph K3 -> complete graph, Complete graph K4 -> complete graph, Complete graph K6 -> complete graph, Complete graph K7 -> complete graph, K8 -> complete graph, Kneser graphs -> Kneser graph, Line graphs -> line graph, Thomsen graph -> complete bipartite graph, Connected Watts–Strogatz graph -> Watts–Strogatz graph, Dense G(n,m) random graph -> Erdős–Rényi graph, Directed configuration model -> configuration model.
- Rejected to design/inbox-rejected/named-graph.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 5/7; flagged (stayed in the Inbox): bond graph (Bond graph is a physical-systems modeling diagram (power bonds), not a mathematical graph family; it is a neighbouring-domain concept despite appearing in the Wikipedia category.); Dual Barabási–Albert graph (Evidence is only the NetworkX generator function dual_barabasi_albert_graph, which is an API call; the model itself is a variant of Barabási–Albert, so it is not a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (5): Mathon Graphs, Meringer 5-5-cage graph, Metelsky Graphs, Ore Graphs, Paulus Graphs.
- Folded into an existing answer as an alias (1): Binomial graph -> Erdős–Rényi graph.
- Rejected to design/inbox-rejected/named-graph.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (173): 1-Tree, 120-cell graph, 2-Tree, 3-Tree, 4-Tree, Abelian Group Graphs, Accordion Graphs, Almost Controllable Graphs, Almost Hamiltonian Graphs, Almost Hypohamiltonian Graphs, Almost Planar Graphs, Alternating Group Cayley Graph, Alternating Group Graph, Antipodal Graph, Archimedean Dual Graph, Banana Tree Graph, Bi-Cayley Graph, Bicirculant Graph, Bipartite Kneser Graph, Black Bishop Graphs, Braced Polygon Graphs, Bridgeless Graph, Caterpillar Graph, Centipede Graph, Chordless Graphs, Chromatically Nonunique Graphs, Chromatically Unique Graph, Cocktail Party Graph, Complete Tree Graph, Complete Tripartite Graph, Complete Tripartite Minus Perfect Matching Graph, Completely Regular Graph, Conformally Rigid Graph, Controllable Graph, Cossidente-Penttila Graph, Critical Nonplanar Graph, Crossed Prism Graph, Cycle Complement Graph, Cyclic Group Graph, Cyclotomic Graph, Determined by Spectrum Graph, Dihedral Group Graph, Dipyramid Graph, Disconnected Graph, Double Cone Graphs, Double Toroidal Graphs, Doublecross Graphs, Duplication-Divergence Model, Dutch Windmill Graph, Erected Polygon Graphs, Firecracker Graph, Fiveleaper Graph, Fully Forested Graphs, Generalized Keller Graphs, Generalized Petersen Graphs, Generalized Polygon Graphs, Geometric Graphs, Goethals–Seidel block design graphs, Grassmann graphs, Half-arc-transitive graphs, Halved cube graphs, Hamilton-decomposable graphs, Hamilton-connected graphs, Hamilton-laceable graphs, Hamiltonian graphs, Hexagonal grid graphs, Highly irregular graphs, Honeycomb Toroidal Graphs, Hypohamiltonian Graphs, Hypotraceable Graphs, Incidence Graphs, Intrinsically Linked Graphs, Irregular Graphs, Johnson Skeleton Graphs, Kayak Paddle Graphs, Kempe Counterexample Graphs, Kuratowski Graphs, Ladder Rung Graphs, Lindgren Sousselier Graphs, Linklessly Embeddable Graphs, Locally Petersen Graphs, Lucas Cube Graphs, Matchstick Graphs, Maximally nonhamiltonian graph, Menger Sponge Graphs, Middle layer graph, Minimally Curvy Graphs, Möbius ladder graph, Mongolian Tent Graphs, Outer-Cylindrical Forbidden Minor Graphs, Outer-Cylindrical Graphs, Pasechnik graph, Path complement graph, Perfect Group Graphs, Perfect matching graph, Perfectly Hamiltonian Graphs, Perihamiltonian Graphs, Permutation star graph, Petersen Colorable Graphs, Petersen Uncolorable Graphs, Pineapple Graphs, Plummer-Toft graph, Polyiamond graph, Polyomino graph, Projective planar graph, Pseudotree Graphs, Ptolemaic Graphs, Quadratically Embeddable Graphs, Quasi-Regular Graphs, Reconstructible Graphs, Regular Polychoron Graphs, Rook Complement Graphs, Schrijver Graphs, Self-Complementary Graphs, Self-Dual Graphs, Semisymmetric Graphs, Series Reduced Graphs, Series-Reduced Trees, Sierpiński Carpet Graphs, Sierpiński Gasket Graphs, Sierpiński Tetrahedron Graphs, Simple Group Graphs, Singlecross Graphs, Solvable Group Graphs, Sporadic Group Graphs, Square-Free Graphs, Stacked book graph, Stacked prism graph, Strongly perfect graph, Switchable Graphs, Symmetric Group Graphs, K4-free graph, Topological graph, Torus Grid Graph, Torus Triangulation Graph, Traceable Graph, Transmission-Minimal Cubic Graph, Transmission-Minimal Quartic Graph, Transmission-Regular Graph, Transposition Graph, Trapezohedral Graph, Triangular Graph, Triangular Grid Graph, Triangular Honeycomb Acute Knight Graph, Triangular Honeycomb Bishop Graph, Triangular Honeycomb King Graph, Triangular Honeycomb Obtuse Knight Graph, Triangular Honeycomb Queen Graph, Triangular Honeycomb Rook Graph, Triangular Snake Graph, Triangular Lattice, Truncated Square Tiling Graph, Twisted Isaacs Graph, 2-Regular Graph, Ungraceful Graphs, Unicyclic Graphs, Uniform Skeleton Graphs, Unigraphic Graphs, Uniquely Colorable Graphs, Uniquely Embeddable Graphs, Uniquely Graceful Graphs, Uniquely Hamiltonian Graphs, Uniquely Pancyclic Graphs, Unit-Distance Graphs, Unswitchable Graphs, Untraceable Graphs, Vertex-Transitive Graphs, Weakly Perfect Graphs, Weakly Regular Graphs, Well-Covered Graphs, Wheel Complement Graphs, White Bishop Graphs, Zero-Symmetric Graphs.
- Folded into an existing answer as an alias (3): Bicolorable Graph -> bipartite graph, Hypercube Graphs -> hypercube graph, Triangulated Graph -> chordal graph.
- Rejected to design/inbox-rejected/named-graph.md: 1.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:23 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (61): Determined by Resistance Graph, Diagonal Intersection Graph, H-star connected graphs, Imperfect Graphs, Nonplanar graphs, 1-planar graph, Aperiodic graph, BF-graph, β-skeleton, biclique-free graph, bipartite hypergraph, bounded expansion graph class, Calkin–Wilf tree, Cantor tree, causal graph, centered tree, χ-bounded graph class, clique graph, covering graph, d-interval hypergraph, deterministic scale-free network, Erdős–Diophantine graph, Gabriel graph, Games graph, geometric spanner, H-tree, Homogeneous tree, Hypertree network, k-outerplanar graph, Kramer graph, Levi graph, Line graph of a hypergraph, M22 graph, Magic graph, Marked graph, Matchstick graph, Moral graph, Nearest neighbor graph, Penny graph, Prime graph, Propositional directed acyclic graph, Pseudorandom graph, Quantum graph, Quasi-median networks, Recursive tree, Relative neighborhood graph, Semi-Yao graph, Sequence graph, Shift graph, Shortest-path tree, Smith graph, Square lattice, st-planar graph, Stepwise irregular graph, Temporal network, Thrackle, Berggren tree, Uniquely colorable graph, Unit distance graph, Urquhart graph, Yao graph.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/named-graph.md: 1.
- Left for you in the Inbox: 22 (22 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): balanced tree, Dominating Nonunique Graphs, Dominating Unique Graphs, Fully Reconstructible C1 Graphs, Fully Reconstructible C2 Graphs, Fully Reconstructible C3 Graphs, Non-Cayley graphs, Noneulerian Graphs, Nongeometric Graphs, Nonhamiltonian graphs, Not Determined By Resistance Graphs, Not Determined by Spectrum Graphs, Not Uniquely Embeddable Graphs, Grünbaum–Rigby graph.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/named-graph.md: 7.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:11 UTC (Sonnet; its 85 unsure to Opus, which answered 85; precision check 4/10, second sample 10/10; flagged (stayed in the Inbox): Ternary search tree (A trie-like data structure for string storage, not a named graph kind; variant of the generic tree.); HAT-trie (A cache-conscious hybrid data structure for string storage; an implementation, not a graph kind. Plain trie is the graph answer.); Order statistic tree (An augmented balanced search tree data structure, not a named graph kind; variant of the generic tree.); Zip tree (A randomized balanced BST data structure, not a graph kind; variant of the generic tree.); Alternating decision tree (A machine-learning classifier model stored as a tree, not a graph kind in the graph-theory sense; neighbouring-domain concept.); Range query tree (A data structure for range queries, not a graph kind in its own right; variant of the generic tree.))

- Accepted into their suggested tiers as (auto), no source names them (163): American college football network, BK-tree, Banyan network, Bayesian network, C. elegans connectome, Cartesian tree, CiteSeer, Conceptual graph, Cora, DCell, Delaunay triangulation, Dolphin social network, Enron email network, Erdős collaboration graph, Euclidean minimum spanning tree, Fenwick tree, Hierarchical navigable small world, Hollywood graph, HyperX, Influence diagram, Leaf-spine, LiveJournal social network, Markov random field, Precedence graph, Price's model, PubMed citation network, R-MAT, Ribbon graph, Scapegoat tree, Semantic network, Splay tree, System dependence graph, Van Emde Boas tree, Vantage-point tree, Western US power grid network, Xpander, Binary decision diagram, Data-flow graph, E-graph, Exponential random graph model, Flattened butterfly, Hyperbolic geometric graph, Interference graph, k-d tree, Points-to graph, Quadtree, Scene graph, Sea of nodes, Segment tree, Suffix tree, 2-3 heap, AA tree, AF heap, Abstract semantic graph, Adaptive k-d tree, Algebraic decision diagram, Anatree, AND–OR tree, B-heap, Ball tree, Beap, Binary expression tree, Binary heap, Binary moment diagram, Binomial heap, Bratteli–Vershik diagram, Cardinal tree, Causal map, Constrained Delaunay triangulation, Cover tree, d-ary heap, Decision stump, Decision tree, Dendrogram, Dependency network, Descendant tree, Deterministic acyclic finite state automaton, Doubly logarithmic tree, Dynamic Bayesian network, Enfilade, Exponential tree, Fast-and-frugal tree, Fieldtree, Finger search tree, Finger tree, Fusion tree, GADDAG, Generalized suffix tree, Graph-structured stack, Graphical model, Greedy geometric spanner, Greedy triangulation, Hash trie, Hilbert R-tree, Implicit k-d tree, Ingredient flavor network, K-D-B tree, Left-child right-sibling binary tree, Left-leaning red–black tree, Leftist tree, Link/cut tree, Log-structured merge tree, M-tree, Metric tree, Min-max heap, Min/max k-d tree, Noncommutative signal flow graph, Nonobtuse mesh, Octree, Optimal binary search tree, Ordinal tree, PH-tree, PQ tree, Palindrome tree, Parse tree, Periodic graph, Phylogenetic tree, Pitteway triangulation, Planar straight-line graph, Pollination network, Priority R-tree, Priority search tree, Program structure tree, Quasi triangulation, R-tree, R*-tree, R+ tree, Random binary tree, Range tree, Rectilinear minimum spanning tree, Relational dependency network, Relaxed k-d tree, Rose tree, SPQR tree, Search tree, Self-balancing binary search tree, Semantic resolution tree, Sentential decision diagram, Simplex tree, Skip graph, Spatial network, Stern–Brocot tree, T-tree, Tango tree, Term graph, Ternary tree, Threaded binary tree, Top tree, Trace tree, Treap, Triangle mesh, Triangulated irregular network, Trinomial tree, UB-tree, Variable order Bayesian network, WAVL tree, Wavelet tree, Weak heap, Weight-balanced tree, X-fast trie, X-tree, Y-fast trie, Zero-suppressed decision diagram.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/named-graph.md: 20.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): square of a graph.
- Folded into an existing answer as an alias (1): Lusseau's dolphin network -> Dolphin social network.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/named-graph.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Source audit: graph-algorithm (Name a graph algorithm)

Status approved, 56 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Graph search and pathfinding · ~9 in bank · 7 verified missing

Missing: Uniform-cost search, Greedy best-first search, Beam search, Fringe search, Theta*, Lifelong Planning A*, Depth-limited search

- ~ github `networkx/networkx networkx/algorithms/traversal`: 7 entries, 2 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Beam search). New: init, beamsearch, edgebfs, edgedfs, tests
- ✓ wiki `Category:Search algorithms`: 276 entries, 12 already in the bank, 264 new; lists 4 of the missing (Beam search, Fringe search, Theta*, Lifelong Planning A*). New: (1+ε) approximate nearest neighbor search, 1 center problem, 2 choice hashing, A* search algorithm, Aho–Corasick algorithm, Algorithmic curation, All nearest smaller values, Alpha–beta pruning, Amplitude amplification, Any angle path planning
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 3 of the missing (Uniform-cost search, Beam search, Theta*): needs an extract regex to harvest

## Network flow and minimum cut · ~8 in bank · 7 verified missing

Missing: Successive shortest path algorithm, Network simplex algorithm, Cycle-canceling algorithm, Hao-Orlin algorithm, Nagamochi-Ibaraki algorithm, Out-of-kilter algorithm, Capacity scaling algorithm

- ~ github `networkx/networkx networkx/algorithms/flow`: 13 entries, 1 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: init, boykovkolmogorov, capacityscaling, dinitz alg, gomory hu, maxflow, mincost, networksimplex, preflowpush, shortestaugmentingpath
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Graph coloring and bandwidth ordering · ~3 in bank · 7 verified missing

Missing: Greedy coloring algorithm, Reverse Cuthill-McKee algorithm, Vizing's algorithm, Misra-Gries edge coloring algorithm, Sloan algorithm, Nested dissection, Recursive largest first algorithm

- ~ github `networkx/networkx networkx/algorithms/coloring`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: init, equitable coloring, greedy coloring, tests
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Centrality and community detection · ~5 in bank · 7 verified missing

Missing: Leiden algorithm, Label propagation algorithm, Infomap, Markov clustering algorithm, Clauset-Newman-Moore algorithm, Katz centrality, Eigenvector centrality

- ~ github `networkx/networkx networkx/algorithms/centrality`: 23 entries, 0 already in the bank, 23 new (shares almost nothing with the bank: probably not a list of this category). New: init, betweenness, betweenness subset, closeness, current flow betweenness, current flow betweenness subset, current flow closeness, degree alg, dispersion, eigenvector
- ~ github `networkx/networkx networkx/algorithms/community`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Infomap). New: init, asyn fluid, bipartitions, centrality, community utils, divisive, infomap, kclique, label propagation, leiden

## Structural tests and enumeration · ~5 in bank · 6 verified missing

Missing: Boyer-Myrvold planarity algorithm, Left-right planarity test, Ullmann algorithm, McKay's canonical labeling algorithm, Chiba-Nishizeki algorithm, Tiernan's algorithm

- ~ github `networkx/networkx networkx/algorithms/isomorphism`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: init, ismags, isomorph, isomorphvf2, matchhelpers, temporalisomorphvf2, tests, tree isomorphism, vf2pp, vf2userfunc
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Euler, Hamiltonian and TSP · ~4 in bank · 5 verified missing

Missing: Lin-Kernighan heuristic, Nearest neighbour algorithm, 2-opt algorithm, Double-tree algorithm, Chinese postman algorithm

- ~ github `networkx/networkx networkx/algorithms/approximation`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: init, clique, clustering coefficient, connectivity, density, distance measures, dominating set, kcomponents, matching, maxcut
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 1 of the missing (Nearest neighbour algorithm): needs an extract regex to harvest

## Shortest paths · ~9 in bank · 4 verified missing

Missing: Suurballe's algorithm, Thorup's algorithm, Warshall's algorithm, Lawler's algorithm

- ~ github `networkx/networkx networkx/algorithms/shortest_paths`: 7 entries, 1 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: init, dense, generic, tests, unweighted, weighted
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Graph algorithms`: 187 entries, 33 already in the bank, 154 new; lists 1 of the missing (Suurballe's algorithm). New: A* search algorithm, Alpha–beta pruning, Amnesiac flooding, Angular resolution, Aperiodic graph, Arc diagram, Area, Aromaticity, Attributed graph grammar, Automatic layout

## Minimum spanning trees · ~4 in bank · 4 verified missing

Missing: Reverse-delete algorithm, Karger-Klein-Tarjan algorithm, Yao's algorithm, Chazelle's algorithm

- ~ github `networkx/networkx networkx/algorithms/tree`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: init, branchings, coding, decomposition, distance measures, mst, operations, recognition, tests
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 1 of the missing (Reverse-delete algorithm): needs an extract regex to harvest

## Matching and assignment · ~3 in bank · 4 verified missing

Missing: Gale-Shapley algorithm, Kuhn's algorithm, Micali-Vazirani algorithm, Bertsekas auction algorithm

- ~ github `networkx/networkx networkx/algorithms/bipartite`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: init, basic, centrality, cluster, community, covering, edgelist, extendability, generators, link analysis
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 1 of the missing (Gale-Shapley algorithm): needs an extract regex to harvest

## Connectivity and DAG ordering · ~6 in bank · 4 verified missing

Missing: Paige-Tarjan algorithm, Aho-Garey-Ullman algorithm, Tarjan's off-line lowest common ancestors algorithm, Dulmage-Mendelsohn decomposition

- ~ github `networkx/networkx networkx/algorithms/components`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: init, attracting, biconnected, connected, semiconnected, strongly connected, tests, weakly connected
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 1 of the missing (Tarjan's off-line lowest common ancestors algorithm): needs an extract regex to harvest

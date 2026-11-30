# Source audit: graph-algorithm (Name a graph algorithm)

Status approved, 55 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## connectivity and decomposition · ~5 in bank · 7 verified missing

Missing: Label propagation algorithm, Biconnected components algorithm, Warshall's algorithm, Tarjan's bridge-finding algorithm, Hopcroft-Tarjan articulation point algorithm, Leiden algorithm, Suurballe's algorithm

- ~ github `networkx/networkx networkx/algorithms/community`: 16 entries, 0 already in the bank, 16 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, asyn fluid, bipartitions, centrality, community utils, divisive, infomap, kclique, label propagation, leiden
- ~ github `networkx/networkx networkx/algorithms/components`: 8 entries, 0 already in the bank, 8 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, attracting, biconnected, connected, semiconnected, strongly connected, tests, weakly connected
- ~ github `networkx/networkx networkx/algorithms/link_analysis`: 4 entries, 0 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, hits alg, pagerank alg, tests

## flows and cuts · ~8 in bank · 4 verified missing

Missing: Successive shortest path algorithm, Capacity scaling algorithm, Network simplex algorithm, Cycle canceling algorithm

- ~ github `networkx/networkx networkx/algorithms/flow`: 13 entries, 1 already in the bank, 12 new, 8% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, boykovkolmogorov, capacityscaling, dinitz alg, gomory hu, maxflow, mincost, networksimplex, preflowpush, shortestaugmentingpath
- ✓ url `https://en.wikipedia.org/wiki/Maximum_flow_problem`: HTTP 200, 439111 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## shortest paths · ~8 in bank · 3 verified missing

Missing: Bidirectional Dijkstra, Uniform-cost search, Johnson's all-pairs shortest paths algorithm

- ~ github `networkx/networkx networkx/algorithms/shortest_paths`: 7 entries, 1 already in the bank, 6 new, 14% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, dense, generic, tests, unweighted, weighted
- ✓ url `https://en.wikipedia.org/wiki/Shortest_path_problem`: HTTP 200, 482343 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## spanning trees · ~4 in bank · 2 verified missing

Missing: Reverse-delete algorithm, Gabow-Galil-Spencer-Tarjan algorithm

- ~ github `networkx/networkx networkx/algorithms/tree`: 9 entries, 0 already in the bank, 9 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, branchings, coding, decomposition, distance measures, mst, operations, recognition, tests
- ✓ url `https://en.wikipedia.org/wiki/Minimum_spanning_tree`: HTTP 200, 402676 bytes, naming 1 of the missing (Reverse-delete algorithm): needs fetching (fetch-references.py) and an extract

## matchings · ~3 in bank · 2 verified missing

Missing: Kuhn's algorithm, Micali-Vazirani algorithm

- ✓ github `networkx/networkx networkx/algorithms/matching.py`: a file (44314 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/Matching_(graph_theory)`: HTTP 200, 248541 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## traversal and reachability · ~7 in bank · 1 verified missing

Missing: Depth-limited search

- ~ github `networkx/networkx networkx/algorithms/traversal`: 7 entries, 2 already in the bank, 5 new, 29% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: init, beamsearch, edgebfs, edgedfs, tests
- ✓ wiki `Category:Graph algorithms`: 187 entries, 37 already in the bank, 150 new, 18% of it already in the tiers. New: A* search algorithm, Alpha–beta pruning, Amnesiac flooding, Angular resolution, Aperiodic graph, Arc diagram, Area, Aromaticity, Attributed graph grammar, Automatic layout
- ~ local `refs/wikipedia-lists/List_of_algorithms.json`: 1225 entries, 36 already in the bank, 1189 new, 2% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: List of algorithms for automated planning, Combinatorics, Graph theory, Graph drawing, Network theory, Graph search algorithm, State space search, Sequences, Selection algorithm, Merge algorithm

## ordering and cycles · ~4 in bank · 1 verified missing

Missing: Johnson's algorithm for elementary circuits

- ✓ github `networkx/networkx networkx/algorithms/dag.py`: a file (46892 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `networkx/networkx networkx/algorithms/cycles.py`: a file (43294 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/Topological_sorting`: HTTP 200, 225043 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

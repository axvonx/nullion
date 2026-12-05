# Scoring: graph-algorithm (Name a graph algorithm)

79 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (6%) | 5 | 0 |
| npe | 9 (11%) | 9 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 6 (8%) | 6 | 0 |
| heisenbug | 57 (72%) | 57 | 0 |

Same tier as today: 79/79 (100%).

## Off-by-one (5)

breadth-first search 5.5 [8662c 2237q 0f 0s], depth-first search 5.3 [6840c 2597q 0f 0s], Dijkstra's algorithm 5.2 [27292c 1921q 0f 0s], PageRank 5.0* [12651c 350q 0f 0s], A* search 4.6 [16997c 1194q 0f 0s]

## Null pointer exception (9)

Kruskal's algorithm 4.0* [4631c 218q 0f 0s], Prim's algorithm 4.0* [3867c 209q 0f 0s], topological sort 3.9 [0c 322q 1f 0s], Floyd-Warshall algorithm 3.1 [3806c 206q 0f 0s], Bellman-Ford algorithm 3.0 [4689c 218q 0f 0s], bidirectional search 2.8 [318c 9q 0f 0s], Ford-Fulkerson algorithm 2.6 [2408c 107q 0f 0s], iterative deepening DFS 2.2 [976c 0q 0f 0s], Tarjan's strongly connected components algorithm 2.0 [2445c 58q 0f 0s]

## Memory leak (2)

Edmonds-Karp algorithm 1.6 [1385c 38q 0f 0s], Hungarian algorithm 1.6 [6854c 107q 0f 0s]

## Race condition (6)

D* 1.7 [0c 21q 0f 0s], Louvain method 1.6 [2318c 0q 0f 0s], Kosaraju's algorithm 1.4 [2330c 0q 0f 0s], Karger's algorithm 1.1 [686c 12q 0f 0s], push-relabel algorithm 1.0 [457c 11q 0f 0s], Leiden algorithm 0.9 [1991c 0q 0f 0s]

## Heisenbug (57)

IDA* 1.9 [717c 0q 0f 0s], Kahn's algorithm 1.7 [0c 0q 0f 0s], SPFA 1.4 [0c 0q 0f 0s], Johnson's algorithm 1.3 [681c 0q 0f 0s], HITS algorithm 1.2 [392c 0q 0f 0s], Hopcroft-Karp algorithm 1.2 [840c 0q 0f 0s], Dinic's algorithm 1.2 [703c 0q 0f 0s], Held-Karp algorithm 1.1 [1241c 0q 0f 0s], Borůvka's algorithm 1.1 [1070c 0q 0f 0s], TrustRank 1.1 [0c 0q 0f 0s], fringe search 1.1 [78c 0q 0f 0s], HCS clustering algorithm 1.0 [83c 0q 0f 0s], path-based strong component algorithm 1.0 [0c 0q 0f 0s], reverse-delete algorithm 1.0 [171c 0q 0f 0s], SMA* 1.0 [110c 0q 0f 0s], Christofides algorithm 1.0 [1269c 0q 0f 0s], contraction hierarchies 1.0 [691c 0q 0f 0s], Edmonds' blossom algorithm 1.0 [1107c 0q 0f 0s], D* Lite 1.0 [0c 0q 0f 0s], jump point search 0.9 [581c 0q 0f 0s], Brandes' algorithm 0.9 [166c 0q 0f 0s], Hierholzer's algorithm 0.9 [0c 0q 0f 0s], Bron-Kerbosch algorithm 0.9 [480c 0q 0f 0s], Knuth's Simpath algorithm 0.9 [0c 0q 0f 0s], Fleury's algorithm 0.9 [0c 0q 0f 0s], Girvan-Newman algorithm 0.9 [312c 0q 0f 0s], Dial's algorithm 0.8 [0c 0q 0f 0s], Havel–Hakimi algorithm 0.8 [517c 0q 0f 0s], DSatur 0.7 [262c 0q 0f 0s], network simplex algorithm 0.7 [304c 0q 0f 0s], beam stack search 0.7 [0c 0q 0f 0s], Tarjan's off-line lowest common ancestors algorithm 0.7 [180c 0q 0f 0s], Yen's algorithm 0.7 [346c 0q 0f 0s], Stoer-Wagner algorithm 0.7 [170c 0q 0f 0s], Welsh-Powell algorithm 0.7 [0c 0q 0f 0s], Theta* 0.6 [355c 0q 0f 0s], lexicographic breadth-first search 0.6 [130c 0q 0f 0s], clique percolation method 0.6 [81c 0q 0f 0s], d-separation 0.6 [0c 0q 0f 0s], Weisfeiler-Lehman algorithm 0.5 [904c 0q 0f 0s], Cuthill-McKee algorithm 0.5 [369c 0q 0f 0s], Hopcroft-Tarjan planarity testing 0.5 [0c 0q 0f 0s], Boykov-Kolmogorov algorithm 0.5 [0c 0q 0f 0s], Gabow's algorithm 0.4 [0c 0q 0f 0s], Chu-Liu/Edmonds algorithm 0.4 [555c 0q 0f 0s], VF2 algorithm 0.4 [0c 0q 0f 0s], colour refinement algorithm 0.4 [222c 0q 0f 0s], MaxCliqueDyn algorithm 0.4 [25c 0q 0f 0s], FKT algorithm 0.3 [171c 0q 0f 0s], Seidel's algorithm 0.3 [78c 0q 0f 0s], Rocha–Thatte cycle detection algorithm 0.3 [0c 0q 0f 0s], Suurballe's algorithm 0.2 [221c 0q 0f 0s], Coffman–Graham algorithm 0.2 [188c 0q 0f 0s], Misra & Gries edge-coloring algorithm 0.2 [30c 0q 0f 0s], Eppstein's algorithm 0.2 [307c 0q 0f 0s], Kleitman–Wang algorithm 0.2 [10c 0q 0f 0s], Dulmage–Mendelsohn decomposition 0.2 [252c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

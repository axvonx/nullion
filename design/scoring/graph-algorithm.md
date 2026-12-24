# Scoring: graph-algorithm (Name a graph algorithm)

203 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (3%) | 5 | 0 |
| npe | 11 (5%) | 13 | 0 |
| leak | 6 (3%) | 16 | 0 |
| race | 6 (3%) | 62 | 0 |
| heisenbug | 174 (86%) | 107 | 0 |

Same tier as today: 133/203 (66%).

## Off-by-one (6)

breadth-first search 5.5 [8662c 2237q 0f 0s 0p], depth-first search 5.3 [6840c 2597q 0f 0s 0p], Dijkstra's algorithm 5.2 [27292c 1921q 0f 0s 611p], PageRank 5.0* [12651c 350q 0f 0s 350p], Flood fill 5.0* [2286c 481q 0f 0s 0p], A* search 4.6 [16997c 1194q 0f 0s 0p]

## Null pointer exception (11)

Kruskal's algorithm 4.0* [4631c 218q 0f 0s 22p], Prim's algorithm 4.0* [3867c 209q 0f 0s 1p], topological sort 3.9 [0c 322q 1f 0s 0p], Floyd-Warshall algorithm 3.1 [3806c 206q 0f 0s 5p], Bellman-Ford algorithm 3.0 [4689c 218q 0f 0s 0p], bidirectional search 2.8 [318c 9q 0f 0s 6p], Best-first search 2.7 [1161c 12q 0f 0s 0p], Ford-Fulkerson algorithm 2.6 [2408c 107q 0f 0s 2p], iterative deepening DFS 2.2 [976c 0q 0f 0s 0p], DAG shortest paths 2.1 [0c 0q 0f 0s 0p], Tarjan's strongly connected components algorithm 2.0 [2445c 58q 0f 0s 5p]

## Memory leak (6)

Critical path method 1.9 [5145c 0q 0f 0s 0p], Stable marriage algorithm 1.8 [0c 34q 0f 0s 0p], Edmonds-Karp algorithm 1.6 [1385c 38q 0f 0s 0p], Hungarian algorithm 1.6 [6854c 107q 1f 9s 7p], Gale–Shapley algorithm 1.5 [13534c 0q 0f 0s 15p], Color-coding 0.8 [193c 44q 0f 0s 0p]

## Race condition (6)

D* 1.7 [0c 21q 0f 0s 0p], Louvain method 1.6 [2318c 0q 0f 0s 0p], Kosaraju's algorithm 1.4 [2330c 0q 0f 0s 2p], Karger's algorithm 1.1 [686c 12q 0f 0s 1p], push-relabel algorithm 1.0 [457c 11q 0f 0s 0p], Leiden algorithm 0.9 [1991c 0q 0f 0s 4p]

## Heisenbug (174)

Hyperlink-Induced Topic Search 2.0 [0c 0q 0f 0s 0p], IDA* 1.9 [717c 0q 0f 0s 0p], Hubs and authorities 1.8 [0c 0q 0f 0s 0p], Bridges 1.8 [0c 0q 0f 0s 0p], Connected-component labeling 1.7 [0c 0q 0f 0s 1p], Augmenting path algorithm 1.7 [0c 0q 0f 0s 1p], Moore's algorithm 1.7 [0c 0q 0f 0s 0p], Biconnected components 1.7 [0c 0q 0f 0s 2p], Kahn's algorithm 1.7 [0c 0q 0f 0s 4p], Label propagation algorithm 1.6 [269c 0q 0f 0s 0p], Shortest Augmenting Path 1.6 [0c 0q 0f 0s 0p], HITS 1.6 [0c 0q 0f 0s 1p], Greedy coloring 1.6 [0c 0q 0f 0s 0p], Label propagation 1.5 [0c 0q 0f 0s 0p], 0-1 BFS 1.5 [0c 0q 0f 0s 0p], SPFA 1.4 [0c 0q 0f 0s 0p], K shortest path routing 1.4 [0c 0q 0f 0s 1p], Johnson's algorithm 1.3 [681c 0q 0f 0s 1p], Amnesiac flooding 1.3 [25c 0q 0f 0s 0p], K-core decomposition 1.2 [593c 0q 0f 0s 0p], HITS algorithm 1.2 [392c 0q 0f 0s 1p], Hopcroft-Karp algorithm 1.2 [840c 0q 0f 0s 1p], Dinic's algorithm 1.2 [703c 0q 0f 0s 0p], Lee's algorithm 1.1 [0c 0q 0f 0s 0p], Held-Karp algorithm 1.1 [1241c 0q 0f 0s 1p], Borůvka's algorithm 1.1 [1070c 0q 0f 0s 0p], TrustRank 1.1 [0c 0q 0f 0s 1p], Heavy-light decomposition 1.1 [0c 0q 0f 0s 0p], Binary lifting 1.1 [0c 0q 0f 0s 0p], fringe search 1.1 [78c 0q 0f 0s 0p], HCS clustering algorithm 1.0 [83c 0q 0f 0s 0p], path-based strong component algorithm 1.0 [0c 0q 0f 0s 0p], reverse-delete algorithm 1.0 [171c 0q 0f 0s 0p], Centroid decomposition 1.0 [0c 0q 0f 0s 0p], LAD 1.0 [0c 0q 0f 0s 0p], B* 1.0* [246c 0q 0f 0s 0p], SMA* 1.0 [110c 0q 0f 0s 0p], ALT algorithm 1.0* [0c 0q 0f 0s 0p], Christofides algorithm 1.0 [1269c 0q 0f 0s 4p], contraction hierarchies 1.0 [691c 0q 0f 0s 10p], Edmonds' blossom algorithm 1.0 [1107c 0q 0f 0s 0p], D* Lite 1.0 [0c 0q 0f 0s 0p], Euler tour LCA 0.9 [0c 0q 0f 0s 0p], jump point search 0.9 [581c 0q 0f 0s 0p], Brandes' algorithm 0.9 [166c 0q 0f 0s 0p], Successive shortest path algorithm 0.9 [0c 0q 0f 0s 0p], Infomap 0.9 [0c 0q 0f 0s 0p], Euler tour technique 0.9 [526c 0q 0f 0s 0p], Yen's k-shortest paths 0.9 [0c 0q 0f 0s 0p], Hierholzer's algorithm 0.9 [0c 0q 0f 0s 0p], Bron-Kerbosch algorithm 0.9 [480c 0q 0f 0s 0p], Knuth's Simpath algorithm 0.9 [0c 0q 0f 0s 0p], Constrained Shortest Path First 0.9 [0c 0q 0f 0s 1p], Fleury's algorithm 0.9 [0c 0q 0f 0s 0p], Girvan-Newman algorithm 0.9 [312c 0q 0f 0s 0p], SALSA 0.9 [60c 0q 1f 0s 0p], Markov Cluster Algorithm 0.9 [0c 0q 0f 0s 0p], Reach-based routing 0.9 [0c 0q 0f 0s 0p], Transitive reduction 0.9 [484c 0q 0f 0s 0p], Chaitin's algorithm 0.8 [159c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graph.

## graph-algorithm

22 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Theta* ⚠ counts said npe | 0 | 118 | 141 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| D* | 2 | 885 | 4386 | 0.80 | npe | counts | leak | — |
| Dulmage–Mendelsohn decomposition | 0 | 3 | 7 | 0.74 | race | judge | race | — |
| SMA* | 0 | 4 | 4 | 0.71 | heisenbug | judge | heisenbug | — |
| Clique percolation method | 0 | 0 | 4 | 0.31 | race | judge | race | — |
| Colour refinement algorithm | 0 | 0 | 4 | 0.31 | race | judge | race | — |
| FKT algorithm | 0 | 0 | 4 | 0.31 | heisenbug | judge | heisenbug | — |
| Havel–Hakimi algorithm | 0 | 0 | 4 | 0.31 | npe | judge | npe | — |
| HCS clustering algorithm | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Suurballe's algorithm | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Coffman–Graham algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knuth's Simpath algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MaxCliqueDyn algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Path-based strong component algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reverse-delete algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rocha–Thatte cycle detection algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seidel's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tarjan's off-line lowest common ancestors algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fringe search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Network simplex algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kleitman–Wang algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Misra & Gries edge-coloring algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Theta* (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: a* search, bellman-ford algorithm, bidirectional search, borůvka's algorithm, boykov-kolmogorov algorithm, brandes' algorithm, breadth-first search, bron-kerbosch algorithm, christofides algorithm, chu-liu/edmonds algorithm, contraction hierarchies, cuthill-mckee algorithm, d* lite, d-separation, depth-first search, dial's algorithm, dijkstra's algorithm, dinic's algorithm, dsatur, edmonds' blossom algorithm, edmonds-karp algorithm, eppstein's algorithm, fleury's algorithm, floyd-warshall algorithm, ford-fulkerson algorithm, gabow's algorithm, girvan-newman algorithm, gomory-hu tree, held-karp algorithm, hierholzer's algorithm, hits algorithm, hopcroft-karp algorithm, hopcroft-tarjan planarity testing, hungarian algorithm, ida*, iterative deepening dfs, johnson's algorithm, jump point search, kahn's algorithm, karger's algorithm, kosaraju's algorithm, kruskal's algorithm, lexicographic breadth-first search, louvain method, pagerank, prim's algorithm, push-relabel algorithm, spfa, stoer-wagner algorithm, tarjan's strongly connected components algorithm, topological sort, vf2 algorithm, weisfeiler-lehman algorithm, welsh-powell algorithm, yen's algorithm

## Re-source report

2026-11-30 06:23 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 55 -> 77 (22 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 59): 39 -> 42 playable. Still missed (no source names them; add by hand if they belong): Depth-limited search, Bidirectional Dijkstra, Uniform-cost search, Johnson's all-pairs shortest paths algorithm, Gabow-Galil-Spencer-Tarjan algorithm, Successive shortest path algorithm, Capacity scaling algorithm, Cycle canceling algorithm, Kuhn's algorithm, Micali-Vazirani algorithm, Johnson's algorithm for elementary circuits, Label propagation algorithm, Biconnected components algorithm, Warshall's algorithm, Tarjan's bridge-finding algorithm, Hopcroft-Tarjan articulation point algorithm, Leiden algorithm.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Graph algorithms.
- Cost: 7 calls, 34,681 tokens in, 42,408 out; 169 s wall (scope 8s, memory 64s, sources 13s, pipeline 46s, names 26s, precision 11s).

### Added, by tier

- **Null pointer exception** (1): Havel–Hakimi algorithm
- **Memory leak** (2): D*, Network simplex algorithm
- **Race condition** (8): Reverse-delete algorithm, Clique percolation method, Colour refinement algorithm, Dulmage–Mendelsohn decomposition, Seidel's algorithm, Suurballe's algorithm, Tarjan's off-line lowest common ancestors algorithm, Fringe search
- **Heisenbug** (11): Path-based strong component algorithm, Theta*, SMA*, Coffman–Graham algorithm, FKT algorithm, HCS clustering algorithm, Knuth's Simpath algorithm, MaxCliqueDyn algorithm, Rocha–Thatte cycle detection algorithm, Kleitman–Wang algorithm, Misra & Gries edge-coloring algorithm

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (2): TrustRank, Beam stack search.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/graph-algorithm.md: 1.
- Left for you in the Inbox: 1.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/graph-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Leiden algorithm.
- Folded into an existing answer as an alias (3): Warshall's algorithm -> Floyd-Warshall algorithm, Uniform-cost search -> Dijkstra's algorithm, Kuhn's algorithm -> Hungarian algorithm.
- Rejected to design/inbox-rejected/graph-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): PBFS (Parallel BFS is a variant/implementation of breadth-first search, and 'PBFS' is an abbreviation alias of a generic parallel variant rather than a distinct well-known named algorithm; treat as alias of breadth-first search.))

- Accepted into their suggested tiers as (auto), no source names them (25): Best-first search, Biconnected components, Bridges, Chaitin's algorithm, Color-coding, Greedy coloring, K-core decomposition, Euler tour technique, Fluid Communities, GYO algorithm, Gale–Shapley algorithm, Hubs and authorities, Hyperlink-Induced Topic Search, K shortest path routing, Label propagation, Malhotra-Kumar-Maheshwari blocking flow algorithm, MaxCliqueDyn, Recursive Largest First algorithm, Schorr-Waite algorithm, Stable marriage algorithm, Transit node routing, Critical path method, Yen's k-shortest paths, SimRank, B*.
- Folded into an existing answer as an alias (2): Munkres algorithm -> Hungarian algorithm, Planarity testing -> Hopcroft-Tarjan planarity testing.
- Rejected to design/inbox-rejected/graph-algorithm.md: 77.
- Left for you in the Inbox: 45 (45 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:20 UTC (Sonnet; precision check 7/10, second sample 5/6; flagged (stayed in the Inbox): Deutsch–Schorr–Waite algorithm (DSW is a graph marking/pointer-reversal traversal used in garbage collection; it is a graph traversal algorithm on the heap graph, but it computes marking rather than a graph property/path/tree/flow/matching; borderline, rejected as a GC technique.); Bipartite matching (Generic problem name, not a named algorithm; Hopcroft-Karp and the Hungarian algorithm are the named ones.); Matula–Beck smallest-last coloring (Graph colouring heuristic; the scope excludes graph colouring problems, and the listed source line is a NetworkX strategy function name (strategy_smallest_last), not a graph property/path/tree/flow/matching algorithm.); PANTHER (PANTHER is a path-sampling similarity measure; the NetworkX listing is the function panther_similarity, not a named algorithm for a graph property or path. Borderline, but it's a function binding, and the Wikipedia PANTHER article is a namesake.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): PBFS -> breadth-first search, Maximum weight matching -> Edmonds' blossom algorithm, Minimum weight matching -> Edmonds' blossom algorithm, Euler cycle -> Hierholzer's algorithm, Eulerian path -> Hierholzer's algorithm.
- Rejected to design/inbox-rejected/graph-algorithm.md: 111.
- Left for you in the Inbox: 114 (108 unsure, 6 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Matula–Beck smallest-last coloring (Graph colouring heuristic: colouring is a problem without a named algorithm per scope Out, and the source line is a networkx strategy function name (strategy_smallest_last), i.e. a library binding. Though smallest-last ordering is real, output is a colouring, not a listed property.))

- Accepted into their suggested tiers as (auto), no source names them (29): Connected-component labeling, Deutsch–Schorr–Waite algorithm, Hub labeling, Moore's algorithm, VoteRank, Chain decomposition, Boykov-Kolmogorov, Weisfeiler-Lehman graph hash, HITS, Shortest Augmenting Path, Stoer-Wagner minimum cut, Transitive reduction, VF2++, Augmenting path algorithm, Amnesiac flooding, Anytime A*, BMRST, Constrained Shortest Path First, Gallager–Humblet–Spira algorithm, Karger–Klein–Tarjan algorithm, Image foresting transform, Lee's algorithm, Left-right planarity test, Lifelong Planning A*, Maximum cardinality search, MENTOR routing algorithm, Mega-Merger, Out-of-kilter algorithm, SALSA.
- Folded into an existing answer as an alias (2): Eulerian circuit -> Hierholzer's algorithm, Topological generations -> Kahn's algorithm.
- Rejected to design/inbox-rejected/graph-algorithm.md: 29.
- Left for you in the Inbox: 76 (70 unsure, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:30 UTC (Sonnet; its 61 unsure to Opus, which answered 60; precision check 7/10, second sample 2/3; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Transitive closure (A problem/graph property, not a named algorithm; the actual algorithms are Warshall's, etc. Generic description.); Nearest neighbour algorithm (Heuristic for TSP, listed in Wikipedia's graph algorithms category, but the scope excludes TSP problems; it's also a generic name shared with nearest neighbour search. Borderline, but rejected.); Matula–Beck smallest-last coloring (Graph colouring heuristic; scope excludes graph colouring without a named algorithm per se, and the evidence is a networkx strategy symbol. Output is a colouring, not a property, path, tree, flow or matching.); Warnsdorff's rule (Warnsdorff's rule is a heuristic for the knight's tour (a path problem on a board); it is not a graph algorithm in the strict sense and the input is a board, not a graph. Listed in List of algorithms, but the article is Knight's tour. Out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (9): DAG shortest paths, PANTHER, Capacity Scaling Minimum Cost Flow, Flood fill, Auction algorithm, Collaborative diffusion, Hoshen–Kopelman algorithm, Kleene's algorithm, Label propagation algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graph-algorithm.md: 52.
- Left for you in the Inbox: 15 (9 unsure, 0 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:30 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 6/7; flagged (stayed in the Inbox): Nearest neighbour algorithm (Wikipedia article is about the TSP heuristic (a TSP approximation, not a graph property/path algorithm per scope: TSP is out); the Category:Graph algorithms listing is a loose fit. Scope excludes TSP without a named graph algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (6): Prüfer coding, Boyer-Myrvold planarity test, Eades-Lin-Smyth algorithm, Lengauer-Tarjan dominator algorithm, Micali-Vazirani algorithm, Successive shortest path algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graph-algorithm.md: 2.
- Left for you in the Inbox: 13 (7 unsure, 0 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:05 UTC (Sonnet; its 25 unsure to Opus, which answered 25; precision check 6/10, second sample 9/10; flagged (stayed in the Inbox): Babai's algorithm (Babai's quasipolynomial algorithm solves graph isomorphism, a decision problem, not a path, tree, flow, matching or other computed graph property. 'Babai's algorithm' is also ambiguous, since it commonly refers to the nearest-plane lattice algorithm. Unsure it fits.); Conflict-based search (CBS is a multi-agent pathfinding algorithm. It is real, but it produces collision-free paths for several agents on a graph and is usually classed as AI planning. Borderline; it is a path algorithm on a graph, so I lean false only because it is a planner and not a graph property algorithm.); QuickSI (QuickSI is a subgraph isomorphism algorithm. It is real, but it is a pattern matching or search algorithm, not a path, tree, flow or matching algorithm. Unsure it fits the accepted outputs.); Ullmann's algorithm (Ullmann's algorithm is a real subgraph isomorphism algorithm, but the output is a pattern match, not a graph property, path, tree, flow or matching. Excluded for the same reason as QuickSI.); Cole-Vishkin algorithm (Real distributed symmetry-breaking/coloring algorithm, but it is a coloring/distributed technique, not computing a path, tree, flow, matching or standard graph property; coloring problems are out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (57): Johnson's algorithm for elementary circuits, 0-1 BFS, AHU algorithm, ALT algorithm, Afforest, Anytime Repairing A*, Arc flags, Bernstein-Nanongkai-Wulff-Nilsen algorithm, Binary lifting, Chazelle's algorithm, Chen-Kyng-Liu-Peng-Probst Gutenberg-Sachdeva algorithm, Clauset-Newman-Moore algorithm, Connection Scan Algorithm, Cooper-Harvey-Kennedy algorithm, Customizable contraction hierarchies, Customizable route planning, Cytron's dominance frontier algorithm, D'Esopo-Pape algorithm, Delta-stepping, Diffusing Update Algorithm, Direction-optimizing BFS, FastSV, Field D*, Fredman-Tarjan algorithm, Goldberg-Rao algorithm, Hao-Orlin algorithm, Havlak's algorithm, Heavy-light decomposition, Hierarchical Pathfinding A*, Highway hierarchies, Hopcroft-Wong algorithm, Infomap, Iterated register coalescing, Karger-Stein algorithm, King-Rao-Tarjan algorithm, LAD, Luby's algorithm, Luks's algorithm, MPM algorithm, Markov Cluster Algorithm, McGregor's algorithm, McSplit, Orlin's algorithm, Pettie-Ramachandran algorithm, Reach-based routing, Semi-NCA, Shiloach-Vishkin algorithm, Speaker-listener Label Propagation Algorithm, Thorup's algorithm, TurboISO, VF3, Walktrap, gSpan, Centroid decomposition, Euler tour LCA, Farach-Colton–Bender LCA algorithm, Tarjan's offline LCA algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graph-algorithm.md: 13.
- Left for you in the Inbox: 26 (14 unsure, 0 proposed aliases, 12 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): Chazelle's minimum spanning tree algorithm -> Chazelle's algorithm, Havlak's loop nesting algorithm -> Havlak's algorithm, Binary lifting (LCA) -> Binary lifting, MPM algorithm (Malhotra–Pramodh Kumar–Maheshwari) -> Malhotra-Kumar-Maheshwari blocking flow algorithm, Kruskal's algorithm (with DSU) -> Kruskal's algorithm.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graph-algorithm.md: 8.
- Left for you in the Inbox: 13 (3 unsure, 0 proposed aliases, 10 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

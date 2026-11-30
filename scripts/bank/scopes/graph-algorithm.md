# Scope: Name a graph algorithm
id: graph-algorithm · by: claude (draft: the owner may veto any line)

A named algorithm whose input is a graph (directed or undirected, weighted or not) and whose purpose is to compute a graph property, a path, a tree, a flow or a matching, on any problem space: textbook, competitive programming, network engineering, compilers, or research papers. Accepted answers are the algorithm's name (by its author, or by the paper or book that made it standard) or a well-known named variant of it. Named data structures used inside an algorithm count only when the algorithm is the answer, not the structure alone.

## Sub-kinds
- traversal and reachability: breadth-first search, depth-first search, Tarjan's strongly connected components algorithm, Kosaraju's algorithm, Hopcroft-Tarjan planarity testing
- shortest paths: Dijkstra's algorithm, Bellman-Ford, Floyd-Warshall, A*, Johnson's algorithm, Bidirectional Dijkstra
- spanning trees: Kruskal's algorithm, Prim's algorithm, Borůvka's algorithm, Chu-Liu/Edmonds' algorithm for minimum arborescences
- flows and cuts: Ford-Fulkerson, Edmonds-Karp, Dinic's algorithm, Push-relabel (Goldberg-Tarjan), Gomory-Hu tree construction, Stoer-Wagner minimum cut
- matchings: Hopcroft-Karp, the Hungarian algorithm, Edmonds' blossom algorithm
- ordering and cycles: topological sort (Kahn's algorithm), Johnson's algorithm for elementary circuits, Hierholzer's algorithm for Eulerian paths
- connectivity and decomposition: articulation points and bridges (Hopcroft-Tarjan), biconnected components, Louvain method for community detection, PageRank power iteration

## In
- Algorithms named after a person, a paper or a standard textbook treatment, where the input is a graph and the output is a graph property, path, tree, flow or matching.
- Well-known named variants of the above (Edmonds-Karp, bidirectional Dijkstra, Hopcroft-Karp).
- Graph algorithms named after a pairing of authors (Hopcroft-Tarjan, Goldberg-Tarjan).
- Graph algorithms from any field where the graph is the input (networks, compilers, social graphs, road networks).

## Out
- Named data structures on their own: adjacency lists, union-find, Fibonacci heap, binary heap, k-d tree. Structures count only when the answer is the algorithm that uses them.
- Graph models and problems without a named algorithm: the travelling salesman problem, graph colouring, Hamiltonian cycle.
- Graph-related software and libraries: NetworkX, Boost Graph Library, igraph, Gephi.
- Graph file formats and databases: GraphML, DOT, Neo4j, Cypher.
- Compilers and tools that process graphs without being algorithms themselves: graph partitioners such as METIS, graph layout engines such as Graphviz's dot.
- Per-instance or parameter names: Dijkstra with a specific heap, or a single tuned call.
- Neural graph models and graph embeddings (GCN, GraphSAGE, node2vec), which are learned models rather than named graph algorithms.

## Examples
- off-by-one: breadth-first search, depth-first search, Dijkstra's algorithm, Kruskal's algorithm, Prim's algorithm
- npe: Bellman-Ford, Floyd-Warshall, Ford-Fulkerson, Hopcroft-Karp, Kahn's algorithm
- leak: Tarjan's strongly connected components algorithm, Edmonds-Karp, Dinic's algorithm, Johnson's algorithm, Louvain method
- race: Gomory-Hu tree construction, Stoer-Wagner minimum cut, Hopcroft-Tarjan planarity testing, Chu-Liu/Edmonds' algorithm, Borůvka's algorithm
- heisenbug: Push-relabel (Goldberg-Tarjan), Edmonds' blossom algorithm, Hierholzer's algorithm, PageRank power iteration, Hungarian algorithm

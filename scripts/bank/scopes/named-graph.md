# Scope: Name a named graph or graph family
id: named-graph · by: claude (draft: the owner may veto any line)

A graph in the mathematical sense (vertices and edges) that has a name: either a single specific graph that mathematicians and programmers call by name (Petersen graph, Königsberg bridge graph) or a family or kind of graphs defined by a shared rule (complete graphs, trees, de Bruijn graphs, DAGs). It counts when it is named in a real codebase, its docs or a paper, such as graph libraries (NetworkX generators, Sage's graphs catalogue, Boost Graph Library), Wikipedia's lists of graphs and graph families, MathWorld, and the literature on graph theory and algorithms. Interconnection topologies, data-structure graphs and well-known application graphs count, as do named graph classes. Only designs, systems and named primitives count: never API calls, function names, config symbols, or one-off instances.

## Sub-kinds
- named special graphs: single graphs with fixed names (Petersen, Heawood, Frucht, Tutte, Chvátal, Grötzsch, Desargues, Pappus, Coxeter, Clebsch, Paley graph of order 13, Zachary's karate club)
- basic families: parametrised families with one shape (complete graph Kn, cycle Cn, path Pn, star, wheel, complete bipartite Kmn, Turán, ladder, hypercube Qn, grid, Kneser)
- tree and forest kinds: structures defined as acyclic graphs (tree, binary tree, spanning tree, forest, caterpillar, B-tree as graph, trie, Steiner tree, arborescence)
- directed and ordered graphs: DAG, tournament, de Bruijn graph, Kautz graph, line digraph, Hasse diagram, transitive closure graph, call graph, dependency graph
- graph classes by property: bipartite, planar, chordal, perfect, interval, cograph, split, comparability, permutation, regular, strongly regular, Eulerian, Hamiltonian
- random and network models: Erdős–Rényi G(n,p), Barabási–Albert, Watts–Strogatz small-world, stochastic block model, random geometric graph, configuration model, scale-free network
- interconnection topologies: hypercube, torus, mesh, butterfly, fat tree, Clos network, Beneš network, dragonfly, cube-connected cycles, shuffle-exchange
- derived and product graphs: line graph, complement graph, Cartesian product, Cayley graph, Johnson graph, Hamming graph, Kronecker product, Mycielskian, dual graph

## In
- Single named graphs and parametrised families, both (Petersen graph; the Kneser graph family).
- Named graph classes defined by a structural property (chordal, cograph, planar).
- Directed, weighted, bipartite and hypergraph variants when they have their own name (de Bruijn, tournament, Hasse diagram).
- Named network models and interconnection topologies, current or historical (fat tree, Beneš network).
- Named real-world datasets of a graph (Zachary's karate club, Les Misérables co-appearance network) as single named graphs.
- A graph by its common name or its alternate name (K5 and complete graph on five vertices; Kn and complete graph).

## Out
- Algorithms run on graphs (Dijkstra, Kruskal, A*, PageRank): the graph is the object, not the procedure.
- Graph invariants and properties as such (chromatic number, treewidth, girth, diameter): a graph class defined by them counts, the number does not.
- Graph data structures and storage formats (adjacency list, CSR, GraphML): unless the name is of a graph kind itself.
- Graph libraries, databases and tools (NetworkX, Neo4j, igraph).
- API calls and generator functions (nx.petersen_graph, complete_graph()), config symbols and flags.
- One-off instances with no name of their own (the graph in figure 3, a random 10-node graph, a user's social network).
- Graph-theory theorems and problems (four colour theorem, travelling salesman, Hamiltonian path problem): the graph class Hamiltonian graph counts, the problem does not.
- Generic words with no graph kind: vertex, edge, node, path as a mere walk, cycle as a mere event.

## Examples
- off-by-one: tree, complete graph, cycle graph, bipartite graph, DAG
- npe: planar graph, hypercube, star graph, grid graph, Petersen graph
- leak: de Bruijn graph, line graph, Erdős–Rényi graph, chordal graph, fat tree
- race: Heawood graph, Kneser graph, Watts–Strogatz graph, Cayley graph, Beneš network
- heisenbug: Grötzsch graph, Paley graph, cograph, Kautz graph, cube-connected cycles

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## data-structure

145 candidates; 49 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Search tree | 6 | 925 | 680 | 0.95 | off-by-one | counts | npe | — |
| B*-tree | 14 | 639 | 188 | 0.86 | npe | counts | leak | — |
| Scene graph | 0 | 1829 | 1393 | 0.80 | npe | counts | leak | — |
| Sparse matrix | 0 | 1586 | 917 | 0.80 | npe | counts | leak | — |
| Hypergraph ⚠ counts said npe | 0 | 8363 | 2978 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Multiset | 0 | 835 | 625 | 0.74 | npe | counts | leak | — |
| Multigraph ⚠ counts said npe | 0 | 736 | 383 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| Binary decision diagram | 0 | 578 | 219 | 0.66 | npe | counts | leak | — |
| Linked data structure | 7 | 66 | 25 | 0.62 | npe | counts | leak | — |
| Parse tree | 0 | 183 | 307 | 0.62 | npe | counts | leak | — |
| Game tree ⚠ counts said npe | 0 | 225 | 152 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| R*-tree | 0 | 367 | 89 | 0.58 | npe | counts | leak | — |
| R+ tree ⚠ counts said npe | 0 | 367 | 89 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| E-graph ⚠ counts said npe | 0 | 88 | 274 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| (a,b)-tree ⚠ counts said leak | 3 | 39 | 34 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Parallel array | 2 | 93 | 21 | 0.54 | leak | counts | leak | — |
| Sorted array | 4 | 14 | 39 | 0.53 | leak | counts | leak | — |
| Term graph ⚠ counts said leak | 0 | 106 | 67 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| MinHash ⚠ counts said leak | 0 | 74 | 82 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| Incidence matrix | 0 | 54 | 98 | 0.49 | leak | counts | npe | — |
| FM-index ⚠ counts said leak | 0 | 82 | 57 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Expression tree | 0 | 63 | 72 | 0.48 | leak | counts | npe | — |
| Linear hashing | 0 | 107 | 38 | 0.47 | leak | counts | leak | — |
| Bounding volume hierarchy | 0 | 91 | 43 | 0.47 | leak | counts | leak | — |
| Binary space partitioning | 0 | 129 | 29 | 0.46 | leak | counts | leak | — |
| K-ary tree | 0 | 86 | 33 | 0.45 | leak | counts | npe | — |
| Cover tree ⚠ counts said leak | 0 | 47 | 41 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Count sketch ⚠ counts said leak | 0 | 32 | 52 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| Range tree | 1 | 28 | 14 | 0.41 | leak | counts | leak | — |
| Extendible hashing | 1 | 56 | 7 | 0.41 | leak | counts | leak | — |
| Compressed suffix array ⚠ counts said leak | 0 | 46 | 28 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| SimHash ⚠ counts said leak | 0 | 37 | 31 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Skip graph ⚠ counts said leak | 0 | 72 | 16 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Metric tree ⚠ counts said leak | 0 | 39 | 28 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Counting Bloom filter ⚠ counts said leak | 0 | 59 | 18 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Concurrent hash table | 3 | 14 | 5 | 0.39 | leak | counts | race | — |
| Difference list ⚠ counts said leak | 3 | 5 | 12 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Sentential decision diagram ⚠ counts said leak | 0 | 32 | 26 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Ternary tree | 0 | 53 | 16 | 0.38 | leak | counts | leak | — |
| Random binary tree ⚠ counts said leak | 0 | 46 | 17 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| M-tree ⚠ counts said leak | 0 | 46 | 16 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| SPQR tree ⚠ counts said leak | 0 | 25 | 23 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| PQ tree ⚠ counts said leak | 0 | 27 | 20 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| And-inverter graph ⚠ counts said leak | 0 | 13 | 34 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Edge list | 0 | 11 | 39 | 0.35 | leak | counts | npe | — |
| Variable-length array | 3 | 4 | 6 | 0.34 | leak | judge | leak | — |
| Optimal binary search tree | 0 | 37 | 11 | 0.34 | leak | counts | leak | — |
| Multimap | 0 | 40 | 9 | 0.34 | leak | counts | leak | — |
| Combinatorial map ⚠ counts said leak | 0 | 33 | 8 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| Algebraic decision diagram | 0 | 10 | 22 | 0.31 | race | counts | heisenbug | — |
| Ball tree | 0 | 16 | 12 | 0.30 | race | counts | leak | — |
| Pagoda | 0 | 32 | 6 | 0.30 | race | counts | heisenbug | — |
| X-tree | 0 | 26 | 6 | 0.29 | race | counts | heisenbug | — |
| Vantage-point tree | 0 | 17 | 9 | 0.29 | race | counts | heisenbug | — |
| Association list | 2 | 3 | 4 | 0.28 | npe | judge | npe | — |
| Stern–Brocot tree | 0 | 17 | 7 | 0.28 | race | counts | heisenbug | — |
| Retrieval Data Structure | 0 | 6 | 16 | 0.27 | race | counts | heisenbug | — |
| Hash trie | 0 | 12 | 7 | 0.26 | race | counts | heisenbug | — |
| T-tree | 0 | 19 | 4 | 0.26 | race | counts | heisenbug | — |
| Ordinal tree | 0 | 8 | 9 | 0.25 | heisenbug | judge | heisenbug | — |
| Self-balancing binary search tree | 1 | 3 | 5 | 0.25 | npe | judge | npe | — |
| Self-organizing list | 0 | 17 | 4 | 0.25 | race | counts | leak | — |
| Generalized suffix tree | 0 | 17 | 4 | 0.25 | race | counts | leak | — |
| Weight-balanced tree | 0 | 11 | 6 | 0.25 | race | counts | heisenbug | — |
| Linear octree | 0 | 20 | 3 | 0.25 | race | counts | heisenbug | — |
| Priority search tree | 0 | 13 | 4 | 0.24 | race | counts | heisenbug | — |
| Bitboard | 0 | 13 | 4 | 0.24 | race | counts | heisenbug | — |
| Zero-suppressed decision diagram | 0 | 10 | 4 | 0.22 | race | counts | heisenbug | — |
| Double-ended priority queue ⚠ counts said heisenbug | 0 | 11 | 3 | 0.22 | leak | judge (override) | leak | — |
| Rose tree | 0 | 7 | 4 | 0.21 | heisenbug | judge | heisenbug | — |
| Cardinal tree | 0 | 20 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| Simplex tree | 0 | 5 | 5 | 0.20 | heisenbug | judge | heisenbug | — |
| Zip tree | 0 | 6 | 4 | 0.20 | heisenbug | judge | heisenbug | — |
| Coalesced hashing | 0 | 13 | 1 | 0.18 | heisenbug | counts | heisenbug | — |
| Compressed cover tree | 0 | 4 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| Dancing links | 0 | 3 | 5 | 0.18 | heisenbug | judge | heisenbug | — |
| Palindrome tree | 0 | 4 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| Exponential tree | 0 | 2 | 5 | 0.16 | heisenbug | judge | heisenbug | — |
| Beap | 0 | 3 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Finger search tree | 0 | 7 | 1 | 0.15 | leak | judge | leak | — |
| Dynamic perfect hashing | 0 | 7 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Tango tree | 0 | 1 | 6 | 0.15 | heisenbug | judge | heisenbug | — |
| UB-tree | 0 | 15 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| Graph-structured stack | 0 | 3 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Hopscotch hashing | 0 | 4 | 1 | 0.13 | leak | judge | leak | — |
| Relaxed k-d tree | 0 | 4 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Hilbert R-tree | 0 | 9 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Strict Fibonacci heap | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Leftist tree | 0 | 8 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Quad-edge | 0 | 8 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Ternary search tree | 0 | 3 | 1 | 0.12 | leak | judge | leak | — |
| Weak heap | 0 | 7 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Ctrie | 0 | 2 | 1 | 0.10 | race | judge | race | — |
| Program structure tree | 0 | 2 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Priority R-tree | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| K-D-B-tree | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Spiral hashing | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Winged edge | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Binary moment diagram | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Prefix hash tree | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| AA tree | 0 | 1 | 1 | 0.08 | npe | judge | npe | — |
| X-fast trie | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Approximate membership query filter | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| PH-tree | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Threaded binary tree | 0 | 3 | 0 | 0.08 | leak | judge | leak | — |
| Left-leaning red–black tree | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| 2–3 heap | 0 | 2 | 0 | 0.06 | npe | judge | npe | — |
| Kinetic heap | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Queap | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Adaptive k-d tree | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Mergeable heap | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| Shadow heap | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Non-blocking linked list | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| K-D heap | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Min/max kd-tree | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Skew binomial heap | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Doubly connected edge list | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Bounding interval hierarchy | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| HAT-trie | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Kinetic hanger | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Anatree | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Enfilade (Xanadu) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iacono's working set structure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parent pointer tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ternary heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WAVL tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Y-fast trie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deterministic acyclic finite state automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GADDAG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Propositional directed acyclic graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bx-tree Moving Object Index ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dancing tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dope vector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hashed array tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iliffe vector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spaghetti stack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AF-heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Addressable heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| B-heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Implicit k-d tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kinetic heater ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Left-child right-sibling binary tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hash calendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conc-tree list ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doubly logarithmic tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Count sketch (counts said leak, now heisenbug), Counting Bloom filter (counts said leak, now heisenbug), MinHash (counts said leak, now heisenbug), SimHash (counts said leak, now heisenbug), Cover tree (counts said leak, now heisenbug), Double-ended priority queue (counts said heisenbug, now leak), M-tree (counts said leak, now heisenbug), Metric tree (counts said leak, now heisenbug), PQ tree (counts said leak, now heisenbug), R+ tree (counts said npe, now heisenbug), Random binary tree (counts said leak, now heisenbug), SPQR tree (counts said leak, now heisenbug), Sentential decision diagram (counts said leak, now heisenbug), E-graph (counts said npe, now heisenbug), Skip graph (counts said leak, now heisenbug), Term graph (counts said leak, now heisenbug), FM-index (counts said leak, now heisenbug), Compressed suffix array (counts said leak, now heisenbug), Difference list (counts said leak, now heisenbug), And-inverter graph (counts said leak, now heisenbug), Combinatorial map (counts said leak, now heisenbug), Multigraph (counts said npe, now heisenbug), (a,b)-tree (counts said leak, now heisenbug), Game tree (counts said npe, now heisenbug), Hypergraph (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 2-3 tree, 2-3-4 tree, abstract syntax tree, acpi table, adaptive radix tree, adjacency list, adjacency matrix, array, assoc_array, atomichashmap, auxiliary vector, avl tree, b+ tree, b-epsilon tree, b-tree, binary search tree, binary tree, binomial heap, bit array, bk-tree, block translation table, bloom filter, bounded mpmc queue, brin, brodal queue, buf_ring, bw-tree, call graph, cancel-safe irp queue, cartesian tree, chainmap, champ, clh queue, coalescingbitvector, combining tree, concurrent b-skip list, concurrent skip list, control flow graph, copyonwritearraylist, count-min sketch, cuckoo filter, cuckoo hash table, d-ary heap, dawg, densemap, denseset, deque, device queue, directed acyclic graph, disjoint-set, dominator tree, doubly linked list, e820 table, ebuckets, euler tour tree, evictingcachemap, extended page table, f14 hash table, fenwick tree, fib_trie, fibonacci heap, file descriptor table, finger tree, foldingset, folio_queue, free list, free space map, fusion tree, gap buffer, generalized search tree, generic radix tree, gin, global offset table, graph, hash array mapped trie, hash table, heap, hlist, hyperloglog, identityhashmap, idr, immutablemap, immutableset, interrupt descriptor table, interval tree, intervalmap, intrusive heap, intset, inverted index, judy array, jump table, k-d tree, kfifo, kvstore, leftist heap, link-cut tree, linked list, linkedhashmap, list, listpack, lookaside list, lpm trie, lsm tree, maple tree, mapvector, matrix, max-heap, memory descriptor list, merkle tree, min-heap, min-max heap, octree, order-statistic tree, page table, pairing heap, partition table, piece table, plist, posting list, prd table, priority queue, process table, producerconsumerqueue, quadtree, queue, quicklist, quotient filter, r-tree, radix heap, radix tree, rax, red-black tree, ring buffer, roaring bitmap, rope, rrb vector, sbitmap, scapegoat tree, scatter-gather list, segment tree, set, setvector, shadow page table, skew heap, skip list, slist, slru, smallbitvector, smallptrset, smallvector, socket buffer, soft heap, sparse table, sparsebitvector, sparsemultiset, sparseset, spinedbuffer, splay tree, stack, string table, suffix array, suffix tree, swiss table, symbol table, top tree, treap, tree, treiber stack, trie, tuple, unrolled linked list, van emde boas tree, virtual table, visibility map, wavelet tree, write-intent bitmap, xarray, xor filter, xor linked list, ziplist, zipper

## Re-source report

2026-11-30 16:29 UTC, scripts/bank/resource.py (pipeline v1, 32f8b51+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 181 -> 326 (145 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 65): 65 -> 65 playable. Still missed (no source names them; add by hand if they belong): none.
- Precision on added answers: 9/10 members.
- Sources added to the plan: Category:Graph data structures, Category:Hashing, Category:Linked lists, Category:Probabilistic data structures, Category:Trees (data structures), refs/wikipedia-lists/List_of_data_structures.links.txt; scope Main sources written: Trees (data structures), List of data structures, Hashing, Graph data structures, Probabilistic data structures.
- **Sub-kinds with no source** (nothing harvested for them; name a listing for each, or edit scripts/bank/scopes/data-structure.md if the sub-kind is wrong): kernel and system tables.
- Cost: 12 calls, 67,971 tokens in, 90,771 out; 312 s wall (scope 7s, memory 36s, sources 1s, pipeline 155s, names 102s, precision 11s).

### Flagged by the precision reviewer

- Self-balancing binary search tree (A generic description of a property shared by a family (AVL, red-black, etc.), not a single named kind, so it fails the rule against generic descriptions. The tier would be plausible for a known family name.)

### Added, by tier

- **Off-by-one** (1): Search tree
- **Null pointer exception** (9): Sorted array, Sparse matrix, K-ary tree, Parse tree, Expression tree, Self-balancing binary search tree, AA tree, Left-leaning red–black tree, Linked data structure
- **Memory leak** (28): Multimap, Multiset, Parallel array, Variable-length array, Association list, Difference list, B*-tree, Generalized suffix tree, Ternary search tree, Ternary tree, Range tree, R*-tree, Bounding volume hierarchy, Binary space partitioning tree, Game tree, Scene graph, Binary decision diagram, Concurrent hash table, Hopscotch hashing, Linear hashing, Double-ended priority queue, Finger search tree, Edge list, Incidence matrix, Extendible hashing, Addressable heap, Mergeable heap, Optimal binary search tree
- **Race condition** (26): Doubly connected edge list, Left-child right-sibling binary tree, Randomized binary search tree, Threaded binary tree, Weight-balanced tree, Weak heap, Ternary heap, Compressed suffix array, X-fast trie, Y-fast trie, Spaghetti stack, Rose tree, R+ tree, Hilbert R-tree, X-tree, Metric tree, Bounding interval hierarchy, Multigraph, Hypergraph, Non-blocking linked list, Ball tree, Priority search tree, Stern–Brocot tree, Algebraic decision diagram, Pagoda, Retrieval Data Structure
- **Heisenbug** (81): Bitboard, Dope vector, Hashed array tree, Iliffe vector, Self-organizing list, Conc-tree list, T-tree, Tango tree, WAVL tree, Zip tree, Dancing tree, Queap, 2-3 heap, FM-index, SPQR-tree, Exponential search tree, Implicit k-d tree, Relaxed k-d tree, Adaptive k-d tree, Linear octree, UB-tree, Cover tree, M-tree, VP-tree, PQ-tree, Hash trie, Prefix hash tree, Ctrie, Graph-structured stack, Zero-suppressed decision diagram, And-inverter graph, Propositional directed acyclic graph, Winged edge, Quad-edge, E-graph, B-heap, Dancing links, Count sketch, Counting Bloom filter, MinHash, SimHash, Beap, Cardinal tree, Compressed cover tree, Enfilade (Xanadu), Iacono's working set structure, K-D heap, Kinetic heap, Leftist tree, Min/max kd-tree, Ordinal tree, PH-tree, Palindrome tree, Parent pointer tree, Priority R-tree, Simplex tree, Skew binomial heap, Strict Fibonacci heap, Binary moment diagram, Sentential decision diagram, Deterministic acyclic finite state automaton, GADDAG, Skip graph, Term graph, Approximate membership query filter, Bx-tree Moving Object Index, Coalesced hashing, Dynamic perfect hashing, AF-heap, HAT-trie, K-D-B-tree, Kinetic hanger, Kinetic heater, Hash calendar, Spiral hashing, Anatree, Doubly logarithmic tree, Program structure tree, Shadow heap, Combinatorial map, (a,b)-tree

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (17): Bit field, Lookup table, VList, Bx-tree, Leonardo heap, AND-OR tree, Enfilade, Min/max k-d tree, Decision tree, Alternating decision tree, Distributed hash table, Dynamic perfect hash table, Record, Routing table, 2–3 heap, PQ tree, SPQR tree.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/data-structure.md: 0.
- Left for you in the Inbox: 6.

### 2026-12-01 03:10 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/data-structure.md: 2.
- Left for you in the Inbox: 5 (1 unsure, 1 titles to name, 3 clash with a tiered name).

### 2026-12-04 05:08 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): circular linked list, perfect hash table, file allocation table, inverted page table, inode table.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/data-structure.md: 0.
- Left for you in the Inbox: 5 (4 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Boundary representation (B-rep is a solid modeling technique/geometric representation, not a data structure in this sense; neighbouring domain concept.))

- Accepted into their suggested tiers as (auto), no source names them (77): d-left hashing, BANG file, BV-tree, Collection, EXCELL, Fibonacci tree, IBLT, PLOP-hashing, SBB tree, SSTable, Always-go-left hashing, Bag, Binomial tree, Blind trie, buddy tree, cactus stack, calendar queue, Complete binary tree, confluently persistent data structure, digital search tree, discrete interval encoding tree, Extended binary tree, Separate chaining, forward index, full binary tree, grid file, hB-tree, inverse suffix array, inversion list, k²-tree, linear quadtree, monotone priority queue, multilayer grid file, multiway search tree, multiway tree, ordered array, ordered linked list, ordered tree, orthogonal list, jagged array, Saguaro stack, Sorted list, Spiral storage, String, Struct, Twin grid file, Two-level grid file, Undirected graph, Weighted graph, 2-way chaining, Bottom-up skew heap, Kinetic data structures, LCFS hashing, Ordered Binary Decision Diagram, Partition refinement, Random-access list, Rank-pairing heap, Suffix automaton, Succinct data structure, Dynamic hash table, Forest, Fully inverted index, k-way tree, Labeled graph, Order-preserving minimal perfect hashing, Oriented tree, partially persistent data structure, perfect binary tree, perfect hashing, perfect k-ary tree, persistent data structure, Reduced Ordered Binary Decision Diagram, Right-threaded binary tree, Robin Hood hashing, Rooted tree, Sparse array, Topology tree.
- Folded into an existing answer as an alias (10): ROBDD -> binary decision diagram, Binomial queue -> binomial heap, Compact DAWG -> DAWG, Compact trie -> tree, digital tree -> trie, digraph -> graph, k-ary heap -> d-ary heap, randomized search tree -> treap, Scatter storage -> hash table, pushdown store -> stack.
- Rejected to design/inbox-rejected/data-structure.md: 5.
- Left for you in the Inbox: 33 (28 unsure, 1 titles to name, 4 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 7/10, second sample 4/6; flagged (stayed in the Inbox): proper binary tree (No source line; a descriptive adjective form of binary tree (every node has 0 or 2 children), not a distinct named structure.); fixed-grid method (Listed on NIST DADS, but it is a spatial-indexing method/technique (the grid file approach) rather than a named data structure; reads as a method description.); bounded stack (No source line; a stack with a size limit is a variant description of stack, not a distinct named design.); bounded queue (Just a queue with a capacity limit; a descriptive variant of queue, not a distinct named kind, and no source line names it.); Complete k-ary tree (A property/descriptor of k-ary trees (shape constraint), not a separate named structure; no source line, case-variant of k-ary tree family.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (6): Balanced binary search tree -> self-balancing binary search tree, Balanced binary tree -> self-balancing binary search tree, Balanced tree -> self-balancing binary search tree, height-balanced tree -> self-balancing binary search tree, quadtrie -> quadtree, symmetric binary B-tree -> tree.
- Rejected to design/inbox-rejected/data-structure.md: 14.
- Left for you in the Inbox: 29 (28 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Compressed data structure (Names a broad class/technique (space-efficient structures), not a specific named kind; generic description.))

- Accepted into their suggested tiers as (auto), no source names them (74): bounded queue, Complete k-ary tree, oblivious binary decision diagram, point access method, fixed-grid method, Interval union-split-find, LCRS binary tree, Last-Come First-Served Hashing, MODIFIND, Unbalanced binary search tree, invertible Bloom lookup table, 0x88 board, Two-choice hashing, Abstract semantic graph, Associative container, Bidirectional map, Binary expression tree, Bitwise trie with bitmap, Block range index, Block allocation map, Bucket queue, Cell list, Conflict-free replicated data type, Cons cell, Data cube, Database index, Difference bound matrix, Directory information tree, Distance oracle, Doubly linked face list, Factor oracle, Fieldtree, Forwarding information base, Generalized map, Generalized suffix array, Global Descriptor Table, Graph-encoded map, HTree, Hierarchical triangular mesh, Implicit data structure, Inode, Interrupt vector table, Irregular matrix, Kinetic closest pair, Kinetic convex hull, Kinetic data structure, Kinetic minimum box, Kinetic minimum spanning tree, Kinetic priority queue, Kinetic sorted list, Kinetic tournament, LCP array, M-ary tree, Navigation mesh, OLAP cube, Persistent array, Postings list, Process control block, Program dependence graph, Purely functional data structure, Randomized meldable heap, Range query tree, Retroactive data structure, Run queue, Shardmap, Skyline matrix, Summed-area table, Thread control block, Trace tree, Transposition table, Use-define chain, Vantage-point tree, Verlet list, Virtual method table.
- Folded into an existing answer as an alias (1): proper binary tree -> binary tree.
- Rejected to design/inbox-rejected/data-structure.md: 4.
- Left for you in the Inbox: 44 (39 unsure, 1 titles to name, 4 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:28 UTC (Sonnet; its 29 unsure to Opus, which answered 29; precision check 6/10, second sample 8/10; below 90%: every accepted line reviewed (9 more, 4 more flagged); flagged (stayed in the Inbox): Hash filter (Wikipedia's Hash filter is a hashing-based filtering technique/concept, not an established named data structure; unclear and generic.); Edge-weighted graph (A graph variant (a property of a graph), listed on NIST DADS; not a distinct named data structure, just a weighted graph. Tier 'leak' would be too high anyway.); Data control block (IBM mainframe DCB is a control block describing a dataset (a struct for one file's access), more an API/system struct than a recognized data-structure kind.); XML tree (Just a tree representation of an XML document (a DOM-like tree); a generic tree instance, not a distinct named kind. Tier off-by-one is wrong.); weighted digraph (NIST DADS lists it, but it is a graph type/variant (directed graph with weights), a plain graph concept rather than a distinct structure; alias of directed graph/graph.); Grid (Bare 'Grid' is a disambiguation page; the spatial index is 'grid (spatial index)' and the bare name is too generic/ambiguous.); Block addressing index (No source line and no article; not a recognized named data structure, unsure it exists.); Frame (Bare 'Frame' is a disambiguation page and too generic; the AI frame is a knowledge representation concept, ambiguous with stack frame, so not a clear named structure answer.); Level set (Level set is a mathematical concept/method for shape representation; the data-structure article is a namesake and it is not a recognized data structure kind.); Task Control Block (A TCB is a per-thread kernel record (a subsystem's own struct for one object), not a general data structure kind; falls under 'a single subsystem's own struct type'.))

- Accepted into their suggested tiers as (auto), no source names them (15): Blockchain, Oblivious data structure, Block availability map, Code property graph, Compressed data structure, File Control Block, Luleå algorithm, Packed storage matrix, Pile, Program Segment Prefix, Quaject, Schreier vector, Shadow table, Shared snapshot objects, Triangulated irregular network.
- Folded into an existing answer as an alias (1): Passive data structure -> record.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (2): bounded stack -> stack, Dyadic tree -> binary tree.
- Rejected to design/inbox-rejected/data-structure.md: 11.
- Left for you in the Inbox: 17 (10 unsure, 2 proposed aliases, 1 titles to name, 4 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:19 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (7): Flajolet-Martin sketch, Bitmap index, Compressed sparse row, q-digest, t-digest, Tiered vector, Timing wheel.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/data-structure.md: 1.
- Left for you in the Inbox: 16 (9 unsure, 2 proposed aliases, 1 titles to name, 4 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:03 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (46 more, 7 more flagged); flagged (stayed in the Inbox): sorted vector map (Alias of flat map; a plain binding in libraries (Boost flat_map, folly sorted_vector_map), not a distinct kind.); Flattened device tree (A hardware description format/blob (Devicetree), effectively a file format, not a data structure design; 'fdt' is the lib directory name.); stackdepot (A Linux kernel subsystem (lib/stackdepot) that stores unique stack traces. It names one subsystem's own facility, not a general kind of structure, so it is a facility and not a recognized design.); Constant pool (A per-class table of constants in class files and object files, not a recognized data structure design. It is closer to a file-format section, which the scope excludes. The only evidence is a Java class file article.); EnumMap (Java class binding; a plain binding of a generic map specialized for enum keys, not a recognized design name; source line is None.); Annoy (A library (Approximate Nearest Neighbors Oh Yeah), a tool, not a named kind; the underlying structure is random projection trees.); Activation record (Alias of call stack frame/stack frame; a single instance of a call's frame, not a distinct data structure kind; no source.); Task state segment (Wikipedia article exists, but the TSS is an x86 hardware structure/segment holding task state, not a recognized data structure design; a single architecture's own struct.); WeakHashMap (Java library class binding of a weak-reference hash map; plain binding of a generic kind rather than a distinct design, so an alias of hash table/weak map.); cpu_rmap (Linux kernel's CPU affinity reverse-map struct; names a single subsystem's struct rather than a recognized kind of structure.); rhashtable (Linux kernel's resizable hash table implementation; it is a system's own named implementation, but it is a plain binding of the generic hash table (relativistic/resizable hash table), so alias.))

- Accepted into their suggested tiers as (auto), no source names them (51): Blocked Bloom filter, Chase-Lev deque, DDSketch, Elias-Fano, G-Counter, HNSW, Harris linked list, IVF index, KLL sketch, LMAX Disruptor, LWW-Element-Set, LinkedHashSet, Local descriptor table, MPSC queue, Masstree, Memtable, Michael-Scott queue, Morton filter, OR-Set, PN-Counter, RCU list, SP-GiST, SPSC queue, SuRF, Wavelet matrix, Augmented red-black tree, Banker's queue, Binary fuse filter, Interference graph, k-nearest neighbor graph, klist, llist, Loop nesting forest, Navigating spreading-out graph, Persistent vector, r-index, Real-time queue, Ribbon filter, Sea of nodes, Slotted page, Split-ordered list, Theta sketch, Vacuum filter, cpumask, Exception table, LRU cache, lwq, objpool, parman, seq_buf, timerqueue.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/data-structure.md: 17.
- Left for you in the Inbox: 28 (21 unsure, 2 proposed aliases, 1 titles to name, 4 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (1): Vamana graph.
- Folded into an existing answer as an alias (1): Enfilade (Xanadu) -> enfilade.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/data-structure.md: 20.
- Left for you in the Inbox: 6 (0 unsure, 2 proposed aliases, 0 titles to name, 4 clash with a tiered name, 0 the matcher can't key: none).

## data-structure
_Name a data structure_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | pending |  |
| harvest | done | 0 |
| filter | done | 80 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 37 |
| aliases | failed | 68 |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-18 03:12 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/alias-pass.py data-structure` exited 1: data-structure: FAILED: haiku failed after 2 attempts: ValueError: alias keys not entry names exactly as listed: ['virtual method table', 'forwarding information base']**

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 147, pass B kept 152 of 593 harvested lines |
| link coverage | PASS | 266/485 answers have an article (28 found now) (55%); score.py looks up the rest itself |
| head recall (re-source: no drop) | PASS | 65/65 -> 65/65 probe answers playable; misses: none |
| precision (added answers) | PASS | 9/10 sampled additions are members |
| answer count | PASS | 500 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 1 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 46 | 29 |
| Memory leak | 71 | 35 |
| Race condition | 106 | 58 |
| Heisenbug | 266 | 203 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## data-structure
_Name a data structure_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | pending |  |
| harvest | done | 0 |
| filter | done | 80 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 37 |
| aliases | failed | 34 |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

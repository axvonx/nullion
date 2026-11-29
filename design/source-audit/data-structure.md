# Source audit: data-structure (Name a data structure)

Status approved, 181 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Spatial, metric and interval structures · ~11 in bank · 10 verified missing

Missing: R*-tree, R+ tree, Ball tree, VP-tree, Range tree, Bounding volume hierarchy, Cover tree, M-tree, Hilbert R-tree, Spatial hash grid

- ✗ wiki `Category:Spatial data structures`: no such category in the local index
- ✗ wiki `Category:Metric spatial indexing`: no such category in the local index
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 8 of the missing (R*-tree, R+ tree, VP-tree, Range tree, Bounding volume hierarchy, Cover tree): needs an extract regex to harvest

## Graphs and program representations · ~10 in bank · 10 verified missing

Missing: Program dependence graph, Data-flow graph, Control dependence graph, Parse tree, Concrete syntax tree, Def-use chain, Sea of nodes, Hasse diagram, Points-to graph, Interprocedural control-flow graph

- ✓ wiki `Category:Graph data structures`: 33 entries, 5 already in the bank, 28 new; lists 1 of the missing (Sea of nodes). New: Abstract semantic graph, Algebraic decision diagram, Binary decision diagram, Binary moment diagram, Causal map, Combinatorial map, Deterministic acyclic finite state automaton, Distance oracle, Doubly connected edge list, Dynamic connectivity
- ✓ wiki `Category:Trees (data structures)`: 207 entries, 44 already in the bank, 163 new; lists 1 of the missing (Parse tree). New: 2–3 heap, AA tree, AF heap, Adaptive heap sort, Adaptive k d tree, Addressable heap, Alternating decision tree, Anatree, And–or tree, B heap
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 1 of the missing (Parse tree): needs an extract regex to harvest

## Kernel, OS and binary-format tables and descriptors · ~24 in bank · 10 verified missing

Missing: Global descriptor table, Local descriptor table, Interrupt vector table, Inode table, Section header table, Program header table, Relocation table, Dispatch table, Multi-level page table, Extent tree

- ~ local `kernel/linux-src/arch/x86/include/asm kernel/linux-src/arch/x86/include/asm`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: cpufeatures
- ~ local `kernel/linux-src/include/linux kernel/linux-src/include/linux`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: nvme, kthread, kconfig
- ~ local `src/freebsd src/freebsd`: 13 entries, 0 already in the bank, 13 new (shares almost nothing with the bank: probably not a list of this category). New: Makefile.libcompat, LOCKS, Makefile, Makefile, MAINTAINERS, UPDATING, README, Makefile.sys, CONTRIBUTING, COPYRIGHT

## Binary and balanced search trees · ~19 in bank · 9 verified missing

Missing: AA tree, Weight-balanced tree, Tango tree, Zip tree, Threaded binary tree, WAVL tree, Left-leaning red-black tree, Palm tree, Stern-Brocot tree

- ✓ wiki `Category:Search trees`: 30 entries, 13 already in the bank, 17 new; lists 7 of the missing (AA tree, Weight-balanced tree, Tango tree, Zip tree, Threaded binary tree, WAVL tree). New: AA tree, Bx tree, Dancing tree, Day–Stout–Warren algorithm, Garsia–Wachs algorithm, HTree, Left leaning red–black tree, Optimal binary search tree, Search tree, T tree
- ✓ wiki `Category:Binary trees`: 33 entries, 13 already in the bank, 20 new; lists 4 of the missing (Tango tree, Zip tree, Threaded binary tree, WAVL tree). New: Binary expression tree, Binary space partitioning, Binary tiling, Garsia–Wachs algorithm, Geometry of binary search trees, Huffman coding, Interleave lower bound, Join based tree algorithms, Left child right sibling binary tree, Optimal binary search tree
- ✓ local `kernel/linux-src/lib kernel/linux-src/lib`: 227 entries, 16 already in the bank, 211 new. New: bust spinlocks, test objpool, llist, sg split, lshrdi3, fdt empty tree, test context analysis, locking selftest, oid registry, Kconfig

## Heaps and priority queues · ~15 in bank · 9 verified missing

Missing: Calendar queue, Bucket queue, Timer wheel, Hierarchical timing wheel, Weak heap, Hollow heap, Rank-pairing heap, Violation heap, Ladder queue

- ✓ wiki `Category:Heaps (data structures)`: 32 entries, 12 already in the bank, 20 new; lists 1 of the missing (Weak heap). New: 2–3 heap, AF heap, Adaptive heap sort, Addressable heap, B heap, Beap, Double ended priority queue, Heapsort, K D heap, Kinetic hanger
- ✓ wiki `Category:Priority queues`: 40 entries, 14 already in the bank, 26 new; lists 3 of the missing (Calendar queue, Bucket queue, Weak heap). New: 2–3 heap, AF heap, Adaptive heap sort, Addressable heap, B heap, Beap, Bucket queue, Calendar queue, Double ended priority queue, Heapsort
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 1 of the missing (Weak heap): needs an extract regex to harvest

## Probabilistic, succinct and compressed bit structures · ~17 in bank · 9 verified missing

Missing: Counting Bloom filter, Stable Bloom filter, Count sketch, MinHash sketch, t-digest, Elias-Fano encoding, EWAH bitmap, Space-saving sketch, Locality-sensitive hashing index

- ✓ wiki `Category:Probabilistic data structures`: 18 entries, 7 already in the bank, 11 new; lists 1 of the missing (Count sketch). New: Approximate membership query filter, Count sketch, Kinetic hanger, Kinetic heater, Locality sensitive hashing, MinHash, Nearest neighbor search, Random binary tree, Random tree, Rapidly exploring random tree
- ✗ wiki `Category:Succinct data structures`: no such category in the local index
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 0 of the missing: needs an extract regex to harvest

## Linear and sequential containers · ~36 in bank · 8 verified missing

Missing: Gap sequence, Circular linked list, Skip-free vector, Chunked list, Ordered vector, Sorted array, Stack-allocated vector, Multi-array

- ✓ wiki `Category:Data structures`: 360 entries, 65 already in the bank, 295 new; lists 1 of the missing (Sorted array). New: AF heap, Abseil, Abstract semantic graph, Active data structure, Adaptive k d tree, Algebraic decision diagram, Amortized analysis, Anatree, And–or tree, AoS and SoA
- ~ local `kernel/linux-src/include/linux kernel/linux-src/include/linux`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: nvme, kthread, kconfig
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 1 of the missing (Sorted array): needs an extract regex to harvest

## Multiway and disk-oriented trees and indexes · ~9 in bank · 8 verified missing

Missing: B*-tree, Blink-tree, T-tree, Fractal tree index, Cache-oblivious B-tree, Prefix B-tree, Stratified B-tree, Bitmap index

- ✓ wiki `Category:Trees (data structures)`: 207 entries, 44 already in the bank, 163 new; lists 2 of the missing (T-tree, Fractal tree index). New: 2–3 heap, AA tree, AF heap, Adaptive heap sort, Adaptive k d tree, Addressable heap, Alternating decision tree, Anatree, And–or tree, B heap
- ✗ wiki `Category:Database index`: no such category in the local index
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 2 of the missing (B*-tree, T-tree): needs an extract regex to harvest

## Hash tables, maps and sets · ~28 in bank · 7 verified missing

Missing: Hopscotch hash table, Robin Hood hash table, Extendible hashing, Linear hashing, Perfect hash table, Open addressing hash table, Separate chaining hash table

- ✗ wiki `Category:Hash tables`: no such category in the local index
- ✓ local `src/abseil/absl/container src/abseil/absl/container`: 36 entries, 6 already in the bank, 30 new. New: node hash map, btree benchmark, sample element size test, CMakeLists, fixed array benchmark, inlined vector benchmark, hash container defaults, fixed array, btree instantiate test, inlined vector test
- ✓ local `src/folly/folly/container src/folly/folly/container`: 44 entries, 11 already in the bank, 33 new. New: range traits, MapUtil, CMakeLists, Enumerate, vector bool, test, StdBitset, sorted vector types, Reserve, WeightedEvictingCacheMap

## Tries, radix trees and string indexes · ~13 in bank · 7 verified missing

Missing: Ternary search tree, Double-array trie, Burst trie, HAT-trie, FM-index, Aho-Corasick automaton, Suffix automaton

- ✓ wiki `Category:Trees (data structures)`: 207 entries, 44 already in the bank, 163 new; lists 2 of the missing (Ternary search tree, HAT-trie). New: 2–3 heap, AA tree, AF heap, Adaptive heap sort, Adaptive k d tree, Addressable heap, Alternating decision tree, Anatree, And–or tree, B heap
- ✓ wiki `Category:String data structures`: 23 entries, 8 already in the bank, 15 new; lists 2 of the missing (FM-index, Suffix automaton). New: Compressed suffix array, Deterministic acyclic finite state automaton, Document retrieval, FM index, Factor oracle, GADDAG, Generalized suffix array, Generalized suffix tree, Hollerith constant, LCP array
- ✓ local `kernel/linux-src/lib kernel/linux-src/lib`: 227 entries, 16 already in the bank, 211 new. New: bust spinlocks, test objpool, llist, sg split, lshrdi3, fdt empty tree, test context analysis, locking selftest, oid registry, Kconfig

# Scope: Name a data structure
id: data-structure · by: claude (draft: the owner may veto any line)

A named data structure for storing or organizing data, as used in computer science, systems code, databases, compilers, kernels and standard libraries. Includes abstract designs, named families and concrete named variants that experts refer to by name in textbooks, papers or project docs. Excludes the APIs, files or config symbols that merely expose or use a structure.

## Sub-kinds
- linear: arrays, linked lists, stacks, queues, deques, ring buffers, gap buffers, ropes, piece tables
- hash-based: hash tables, cuckoo hash tables, hash array mapped tries, bloom filters, cuckoo filters, quotient filters
- tree: binary search trees, red-black trees, AVL trees, B-trees, B+ trees, tries, radix trees, segment trees, Fenwick trees, k-d trees, quadtrees, R-trees, splay trees, treaps, XArrays
- heap: binary heaps, min-heaps, d-ary heaps, Fibonacci heaps, binomial heaps, pairing heaps, leftist heaps, priority queues
- graph: adjacency lists, adjacency matrices, directed acyclic graphs, call graphs, control flow graphs, dominator trees
- sketch and summary: count-min sketches, HyperLogLog, roaring bitmaps, bit arrays, disjoint-set
- kernel and system tables: page tables, process tables, free lists, interrupt descriptor tables, partition tables, scatter-gather lists, socket buffers, virtual tables, jump tables, global offset tables
- indexes and text: inverted indexes, suffix trees, suffix arrays, DAWGs, symbol tables, abstract syntax trees, LSM trees

## Main sources
- Trees (data structures): tree family members (119 names new to the bank)
- List of data structures: enumerates named data structures incl. linear ones (63 names new to the bank)
- Hashing: hash-based structures (58 names new to the bank)
- Graph data structures: graph representations and variants (20 names new to the bank)
- Probabilistic data structures: probabilistic sketches and summaries (11 names new to the bank)

## In
- Abstract designs and textbook structures named for their shape or algorithm (heap, skip list, trie).
- Named families and variants that experts use as names (red-black tree, cuckoo hash table, LinkedHashMap).
- Structures named in kernel, database, compiler or standard-library docs when the name is a recognized design (XArray, free list, page table).

## Out
- Algorithms that operate on a structure without being one (Dijkstra's algorithm, quicksort, binary search).
- Data-structure APIs, classes or method names used as the answer's container only when they are not a recognized design (std::vector is out; LinkedHashMap is in).
- Configuration keys, struct field names, file formats and database schema names.
- Individual instances or variables (the root node, the main process table entry, a specific cache).
- Serialization formats, encodings and protocols (JSON, protobuf, TCP segment).
- Tools that build, parse, analyse or edit structures (parser generators, compilers, linkers, garbage collectors, diff tools).

## Examples
- off-by-one: array, linked list, stack, queue, hash table, set
- npe: binary tree, heap, trie, B-tree, adjacency list
- leak: ring buffer, skip list, suffix tree, interval tree, free list
- race: lock-free queue, RCU list, page table, process table, socket buffer
- heisenbug: cuckoo filter, HyperLogLog, quotient filter, count-min sketch, roaring bitmap

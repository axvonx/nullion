# Scoring: data-structure (Name a data structure)

558 answers (Bit Flip and Works on my machine left out); 17 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (2%) | 10 | 3 |
| npe | 51 (9%) | 46 | 12 |
| leak | 54 (10%) | 62 | 14 |
| race | 33 (6%) | 65 | 8 |
| heisenbug | 409 (73%) | 375 | 40 |

Same tier as today: 480/558 (86%).

## Off-by-one (11)

array 6.3 [0c 416718q 7f 22997s 210p], list 5.6 [945c 141576q 0f 0s 0p], stack 5.5 [5121c 1145q 0f 0s 0p], tree 5.4 [4609c 16775q 1f 0s 0p], hash table 5.3 [10652c 86118q 0f 0s 0p], linked list 5.0 [4243c 19887q 0f 0s 0p], queue 5.0 [2371c 15q 1f 0s 0p], priority queue 5.0* [3256c 2628q 0f 0s 0p], String 5.0* [847c 0q 0f 0s 0p], binary tree 4.8 [5623c 6805q 0f 0s 0p], set 4.7 [946c 0q 0f 0s 0p]

## Null pointer exception (51)

graph 4.2 [2157c 2304q 1f 0s 0p], binary search tree 4.2 [5394c 6378q 0f 0s 0p], tuple 4.0* [6536c 12048q 2f 0s 591p], doubly linked list 4.0* [1351c 1832q 0f 0s 0p], matrix 4.0* [0c 35528q 0f 0s 49p], heap 4.0 [0c 226q 0f 0s 0p], B-tree 3.1 [10100c 769q 0f 0s 0p], decision tree 3.0* [6206c 2520q 0f 0s 0p], search tree 3.0* [665c 49q 0f 0s 0p], min-heap 3.0 [0c 184q 0f 0s 0p], Struct 3.0* [0c 30555q 1f 39s 0p], adjacency list 3.0 [1415c 660q 0f 0s 0p], record 3.0 [1338c 0q 0f 0s 0p], bit array 2.9 [1485c 15719q 26f 19s 56p], max-heap 2.8 [0c 148q 0f 0s 25p], assoc_array 2.8 [0c 0q 0f 0s 0p], AVL tree 2.8 [5311c 933q 1f 0s 20p], Blockchain 2.7 [26734c 6773q 0f 0s 3162p], LRU cache 2.7 [0c 0q 0f 0s 74p], Database index 2.7 [1753c 0q 0f 0s 38p], ring buffer 2.6 [5202c 419q 1f 0s 0p], lookup table 2.6 [3231c 814q 0f 0s 0p], Dynamic hash table 2.6 [0c 0q 0f 0s 0p], linked data structure 2.6 [248c 0q 0f 0s 7p], Weighted graph 2.6 [0c 143q 0f 0s 0p], Sorted list 2.6 [0c 412q 0f 0s 0p], sorted array 2.5 [165c 0q 0f 0s 0p], self-balancing binary search tree 2.5 [1701c 5q 0f 0s 0p], trie 2.5 [8826c 1112q 1f 0s 167p], deque 2.5 [1622c 1009q 0f 0s 85p], adjacency matrix 2.5 [4131c 915q 0f 0s 0p], B+ tree 2.5 [2957c 769q 0f 0s 0p], Complete binary tree 2.4 [0c 0q 0f 0s 0p], symbol table 2.4 [704c 225q 0f 0s 0p], directed acyclic graph 2.3 [11727c 0q 0f 0s 0p], kvstore 2.3 [0c 0q 0f 0s 0p], circular linked list 2.2 [0c 381q 0f 0s 0p], Labeled graph 2.2 [0c 0q 0f 0s 2p], Run queue 2.1 [0c 0q 0f 0s 0p], parse tree 2.1 [2591c 186q 0f 0s 0p], page table 2.1 [4190c 0q 0f 0s 0p], abstract syntax tree 2.1 [9258c 2985q 0f 0s 0p], bloom filter 2.1 [12198c 289q 0f 0s 233p], edge list 2.1 [82c 100q 0f 0s 0p], bounded queue 2.0 [0c 0q 0f 0s 0p], virtual table 2.0 [1700c 626q 0f 0s 201p], bit field 2.0 [1121c 871q 1f 0s 77p], approximate membership query filter 2.0 [79c 0q 0f 0s 0p], Collection 2.0* [302c 0q 0f 0s 0p], ordered array 2.0* [0c 0q 0f 0s 0p], Rooted tree 2.0* [0c 0q 0f 0s 0p]

## Memory leak (54)

routing table 2.0 [1864c 120q 0f 0s 0p], segment tree 2.0 [2016c 271q 0f 0s 2p], inverted index 1.9 [0c 223q 0f 0s 0p], multiset 1.9 [3186c 347q 0f 0s 28p], Merkle tree 1.9 [8506c 72q 1f 0s 160p], LinkedHashMap 1.8 [0c 705q 0f 0s 0p], sparse matrix 1.8 [3717c 4307q 0f 0s 0p], Sparse array 1.8 [0c 4307q 0f 0s 0p], disjoint-set 1.7 [5295c 187q 0f 0s 0p], k-d tree 1.7 [4989c 461q 0f 0s 10p], Virtual method table 1.7 [0c 0q 0f 0s 201p], string table 1.7 [0c 33q 0f 0s 0p], file allocation table 1.7 [8907c 0q 0f 0s 0p], Data cube 1.6 [0c 56q 0f 0s 0p], multimap 1.6 [338c 774q 0f 0s 12p], jump table 1.6 [694c 64q 0f 0s 0p], multiway tree 1.6 [0c 52q 0f 0s 1p], partition table 1.6 [0c 247q 0f 0s 0p], Inode 1.6 [0c 894q 0f 0s 151p], quadtree 1.5 [3881c 383q 1f 255s 45p], Cons cell 1.5 [0c 179q 3f 0s 23p], scene graph 1.5 [1124c 181q 0f 0s 0p], LinkedHashSet 1.5 [0c 154q 0f 0s 0p], control flow graph 1.5 [1843c 141q 0f 0s 0p], splay tree 1.4 [1518c 70q 0f 0s 0p], Fenwick tree 1.4 [3104c 76q 0f 0s 6p], variable-length array 1.4 [1148c 424q 0f 0s 0p], ternary tree 1.4 [218c 35q 0f 0s 4p], concurrent skip list 1.4 [0c 40q 0f 0s 4p], octree 1.3 [2230c 152q 1f 0s 40p], call graph 1.3 [603c 219q 0f 0s 0p], R-tree 1.2 [2944c 269q 6f 0s 0p], 2-3-4 tree 1.2 [703c 34q 0f 0s 1p], hlist 1.2 [249c 149q 0f 0s 1p], CopyOnWriteArrayList 1.2 [0c 67q 0f 0s 0p], interval tree 1.1 [1110c 79q 2f 0s 8p], binary space partitioning tree 1.1 [5209c 23q 0f 0s 0p], suffix array 1.1 [709c 155q 0f 0s 0p], OLAP cube 1.1 [0c 826q 0f 0s 3p], HyperLogLog 1.1 [4369c 95q 0f 0s 40p], suffix tree 1.1 [1162c 230q 0f 0s 0p], Conflict-free replicated data type 1.0 [6617c 48q 0f 0s 420p], Undirected graph 1.0* [0c 273q 0f 0s 0p], treap 1.0 [1158c 31q 0f 0s 8p], Fibonacci heap 1.0 [2277c 77q 0f 0s 4p], Navigation mesh 0.9 [696c 234q 0f 0s 6p], ternary search tree 0.9 [273c 35q 0f 0s 0p], XArray 0.8 [0c 2402q 0f 0s 0p], Cell list 0.8 [0c 31q 0f 0s 0p], HNSW 0.8 [0c 0q 0f 0s 195p], bitboard 0.7 [1005c 91q 0f 0s 8p], MinHash 0.7 [1288c 81q 0f 0s 11p], binary decision diagram 0.6 [1358c 86q 0f 0s 1p], binomial heap 0.6 [640c 37q 0f 0s 0p]

## Race condition (33)

LSM tree 1.9 [3293c 19q 0f 0s 55p], distributed hash table 1.9 [2779c 0q 0f 0s 0p], expression tree 1.8 [0c 0q 0f 0s 39p], Memtable 1.7 [0c 25q 0f 0s 16p], skip list 1.7 [3131c 0q 0f 0s 31p], free list 1.3 [629c 0q 0f 0s 49p], 2-3 tree 1.3 [572c 21q 0f 0s 0p], Bitmap index 1.3 [0c 20q 0f 0s 8p], perfect hash table 1.3 [0c 0q 0f 0s 39p], persistent data structure 1.1 [1073c 0q 0f 0s 43p], perfect hashing 1.1 [1475c 0q 0f 0s 39p], XOR linked list 1.0 [490c 23q 0f 0s 2p], SPSC queue 1.0 [0c 0q 3f 1355s 6p], rope 1.0 [2088c 0q 2f 0s 0p], LMAX Disruptor 1.0 [0c 0q 10f 0s 20p], extended page table 1.0 [1686c 0q 0f 0s 0p], klist 0.9 [0c 15q 0f 0s 0p], bounding volume hierarchy 0.9 [2465c 0q 0f 1182s 0p], count-min sketch 0.9 [1057c 14q 0f 0s 0p], range tree 0.9 [232c 23q 0f 0s 0p], hash array mapped trie 0.7 [709c 0q 0f 0s 18p], roaring bitmap 0.7 [440c 0q 1f 0s 23p], finger tree 0.6 [421c 16q 0f 0s 4p], Sea of nodes 0.6 [619c 0q 0f 0s 34p], min-max heap 0.6 [1024c 23q 0f 0s 6p], DAWG 0.6 [0c 18q 0f 0s 0p], leftist tree 0.6 [0c 10q 0f 0s 0p], hypergraph 0.6 [2947c 19q 0f 0s 0p], SimHash 0.6 [538c 22q 1f 0s 11p], t-digest 0.5 [0c 0q 6f 2182s 0p], pairing heap 0.5 [380c 11q 0f 0s 0p], Judy array 0.4 [253c 10q 0f 0s 3p], Succinct data structure 0.4 [466c 0q 0f 0s 29p]

## Heisenbug (409)

ordered linked list 2.0 [0c 0q 0f 0s 0p], Pile 1.9 [28c 0q 1f 0s 0p], Associative container 1.9 [0c 0q 0f 0s 6p], Random-access list 1.9 [0c 0q 0f 0s 0p], IVF index 1.9 [0c 0q 0f 0s 2p], Separate chaining 1.8 [0c 0q 0f 0s 8p], Process control block 1.8 [0c 0q 0f 0s 0p], ProducerConsumerQueue 1.8 [0c 0q 0f 0s 0p], perfect binary tree 1.8 [0c 0q 0f 0s 0p], Unbalanced binary search tree 1.8 [0c 0q 0f 0s 0p], Binary expression tree 1.8 [423c 0q 0f 0s 0p], k-ary tree 1.7 [576c 0q 0f 0s 1p], process table 1.7 [0c 0q 0f 0s 0p], ImmutableMap 1.7 [0c 0q 0f 0s 0p], full binary tree 1.7 [0c 0q 0f 0s 0p], socket buffer 1.6 [0c 0q 0f 0s 6p], Bag 1.6 [0c 0q 0f 0s 0p], Oriented tree 1.6 [0c 0q 0f 0s 0p], ordered tree 1.6 [0c 9q 0f 0s 0p], game tree 1.6 [828c 0q 0f 0s 0p], free space map 1.6 [0c 0q 0f 0s 0p], ImmutableSet 1.6 [0c 0q 0f 0s 0p], Thread control block 1.5 [0c 0q 0f 0s 0p], B*-tree 1.5 [0c 0q 0f 0s 0p], program structure tree 1.5 [34c 0q 0f 0s 0p], M-ary tree 1.5 [0c 0q 0f 0s 0p], Real-time queue 1.5 [0c 0q 0f 0s 0p], jagged array 1.5 [0c 0q 0f 0s 0p], BRIN 1.5 [0c 0q 0f 0s 0p], Graph-encoded map 1.5 [0c 0q 0f 0s 0p], association list 1.5 [171c 0q 0f 0s 0p], device queue 1.4 [0c 0q 0f 0s 0p], multiway search tree 1.4 [0c 0q 0f 0s 0p], Fully inverted index 1.4 [0c 0q 0f 0s 0p], addressable heap 1.4 [0c 0q 0f 0s 0p], parent pointer tree 1.4 [276c 0q 0f 0s 0p], Forest 1.4 [0c 0q 0f 0s 0p], parallel array 1.4 [282c 0q 0f 0s 0p], cuckoo hash table 1.3 [1245c 0q 0f 0s 11p], B-heap 1.3 [100c 0q 0f 0s 0p], Complete k-ary tree 1.3 [0c 0q 0f 0s 0p], Bidirectional map 1.3 [116c 0q 0f 0s 2p], digital search tree 1.3 [0c 0q 0f 0s 0p], file descriptor table 1.3 [0c 0q 0f 0s 5p], forward index 1.3 [0c 0q 0f 0s 0p], SSTable 1.3 [0c 0q 0f 0s 16p], linear hashing 1.3 [255c 0q 0f 0s 1p], inverted page table 1.3 [0c 0q 0f 0s 0p], Purely functional data structure 1.3 [262c 0q 0f 0s 0p], 2-way chaining 1.3 [48c 0q 0f 0s 0p], inode table 1.2 [0c 0q 0f 0s 2p], Block allocation map 1.2 [0c 0q 0f 0s 0p], MPSC queue 1.2 [0c 0q 0f 0s 9p], multigraph 1.2 [1163c 0q 0f 0s 0p], objpool 1.2 [0c 0q 0f 0s 0p], Compressed data structure 1.2 [52c 0q 0f 0s 0p], Timing wheel 1.2 [0c 0q 0f 0s 0p], Range query tree 1.2 [18c 0q 0f 0s 0p], SBB tree 1.2 [0c 0q 0f 0s 0p], MapVector 1.2 [0c 0q 0f 0s 1p] ...

## Confirmed lines the scores disagree with (never moved)

- graph: off-by-one in the bank, scores say npe (graph 4.2 [2157c 2304q 1f 0s 0p])
- tuple: off-by-one in the bank, scores say npe (tuple 4.0* [6536c 12048q 2f 0s 591p])
- linked list: npe in the bank, scores say off-by-one (linked list 5.0 [4243c 19887q 0f 0s 0p])
- binary tree: npe in the bank, scores say off-by-one (binary tree 4.8 [5623c 6805q 0f 0s 0p])
- priority queue: npe in the bank, scores say off-by-one (priority queue 5.0* [3256c 2628q 0f 0s 0p])
- Merkle tree: npe in the bank, scores say leak (Merkle tree 1.9 [8506c 72q 1f 0s 160p])
- inverted index: npe in the bank, scores say leak (inverted index 1.9 [0c 223q 0f 0s 0p])
- call graph: npe in the bank, scores say leak (call graph 1.3 [603c 219q 0f 0s 0p])
- control flow graph: npe in the bank, scores say leak (control flow graph 1.5 [1843c 141q 0f 0s 0p])
- doubly linked list: leak in the bank, scores say npe (doubly linked list 4.0* [1351c 1832q 0f 0s 0p])
- deque: leak in the bank, scores say npe (deque 2.5 [1622c 1009q 0f 0s 85p])
- binary search tree: leak in the bank, scores say npe (binary search tree 4.2 [5394c 6378q 0f 0s 0p])
- adjacency list: leak in the bank, scores say npe (adjacency list 3.0 [1415c 660q 0f 0s 0p])
- adjacency matrix: leak in the bank, scores say npe (adjacency matrix 2.5 [4131c 915q 0f 0s 0p])
- AVL tree: leak in the bank, scores say npe (AVL tree 2.8 [5311c 933q 1f 0s 20p])
- skip list: leak in the bank, scores say race (skip list 1.7 [3131c 0q 0f 0s 31p])
- ring buffer: leak in the bank, scores say npe (ring buffer 2.6 [5202c 419q 1f 0s 0p])
- LSM tree: leak in the bank, scores say race (LSM tree 1.9 [3293c 19q 0f 0s 55p])
- cuckoo hash table: leak in the bank, scores say heisenbug (cuckoo hash table 1.3 [1245c 0q 0f 0s 11p])
- cuckoo filter: leak in the bank, scores say heisenbug (cuckoo filter 0.8 [679c 0q 0f 0s 13p])
- count-min sketch: leak in the bank, scores say race (count-min sketch 0.9 [1057c 14q 0f 0s 0p])
- DAWG: leak in the bank, scores say race (DAWG 0.6 [0c 18q 0f 0s 0p])
- scatter-gather list: leak in the bank, scores say heisenbug (scatter-gather list 1.2 [333c 0q 0f 0s 1p])
- free list: leak in the bank, scores say race (free list 1.3 [629c 0q 0f 0s 49p])
- process table: leak in the bank, scores say heisenbug (process table 1.7 [0c 0q 0f 0s 0p])
- socket buffer: leak in the bank, scores say heisenbug (socket buffer 1.6 [0c 0q 0f 0s 6p])
- interrupt descriptor table: leak in the bank, scores say heisenbug (interrupt descriptor table 0.7 [636c 0q 0f 0s 0p])
- dominator tree: leak in the bank, scores say heisenbug (dominator tree 0.7 [874c 0q 0f 0s 0p])
- virtual table: leak in the bank, scores say npe (virtual table 2.0 [1700c 626q 0f 0s 201p])
- global offset table: leak in the bank, scores say heisenbug (global offset table 0.5 [477c 0q 0f 0s 0p])
- roaring bitmap: leak in the bank, scores say race (roaring bitmap 0.7 [440c 0q 1f 0s 23p])
- Fenwick tree: race in the bank, scores say leak (Fenwick tree 1.4 [3104c 76q 0f 0s 6p])
- treap: race in the bank, scores say leak (treap 1.0 [1158c 31q 0f 0s 8p])
- Fibonacci heap: race in the bank, scores say leak (Fibonacci heap 1.0 [2277c 77q 0f 0s 4p])
- binomial heap: race in the bank, scores say leak (binomial heap 0.6 [640c 37q 0f 0s 0p])
- leftist heap: race in the bank, scores say heisenbug (leftist heap 0.5 [322c 0q 0f 0s 0p])
- d-ary heap: race in the bank, scores say heisenbug (d-ary heap 1.0 [255c 0q 0f 0s 0p])
- XArray: race in the bank, scores say leak (XArray 0.8 [0c 2402q 0f 0s 0p])
- quotient filter: race in the bank, scores say heisenbug (quotient filter 0.4 [194c 0q 0f 0s 1p])
- zipper: race in the bank, scores say heisenbug (zipper 1.1 [593c 0q 0f 0s 0p])
- gap buffer: race in the bank, scores say heisenbug (gap buffer 0.9 [724c 0q 0f 0s 0p])
- piece table: race in the bank, scores say heisenbug (piece table 0.9 [1099c 0q 0f 0s 0p])
- 2-3-4 tree: race in the bank, scores say leak (2-3-4 tree 1.2 [703c 34q 0f 0s 1p])
- B-epsilon tree: race in the bank, scores say heisenbug (B-epsilon tree 0.4 [163c 0q 0f 0s 4p])
- Cartesian tree: race in the bank, scores say heisenbug (Cartesian tree 0.5 [761c 7q 0f 0s 1p])
- unrolled linked list: race in the bank, scores say heisenbug (unrolled linked list 0.8 [322c 0q 0f 0s 3p])
- top tree: race in the bank, scores say heisenbug (top tree 0.3 [132c 0q 0f 0s 0p])
- order-statistic tree: race in the bank, scores say heisenbug (order-statistic tree 0.8 [290c 0q 0f 0s 0p])
- file descriptor table: race in the bank, scores say heisenbug (file descriptor table 1.3 [0c 0q 0f 0s 5p])
- shadow page table: race in the bank, scores say heisenbug (shadow page table 0.5 [0c 0q 0f 0s 0p])
- LPM trie: race in the bank, scores say heisenbug (LPM trie 0.7 [0c 0q 0f 0s 4p])
- posting list: race in the bank, scores say heisenbug (posting list 1.1 [0c 0q 0f 0s 11p])
- generalized search tree: race in the bank, scores say heisenbug (generalized search tree 0.7 [0c 0q 8f 0s 0p])
- GIN: race in the bank, scores say heisenbug (GIN 0.4 [0c 0q 0f 0s 0p])
- lookaside list: race in the bank, scores say heisenbug (lookaside list 1.1 [0c 0q 0f 0s 1p])
- memory descriptor list: race in the bank, scores say heisenbug (memory descriptor list 0.7 [0c 0q 0f 0s 0p])
- SmallVector: race in the bank, scores say heisenbug (SmallVector 1.1 [0c 0q 0f 0s 2p])
- DenseMap: race in the bank, scores say heisenbug (DenseMap 1.1 [0c 0q 0f 0s 3p])
- SparseSet: race in the bank, scores say heisenbug (SparseSet 0.8 [0c 0q 0f 0s 0p])
- string table: race in the bank, scores say leak (string table 1.7 [0c 33q 0f 0s 0p])
- Swiss table: race in the bank, scores say heisenbug (Swiss table 0.7 [0c 0q 0f 0s 17p])
- concurrent skip list: race in the bank, scores say leak (concurrent skip list 1.4 [0c 40q 0f 0s 4p])
- bounded MPMC queue: race in the bank, scores say heisenbug (bounded MPMC queue 1.2 [0c 0q 3f 0s 13p])
- intrusive heap: race in the bank, scores say heisenbug (intrusive heap 0.7 [0c 0q 0f 0s 0p])
- listpack: race in the bank, scores say heisenbug (listpack 0.7 [0c 0q 0f 0s 0p])
- quicklist: race in the bank, scores say heisenbug (quicklist 0.8 [0c 0q 1f 0s 0p])
- Treiber stack: race in the bank, scores say heisenbug (Treiber stack 1.0 [341c 0q 0f 0s 3p])
- ChainMap: race in the bank, scores say heisenbug (ChainMap 0.9 [0c 0q 0f 0s 2p])
- IdentityHashMap: race in the bank, scores say heisenbug (IdentityHashMap 0.8 [0c 0q 0f 0s 0p])
- CopyOnWriteArrayList: race in the bank, scores say leak (CopyOnWriteArrayList 1.2 [0c 67q 0f 0s 0p])
- ziplist: race in the bank, scores say heisenbug (ziplist 0.9 [0c 0q 0f 0s 3p])
- intset: race in the bank, scores say heisenbug (intset 0.0* [0c 0q 0f 0s 1p])
- min-max heap: heisenbug in the bank, scores say race (min-max heap 0.6 [1024c 23q 0f 0s 6p])
- hlist: heisenbug in the bank, scores say leak (hlist 1.2 [249c 149q 0f 0s 1p])
- Judy array: heisenbug in the bank, scores say race (Judy array 0.4 [253c 10q 0f 0s 3p])
- assoc_array: heisenbug in the bank, scores say npe (assoc_array 2.8 [0c 0q 0f 0s 0p])
- kvstore: heisenbug in the bank, scores say npe (kvstore 2.3 [0c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: memory-allocator (Name a memory allocator)

53 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 19 (36%) | 19 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 6 (11%) | 6 | 0 |
| heisenbug | 27 (51%) | 27 | 0 |

Same tier as today: 53/53 (100%).

## Off-by-one (1)

malloc 5.7 [0c 9269q 0f 0s 0p]

## Null pointer exception (19)

pool allocator 3.4 [605c 94q 0f 0s 0p], best-fit allocator 3.1 [0c 75q 1f 0s 0p], first-fit allocator 3.0 [0c 0q 0f 0s 0p], buddy allocator 3.0 [1297c 0q 0f 0s 0p], free list allocator 2.9 [629c 0q 0f 0s 0p], arena allocator 2.8 [2212c 0q 0f 0s 0p], stack allocator 2.8 [1147c 0q 0f 0s 0p], jemalloc 2.8 [0c 92q 39f 0s 202p], dlmalloc 2.6 [0c 0q 1f 0s 18p], slab allocator 2.6 [1206c 0q 1f 0s 0p], tcmalloc 2.6 [0c 100q 1f 0s 61p], ptmalloc 2.5 [0c 0q 0f 0s 29p], kmalloc 2.5 [0c 54q 0f 0s 7p], SLUB allocator 2.4 [213c 0q 0f 0s 0p], BumpPtrAllocator 2.4 [0c 0q 0f 0s 0p], bitmap allocator 2.3 [0c 0q 0f 0s 1p], next-fit allocator 2.2 [0c 0q 0f 0s 0p], mimalloc 2.1 [826c 5q 35f 13586s 99p], vmalloc 2.0 [0c 35q 0f 0s 2p]

## Memory leak (0)



## Race condition (6)

Electric Fence 1.6 [41c 14q 13f 0s 0p], rpmalloc 1.5 [0c 0q 1f 2542s 2p], snmalloc 1.2 [0c 0q 4f 1983s 5p], TLSF 1.1 [0c 0q 3f 1648s 4p], hardened_malloc 1.1 [0c 0q 5f 2083s 16p], talloc 1.1 [0c 2q 43f 0s 2p]

## Heisenbug (27)

PartitionAlloc 1.9 [0c 0q 0f 0s 4p], Low Fragmentation Heap 1.8 [0c 0q 0f 0s 0p], half-fit 1.7 [0c 0q 0f 0s 0p], Scudo 1.7 [0c 0q 0f 0s 1p], omalloc 1.5 [0c 0q 0f 0s 1p], segregated free list allocator 1.5 [0c 0q 0f 0s 0p], memblock 1.5 [0c 0q 0f 0s 1p], Hoard 1.4 [68c 0q 0f 0s 0p], libumem 1.4 [27c 9q 1f 36s 1p], LFMalloc 1.4 [0c 0q 0f 0s 1p], pymalloc 1.4 [0c 0q 0f 0s 1p], nedmalloc 1.4 [0c 4q 0f 0s 0p], SLOB allocator 1.4 [80c 0q 1f 0s 0p], Scalloc 1.3 [0c 0q 0f 0s 0p], vmem 1.3 [0c 0q 2f 0s 0p], phkmalloc 1.3 [0c 0q 0f 0s 7p], DieHarder 1.2 [0c 0q 13f 0s 0p], Contiguous Memory Allocator 1.1 [0c 0q 0f 0s 0p], Segment Heap 1.1 [0c 0q 0f 0s 0p], zsmalloc 1.1 [0c 0q 0f 0s 1p], mallocng 0.9 [0c 0q 0f 0s 12p], Zend MM 0.9 [0c 0q 0f 0s 0p], genalloc 0.9 [0c 0q 0f 0s 0p], SuperMalloc 0.8 [0c 0q 0f 0s 0p], bootmem 0.7 [0c 0q 0f 0s 0p], Streamflow 0.5 [0c 0q 0f 0s 0p], DieHard 0.0* [0c 0q 2f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

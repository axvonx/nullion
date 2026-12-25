# Scoring: memory-allocator (Name a memory allocator)

140 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 24 (17%) | 24 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 8 (6%) | 8 | 0 |
| heisenbug | 107 (76%) | 107 | 0 |

Same tier as today: 140/140 (100%).

## Off-by-one (1)

malloc 5.7 [0c 9269q 0f 0s 0p]

## Null pointer exception (24)

pool allocator 3.4 [605c 94q 0f 0s 0p], best-fit allocator 3.1 [0c 75q 1f 0s 0p], Buddy system 3.1 [0c 0q 0f 0s 0p], first-fit allocator 3.0 [0c 0q 0f 0s 0p], buddy allocator 3.0 [1297c 0q 0f 0s 0p], free list allocator 2.9 [629c 0q 0f 0s 0p], arena allocator 2.8 [2212c 0q 0f 0s 0p], stack allocator 2.8 [1147c 0q 0f 0s 0p], good-fit 2.8 [0c 0q 0f 0s 0p], jemalloc 2.8 [0c 92q 39f 0s 202p], Worst fit 2.6 [0c 0q 0f 0s 0p], dlmalloc 2.6 [0c 0q 1f 0s 18p], slab allocator 2.6 [1206c 0q 1f 0s 0p], tcmalloc 2.6 [0c 100q 1f 0s 61p], ptmalloc 2.5 [0c 0q 0f 0s 29p], kmalloc 2.5 [0c 54q 0f 0s 7p], mozjemalloc 2.5 [0c 0q 0f 0s 1p], SLUB allocator 2.4 [213c 0q 0f 0s 0p], BumpPtrAllocator 2.4 [0c 0q 0f 0s 0p], bitmap allocator 2.3 [0c 0q 0f 0s 1p], next-fit allocator 2.2 [0c 0q 0f 0s 0p], mimalloc 2.1 [826c 5q 35f 13586s 99p], SLQB 2.0 [0c 0q 0f 0s 0p], vmalloc 2.0 [0c 35q 0f 0s 2p]

## Memory leak (0)



## Race condition (8)

Electric Fence 1.6 [41c 14q 13f 0s 0p], rpmalloc 1.5 [0c 0q 1f 2542s 2p], bumpalo 1.2 [0c 0q 0f 0s 28p], snmalloc 1.2 [0c 0q 4f 1983s 5p], TLSF 1.1 [0c 0q 3f 1648s 4p], hardened_malloc 1.1 [0c 0q 5f 2083s 16p], talloc 1.1 [0c 2q 43f 0s 2p], OffsetAllocator 0.7 [0c 0q 1f 1101s 2p]

## Heisenbug (107)

kmem 1.9 [0c 2q 0f 0s 0p], Region-based memory management 1.9 [0c 0q 0f 0s 0p], PartitionAlloc 1.9 [0c 0q 0f 0s 4p], Low Fragmentation Heap 1.8 [0c 0q 0f 0s 0p], linked_list_allocator 1.8 [0c 0q 0f 0s 0p], Address-ordered first fit 1.8 [0c 0q 0f 0s 0p], half-fit 1.7 [0c 0q 0f 0s 0p], Scudo 1.7 [1149c 0q 0f 0s 1p], bmalloc 1.6 [0c 0q 0f 0s 1p], bsdmalloc 1.6 [0c 0q 0f 0s 0p], Sequential fit 1.6 [0c 0q 0f 0s 0p], omalloc 1.5 [0c 0q 0f 0s 1p], segregated free list allocator 1.5 [0c 0q 0f 0s 0p], magazine malloc 1.5 [0c 0q 0f 0s 0p], NT Heap 1.5 [0c 0q 0f 0s 0p], kalloc 1.5 [0c 0q 0f 0s 0p], Quick Fit 1.5 [0c 0q 0f 0s 0p], memblock 1.5 [0c 0q 0f 0s 1p], Hoard 1.4 [68c 0q 0f 0s 0p], libumem 1.4 [27c 9q 1f 36s 1p], LFMalloc 1.4 [0c 0q 0f 0s 1p], pymalloc 1.4 [0c 0q 0f 0s 1p], nedmalloc 1.4 [0c 4q 0f 0s 0p], SLOB allocator 1.4 [80c 0q 1f 0s 0p], Boundary tag method 1.4 [0c 0q 0f 0s 0p], wee_alloc 1.3 [0c 0q 0f 0s 0p], TBBmalloc 1.3 [0c 0q 0f 0s 0p], Scalloc 1.3 [0c 0q 0f 0s 0p], bget 1.3 [0c 0q 0f 0s 0p], vmem 1.3 [0c 0q 2f 0s 0p], Lockless allocator 1.3 [0c 0q 0f 0s 0p], phkmalloc 1.3 [0c 0q 0f 0s 7p], memheap 1.2 [0c 0q 0f 0s 0p], rlsf 1.2 [0c 0q 0f 0s 0p], FreeRTOS heap_4 1.2 [0c 0q 0f 0s 0p], DieHarder 1.2 [0c 0q 13f 0s 0p], Memory Pool System 1.2 [0c 0q 0f 0s 0p], oldmalloc 1.2 [0c 0q 0f 0s 0p], Contiguous Memory Allocator 1.1 [0c 0q 0f 0s 0p], Segment Heap 1.1 [0c 0q 0f 0s 0p], lol_alloc 1.1 [0c 0q 0f 0s 0p], zsmalloc 1.1 [0c 0q 0f 0s 1p], nginx slab allocator 1.1 [0c 0q 0f 0s 0p], FreeRTOS heap_1 1.1 [0c 0q 0f 0s 0p], obstack 1.1 [0c 0q 1f 0s 3p], FreeRTOS heap_2 1.1 [0c 0q 0f 0s 0p], o1heap 1.1 [0c 0q 0f 0s 0p], double buddy 1.1 [0c 0q 0f 0s 0p], FreeRTOS heap_3 1.1 [0c 0q 0f 0s 0p], XMalloc 1.1 [0c 0q 0f 0s 0p], MarkUs 1.0 [0c 0q 1f 0s 0p], FreeRTOS heap_5 1.0 [0c 0q 0f 0s 0p], Weighted buddy system 1.0 [0c 0q 0f 0s 0p], memsys5 1.0 [0c 0q 0f 0s 0p], tinyalloc 1.0 [0c 0q 1f 821s 1p], emmalloc 1.0* [0c 0q 0f 0s 3p], libmalloc 1.0* [0c 0q 0f 0s 0p], TBB scalable allocator 1.0 [0c 0q 0f 0s 0p], Heap Layers 1.0 [0c 0q 0f 0s 0p], mallocng 0.9 [0c 0q 0f 0s 12p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## memory-allocator

47 candidates; 20 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Mesh ⚠ counts said off-by-one | 14 | 24305 | 13732 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| best-fit allocator ⚠ counts said off-by-one | 3 | 196 | 587 | 0.88 | leak | judge (override) | leak | — |
| first-fit allocator | 5 | 96 | 155 | 0.85 | npe | counts | leak | — |
| Streamflow ⚠ counts said npe | 0 | 337 | 90 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| Hoard ⚠ counts said npe | 0 | 96 | 30 | 0.62 | race | judge (override) | race | — |
| stack allocator | 15 | 18 | 6 | 0.54 | leak | counts | npe | — |
| Pool allocator | 17 | 11 | 7 | 0.52 | leak | counts | npe | — |
| Arena allocator | 3 | 9 | 12 | 0.46 | leak | counts | npe | — |
| DieHard ⚠ counts said leak | 0 | 11 | 23 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| DieHarder ⚠ counts said leak | 0 | 11 | 23 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| slab allocator | 23 | 5 | 3 | 0.43 | leak | counts | npe | — |
| next-fit allocator | 0 | 12 | 14 | 0.41 | leak | counts | race | — |
| Contiguous Memory Allocator | 19 | 8 | 1 | 0.40 | leak | counts | race | — |
| buddy allocator | 17 | 3 | 3 | 0.38 | leak | counts | npe | — |
| Electric Fence | 3 | 14 | 2 | 0.37 | leak | counts | race | — |
| vmalloc | 140 | 1 | 1 | 0.31 | race | counts | leak | — |
| TLSF | 0 | 6 | 4 | 0.27 | race | judge | race | — |
| zsmalloc | 30 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| genalloc | 52 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| tcmalloc | 0 | 1 | 5 | 0.19 | leak | judge | leak | — |
| mimalloc | 0 | 2 | 3 | 0.19 | leak | judge | leak | — |
| memblock | 19 | 0 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| bootmem | 16 | 0 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| ptmalloc | 0 | 1 | 3 | 0.16 | leak | judge | leak | — |
| jemalloc | 0 | 0 | 5 | 0.14 | womm | pin | — | — |
| Scalloc | 0 | 1 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Scudo | 0 | 2 | 1 | 0.14 | bitflip | pin | — | — |
| SLUB allocator | 3 | 0 | 1 | 0.14 | race | judge | race | — |
| SuperMalloc | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| segregated free list allocator | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| BumpPtrAllocator | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| dlmalloc | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| snmalloc | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| rpmalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nedmalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| omalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| phkmalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mallocng ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Low Fragmentation Heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Segment Heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hardened_malloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LFMalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SLOB allocator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bitmap allocator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zend MM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pymalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| half-fit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Hoard (counts said npe, now race), Streamflow (counts said npe, now heisenbug), Mesh (counts said off-by-one, now heisenbug), best-fit allocator (counts said off-by-one, now leak), DieHard (counts said leak, now heisenbug), DieHarder (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: vmalloc (kernel function/API, not a named allocator kind).

## Re-source report

2026-11-30 06:22 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 54 -> 54 (0 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 57): 35 -> 35 playable. Still missed (no source names them; add by hand if they belong): Windows NT heap, Lockless allocator, isoalloc, FreeRTOS heap_4, FreeRTOS heap_5, FreeRTOS heap_2, newlib nano-malloc, Bonwick slab allocator, Solaris kmem, Linux buddy allocator, SLQB, Solaris magazine allocator, UMA, obstack, Apache APR pools, GSlice, AllocSet, worst-fit, Fibonacci buddy system, Boundary tag allocation, Sequential fit, Quick fit.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 5,097 tokens in, 19,836 out; 99 s wall (scope 19s, memory 78s, sources 3s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:11 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Buddy system, Worst fit.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Memory Pool System.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): obstack, Region-based memory management.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:00 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): PostgreSQL memory contexts.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:40 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Apache APR pools, Fibonacci buddy system, FreeRTOS heap_1, FreeRTOS heap_2, FreeRTOS heap_4, Kingsley allocator, SLQB, TBB scalable allocator, UMA, Zephyr sys_heap, bget, bmalloc, isoalloc, kalloc_type, o1heap, Quick Fit, umm_malloc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:15 UTC (Sonnet; its 10 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): nano-malloc, AllocSet, FreeGuard, FreeRTOS heap_5, Guarder, Halloc, IsoHeap, Kingsley malloc, LRMalloc, LTalloc, NT Heap, OffsetAllocator, Ouroboros, ScatterAlloc, SlimGuard, TBBmalloc, XMalloc, Zig GeneralPurposeAllocator, Address-ordered first fit, Boundary tag method, bumpalo, double buddy, embedded-alloc, emmalloc, FFmalloc, good-fit, heap_1, heap_2, kalloc, kmem, libmalloc, libpas, linked_list_allocator, lwmem, magazine malloc, mallocMC, mapmalloc, memheap, memsys5, mozjemalloc, mtmalloc, nano malloc zone, nginx slab allocator, oldmalloc, Sequential fit, sys_heap, Talc, tinyalloc, uClibc malloc-simple, uClibc malloc-standard, wee_alloc, Weighted buddy system, xzone malloc.
- Folded into an existing answer as an alias (1): Binary buddy system -> Buddy system.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 16.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:52 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): bsdmalloc, heap_5, newlib nano-malloc, Cling, FreeRTOS heap_3, GSlice, Heap Layers, MallocBinned2, MallocBinned3, MarkUs, PostgreSQL generation context, ThreadX byte pool, Lockless allocator, lol_alloc, lwIP mem pools, ptmalloc3, rlsf.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 4.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): picolibc malloc -> nano-malloc.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-allocator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

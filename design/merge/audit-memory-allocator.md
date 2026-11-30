# Same-answer audit: memory-allocator

"Name a memory allocator": 69 pairs scored.

## Suspect aliases (score, line, alias; * = confirmed line)

- none

## Possible duplicates (score, a / b, tiers; * = a confirmed line)

- 1.44 ptmalloc / dlmalloc (Null pointer exception / Null pointer exception)
- 1.13 Arena allocator / BumpPtrAllocator (Null pointer exception / Null pointer exception)
- 1.11 malloc / ptmalloc (Off-by-one / Null pointer exception)
- 1.04 TLSF / segregated free list allocator (Race condition / Heisenbug)
- 1.03 DieHard / DieHarder (Heisenbug / Heisenbug)
- 1.02 malloc / dlmalloc (Off-by-one / Null pointer exception)
- 1.02 Arena allocator / Pool allocator (Null pointer exception / Null pointer exception)
- 1.01 malloc / hardened_malloc (Off-by-one / Race condition)
- 1.01 Free list allocator / segregated free list allocator (Null pointer exception / Heisenbug)
- 1.00 slab allocator / SLUB allocator (Null pointer exception / Null pointer exception)
- 1.00 malloc / omalloc (Off-by-one / Heisenbug)
- 1.00 malloc / mallocng (Off-by-one / Heisenbug)

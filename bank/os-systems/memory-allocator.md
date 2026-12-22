# Name a memory allocator
id: memory-allocator · domain: os-systems · status: approved
> Any named general-purpose or specialised dynamic memory allocator implementation or allocation algorithm for C-style heaps.

## Off-by-one
- malloc | C malloc (auto)

## Null pointer exception
- first-fit allocator | first fit (auto)
- free list allocator | freelist (auto)
- kmalloc (auto)
- vmalloc (auto)
- buddy allocator | buddy memory allocation | Buddy memory system | Buddy allocation (auto)
- slab allocator | SLAB (auto)
- arena allocator | region allocator | zone allocator (auto)
- pool allocator | memory pool | fixed-size block allocator (auto)
- ptmalloc | ptmalloc2 | glibc malloc (auto)
- dlmalloc | Doug Lea's malloc | Doug Lea malloc (auto)
- tcmalloc | Thread-Caching Malloc | tcmalloc (google) (auto)
- mimalloc (auto)
- best-fit allocator | best fit (auto)
- next-fit allocator | next fit (auto)
- stack allocator (auto)
- BumpPtrAllocator | bump allocator | bump pointer allocator | linear allocator | monotonic allocator (auto)
- SLUB allocator | SLUB (auto)
- bitmap allocator (auto)
- jemalloc (auto)
  note: Jason Evans's arena allocator (Firefox, FreeBSD, Redis) — everyone's go-to beyond malloc.
- Buddy system (auto)
- obstack (auto)

## Memory leak
- Worst fit (auto)
- Apache APR pools (auto)
- TBB scalable allocator (auto)
- Quick Fit (auto)

## Race condition
- talloc | Samba talloc (auto)
- hardened_malloc (auto)
- snmalloc (auto)
- rpmalloc (auto)
- TLSF | two-level segregated fit (auto)
- Electric Fence | efence (auto)
- Region-based memory management (auto)
- PostgreSQL memory contexts (auto)
- Fibonacci buddy system (auto)
- FreeRTOS heap_1 (auto)
- FreeRTOS heap_2 (auto)
- FreeRTOS heap_4 (auto)
- Zephyr sys_heap (auto)
- bmalloc (auto)

## Heisenbug
- zsmalloc (auto)
- SuperMalloc (auto)
- nedmalloc (auto)
- phkmalloc (auto)
- mallocng | musl mallocng (auto)
- Scalloc (auto)
- Streamflow (auto)
- LFMalloc (auto)
- memblock (auto)
- genalloc | gen_pool (auto)
- bootmem (auto)
- DieHard (auto)
- Zend MM | Zend Memory Manager (auto)
- half-fit (auto)
- PartitionAlloc (auto)
- libumem | umem (auto)
- vmem | vmem allocator (auto)
- Contiguous Memory Allocator | CMA | cma allocator (auto)
- Hoard | Hoard memory allocator (auto)
- omalloc | OpenBSD malloc (auto)
- Low Fragmentation Heap | LFH | Windows Low Fragmentation Heap (auto)
- Segment Heap | Windows Segment Heap (auto)
- SLOB allocator | SLOB (auto)
- segregated free list allocator | segregated fit (auto)
- pymalloc | obmalloc (auto)
- DieHarder (auto)
- Scudo | Scudo Hardened Allocator (auto)
  note: Google's hardened user-mode allocator built to mitigate heap exploitation in Android and Fuchsia.
- Memory Pool System | MPS (auto)
- Kingsley allocator (auto)
- SLQB (auto)
- UMA (auto)
- bget (auto)
- isoalloc (auto)
- kalloc_type (auto)
- o1heap (auto)
- umm_malloc (auto)

## Bit Flip
- Mesh | Mesh allocator
  note: Mesh (Powers, Tench, Berger, Ma; PLDI 2019) compacts the heap of unmodified C/C++ programs without moving any pointers: it remaps physical pages whose live objects do not overlap onto a single page, and the paper reports Firefox memory cut by about 16% and Redis by about 39%.

## Inbox
- nano-malloc (suggested: race)

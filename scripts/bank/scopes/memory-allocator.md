# Scope: Name a memory allocator
id: memory-allocator · by: claude (draft: the owner may veto any line)
subtitle: Named heap allocators for C-style programs, not GCs or malloc-style calls

A named dynamic memory allocator for C-style heaps: a program or library that hands out and reclaims blocks of memory on request, or a named algorithm for doing so. It covers general-purpose allocators, hardened and security-focused allocators, allocators built for embedded or real-time use, kernel object and slab caches, and the classic placement and fit strategies. The allocator is named by its project or algorithm name, such as dlmalloc or the buddy system, and not by the interface a program calls to reach it.

## Sub-kinds
- general-purpose: dlmalloc (Doug Lea's), ptmalloc (glibc's), jemalloc, tcmalloc, mimalloc, Hoard, snmalloc, rpmalloc
- hardened and security-focused: Scudo, hardened_malloc (GrapheneOS), DieHarder
- embedded and real-time: TLSF, FreeRTOS heap_4, newlib's nano-malloc
- kernel object and slab allocators: SLAB, SLUB, SLOB, the kernel's buddy-backed page allocator
- arena, pool and region allocators: obstack, Apache APR pools, region-based allocators
- fit and placement algorithms: first-fit, best-fit, next-fit, buddy system, segregated free lists

## In
- Named allocator implementations for C or C-style heaps, current or historical, in any operating system or library.
- Named allocation algorithms and strategies, whether or not a particular project is cited.
- Kernel-internal allocators that manage the kernel's own heap, such as SLUB.
- Variants and forks of a named allocator when people refer to them by name, such as ptmalloc for glibc.

## Out
- Allocation calls and interfaces: malloc, free, calloc, realloc, aligned_alloc, posix_memalign, operator new, std::allocator, HeapAlloc.
- System calls that obtain memory from the OS: mmap, munmap, brk, sbrk.
- Garbage collectors and managed heaps: Boehm GC, the JVM heap, Go's runtime heap, reference counting.
- Checking, debugging and profiling tools that wrap or inspect allocators: Valgrind, AddressSanitizer, Electric Fence, mtrace, heaptrack, gperftools' heap profiler.
- Bare data structures with no allocator behind them: a free list alone, a bitmap alone, a linked list.
- Per-instance heaps, arenas or threads (for example, a specific glibc arena number).

## Examples
- off-by-one: dlmalloc, ptmalloc, tcmalloc, Scudo, SLUB
- npe: buddy system, TLSF, obstack, first-fit, Apache APR pools
- leak: Hoard, jemalloc, mimalloc, SLAB, FreeRTOS heap_4
- race: snmalloc, rpmalloc, tcmalloc, SLUB, hardened_malloc
- heisenbug: DieHarder, SLOB, TLSF, segregated free lists, Boehm GC

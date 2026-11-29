# Source audit: memory-allocator (Name a memory allocator)

Status approved, 54 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Kernel-space allocators · ~12 in bank · 7 verified missing

Missing: mempool, zbud, z3fold, percpu allocator, page_frag allocator, dma_pool, zalloc

- ✗ local `kernel/linux/mm`: no such path under ~/nullion-corpora
- ✓ github `torvalds/linux mm`: 159 entries, 8 already in the bank, 151 new; lists 2 of the missing (mempool, dma_pool). New: Kconfig, Kconfig, alloc tag, arch numa, backing dev, balloon, bpf memcontrol, char mem, cma debug, cma sysfs

## Embedded and real-time allocators · ~2 in bank · 6 verified missing

Missing: heap_1, heap_2, heap_3, heap_4, heap_5, sys_heap

- ✓ github `FreeRTOS/FreeRTOS-Kernel portable/MemMang`: 6 entries, 0 already in the bank, 6 new; lists 5 of the missing (heap_1, heap_2, heap_3, heap_4, heap_5). New: ReadMe, 1, 2, 3, 4, 5
- ~ github `zephyrproject-rtos/zephyr lib/heap`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, Kconfig, heap, heap, array, constants, info, kasan, listener, sanitizer

## Hardened, randomized and debugging guard allocators · ~7 in bank · 5 verified missing

Missing: GWP-ASan, FreeGuard, Guarder, Cling, DUMA

- ✗ local `src/llvm/compiler-rt/lib/gwp_asan`: no such path under ~/nullion-corpora
- ✗ github `google/gwp_asan gwp_asan`: gh api: gh: Not Found (HTTP 404)

## Scalable multithreaded allocators · ~9 in bank · 4 verified missing

Missing: tbbmalloc, mtmalloc, SmartHeap, Lockless memory allocator

- ~ github `oneapi-src/oneTBB src/tbbmalloc`: 18 entries, 0 already in the bank, 18 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (tbbmalloc). New: CMakeLists, Customize, MapMemory, Statistics, Synchronize, TypeDefinitions, backend, backend, backref, def
- ✗ local `src/illumos-gate/usr/src/lib/libmtmalloc`: no such path under ~/nullion-corpora

## Pool, arena, bump and language-runtime allocators · ~8 in bank · 3 verified missing

Missing: obstack, obmalloc, APR pools

- ✗ local `src/cpython/Objects`: no such path under ~/nullion-corpora
- ~ github `apache/apr memory/unix`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (APR pools). New: pools

## OS and system heap managers · ~2 in bank · 2 verified missing

Missing: NT heap, magazine malloc

- ~ github `apple-oss-distributions/libmalloc src`: 62 entries, 1 already in the bank, 61 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (magazine malloc). New: base, bitarray, bitarray, debug, dtrace, early malloc, early malloc, empty, frozen malloc, frozen malloc
- ✓ wiki `Category:Memory management`: 185 entries, 7 already in the bank, 178 new. New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

## Fit-policy free-list algorithms · ~6 in bank · 2 verified missing

Missing: worst-fit allocator, quick fit

- ✓ wiki `Category:Memory management`: 185 entries, 7 already in the bank, 178 new. New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

## Drop-in libc/user-space malloc implementations · ~8 in bank · 1 verified missing

Missing: Kingsley allocator

- ✗ local `src/freebsd/lib/libc/stdlib`: no such path under ~/nullion-corpora
- ✓ wiki `Category:Memory management`: 185 entries, 7 already in the bank, 178 new. New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

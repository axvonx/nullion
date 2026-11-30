# Source audit: memory-allocator (Name a memory allocator)

Status approved, 54 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## kernel object and slab allocators · ~4 in bank · 6 verified missing

Missing: Bonwick slab allocator, Solaris kmem, Linux buddy allocator, SLQB, Solaris magazine allocator, UMA

- ~ local `kernel/linux-src/mm`: 136 entries, 5 already in the bank, 131 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: gup test, filemap, shrinker debug, percpu km, page frag cache, slab common, pgtable generic, char mem, cma debug, bpf memcontrol
- ✗ local `src/xnu/osfmk/kern`: no such path under ~/nullion-corpora
- ✗ local `src/freebsd/sys/vm`: no such path under ~/nullion-corpora

## fit and placement algorithms · ~5 in bank · 5 verified missing

Missing: worst-fit, Fibonacci buddy system, Boundary tag allocation, Sequential fit, Quick fit

- ~ wiki `Category:Memory management`: 185 entries, 7 already in the bank, 178 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

## embedded and real-time · ~2 in bank · 4 verified missing

Missing: FreeRTOS heap_4, FreeRTOS heap_5, FreeRTOS heap_2, newlib nano-malloc

- ~ github `FreeRTOS/FreeRTOS-Kernel portable/MemMang`: 6 entries, 0 already in the bank, 6 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: ReadMe, 1, 2, 3, 4, 5
- ~ wiki `Category:Memory management`: 185 entries, 7 already in the bank, 178 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

## arena, pool and region allocators · ~7 in bank · 4 verified missing

Missing: obstack, Apache APR pools, GSlice, AllocSet

- ✗ local `src/postgres/src/backend/utils/mmgr`: no such path under ~/nullion-corpora
- ✗ local `src/cpython/Objects`: no such path under ~/nullion-corpora
- ~ wiki `Category:Memory management`: 185 entries, 7 already in the bank, 178 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

## general-purpose · ~12 in bank · 2 verified missing

Missing: Windows NT heap, Lockless allocator

- ~ github `jemalloc/jemalloc src`: 73 entries, 1 already in the bank, 72 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: arena, arenas management, background thread, base, bin, bin info, bitmap, buf writer, cache bin, ckh
- ~ github `microsoft/mimalloc src`: 8 entries, 0 already in the bank, 8 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: alloc, arena, heap, prim, profile, readme, static, util
- ✗ local `src/freebsd/contrib/jemalloc`: no such path under ~/nullion-corpora

## hardened and security-focused · ~5 in bank · 1 verified missing

Missing: isoalloc

- ✗ local `src/llvm/compiler-rt/lib/scudo/standalone`: no such path under ~/nullion-corpora
- ✓ url `https://github.com/GrapheneOS/hardened_malloc`: HTTP 200, 498423 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

# Scope: Name a cache replacement policy
id: cache-replacement-policy · by: claude (draft: the owner may veto any line)

A named rule for choosing which entry a full cache drops to make room for a new one, as described in a real codebase, its docs, a paper, or a hardware design. Policies are named by their algorithm, whether a software cache, a CPU cache, a CDN or a database buffer pool uses them. Players may name any policy experts call a kind of eviction rule, including hybrids and adaptive ones.

## Sub-kinds
- Recency: LRU, MRU, NRU, and the approximations real systems ship, such as tree-PLRU in CPUs and bit-PLRU.
- Frequency: LFU, LFU with dynamic aging, and LRFU (combined recency and frequency).
- Queue and sweep: FIFO, second chance, and CLOCK (the ring-buffer form of second chance used in OS page caches).
- Scan-resistant and adaptive: ARC, CAR, 2Q, SLRU, LIRS, CLOCK-Pro, MQ, and SIEVE.
- Admission-gated: TinyLFU and W-TinyLFU (used in the Caffeine library), which decide whether a new entry gets in before any eviction.
- Size and cost aware: GreedyDual, GreedyDual-Size, and GDSF (used in Squid and web proxies).
- Hardware re-reference: SRRIP, BRRIP and DRRIP (RRIP, from Intel's ISCA 2010 work), and the policies used in CPU last-level caches.
- Learned or statistical: LeCaR, LHD (least hit density), and Hyperbolic caching.

## In
- Any named eviction rule from a real system, paper or hardware design, whether software, OS, database, CDN, CPU or DNS resolver.
- Named hybrids and adaptive policies that have their own name in the literature (ARC, CAR, LIRS, W-TinyLFU).
- Kernel page-replacement designs that have their own name, such as CLOCK and MGLRU (Multi-Gen LRU in Linux).
- Plain bindings of a generic name, such as `functools.lru_cache` or Java's LinkedHashMap in access-order mode, count as LRU.
- Belady's MIN (align 2026-12-09: Famously called the optimal replacement policy; fair players count it, and no owner ruling blocks it.)
- LIFO (align 2026-12-14: Named eviction rule, the mirror of FIFO; Pseudo-LIFO is already accepted.)

## Out
- Cache APIs, library classes and config keys (`maxsize`, `expireAfterAccess`, `vm.vfs_cache_pressure`, Redis's `allkeys-lru`): they name a setting, not a policy.
- Library and product names on their own (Caffeine, Guava, Memcached): the policy they use counts, not the project.
- Belady's MIN/OPT: an offline oracle used as a bound in papers, not a policy a system can run. Ruled out pending owner veto.
- Other cache decisions: write-through, write-back, write-allocate, prefetch, bypass, cache partitioning (Intel CAT), and coherence protocols (MESI, MOESI).
- Eviction triggers rather than rules: TTL expiry, the OOM killer, and memory-pressure reclaim.
- Unnamed lists in a kernel or app ("the LRU list in our page reclaim"; Linux's active and inactive lists when nothing names them).
- Data structures used inside a policy: Bloom filters, count-min sketches, linked lists, and hash tables.

## Examples
- off-by-one: LRU, FIFO, LFU, MRU, random replacement
- npe: CLOCK, ARC, 2Q, SLRU, tree-PLRU
- leak: LRU-K, CLOCK-Pro, TinyLFU, W-TinyLFU, SRRIP
- race: LIRS, CAR, LRFU, MQ, SIEVE
- heisenbug: LeCaR, LHD, Hyperbolic caching, GreedyDual-Size, DRRIP

## Rulings
- 2026-12-09 · Belady's MIN is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · LIFO is in · by: align (two Sonnet calls agreed) · owner may veto

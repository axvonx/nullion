# Source audit: garbage-collection-algorithm (Name a garbage collection algorithm)

Status approved, 44 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## generational collectors · ~5 in bank · 7 verified missing

Missing: Generational mark-sweep, Generation scavenging, V8 Scavenger, RGenGC, Erlang per-process GC, Lieberman-Hewitt, Appel simple generational

- ✗ local `src/openjdk/src/hotspot/share/gc/serial`: no such path under ~/nullion-corpora
- ✗ local `src/openjdk/src/hotspot/share/gc/parallel`: no such path under ~/nullion-corpora
- ~ github `v8/v8 src/heap`: 194 entries, 2 already in the bank, 192 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: DIR METADATA, OWNERS, WRITE BARRIER, allocation observer, allocation observer, allocation result, allocation stats, array buffer sweeper, array buffer sweeper, base page inl

## reference counting · ~4 in bank · 5 verified missing

Missing: CPython refcount with cycle collector, Automatic Reference Counting, Collins's reference counting, Recycler, Reference listing

- ✗ local `src/cpython/Modules`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index

## tracing collectors · ~5 in bank · 4 verified missing

Missing: Lisp 2 mark-compact, Morris sliding compaction, Dijkstra on-the-fly collector, Hughes timestamp collector

- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index
- ✓ url `https://www.cs.kent.ac.uk/people/staff/rej/gcbib/`: HTTP 200, 5291 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/openjdk/src/hotspot/share/gc/shared`: no such path under ~/nullion-corpora

## copying collectors · ~3 in bank · 4 verified missing

Missing: GHC garbage collector, Cheney on the MTA, Baker's real-time copying, Bartlett mostly-copying

- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index
- ✓ url `https://www.cs.kent.ac.uk/people/staff/rej/gcbib/`: HTTP 200, 5291 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## concurrent collectors · ~7 in bank · 4 verified missing

Missing: Go's concurrent tri-color collector, Concurrent Copying collector, Stopless, Sliding views

- ~ github `openjdk/jdk src/hotspot/share/gc/z`: 242 entries, 0 already in the bank, 242 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: c1, c2, jvmFlagConstraintsZ, jvmFlagConstraintsZ, vmStructs z, vmStructs z, zAbort, zAbort, zAbort.inline, zAdaptiveHeap
- ~ github `golang/go src/runtime`: 817 entries, 0 already in the bank, 817 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: HACKING, mkmalloc, abi test, alg, align runtime test, align test, arena, arena test, asan, asan
- ✗ local `src/openjdk/src/hotspot/share/gc/shenandoah`: no such path under ~/nullion-corpora

## region-based collectors · ~4 in bank · 2 verified missing

Missing: Region-based collection, Sticky Immix

- ✗ local `src/openjdk/src/hotspot/share/gc/g1`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index

## incremental collectors · ~3 in bank · 1 verified missing

Missing: Lua incremental collector

- ✓ url `https://www.cs.kent.ac.uk/people/staff/rej/gcbib/`: HTTP 200, 5291 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

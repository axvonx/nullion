# Source audit: garbage-collection-algorithm (Name a garbage collection algorithm)

Status approved, 48 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Concurrent, incremental, real-time and barriers · ~12 in bank · 7 verified missing

Missing: Doligez–Leroy–Gonthier collector, Dijkstra–Lamport on-the-fly collector, Staccato, Stopless, Yuasa deletion barrier, Dijkstra write barrier, Steele write barrier

- ~ github `openjdk/jdk src/hotspot/share/gc/z`: 242 entries, 0 already in the bank, 242 new (shares almost nothing with the bank: probably not a list of this category). New: c1, c2, jvmFlagConstraintsZ, jvmFlagConstraintsZ, vmStructs z, vmStructs z, zAbort, zAbort, zAbort.inline, zAdaptiveHeap
- ~ github `openjdk/jdk src/hotspot/share/gc/shenandoah`: 190 entries, 1 already in the bank, 189 new (shares almost nothing with the bank: probably not a list of this category). New: c1, c2, heuristics, mode, shenandoahAffiliation, shenandoahAgeCensus, shenandoahAgeCensus, shenandoahAgeCensus.inline, shenandoahAllocRate, shenandoahAllocRate.inline

## Reference counting and cycle collection · ~9 in bank · 4 verified missing

Missing: Recycler, Lins's cycle collection, Sticky reference counting, Levanoni–Petrank on-the-fly reference counting

- ✗ local `src/cpython/Modules gcmodule.c`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index

## Tracing, marking and compaction · ~7 in bank · 4 verified missing

Missing: Jonkers' algorithm, Haddon–Waite algorithm, Two-finger compaction, Lindstrom's algorithm

- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index

## Generational · ~7 in bank · 3 verified missing

Missing: Generation scavenging, Older-first collector, Lieberman–Hewitt collector

- ~ github `openjdk/jdk src/hotspot/share/gc/parallel`: 54 entries, 0 already in the bank, 54 new (shares almost nothing with the bank: probably not a list of this category). New: jvmFlagConstraintsParallel, jvmFlagConstraintsParallel, mutableNUMASpace, mutableNUMASpace, mutableSpace, mutableSpace, objectStartArray, objectStartArray, objectStartArray.inline, parMarkBitMap
- ~ github `dotnet/runtime src/coreclr/gc`: 70 entries, 0 already in the bank, 70 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, allocation, background, card table, collect, dac gcheap fields, dac generation fields, datadescriptor, diagnostics, dynamic heap count

## Conservative and accurate scanning · ~4 in bank · 2 verified missing

Missing: Bartlett mostly-copying collector, Mostly-copying garbage collection

- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index

## Region and heap-layout · ~3 in bank · 2 verified missing

Missing: Sticky Immix, Mark-region collector

- ~ github `openjdk/jdk src/hotspot/share/gc/g1`: 259 entries, 0 already in the bank, 259 new (shares almost nothing with the bank: probably not a list of this category). New: c1, c2, g1AllocRegion, g1AllocRegion, g1AllocRegion.inline, g1Allocator, g1Allocator, g1Allocator.inline, g1Analytics, g1Analytics

## Production runtime collectors · ~3 in bank · 2 verified missing

Missing: .NET Workstation GC, .NET Background GC

- ~ github `openjdk/jdk src/hotspot/share/gc/epsilon`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: epsilonArguments, epsilonArguments, epsilonBarrierSet, epsilonBarrierSet, epsilonHeap, epsilonHeap, epsilonInitLogger, epsilonInitLogger, epsilonMemoryPool, epsilonMemoryPool
- ~ github `dotnet/runtime src/coreclr/gc`: 70 entries, 0 already in the bank, 70 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, allocation, background, card table, collect, dac gcheap fields, dac generation fields, datadescriptor, diagnostics, dynamic heap count

## Copying and evacuation · ~5 in bank · 1 verified missing

Missing: Fenichel–Yochelson collector

- ✗ wiki `Category:Garbage_collection_(computer_science)`: no such category in the local index

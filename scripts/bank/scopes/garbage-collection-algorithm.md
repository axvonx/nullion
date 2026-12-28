# Scope: Name a garbage collection algorithm
id: garbage-collection-algorithm · by: claude (draft: the owner may veto any line)

An automatic memory reclamation scheme: a named algorithm or collector design that finds and frees unreachable heap objects, whether by tracing, copying, counting or a hybrid. It is described in the GC literature (Jones and Lins's book, the Wilson survey) or in a runtime's documentation (HotSpot, Go, V8, CPython). It covers whole-heap, generational and region-based designs and their concurrent or incremental variants.

## Sub-kinds
- tracing collectors: mark-sweep, Lisp 2 mark-compact, Morris sliding compaction
- copying collectors: Cheney's copying, semispace, Baker's real-time copying
- incremental collectors: Train algorithm, Baker's treadmill, incremental mark-sweep
- concurrent collectors: ZGC, Shenandoah, CMS, Go's concurrent tri-color collector
- generational collectors: Ungar's generation scavenging, HotSpot's Serial and Parallel collectors
- region-based collectors: G1, Immix, Beltway
- reference counting: Collins's reference counting, deferred reference counting, CPython's refcount with cycle collector

## In
- Named algorithms and collector designs from the GC literature or runtime docs, including variants of a base scheme (Cheney's copying, generational mark-sweep).
- Hybrids named as a scheme (CPython's refcount plus cycle collector).
- Historical and current collectors (Lisp 2, ZGC).

## Out
- GC tuning flags and config symbols (-XX:+UseZGC, GOGC, UseG1GC).
- Runtime calls that trigger or observe collection (System.gc(), gc.collect(), weak references, finalizers).
- Write and read barriers, safepoints and card marking: primitives, not algorithms.
- Allocators (malloc, jemalloc, tcmalloc, slab, bump or arena allocation): these allocate memory and do not reclaim it.
- Manual or ownership schemes (Rust ownership, C++ smart pointers, RAII).
- GC tools (profilers, heap analysers such as jmap, VisualVM, pprof).
- Generic events and phases (minor GC, full GC, pause).

## Examples
- off-by-one: mark-sweep, Cheney copying, reference counting
- npe: generational, Immix, Train algorithm
- leak: reference counting, deferred reference counting, CMS
- race: ZGC, Shenandoah, Go's concurrent tri-color collector
- heisenbug: Baker's treadmill, Morris's sliding compaction, Beltway

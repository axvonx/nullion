# Name a garbage collection algorithm
id: garbage-collection-algorithm · domain: languages-tools · status: approved
> Any named garbage collection algorithm or collector scheme described in the GC literature or a runtime's documentation, such as mark-sweep, copying, or incremental collection.

## Off-by-one
- reference counting | refcounting | RC | Refcount | Reference count (auto)

## Works on my machine
- Epsilon GC | Epsilon | Epsilon Garbage Collector | no-op GC
  note: JEP 318, JDK 11: allocates memory, never reclaims it. a garbage collector the way a bin with no truck is a garbage service.

## Null pointer exception
- G1 | G1GC | Garbage-First | Garbage-First GC (auto)
- mark-sweep | Mark-and-sweep | McCarthy's mark-sweep (auto)
- mark-compact | mark and compact | mark-sweep-compact (auto)
- generational garbage collection | generational GC | generational (auto)
- copying garbage collection | stop-and-copy | semispace GC | semi-space | copying collector | copying collection | copying GC | semispace collector (auto)
- concurrent garbage collection | concurrent GC (auto)
- Parallel GC | Parallel Scavenge | Parallel Old | Parallel Collector (auto)
- Serial GC | Serial Collector (auto)
- incremental garbage collection | incremental GC (auto)
- Cheney's algorithm | Cheney copying (auto)
- Concurrent Mark Sweep | CMS (auto)
- ZGC | Z Garbage Collector (auto)
  note: Java's sub-millisecond colored-pointer collector — everyone's modern GC flex.
- Mark-compact algorithm (auto)
- Automatic Reference Counting | ARC (auto)
- CPython reference counting with cycle collector | CPython refcount with cycle collector (auto)

## Memory leak
- Boehm GC | Boehm-Demers-Weiser | Boehm | Boehm collector | libgc (auto)
- Concurrent Mark Sweep (CMS) collector | Concurrent mark sweep collector | CMS collector (auto)
- Tracing garbage collection | Tracing GC (auto)
- Go's concurrent tri-color collector (auto)

## Race condition
- Shenandoah | Shenandoah GC (auto)
- conservative garbage collection | conservative GC | conservative collector (auto)
- Baker's real-time copying collection (auto)
- One-bit reference counting (auto)
- Boehm–Demers–Weiser garbage collector | Boehm garbage collector (auto)
- Garbage-First (G1) collector | Garbage-first collector | G1 collector (auto)
- Balanced GC (auto)
- Dijkstra on-the-fly collector (auto)
- Fenichel-Yochelson (auto)
- Gencon (auto)
- ParNew (auto)
- Biased reference counting (auto)
- generational reference counting (auto)
- Lazy sweeping (auto)
- mark-copy (auto)
- Mostly parallel collection (auto)
- Older-first (auto)
- Sticky mark bits (auto)
- Generation scavenging | Ungar's generation scavenging (auto)

## Heisenbug
- Immix | mark-region | Immix GC | mark-region GC (auto)
- Baker's algorithm | Baker's treadmill | incremental copying | Treadmill garbage collection | Treadmill collection (auto)
- Lisp2 algorithm (auto)
- Compressor | Kermany-Petrank compressor (auto)
- Morris algorithm (auto)
- Sapphire (auto)
- Deutsch-Schorr-Waite algorithm | Schorr-Waite (auto)
- weighted reference counting | WRC (auto)
- Bacon-Rajan cycle collection | Bacon-Rajan cycle collector (auto)
- Appel collector (auto)
- Beltway (auto)
- snapshot-at-the-beginning | SATB (auto)
- Brooks forwarding pointer | Brooks pointer (auto)
- mostly parallel GC (auto)
- RC Immix | reference counting Immix (auto)
- Ulterior reference counting | URC (auto)
- trial deletion | cycle collection (auto)
- Oilpan | Blink Oilpan (auto)
- accurate garbage collection | precise garbage collection | exact garbage collection (auto)
- tri-color marking | tri-color abstraction (auto)
- Orinoco | V8 Orinoco (auto)
- generational ZGC (auto)
- Metronome | IBM Metronome (auto)
- C4 | Pauseless GC | Continuously Concurrent Compacting Collector (auto)
- deferred reference counting | DRC (auto)
- LXR | Low-Latency, High-Throughput Garbage Collector (auto)
- Appel-Ellis-Li real-time concurrent collection | Appel-Ellis-Li collector (auto)
- Bartlett's mostly-copying collection | Bartlett's conservative-compacting collection | mostly-copying GC (auto)
- Goldberg's tagless garbage collection | Goldberg's tagless collection (auto)
- Collins's reference counting (auto)
- Doligez-Leroy-Gonthier | DLG (auto)
- Jonkers compaction (auto)
- Recycler (auto)
- Steele's collector (auto)
- Sticky Immix (auto)
- coalesced reference counting (auto)
- lazy mark-scan cycle collection (auto)
- Mostly-copying collection (auto)
- Two-finger compaction (auto)

## Bit Flip
- train algorithm | Mature Object Space
  note: Hudson and Moss's mature-object-space collector that evacuates cyclic garbage car by car.

## Inbox
- .NET garbage collector (suggested: npe)

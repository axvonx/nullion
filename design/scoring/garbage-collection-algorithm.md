# Scoring: garbage-collection-algorithm (Name a garbage collection algorithm)

108 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 20 (19%) | 20 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 3 (3%) | 3 | 0 |
| heisenbug | 82 (76%) | 82 | 0 |

Same tier as today: 108/108 (100%).

## Off-by-one (1)

reference counting 4.4 [0c 469q 0f 0s 0p]

## Null pointer exception (20)

mark-sweep 4.3 [0c 25q 0f 0s 0p], generational garbage collection 3.8 [0c 0q 0f 0s 49p], G1 3.3 [0c 319q 0f 0s 10p], copying garbage collection 3.3 [0c 0q 0f 0s 15p], Tracing garbage collection 3.2 [0c 0q 0f 0s 69p], concurrent garbage collection 3.2 [0c 0q 0f 0s 22p], Automatic Reference Counting 3.0 [435c 0q 0f 0s 0p], mark-compact 3.0 [0c 0q 0f 0s 0p], Concurrent Mark Sweep 2.9 [0c 58q 0f 0s 0p], Parallel GC 2.9 [0c 0q 0f 0s 16p], Garbage-First (G1) collector 2.8 [0c 0q 0f 0s 10p], Concurrent Mark Sweep (CMS) collector 2.7 [0c 0q 0f 0s 0p], Serial GC 2.7 [0c 0q 0f 0s 8p], Mark-compact algorithm 2.6 [0c 0q 0f 0s 0p], incremental garbage collection 2.6 [0c 0q 0f 0s 17p], ZGC 2.5 [0c 0q 0f 0s 0p], mark-copy 2.2 [0c 0q 0f 0s 0p], generational reference counting 2.2 [0c 0q 0f 0s 0p], CPython reference counting with cycle collector 2.0 [0c 0q 0f 0s 0p], Cheney's algorithm 2.0 [277c 0q 0f 0s 2p]

## Memory leak (2)

Boehm GC 1.9 [829c 50q 55f 3568s 27p], SGen 1.9 [0c 92q 0f 0s 3p]

## Race condition (3)

Shenandoah 1.9 [0c 11q 0f 0s 4p], conservative garbage collection 1.8 [0c 0q 0f 0s 23p], Boehm–Demers–Weiser garbage collector 1.8 [0c 0q 0f 0s 27p]

## Heisenbug (82)

Collins's reference counting 1.9 [0c 0q 0f 0s 0p], tri-color marking 1.9 [0c 0q 0f 0s 0p], Scavenger 1.9 [0c 0q 2f 0s 0p], One-bit reference counting 1.9 [0c 0q 0f 0s 0p], Mostly-copying collection 1.8 [0c 0q 0f 0s 0p], Go's concurrent tri-color collector 1.7 [0c 0q 0f 0s 0p], ParNew 1.7 [0c 0q 0f 0s 0p], Age-oriented collection 1.6 [0c 0q 0f 0s 0p], Mostly parallel collection 1.6 [0c 0q 0f 0s 0p], Lazy reference counting 1.6 [0c 0q 0f 0s 0p], Minsky's copying collector 1.5 [0c 0q 0f 0s 0p], Recycler 1.5 [0c 0q 0f 0s 0p], Reference listing 1.5 [0c 0q 0f 0s 0p], Gencon 1.5 [0c 0q 0f 0s 4p], snapshot-at-the-beginning 1.5 [0c 0q 0f 0s 0p], Oilpan 1.5 [0c 0q 0f 0s 12p], accurate garbage collection 1.4 [0c 0q 0f 0s 0p], optthruput 1.4 [0c 0q 0f 0s 0p], mostly parallel GC 1.4 [0c 0q 0f 0s 0p], Indirect reference counting 1.3 [0c 0q 0f 0s 0p], Generation scavenging 1.3 [0c 0q 0f 0s 0p], Lazy sweeping 1.3 [0c 0q 0f 0s 0p], Baker's algorithm 1.3 [770c 0q 0f 0s 1p], Two-finger compaction 1.2 [0c 0q 0f 0s 0p], Brooks forwarding pointer 1.2 [0c 0q 0f 0s 0p], Haddon-Waite 1.1 [0c 0q 0f 0s 0p], generational ZGC 1.1 [0c 0q 0f 0s 8p], CPython cycle collector 1.1 [0c 0q 0f 0s 0p], trial deletion 1.1 [0c 0q 0f 0s 0p], lazy mark-scan cycle collection 1.0 [0c 0q 0f 0s 0p], deferred reference counting 1.0 [0c 0q 0f 0s 0p], weighted reference counting 1.0 [0c 0q 0f 0s 0p], Appel collector 1.0* [0c 0q 0f 0s 0p], Perceus 1.0* [0c 0q 0f 0s 16p], Sticky mark bits 1.0 [0c 0q 0f 0s 0p], Stopless 1.0 [0c 0q 0f 0s 0p], Pauseless 1.0 [0c 0q 0f 0s 0p], Balanced GC 1.0 [0c 0q 0f 0s 0p], Compressor 1.0 [0c 0q 0f 0s 0p], Biased reference counting 1.0 [0c 0q 0f 0s 0p], RGenGC 0.9 [0c 0q 0f 0s 0p], Immix 0.9 [0c 0q 3f 0s 0p], Morris algorithm 0.9 [0c 0q 0f 0s 0p], coalesced reference counting 0.9 [0c 0q 0f 0s 0p], Appel-Ellis-Li real-time concurrent collection 0.9 [0c 0q 0f 0s 0p], Lua incremental collector 0.9 [0c 0q 0f 0s 0p], Brooks's collector 0.8 [0c 0q 0f 0s 0p], Baker's real-time copying collection 0.8 [0c 0q 0f 0s 0p], Older-first 0.8 [0c 0q 0f 0s 0p], LXR 0.8 [0c 0q 0f 0s 0p], C4 0.8 [0c 0q 0f 0s 9p], RincGC 0.8 [0c 0q 0f 0s 0p], Beltway 0.8 [0c 0q 0f 0s 0p], Orinoco 0.8 [0c 0q 0f 0s 1p], Metronome 0.8 [0c 0q 0f 0s 0p], optavgpause 0.8 [0c 0q 0f 0s 0p], ART Concurrent Copying 0.7 [0c 0q 0f 0s 0p], Lease-based garbage collection 0.7 [0c 0q 0f 0s 0p], Generational Immix 0.6 [0c 0q 0f 0s 0p], Hughes's algorithm 0.6 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

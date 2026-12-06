# Scoring: garbage-collection-algorithm (Name a garbage collection algorithm)

42 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 12 (29%) | 12 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 2 (5%) | 1 | 0 |
| heisenbug | 26 (62%) | 27 | 0 |

Same tier as today: 41/42 (98%).

## Off-by-one (1)

reference counting 4.4 [0c 469q 0f 0s 0p]

## Null pointer exception (12)

mark-sweep 4.3 [0c 25q 0f 0s 0p], generational garbage collection 3.8 [0c 0q 0f 0s 49p], G1 3.3 [170c 319q 0f 0s 10p], copying garbage collection 3.3 [0c 0q 0f 0s 15p], concurrent garbage collection 3.2 [0c 0q 0f 0s 22p], mark-compact 3.0 [117c 0q 0f 0s 0p], Concurrent Mark Sweep 2.9 [56c 58q 0f 0s 0p], Parallel GC 2.9 [0c 0q 0f 0s 16p], Serial GC 2.7 [0c 0q 0f 0s 8p], incremental garbage collection 2.6 [0c 0q 0f 0s 17p], ZGC 2.5 [0c 0q 0f 0s 0p], Cheney's algorithm 2.0 [277c 0q 0f 0s 2p]

## Memory leak (1)

Boehm GC 1.9 [829c 50q 55f 3568s 27p]

## Race condition (2)

Shenandoah 1.9 [0c 11q 0f 0s 4p], conservative garbage collection 1.8 [0c 0q 0f 0s 23p]

## Heisenbug (26)

tri-color marking 1.9 [0c 0q 0f 0s 0p], snapshot-at-the-beginning 1.5 [0c 0q 0f 0s 0p], Oilpan 1.5 [0c 0q 0f 0s 12p], accurate garbage collection 1.4 [0c 0q 0f 0s 0p], mostly parallel GC 1.4 [0c 0q 0f 0s 0p], Baker's algorithm 1.3 [0c 0q 0f 0s 1p], Brooks forwarding pointer 1.2 [0c 0q 0f 0s 0p], generational ZGC 1.1 [0c 0q 0f 0s 8p], trial deletion 1.1 [0c 0q 0f 0s 0p], deferred reference counting 1.0 [0c 0q 0f 0s 0p], weighted reference counting 1.0 [0c 0q 0f 0s 0p], Appel collector 1.0* [0c 0q 0f 0s 0p], Compressor 1.0 [0c 0q 0f 0s 0p], Immix 0.9 [0c 0q 3f 0s 0p], Morris algorithm 0.9 [0c 0q 0f 0s 0p], LXR 0.8 [0c 0q 0f 0s 0p], C4 0.8 [0c 0q 0f 0s 9p], Beltway 0.8 [0c 0q 0f 0s 0p], Orinoco 0.8 [0c 0q 0f 0s 1p], Metronome 0.8 [0c 0q 0f 0s 0p], Sapphire 0.6 [0c 0q 1f 0s 0p], Deutsch-Schorr-Waite algorithm 0.5 [0c 0q 0f 0s 1p], RC Immix 0.5 [0c 0q 0f 0s 0p], Lisp2 algorithm 0.4 [0c 0q 0f 0s 0p], Bacon-Rajan cycle collection 0.4 [0c 0q 0f 0s 3p], Ulterior reference counting 0.4 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

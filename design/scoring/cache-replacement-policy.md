# Scoring: cache-replacement-policy (Name a cache replacement policy)

59 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (12%) | 7 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 50 (85%) | 50 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (2)

LRU 5.2 [0c 0q 0f 0s], FIFO 4.8 [1693c 0q 1f 0s]

## Null pointer exception (7)

LFU 3.6 [1013c 0q 0f 0s], random replacement 3.4 [0c 0q 1f 0s], CLOCK 3.0 [0c 0q 1f 0s], second chance 2.6 [0c 0q 0f 0s], NRU 2.4 [0c 0q 0f 0s], LFRU 2.2 [0c 0q 0f 0s], MRU 2.2 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (50)

ARC 1.8 [527c 0q 0f 0s], LRU-K 1.7 [0c 0q 0f 0s], TinyLFU 1.5 [0c 0q 0f 0s], tree-PLRU 1.5 [0c 0q 0f 0s], SLRU 1.5 [0c 0q 0f 0s], BIP 1.4 [0c 0q 0f 0s], GClock 1.3 [0c 0q 0f 0s], FBR 1.2 [0c 0q 0f 0s], Pseudo-LIFO 1.2 [0c 0q 0f 0s], DIP 1.2 [0c 0q 0f 0s], PDP 1.1 [0c 0q 0f 0s], SIZE 1.1 [0c 0q 0f 0s], LRFU 1.0 [0c 0q 0f 0s], LIP 1.0* [0c 0q 0f 0s], CLOCK-Pro 1.0 [0c 0q 0f 0s], MGLRU 1.0 [0c 0q 0f 0s], SDBP 1.0 [0c 0q 0f 0s], MPPPB 1.0 [0c 0q 0f 0s], W-TinyLFU 1.0 [0c 0q 0f 0s], RRIP 0.9 [0c 0q 1f 0s], LRU-MIN 0.9 [0c 0q 0f 0s], LFU-DA 0.9 [0c 0q 0f 0s], LIRS 0.9 [0c 0q 0f 0s], GreedyDual 0.8 [0c 0q 0f 0s], GDSF 0.8 [0c 0q 0f 0s], CAR 0.8 [0c 0q 0f 0s], CACHEUS 0.7 [0c 0q 0f 0s], SIEVE 0.7 [0c 0q 2f 0s], S3-FIFO 0.7 [0c 0q 0f 0s], DRRIP 0.7 [0c 0q 0f 0s], GreedyDual-Size 0.7 [0c 0q 0f 0s], SHiP++ 0.7 [0c 0q 0f 0s], AdaptSize 0.6 [0c 0q 0f 0s], SRRIP 0.6 [0c 0q 0f 0s], segmented FIFO 0.6 [0c 0q 0f 0s], GD-Wheel 0.6 [0c 0q 0f 0s], MQ 0.6 [0c 5q 0f 0s], Mockingjay 0.5 [0c 0q 0f 0s], LHD 0.5 [0c 0q 0f 0s], bit-PLRU 0.5 [0c 0q 0f 0s], ACME 0.5 [0c 0q 0f 0s], Glider 0.4 [0c 0q 6f 0s], BRRIP 0.4 [0c 0q 0f 0s], Hawkeye 0.3 [0c 0q 3f 0s], Hyperbolic caching 0.3 [0c 0q 0f 0s], LRB 0.0* [0c 0q 0f 0s], EELRU 0.0* [0c 0q 0f 0s], SHiP 0.0* [0c 0q 1f 0s], GD* 0.0* [0c 0q 0f 0s], LeCaR 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

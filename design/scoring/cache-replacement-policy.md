# Scoring: cache-replacement-policy (Name a cache replacement policy)

117 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 12 (10%) | 12 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 103 (88%) | 103 | 0 |

Same tier as today: 117/117 (100%).

## Off-by-one (2)

LRU 5.2 [0c 0q 0f 0s 0p], FIFO 4.8 [1693c 0q 1f 0s 0p]

## Null pointer exception (12)

LFU 3.6 [1013c 0q 0f 0s 0p], random replacement 3.4 [0c 0q 1f 0s 0p], CLOCK 3.0 [0c 0q 1f 0s 0p], second chance 2.6 [0c 0q 0f 0s 0p], NRU 2.4 [0c 0q 0f 0s 0p], Belady's MIN 2.4 [0c 0q 0f 0s 0p], LIFO 2.3 [0c 0q 0f 0s 0p], Round-robin 2.2 [0c 390q 1f 0s 0p], LFRU 2.2 [0c 0q 0f 0s 0p], MRU 2.2 [0c 0q 0f 0s 0p], Aging 2.1 [0c 0q 0f 0s 0p], Working Set 2.1 [0c 68q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (103)

ARC 1.8 [527c 0q 0f 0s 0p], Enhanced second chance 1.7 [0c 0q 0f 0s 0p], LRU-K 1.7 [0c 0q 0f 0s 1p], TinyLFU 1.5 [0c 0q 0f 0s 5p], tree-PLRU 1.5 [0c 0q 0f 0s 1p], SLRU 1.5 [0c 0q 0f 0s 2p], LB-CLOCK 1.4 [0c 0q 0f 0s 0p], BIP 1.4 [0c 0q 0f 0s 0p], LRU-WSR 1.3 [0c 0q 0f 0s 0p], Flush When Full 1.3 [0c 0q 0f 0s 0p], GClock 1.3 [0c 0q 0f 0s 0p], NFU 1.3 [0c 0q 0f 0s 0p], Marking algorithm 1.3 [0c 0q 0f 0s 0p], WSClock 1.3 [0c 0q 0f 0s 0p], FBR 1.2 [0c 0q 0f 0s 0p], Pseudo-LIFO 1.2 [0c 0q 0f 0s 0p], DIP 1.2 [0c 0q 0f 0s 0p], PDP 1.1 [0c 0q 0f 0s 0p], SIZE 1.1 [0c 0q 0f 0s 0p], LRFU 1.0 [0c 0q 0f 0s 0p], LFU with dynamic aging 1.0 [0c 0q 0f 0s 0p], VMIN 1.0 [0c 0q 0f 0s 0p], LRU-Threshold 1.0 [0c 0q 0f 0s 0p], LIP 1.0* [0c 0q 0f 0s 0p], CLOCK-Pro 1.0 [0c 0q 0f 0s 0p], MGLRU 1.0 [0c 0q 0f 0s 13p], ULC 1.0* [0c 0q 0f 0s 0p], AD-LRU 1.0* [0c 0q 0f 0s 0p], SDBP 1.0 [0c 0q 0f 0s 0p], MPPPB 1.0 [0c 0q 0f 0s 0p], DBMIN 1.0 [0c 0q 0f 0s 0p], S4LRU 1.0 [0c 0q 0f 0s 0p], W-TinyLFU 1.0 [0c 0q 0f 0s 2p], RRIP 0.9 [0c 0q 1f 0s 0p], EVA 0.9 [0c 0q 0f 0s 0p], CFLRU 0.9 [0c 0q 0f 0s 0p], LRU-MIN 0.9 [0c 0q 0f 0s 0p], SEQ 0.9 [0c 0q 0f 0s 0p], Raven 0.9 [0c 0q 0f 0s 0p], PBM 0.9 [0c 0q 0f 0s 0p], LFU-DA 0.9 [0c 0q 0f 0s 0p], LIRS 0.9 [0c 0q 0f 0s 11p], q-LRU 0.8 [0c 0q 0f 0s 0p], CART 0.8 [0c 0q 0f 0s 0p], GreedyDual 0.8 [0c 0q 0f 0s 0p], GDSF 0.8 [0c 0q 0f 0s 0p], CAR 0.8 [0c 0q 0f 0s 0p], Scissorhands 0.8 [0c 0q 0f 0s 0p], CACHEUS 0.7 [0c 0q 0f 0s 0p], SIEVE 0.7 [0c 0q 2f 0s 0p], S3-FIFO 0.7 [0c 0q 0f 0s 5p], Randomized marking 0.7 [0c 0q 0f 0s 0p], DRRIP 0.7 [0c 0q 0f 0s 0p], LNC-R-W3 0.7 [0c 0q 0f 0s 0p], CCF-LRU 0.7 [0c 0q 0f 0s 0p], GreedyDual-Size 0.7 [0c 0q 0f 0s 0p], SHiP++ 0.7 [0c 0q 0f 0s 0p], FIFO-Merge 0.7 [0c 0q 0f 0s 0p], AdaptSize 0.6 [0c 0q 0f 0s 0p], SRRIP 0.6 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: join-algorithm (Name a join algorithm)

109 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 12 (11%) | 12 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 93 (85%) | 93 | 0 |

Same tier as today: 109/109 (100%).

## Off-by-one (2)

nested-loop join 4.2 [0c 4933q 0f 0s 9p], hash join 4.2 [0c 0q 0f 0s 0p]

## Null pointer exception (12)

sort-merge join 3.9 [0c 0q 0f 0s 0p], Simple hash join 3.3 [0c 0q 0f 0s 0p], index nested-loop join 2.8 [0c 0q 0f 0s 0p], hash-merge join 2.7 [0c 0q 0f 0s 0p], map-side join 2.6 [0c 5q 0f 0s 0p], reduce-side join 2.4 [0c 0q 0f 0s 0p], block nested-loop join 2.3 [90c 0q 0f 0s 0p], broadcast hash join 2.3 [0c 0q 0f 0s 0p], skew join 2.2 [0c 0q 0f 0s 0p], Parallel hash join 2.2 [0c 0q 0f 0s 0p], hybrid hash join 2.1 [0c 0q 0f 0s 0p], shuffled hash join 2.1 [0c 0q 0f 0s 0p]

## Memory leak (2)

Tetris 1.0 [0c 287q 0f 0s 0p], Minesweeper 0.9 [0c 416q 0f 0s 0p]

## Race condition (0)



## Heisenbug (93)

symmetric hash join 1.9 [0c 0q 0f 0s 0p], Grace hash join 1.8 [0c 0q 0f 0s 0p], bucket map join 1.8 [0c 0q 0f 0s 0p], radix hash join 1.8 [0c 0q 0f 0s 0p], Concise hash table join 1.7 [0c 0q 0f 0s 0p], sort-merge-bucket join 1.7 [0c 0q 0f 0s 0p], adaptive join 1.6 [0c 0q 0f 0s 0p], Colocated join 1.6 [0c 0q 0f 0s 0p], broadcast nested-loop join 1.6 [0c 0q 0f 0s 0p], Partition-wise join 1.6 [0c 0q 0f 0s 0p], generic join 1.5 [0c 0q 0f 0s 0p], hybrid join 1.5 [0c 0q 0f 0s 0p], Early hash join 1.4 [0c 0q 0f 0s 0p], Partial merge join 1.3 [0c 0q 0f 0s 0p], interval join 1.3 [0c 0q 0f 0s 0p], ripple join 1.3 [0c 0q 0f 0s 0p], Bloom join 1.3 [0c 0q 0f 0s 0p], Forward scan join 1.3 [0c 0q 0f 0s 0p], Groupjoin 1.3 [0c 0q 0f 0s 1p], Staircase join 1.3 [0c 0q 0f 0s 0p], Rank join 1.2 [0c 0q 0f 0s 0p], exclusion merge join 1.2 [0c 0q 0f 0s 0p], SplitJoin 1.2 [0c 0q 0f 0s 0p], massively parallel sort-merge join 1.1 [0c 0q 0f 0s 0p], M-Bucket-I join 1.1 [0c 0q 0f 0s 0p], AllPairs 1.1 [0c 0q 1f 0s 0p], R-tree spatial join 1.1 [0c 0q 0f 0s 0p], shuffle replicate nested loop join 1.1 [0c 0q 0f 0s 0p], spatial hash join 1.1 [0c 0q 0f 0s 0p], R-tree join 1.1 [0c 0q 0f 0s 0p], fragment-replicate join 1.0 [0c 0q 0f 0s 0p], PANDA 1.0 [0c 0q 2f 0s 0p], product join 1.0* [0c 0q 0f 0s 0p], Hash teams 1.0* [0c 0q 0f 0s 0p], Yannakakis algorithm 1.0 [172c 0q 0f 0s 2p], Plane-sweep join 1.0 [0c 0q 0f 0s 0p], IEJoin 0.9 [0c 0q 0f 0s 0p], ScaleJoin 0.9 [0c 0q 0f 0s 0p], TOUCH 0.9 [0c 0q 2f 0s 0p], double pipelined hash join 0.9 [0c 0q 0f 0s 0p], band join 0.9 [0c 0q 0f 0s 0p], Track join 0.9 [0c 0q 0f 0s 0p], 1-Bucket-Theta join 0.9 [0c 0q 0f 0s 0p], progressive merge join 0.9 [0c 0q 0f 0s 0p], batched key access join 0.9 [0c 0q 0f 0s 0p], Cyclo-Join 0.9 [0c 0q 0f 0s 0p], Ed-Join 0.9 [0c 0q 0f 0s 0p], Quickjoin 0.9 [0c 0q 0f 0s 0p], Flow-Join 0.8 [0c 0q 0f 0s 0p], free join 0.8 [0c 0q 0f 0s 0p], no-partitioning join 0.8 [0c 0q 0f 0s 0p], piecewise merge join 0.8 [0c 0q 0f 0s 0p], Invisible join 0.8 [0c 0q 0f 0s 0p], Timeline join 0.8 [0c 0q 0f 0s 0p], Hash trie join 0.8 [0c 0q 0f 0s 0p], MESHJOIN 0.8 [0c 0q 0f 0s 0p], Stack-Tree-Anc 0.8 [0c 0q 0f 0s 0p], Trie-Join 0.8 [0c 0q 0f 0s 0p], zig-zag join 0.8 [0c 0q 0f 0s 0p], bucket shuffle join 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

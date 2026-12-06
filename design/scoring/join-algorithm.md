# Scoring: join-algorithm (Name a join algorithm)

52 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 11 (21%) | 11 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 39 (75%) | 39 | 0 |

Same tier as today: 52/52 (100%).

## Off-by-one (2)

nested-loop join 4.2 [0c 0q 0f 0s 9p], hash join 4.2 [0c 0q 0f 0s 0p]

## Null pointer exception (11)

sort-merge join 3.9 [0c 0q 0f 0s 0p], Simple hash join 3.3 [0c 0q 0f 0s 0p], index nested-loop join 2.8 [0c 0q 0f 0s 0p], hash-merge join 2.7 [0c 0q 0f 0s 0p], map-side join 2.6 [0c 5q 0f 0s 0p], reduce-side join 2.4 [0c 0q 0f 0s 0p], block nested-loop join 2.3 [0c 0q 0f 0s 0p], broadcast hash join 2.3 [0c 0q 0f 0s 0p], skew join 2.2 [0c 0q 0f 0s 0p], hybrid hash join 2.1 [0c 0q 0f 0s 0p], shuffled hash join 2.1 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (39)

symmetric hash join 1.9 [0c 0q 0f 0s 0p], Grace hash join 1.8 [0c 0q 0f 0s 0p], bucket map join 1.8 [0c 0q 0f 0s 0p], radix hash join 1.8 [0c 0q 0f 0s 0p], sort-merge-bucket join 1.7 [0c 0q 0f 0s 0p], adaptive join 1.6 [0c 0q 0f 0s 0p], broadcast nested-loop join 1.6 [0c 0q 0f 0s 0p], generic join 1.5 [0c 0q 0f 0s 0p], interval join 1.3 [0c 0q 0f 0s 0p], ripple join 1.3 [0c 0q 0f 0s 0p], Bloom join 1.3 [0c 0q 0f 0s 0p], Groupjoin 1.3 [0c 0q 0f 0s 1p], massively parallel sort-merge join 1.1 [0c 0q 0f 0s 0p], M-Bucket-I join 1.1 [0c 0q 0f 0s 0p], R-tree spatial join 1.1 [0c 0q 0f 0s 0p], shuffle replicate nested loop join 1.1 [0c 0q 0f 0s 0p], spatial hash join 1.1 [0c 0q 0f 0s 0p], fragment-replicate join 1.0 [0c 0q 0f 0s 0p], product join 1.0* [0c 0q 0f 0s 0p], Yannakakis algorithm 1.0 [0c 0q 0f 0s 2p], IEJoin 0.9 [0c 0q 0f 0s 0p], double pipelined hash join 0.9 [0c 0q 0f 0s 0p], band join 0.9 [0c 0q 0f 0s 0p], Track join 0.9 [0c 0q 0f 0s 0p], 1-Bucket-Theta join 0.9 [0c 0q 0f 0s 0p], progressive merge join 0.9 [0c 0q 0f 0s 0p], batched key access join 0.9 [0c 0q 0f 0s 0p], free join 0.8 [0c 0q 0f 0s 0p], no-partitioning join 0.8 [0c 0q 0f 0s 0p], piecewise merge join 0.8 [0c 0q 0f 0s 0p], zig-zag join 0.8 [0c 0q 0f 0s 0p], bucket shuffle join 0.7 [0c 0q 0f 0s 0p], partition-based spatial-merge join 0.7 [0c 0q 0f 0s 0p], MJoin 0.7 [0c 0q 0f 0s 0p], Symmetric fragment-and-replicate join 0.5 [0c 0q 0f 0s 0p], HyperCube join 0.5 [0c 0q 0f 0s 0p], leapfrog triejoin 0.3 [0c 0q 0f 0s 1p], Triton join 0.3 [0c 0q 0f 0s 0p], XJoin 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

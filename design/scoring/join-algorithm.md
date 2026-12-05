# Scoring: join-algorithm (Name a join algorithm)

52 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 11 (21%) | 11 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 39 (75%) | 39 | 0 |

Same tier as today: 52/52 (100%).

## Off-by-one (2)

nested-loop join 4.2 [0c 0q 0f 0s], hash join 4.2 [0c 0q 0f 0s]

## Null pointer exception (11)

sort-merge join 3.9 [0c 0q 0f 0s], Simple hash join 3.3 [0c 0q 0f 0s], index nested-loop join 2.8 [0c 0q 0f 0s], hash-merge join 2.7 [0c 0q 0f 0s], map-side join 2.6 [0c 5q 0f 0s], reduce-side join 2.4 [0c 0q 0f 0s], block nested-loop join 2.3 [0c 0q 0f 0s], broadcast hash join 2.3 [0c 0q 0f 0s], skew join 2.2 [0c 0q 0f 0s], hybrid hash join 2.1 [0c 0q 0f 0s], shuffled hash join 2.1 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (39)

symmetric hash join 1.9 [0c 0q 0f 0s], Grace hash join 1.8 [0c 0q 0f 0s], bucket map join 1.8 [0c 0q 0f 0s], radix hash join 1.8 [0c 0q 0f 0s], sort-merge-bucket join 1.7 [0c 0q 0f 0s], adaptive join 1.6 [0c 0q 0f 0s], broadcast nested-loop join 1.6 [0c 0q 0f 0s], generic join 1.5 [0c 0q 0f 0s], interval join 1.3 [0c 0q 0f 0s], ripple join 1.3 [0c 0q 0f 0s], Bloom join 1.3 [0c 0q 0f 0s], Groupjoin 1.3 [0c 0q 0f 0s], massively parallel sort-merge join 1.1 [0c 0q 0f 0s], M-Bucket-I join 1.1 [0c 0q 0f 0s], R-tree spatial join 1.1 [0c 0q 0f 0s], shuffle replicate nested loop join 1.1 [0c 0q 0f 0s], spatial hash join 1.1 [0c 0q 0f 0s], fragment-replicate join 1.0 [0c 0q 0f 0s], product join 1.0* [0c 0q 0f 0s], Yannakakis algorithm 1.0 [0c 0q 0f 0s], IEJoin 0.9 [0c 0q 0f 0s], double pipelined hash join 0.9 [0c 0q 0f 0s], band join 0.9 [0c 0q 0f 0s], Track join 0.9 [0c 0q 0f 0s], 1-Bucket-Theta join 0.9 [0c 0q 0f 0s], progressive merge join 0.9 [0c 0q 0f 0s], batched key access join 0.9 [0c 0q 0f 0s], free join 0.8 [0c 0q 0f 0s], no-partitioning join 0.8 [0c 0q 0f 0s], piecewise merge join 0.8 [0c 0q 0f 0s], zig-zag join 0.8 [0c 0q 0f 0s], bucket shuffle join 0.7 [0c 0q 0f 0s], partition-based spatial-merge join 0.7 [0c 0q 0f 0s], MJoin 0.7 [0c 0q 0f 0s], Symmetric fragment-and-replicate join 0.5 [0c 0q 0f 0s], HyperCube join 0.5 [0c 0q 0f 0s], leapfrog triejoin 0.3 [0c 0q 0f 0s], Triton join 0.3 [0c 0q 0f 0s], XJoin 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

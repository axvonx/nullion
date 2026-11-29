# Name a join algorithm
id: join-algorithm · domain: data-graphics-algorithms · status: draft
> Any named algorithm for computing a relational join, including variants and worst-case-optimal joins.

## Off-by-one
- broadcast hash join | BHJ (auto)
- index nested-loop join | INLJ | index nested loops join (auto)

## Works on my machine
- Grace hash join | GHJ | Grace join
- symmetric hash join | SHJ

## Null pointer exception
- hash join (auto)
- nested-loop join | nested loops join | NLJ (auto)
- sort-merge join | merge join | SMJ (auto)
- block nested-loop join | blockwise nested loop join | BNL | BNLJ (auto)
- hybrid hash join | HHJ (auto)
- Bloom join | Bloom filter join (auto)
- skew join | skewed join (auto)
- map-side join | map join (auto)
- reduce-side join | reducer-side join | repartition join (auto)

## Memory leak
- shuffled hash join (auto)
- XJoin (auto)
- ripple join (auto)
- zig-zag join (auto)
- band join (auto)
- Bucket map join (auto)
- Simple hash join (auto)
- Adaptive join (auto)
- Batched key access join | BKA join | BKA (auto)
- R-tree spatial join (auto)

## Race condition
- radix hash join | radix join (auto)
- leapfrog triejoin | LFTJ (auto)
- generic join (auto)
- NPRR (auto)
- interval join (auto)
- fragment-replicate join (auto)
- broadcast nested-loop join (auto)
- Sort-merge-bucket join | SMB join (auto)
- Product join (auto)
- No-partitioning join | NPO (auto)
- Spatial hash join (auto)
- Partition-based spatial-merge join | PBSM (auto)

## Heisenbug
- piecewise merge join (auto)
- double pipelined hash join (auto)
- hash-merge join (auto)
- free join (auto)
- Yannakakis algorithm | Yannakakis (auto)
- progressive merge join | PMJ (auto)
- Track join (auto)
- MJoin (auto)
- Groupjoin (auto)
- Massively parallel sort-merge join | MPSM (auto)
- Symmetric fragment-and-replicate join (auto)
- HyperCube join (auto)
- Bucket shuffle join (auto)
- 1-Bucket-Theta join (auto)
- M-Bucket-I join (auto)
- Triton join (auto)
- Shuffle replicate nested loop join (auto)

## Bit Flip
- IEJoin

## Inbox
- Partition-wise join (suggested: race)
- Parallel hash join (suggested: race)
- Colocated join | Colocate join (suggested: race)

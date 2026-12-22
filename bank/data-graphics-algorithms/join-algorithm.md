# Name a join algorithm
id: join-algorithm · domain: data-graphics-algorithms · status: approved
> Any named algorithm for computing a relational join, including variants and worst-case-optimal joins.

## Off-by-one
- hash join | In-memory hash join (auto)
- nested-loop join | nested loops join | NLJ | Nested loops | Simple nested-loop join (auto)

## Null pointer exception
- sort-merge join | merge join | SMJ | Sort merge (auto)
- block nested-loop join | blockwise nested loop join | BNL | BNLJ | Block nested loop (auto)
- hybrid hash join | HHJ (auto)
- skew join | skewed join (auto)
- map-side join | map join (auto)
- reduce-side join | reducer-side join | repartition join (auto)
- broadcast hash join | BHJ (auto)
- index nested-loop join | INLJ | index nested loops join | Index nested loop (auto)
- shuffled hash join | shuffle hash join (auto)
- Simple hash join (auto)
- hash-merge join (auto)

## Race condition
- Partition-wise join (auto)
- Colocated join | Colocate join (auto)
- Flow-Join (auto)
- SplitJoin (auto)
- Stack-Tree join (auto)
- Early hash join (auto)
- Handshake join (auto)
- Hash teams (auto)
- Rank join (auto)

## Heisenbug
- piecewise merge join (auto)
- double pipelined hash join (auto)
- free join (auto)
- Yannakakis algorithm | Yannakakis (auto)
- progressive merge join | PMJ (auto)
- Track join (auto)
- MJoin (auto)
- Groupjoin (auto)
- massively parallel sort-merge join | MPSM (auto)
- Symmetric fragment-and-replicate join (auto)
- HyperCube join (auto)
- bucket shuffle join (auto)
- 1-Bucket-Theta join (auto)
- M-Bucket-I join (auto)
- Triton join (auto)
- shuffle replicate nested loop join (auto)
- Bloom join | Bloom filter join (auto)
- symmetric hash join | SHJ (auto)
- XJoin (auto)
- ripple join (auto)
- zig-zag join (auto)
- band join (auto)
- bucket map join (auto)
- adaptive join (auto)
- batched key access join | BKA join | BKA | Batched key access (auto)
- R-tree spatial join (auto)
- radix hash join | radix join (auto)
- generic join (auto)
- interval join (auto)
- fragment-replicate join (auto)
- broadcast nested-loop join (auto)
- sort-merge-bucket join | SMB join (auto)
- product join (auto)
- no-partitioning join | NPO (auto)
- spatial hash join (auto)
- partition-based spatial-merge join | PBSM (auto)
- Grace hash join | GHJ | Grace join (auto)
- leapfrog triejoin | LFTJ (auto)
- IEJoin (auto)
- Cyclo-Join (auto)
- Overlap interval partition join (auto)

## Bit Flip
- NPRR
  note: NPRR (Ngo, Porat, Ré and Rudra, PODS 2012) was the first join algorithm proven worst-case optimal, running in time matching the AGM output-size bound, which every traditional pairwise join plan can miss by a polynomial factor.

## Inbox
- Parallel hash join (suggested: race)
- TwigStack (suggested: race)
- Concise hash table join (suggested: race)
- Forward scan join (suggested: race)
- Staircase join (suggested: race)

# Head-recall probe: join-algorithm (Name a join algorithm)

50 of 53 real probe answers are playable (94%); 0 only in the Inbox; 3 new ones added to the Inbox; 7 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- Band and interval: Epsilon join
- Distributed and MapReduce: Partition-wise join, Merge-sparse join, Colocate join
- Hash family: Parallel hash join
- Nested-loop family: Hybrid join, Direct join
- Sort-based: Multi-way sort-merge join, Partial merge join, Full sorting merge join

## Inbox only (rejected in play until promoted)

## Judged
- Partition-wise join (×1): **to the Inbox** as Partition-wise join (race): PostgreSQL and Oracle name partition-wise joins as a method that joins matching partitions of two partitioned tables separately.
- Merge-sparse join (×1): not an answer: I know of no database, paper or engine that names this join method.
- Hybrid join (×1): not an answer: This is a shortening of the named hybrid hash join, and I can't confirm it as a separate named method.
- Direct join (×1): not an answer: I can't identify a named join algorithm by this name in a database, paper or engine's docs.
- Multi-way sort-merge join (×1): not an answer: Multiway merge is a generic idea, and I can't confirm this as a specifically named join method.
- Partial merge join (×1): not an answer: I can't confirm a named join method by this name, and I'm unsure of it.
- Full sorting merge join (×1): not an answer: This is a descriptive phrase for sort-merge join, not a separately named method.
- Parallel hash join (×1): **to the Inbox** as Parallel hash join (race): Schneider and DeWitt's 1989 parallel join study and PostgreSQL's docs name parallel hash join as a method.
- Epsilon join (×1): not an answer: Epsilon names a distance predicate in similarity-join papers, which is a join condition; the named algorithm is epsilon grid order join.
- Colocate join (×1): **to the Inbox** as Colocated join (race): Citus and other distributed database docs name colocated joins, which run locally on co-partitioned tables.

## Covered
- Nested-loop join
- Hash join
- Sort-merge join
- Index nested-loop join
- Block nested-loop join
- Broadcast hash join
- Shuffle hash join
- Map-side join
- Reduce-side join
- Grace hash join
- Hybrid hash join
- Symmetric hash join
- Bloom join
- Band join
- Interval join
- Skew join
- Fragment-replicate join
- Bucket map join
- Radix hash join
- Simple hash join
- Hash-merge join
- Double pipelined hash join
- XJoin
- Ripple join
- Zig-zag join
- Leapfrog triejoin
- Generic Join
- NPRR
- Yannakakis algorithm
- Free Join
- Progressive merge join
- Adaptive join
- Batched key access join
- Sort-merge-bucket join
- Track join
- MJoin
- Groupjoin
- Product join
- No-partitioning join
- Massively parallel sort-merge join
- Symmetric fragment-and-replicate join
- HyperCube join
- Bucket shuffle join
- Spatial hash join
- Partition-based spatial-merge join
- R-tree spatial join
- 1-Bucket-Theta join
- M-Bucket-I join
- Triton join
- Shuffle replicate nested loop join

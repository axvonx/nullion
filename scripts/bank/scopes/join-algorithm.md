# Scope: Name a join algorithm
id: join-algorithm · by: claude (draft: the owner may veto any line)
subtitle: How rows get matched, not join types like inner or left; a bare family like Hash won't do

A method a database, query engine, stream processor or research paper names for combining rows from two or more relations on a key or condition. It covers the classic families (nested-loop, hash, sort-merge), their named variants, the adaptive and streaming joins, and the worst-case-optimal multiway joins. Sources are database internals texts, DBMS and engine documentation, Spark, Pig and Hadoop docs, and the join papers themselves. A join type or SQL keyword is not an algorithm, and neither is a query plan node that only names a generic method.

## Sub-kinds
- Nested-loop family: nested-loop join, block nested-loop join, index nested-loop join (Postgres, MySQL's batched key access)
- Hash family: hash join, Grace hash join (Kitsuregawa et al.), hybrid hash join, radix hash join (MonetDB, Manegold and Boncz)
- Sort-based: sort-merge join, progressive merge join (Dittrich et al.)
- Distributed and MapReduce: broadcast hash join (Spark), map-side join and reduce-side join (Hadoop), skew join and fragment-replicate join (Pig)
- Streaming and adaptive: symmetric hash join, double pipelined hash join (Tukwila), hash-merge join (Mokbel et al.), XJoin (Urhan and Franklin), ripple join (Haas and Hellerstein)
- Bloom and filtering: Bloom join (Mackert and Lohman), zig-zag join (Li and Ross)
- Multiway and worst-case optimal: Leapfrog triejoin (LogicBlox), Generic Join, NPRR (Ngo, Porat, Ré and Rudra), Free Join (Wang, Willsey and Suciu)
- Acyclic queries: Yannakakis algorithm (1981), which pairs semijoin reduction with joins
- Band and interval: band join (DeWitt et al.), interval join

## In
- Named algorithms and methods for the join itself, current or historical, from any database, engine, framework or paper.
- Distributed and streaming join methods that have a name in the engine's docs or a paper (broadcast hash join, symmetric hash join).
- Named variants of a family when experts name them separately (Grace hash join, not just "hash join with partitioning").

## Out
- Join types and semantics: inner, outer, left, right, full, cross, natural, anti-join, semi-join, equi-join, theta join. These say what rows a join keeps, not how it finds them.
- SQL syntax and API calls: `JOIN`, `LEFT JOIN`, pandas `merge()`, Spark `DataFrame.join`, `BroadcastHashJoinExec` and other class or plan-node names that only name one implementation.
- Client programs: the Unix `join(1)` command.
- Building blocks: hash table, Bloom filter, B-tree, index, partitioning, sort (quicksort, merge sort). Joins use them but are not joins.
- Generic concepts: "lookup", "denormalisation", "N+1 query", "eager loading".

## Examples
- off-by-one: hash join, sort-merge join, nested-loop join, broadcast hash join, index nested-loop join
- npe: Grace hash join, block nested-loop join, skew join, map-side join, Bloom join
- leak: symmetric hash join, ripple join, XJoin, band join, zig-zag join
- race: Leapfrog triejoin, Generic Join, NPRR, radix hash join, fragment-replicate join
- heisenbug: Free Join, hash-merge join, double pipelined hash join, Yannakakis algorithm, progressive merge join

## Rulings
- 2026-12-14 · Hash is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- Hash: family → redirect (not built yet; no guess spent)

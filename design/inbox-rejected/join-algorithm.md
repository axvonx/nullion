# Rejected from the join-algorithm Inbox

Lines inbox-triage.py judged not answers (Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.

## 2026-12-18

- Worst-case optimal join | Worst-case Optimal Join Algorithms (suggested: race) — Names a class of algorithms, like the Hash family, not one algorithm

## 2026-12-22

- Partitioned hash join (suggested: npe) — Generic class covering Grace and radix joins; scope excludes it.

## 2026-12-22

- ASOF join (suggested: race) — Join semantics and SQL keyword (ASOF JOIN), not an algorithm; DuckDB operator is plan-node
- Structural join (suggested: race) — XML containment join kind, not a relational join algorithm
- TJFast (suggested: heisenbug) — XML twig pattern matching algorithm, not a relational join
- Twig2Stack (suggested: heisenbug) — XML twig pattern matching algorithm, not a relational join
- Star join (suggested: race) — Schema query pattern or optimizer transformation, not a join algorithm

## 2026-12-25

- AdaptJoin (suggested: race) — the precision check: No source and I can't confirm a named algorithm; unsure it exists as a join algorithm.
- Lookup join (suggested: leak) — the precision check: Generic binding of an index/external lookup; the Spark evidence is class names (ExternalLookupJoinExec), which are plan nodes. It is essentially an index nested-loop join alias.

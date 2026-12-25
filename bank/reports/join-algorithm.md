# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: join.

## join-algorithm

32 candidates; 11 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| hash join | 0 | 128 | 26 | 0.80 | npe | counts | off-by-one | — |
| sort-merge join | 0 | 30 | 14 | 0.80 | npe | counts | off-by-one | — |
| generic join ⚠ counts said npe | 0 | 18 | 9 | 0.74 | race | judge (override) | race | — |
| nested-loop join | 0 | 11 | 12 | 0.72 | npe | counts | off-by-one | — |
| interval join ⚠ counts said npe | 0 | 16 | 4 | 0.62 | race | judge (override) | race | — |
| Yannakakis algorithm ⚠ counts said npe | 0 | 4 | 19 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| free join | 0 | 8 | 5 | 0.56 | heisenbug | judge | heisenbug | — |
| index nested-loop join | 0 | 2 | 6 | 0.44 | off-by-one | judge | off-by-one | — |
| hybrid hash join | 0 | 6 | 2 | 0.43 | npe | judge | npe | — |
| skew join | 0 | 3 | 4 | 0.43 | npe | judge | npe | — |
| map-side join | 0 | 4 | 3 | 0.42 | npe | judge | npe | — |
| band join | 0 | 8 | 1 | 0.40 | leak | judge | leak | — |
| Grace hash join | 0 | 4 | 1 | 0.32 | womm | pin | npe | — |
| Bloom join | 0 | 2 | 2 | 0.31 | npe | judge | npe | — |
| block nested-loop join | 0 | 1 | 3 | 0.30 | npe | judge | npe | — |
| leapfrog triejoin | 0 | 1 | 2 | 0.26 | race | judge | race | — |
| reduce-side join | 0 | 1 | 2 | 0.26 | npe | judge | npe | — |
| XJoin | 0 | 2 | 1 | 0.25 | leak | judge | leak | — |
| ripple join | 0 | 4 | 0 | 0.22 | leak | judge | leak | — |
| hash-merge join | 0 | 2 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| NPRR | 0 | 0 | 1 | 0.10 | race | judge | race | — |
| progressive merge join | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| broadcast hash join ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| shuffled hash join ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| piecewise merge join ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IEJoin | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| broadcast nested-loop join ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| radix hash join ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| symmetric hash join | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| double pipelined hash join ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zig-zag join ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fragment-replicate join ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): generic join (counts said npe, now race), Yannakakis algorithm (counts said npe, now heisenbug), interval join (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## join-algorithm
_Name a join algorithm_

Works on my machine:
- [ ] piecewise merge join
- [ ] broadcast nested loop join
- [ ] block nested-loop join
- [ ] Grace hash join
- [ ] symmetric hash join
- [ ] Yannakakis algorithm
- [ ] other: 

Bit Flip:
- [ ] IEJoin
- [ ] shuffled hash join
- [ ] piecewise merge join
- [ ] Free Join
- [ ] delim join
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 52 |
| merge | done | 13 |
| obvious | done | 20 |
| recall | failed | 169 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## join-algorithm
_Name a join algorithm_

Works on my machine:
- [ ] piecewise merge join
- [ ] broadcast nested loop join
- [ ] block nested-loop join
- [ ] Grace hash join
- [ ] symmetric hash join
- [ ] Yannakakis algorithm
- [ ] other: 

Bit Flip:
- [ ] IEJoin
- [ ] shuffled hash join
- [ ] piecewise merge join
- [ ] Free Join
- [ ] delim join
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 52 |
| merge | done | 13 |
| obvious | done | 20 |
| recall | done | 23 |
| dupes | done | 0 |
| links | done | 17 |
| precision | failed | 27 |
| report | pending |  |

## join-algorithm
_Name a join algorithm_

Works on my machine:
- [ ] piecewise merge join
- [ ] broadcast nested loop join
- [ ] block nested-loop join
- [ ] Grace hash join
- [ ] symmetric hash join
- [ ] Yannakakis algorithm
- [ ] other: 

Bit Flip:
- [ ] IEJoin
- [ ] shuffled hash join
- [ ] piecewise merge join
- [ ] Free Join
- [ ] delim join
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 52 |
| merge | done | 13 |
| obvious | done | 20 |
| recall | done | 23 |
| dupes | done | 0 |
| links | done | 17 |
| precision | failed | 0 |
| report | pending |  |

## join-algorithm
_Name a join algorithm_

Works on my machine:
- [ ] piecewise merge join
- [ ] broadcast nested loop join
- [ ] block nested-loop join
- [ ] Grace hash join
- [ ] symmetric hash join
- [ ] Yannakakis algorithm
- [ ] other: 

Bit Flip:
- [ ] IEJoin
- [ ] shuffled hash join
- [ ] piecewise merge join
- [ ] Free Join
- [ ] delim join
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 52 |
| merge | done | 13 |
| obvious | done | 20 |
| recall | done | 23 |
| dupes | done | 0 |
| links | done | 17 |
| precision | failed | 59 |
| report | pending |  |

## join-algorithm
_Name a join algorithm_

Works on my machine:
- [ ] piecewise merge join
- [ ] broadcast nested loop join
- [ ] block nested-loop join
- [ ] Grace hash join
- [ ] symmetric hash join
- [ ] Yannakakis algorithm
- [ ] other: 

Bit Flip:
- [ ] IEJoin
- [ ] shuffled hash join
- [ ] piecewise merge join
- [ ] Free Join
- [ ] delim join
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 52 |
| merge | done | 13 |
| obvious | done | 20 |
| recall | done | 23 |
| dupes | done | 0 |
| links | done | 17 |
| precision | failed | 30 |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Massively parallel sort-merge join (Descriptive title of the MPSM paper (Albutiu, Kemper, Neumann), not a name. The method is named MPSM, so this is a generic description.).

## Pipeline report

Generated 2026-11-29 15:41 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/join-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (IEJoin; Grace hash join, symmetric hash join): the owner vets them
- scripts/bank/obvious-draft/join-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 9, pass B kept 33 of 632 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | 50/53 real probe answers playable (94%); 0 Inbox-only, 3 added to the Inbox; misses: Partition-wise join, Parallel hash join, Colocate join (design/recall/join-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 4/53 answers have a verified link (8%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 53 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 10 | 10 |
| Race condition | 12 | 12 |
| Heisenbug | 17 | 17 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## join-algorithm
_Name a join algorithm_

Works on my machine:
- [ ] piecewise merge join
- [ ] broadcast nested loop join
- [ ] block nested-loop join
- [ ] Grace hash join
- [ ] symmetric hash join
- [ ] Yannakakis algorithm
- [ ] other: 

Bit Flip:
- [ ] IEJoin
- [ ] shuffled hash join
- [ ] piecewise merge join
- [ ] Free Join
- [ ] delim join
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 52 |
| merge | done | 13 |
| obvious | done | 20 |
| recall | done | 23 |
| dupes | done | 0 |
| links | done | 17 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:50 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Partition-wise join.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:30 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 1/2; flagged (stayed in the Inbox): Parallel hash join (Generic description of running a hash join in parallel (a known parallel DBMS technique) rather than a distinct named algorithm; no source line. Not a separate named kind beyond the hash family. Tier 'race' is also too deep for something this generic.))

- Accepted into their suggested tiers as (auto), no source names them (1): Colocated join.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:36 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 6/10, second sample 3/3; flagged (stayed in the Inbox): Staircase join (Staircase join (Grust et al.) is an XPath axis evaluation operator for XML trees, not a relational join. Out of scope.); Forward scan join ('Forward scan' is the plane-sweep technique for interval/spatial joins (Brinkhoff, Piatov et al.), not a standard named join. Not sure it exists as a name; likely a descriptive fragment.); Concise hash table join (Concise hash tables (Barber et al., IBM BLU) are a data structure, a building block. It is not a named join algorithm.); TwigStack (TwigStack (Bruno et al.) is a holistic twig join for XML pattern matching, not a relational join. Out of scope for relational joins.))

- Accepted into their suggested tiers as (auto), no source names them (9): Flow-Join, SplitJoin, Stack-Tree join, Cyclo-Join, Early hash join, Handshake join, Hash teams, Overlap interval partition join, Rank join.
- Folded into an existing answer as an alias (1): Simple nested-loop join -> nested-loop join.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:07 UTC (Sonnet; its 12 unsure to Opus, which answered 10; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): AdaptJoin (No source and I can't confirm a named algorithm; unsure it exists as a join algorithm.); Lookup join (Generic binding of an index/external lookup; the Spark evidence is class names (ExternalLookupJoinExec), which are plan nodes. It is essentially an index nested-loop join alias.))

- Accepted into their suggested tiers as (auto), no source names them (46): Parallel hash join, TwigStack, Concise hash table join, Forward scan join, Staircase join, AllPairs, BiGJoin, Cached Leapfrog Triejoin, CellJoin, Disjoint Interval Partitioning (DIP) join, Ed-Join, Endpoint-Based Interval Join (EBI), Hash trie join, Jive join, Lazy Endpoint-Based Interval Join, MESHJOIN, MPJoin, MPMGJN, Minesweeper, PANDA, PPJoin, PPJoin+, PRPD, PartEnum, Partial merge join, Pass-Join, PathStack, Quickjoin, R-tree join, Rate-based progressive join, Scalable Sweeping-Based Spatial Join, ScaleJoin, Seeded tree join, Slot index spatial join, Stack-Tree-Anc, TOUCH, Tetris, Timeline join, TreeTracker join, Trie-Join, diag-join, exclusion merge join, hybrid join, Invisible join, Plane-sweep join, Size Separation Spatial Join.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 5.
- Left for you in the Inbox: 5 (4 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/join-algorithm.md: 2.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

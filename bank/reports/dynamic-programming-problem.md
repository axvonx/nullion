# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: algorithm, problem.

## dynamic-programming-problem

26 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| knapsack problem | 0 | 2155 | 1044 | 0.80 | npe | counts | off-by-one | — |
| partition problem ⚠ counts said npe | 0 | 770 | 507 | 0.80 | race | judge (override) | race | — |
| edit distance | 0 | 206 | 483 | 0.77 | npe | counts | off-by-one | — |
| subset sum | 0 | 265 | 275 | 0.75 | npe | counts | leak | — |
| Viterbi algorithm | 0 | 305 | 140 | 0.72 | womm | pin | npe | — |
| longest common subsequence | 0 | 182 | 148 | 0.69 | npe | counts | off-by-one | — |
| Bellman–Ford | 0 | 39 | 79 | 0.54 | leak | counts | leak | — |
| Smith–Waterman | 0 | 59 | 19 | 0.48 | womm | pin | race | — |
| longest increasing subsequence ⚠ counts said leak | 0 | 24 | 42 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Floyd–Warshall | 0 | 24 | 35 | 0.46 | leak | counts | npe | — |
| integer partition ⚠ counts said leak | 0 | 25 | 28 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Needleman–Wunsch | 0 | 22 | 23 | 0.42 | womm | pin | npe | — |
| unbounded knapsack | 0 | 27 | 17 | 0.42 | leak | counts | race | — |
| longest common substring | 0 | 18 | 23 | 0.41 | leak | counts | leak | — |
| shortest common supersequence | 0 | 26 | 8 | 0.37 | leak | counts | race | — |
| optimal binary search tree | 0 | 12 | 16 | 0.36 | leak | counts | leak | — |
| matrix chain multiplication | 0 | 7 | 9 | 0.29 | race | judge | race | — |
| coin change | 0 | 3 | 3 | 0.19 | off-by-one | judge | off-by-one | — |
| word break | 0 | 0 | 8 | 0.14 | leak | judge | leak | — |
| regex matching | 0 | 0 | 8 | 0.14 | race | judge | race | — |
| egg dropping problem | 0 | 1 | 1 | 0.09 | npe | judge | npe | — |
| wildcard matching | 0 | 0 | 3 | 0.09 | race | judge | race | — |
| longest palindromic subsequence | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| rod cutting | 0 | 0 | 1 | 0.04 | off-by-one | judge | off-by-one | — |
| palindrome partitioning ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| longest repeating subsequence | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): partition problem (counts said npe, now race), longest increasing subsequence (counts said leak, now heisenbug), integer partition (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## dynamic-programming-problem
_Name a dynamic programming problem_

Works on my machine:
- [ ] Smith–Waterman
- [ ] Viterbi algorithm
- [ ] Needleman–Wunsch
- [ ] egg dropping problem
- [ ] other: 

Bit Flip:
- [ ] longest repeating subsequence
- [ ] shortest common supersequence
- [ ] integer partition
- [ ] palindrome partitioning
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 540 |
| harvest | done | 9 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 13 |
| obvious | done | 50 |
| recall | failed | 210 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## dynamic-programming-problem
_Name a dynamic programming problem_

Works on my machine:
- [ ] Smith–Waterman
- [ ] Viterbi algorithm
- [ ] Needleman–Wunsch
- [ ] egg dropping problem
- [ ] other: 

Bit Flip:
- [ ] longest repeating subsequence
- [ ] shortest common supersequence
- [ ] integer partition
- [ ] palindrome partitioning
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 540 |
| harvest | done | 9 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 13 |
| obvious | done | 50 |
| recall | done | 17 |
| dupes | done | 0 |
| links | failed | 9 |
| precision | pending |  |
| report | pending |  |

## dynamic-programming-problem
_Name a dynamic programming problem_

Works on my machine:
- [ ] Smith–Waterman
- [ ] Viterbi algorithm
- [ ] Needleman–Wunsch
- [ ] egg dropping problem
- [ ] other: 

Bit Flip:
- [ ] longest repeating subsequence
- [ ] shortest common supersequence
- [ ] integer partition
- [ ] palindrome partitioning
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 540 |
| harvest | done | 9 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 13 |
| obvious | done | 50 |
| recall | done | 17 |
| dupes | done | 0 |
| links | failed | 564 |
| precision | pending |  |
| report | pending |  |

## dynamic-programming-problem
_Name a dynamic programming problem_

Works on my machine:
- [ ] Smith–Waterman
- [ ] Viterbi algorithm
- [ ] Needleman–Wunsch
- [ ] egg dropping problem
- [ ] other: 

Bit Flip:
- [ ] longest repeating subsequence
- [ ] shortest common supersequence
- [ ] integer partition
- [ ] palindrome partitioning
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 540 |
| harvest | done | 9 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 13 |
| obvious | done | 50 |
| recall | done | 17 |
| dupes | done | 0 |
| links | failed | 556 |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: Hirschberg's algorithm (It is a linear-space technique (divide and conquer over a DP) for an existing answer, LCS or alignment. The scope's Out rule excludes techniques; this is not a separate problem kind.), regex matching (Generic name for a broad task, not a named DP problem kind. Its standard solution is automata (NFA simulation), not DP. The alias 'regex match' is only a phrasing of it.).

## Pipeline report

Generated 2026-11-28 19:39 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dynamic-programming-problem.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (longest repeating subsequence; Smith–Waterman, Viterbi algorithm, Needleman–Wunsch): the owner vets them
- scripts/bank/obvious-draft/dynamic-programming-problem.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 24, pass B kept 25 of 369 harvested lines |
| obvious coverage | PASS | 27/27 obvious answers accepted |
| head recall | PASS | 56/58 real probe answers playable (97%); 0 Inbox-only, 2 added to the Inbox; misses: Weighted edit distance, Multiple sequence alignment (design/recall/dynamic-programming-problem-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 36/60 answers have a verified link (60%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 8 | 8 |
| Race condition | 14 | 14 |
| Heisenbug | 22 | 22 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dynamic-programming-problem
_Name a dynamic programming problem_

Works on my machine:
- [ ] Smith–Waterman
- [ ] Viterbi algorithm
- [ ] Needleman–Wunsch
- [ ] egg dropping problem
- [ ] other: 

Bit Flip:
- [ ] longest repeating subsequence
- [ ] shortest common supersequence
- [ ] integer partition
- [ ] palindrome partitioning
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 540 |
| harvest | done | 9 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 13 |
| obvious | done | 50 |
| recall | done | 17 |
| dupes | done | 0 |
| links | done | 75 |
| precision | done | 33 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Weighted edit distance -> edit distance.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Seam carving (Seam carving is a named image-resizing technique (Avidan and Shamir). Its DP minimum-energy seam search is a subroutine, not the named problem itself, so it is closer to an application than a DP problem. If counted, a niche heisenbug tier is plausible.))

- Accepted into their suggested tiers as (auto), no source names them (1): Longest palindromic substring.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): Multiple sequence alignment, Shortest path in a DAG, Seam carving, Count Number of Ways to Cover a Distance, Friends Pairing Problem, Gold Mine Problem, Longest Alternating Subsequence, Maximum Size Square Sub-matrix with All 1s, Maximum Sum Rectangle in a 2D Matrix, Minimum Cost Path, Minimum Insertions to Form a Palindrome, Minimum Number of Jumps to Reach End, RNA secondary structure prediction.
- Folded into an existing answer as an alias (2): 0/1 Knapsack Problem -> knapsack problem, SPFA -> Bellman–Ford.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 3.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:17 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Ruzzo–Tompa algorithm.
- Folded into an existing answer as an alias (2): Bellman -> Bellman–Ford, Cut -> rod cutting.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 6.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 4.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:27 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Binomial coefficient, Fibonacci sequence.
- Folded into an existing answer as an alias (2): Approximate string matching -> edit distance, Multiple subset sum -> subset sum.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:23 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Dreyfus–Wagner algorithm, Earley parser, House robber problem, Hunt–Szymanski algorithm, Inside–outside algorithm, Longest path problem in a DAG, Wagner–Whitin algorithm, Waterman–Eggert algorithm, Zuker algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:03 UTC (Sonnet; its 28 unsure to Opus, which answered 28; precision check 9/10; flagged (stayed in the Inbox): Best time to buy and sell stock (A LeetCode problem family with several variants; the simple version is greedy or a single pass. It is a contest instance, not a named kind with a standard DP solution.))

- Accepted into their suggested tiers as (auto), no source names them (71): Fibonacci numbers, Aho–Johnson algorithm, BURS instruction selection, DPccp, DPhyp, DPsize, DPsub, Eisner's algorithm, Felsenstein's pruning algorithm, Hunt–McIlroy algorithm, Jenks natural breaks optimization, Karp's minimum mean cycle algorithm, Kleene's algorithm, Lawler–Moore algorithm, McCaskill algorithm, Selinger algorithm, Burst balloons, Cherry pickup, Cutting stock problem, Decode ways, Discrete Fréchet distance, Distinct subsequences, Dungeon game, Equipment replacement problem, Interleaving string, Join order optimization, Linear–quadratic regulator, Longest path in a DAG, Maximal rectangle, Maximum independent set on a tree, Minimum vertex cover on a tree, One-dimensional k-means, Semi-global matching, Stagecoach problem, Stone game, Unique paths, Value iteration, Arrange Balls with adjacent of different types, Climbing Stairs, Count derangements, Unique Binary Search Trees, Count Valid Parentheses, Count of Arithmetic Subsequences, Jump Game, Largest Divisible Subset, Largest 1-Bordered Square, Longest Common Increasing Subsequence, Longest Subsequence with Adjacent Difference of 1, Longest Repeating and Non-Overlapping Substring, Max A's using Special Keyboard, Maximum Sum Rectangle, Minimum Path Sum in a Triangle, Min cost to sort strings using Reversals, Minimum Number of Perfect Squares, Minimum Insertions to Make a Palindrome, Optimal Strategy for a Game, Painting Fence Problem, Palindromic Substrings, Pascal's Triangle, Permutations with K Inversions, Stock Buy and Sell, Sum over Subsets, Painter's Partition Problem, Tile Stacking Problem, Tribonacci Numbers, Water Overflow, Set Partition Counting, Polygon Triangulation Counting, Weighted Climbing Stairs, Wildcard Pattern Matching, Catalan Numbers.
- Folded into an existing answer as an alias (2): Minimum-weight triangulation of a polygon -> optimal polygon triangulation, Bellman–Ford shortest path -> Bellman–Ford.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 9.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): Selinger join ordering -> Selinger algorithm, Planning a company party -> Maximum independent set on a tree, Climbing Stairs with 3 Moves -> Climbing Stairs, Nth Row of Pascal's Triangle -> Pascal's Triangle, Unique Paths II -> Unique paths.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dynamic-programming-problem.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

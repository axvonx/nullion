# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: pattern, substring, string.

## string-matching-algorithm

14 candidates; 2 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Aho-Corasick | 0 | 18 | 26 | 0.80 | npe | counts | npe | — |
| Boyer-Moore | 0 | 44 | 16 | 0.80 | npe | counts | off-by-one | — |
| FM-index ⚠ counts said npe | 0 | 17 | 47 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Knuth-Morris-Pratt | 0 | 8 | 13 | 0.68 | npe | counts | off-by-one | — |
| Boyer-Moore-Horspool | 0 | 8 | 6 | 0.58 | womm | pin | npe | — |
| Rabin-Karp | 0 | 5 | 4 | 0.48 | off-by-one | judge | off-by-one | — |
| Ukkonen | 0 | 2 | 8 | 0.46 | heisenbug | judge | heisenbug | — |
| Bitap | 0 | 2 | 1 | 0.25 | womm | pin | leak | — |
| Levenshtein automaton | 0 | 0 | 3 | 0.20 | race | judge | race | — |
| Zhu-Takaoka | 0 | 1 | 1 | 0.19 | bitflip | pin | heisenbug | — |
| Two-way string-matching | 0 | 3 | 0 | 0.19 | womm | pin | heisenbug | — |
| Apostolico-Giancarlo | 0 | 2 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Commentz-Walter | 0 | 2 | 0 | 0.15 | race | judge | race | — |
| Raita ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): FM-index (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## string-matching-algorithm
_Name a string matching algorithm_

Works on my machine:
- [ ] Aho-Corasick
- [ ] Bitap
- [ ] Boyer-Moore-Horspool
- [ ] Two-way string-matching
- [ ] other: 

Bit Flip:
- [ ] Apostolico-Giancarlo
- [ ] Zhu-Takaoka
- [ ] FM-index
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 14 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 12 |
| obvious | done | 8 |
| recall | failed | 182 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:37 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/string-matching-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Zhu-Takaoka; Bitap, Boyer-Moore-Horspool, Two-way string-matching): the owner vets them
- scripts/bank/obvious-draft/string-matching-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 14 of 654 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Cole-Gottlieb-Lewenstein (design/recall/string-matching-algorithm-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'Galil-Seiferas algorithm' duplicates 'Galil-Seiferas' |
| link coverage | WARN | 21/59 answers have a verified link (36%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 3 | 3 |
| Race condition | 17 | 17 |
| Heisenbug | 29 | 29 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## string-matching-algorithm
_Name a string matching algorithm_

Works on my machine:
- [ ] Aho-Corasick
- [ ] Bitap
- [ ] Boyer-Moore-Horspool
- [ ] Two-way string-matching
- [ ] other: 

Bit Flip:
- [ ] Apostolico-Giancarlo
- [ ] Zhu-Takaoka
- [ ] FM-index
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 14 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 12 |
| obvious | done | 8 |
| recall | done | 10 |
| dupes | done | 0 |
| links | done | 22 |
| precision | done | 28 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 0/2; flagged (stayed in the Inbox): Simon algorithm (No source line names it. The Wikipedia evidence is Simon's problem, a quantum period-finding problem and namesake, not a pattern-search method. The listed alias Simon's algorithm is the same name, and the method is out of scope.); Smith algorithm (No source line names it. The only evidence is the Wikipedia article Smith–Waterman, a local sequence-alignment method that is out of scope. I know of no string-matching method by this name, so I cannot confirm it exists.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:27 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Cole-Gottlieb-Lewenstein (No source; Cole-Gottlieb-Lewenstein is a paper on dictionary matching with k differences, not a clearly named algorithm. Unsure it exists as a named method.))

- Accepted into their suggested tiers as (auto), no source names them (19): Apostolico–Crochemore algorithm, Backward Nondeterministic DAWG Matching algorithm, Backward Oracle Matching algorithm, Berry–Ravindran algorithm, Colussi algorithm, Forward DAWG Matching algorithm, Galil–Giancarlo algorithm, KMP Skip Search, Maximal Shift algorithm, Not So Naive algorithm, Optimal Mismatch algorithm, Reverse Colussi algorithm, Reverse Factor algorithm, Skip Search algorithm, String Matching on Ordered Alphabets, Tuned Boyer-Moore algorithm, Turbo-BM algorithm, Turbo Reverse Factor algorithm, Zhu-Takaoka algorithm.
- Folded into an existing answer as an alias (3): Morris–Pratt algorithm -> Knuth-Morris-Pratt, Quick Search algorithm -> Quick Search, Shift-Or algorithm -> Shift-Or.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 5.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Simon algorithm (Simon's algorithm is a quantum algorithm (Simon's problem), not a string matching method. The Wikipedia article is a namesake. No source line lists it, and it isn't in the scope spec.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Simon algorithm (Simon's algorithm is a quantum algorithm (Simon's problem) for finding a hidden XOR period of a function. It is not a string matching method, and no source line lists it for this category.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:34 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 1/2; flagged (stayed in the Inbox): Cole-Gottlieb-Lewenstein (Cole-Gottlieb-Lewenstein is a 2004 paper on dictionary matching and indexing with errors (k-mismatch/edit distance), a data structure/technique, not a commonly named string matching algorithm. No source line; memory only, and unsure it is a named algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (1): Fischer–Paterson.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:02 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 4/6; flagged (stayed in the Inbox): Ukkonen's cutoff (Ukkonen's cutoff is an optimization of the edit-distance DP, not a pattern-search algorithm in itself; it is a distance method modification, out of scope.); Karp-Miller-Rosenberg (KMR is a substring-naming/labeling method for repetitions and string structure, not a pattern-search algorithm by itself; unsure it counts as named string matching.))

- Accepted into their suggested tiers as (auto), no source names them (4): Baeza-Yates-Perleberg, Sellers algorithm, Teddy, r-index.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:48 UTC (Sonnet; its 15 unsure to Opus, which answered 15; precision check 9/10; flagged (stayed in the Inbox): Karp-Miller-Rosenberg (KMR is a substring-naming/labeling technique (1972) used for repeats and indexing, not a pattern search algorithm itself; only memory evidence.))

- Accepted into their suggested tiers as (auto), no source names them (30): ABNDM, Abrahamson's algorithm, Alphabet-Friendly FM-index, Baeza-Yates-Navarro, Bidirectional FM-index, Breslauer-Galil, Chang-Marr, Clifford-Clifford, DFC, EPSM, Extended Backward Oracle Matching, FDR, Fast Average Optimal Shift-Or, Fast Search, Forward SBNDM, Generic SIMD, LZ-index, MultiBDM, Porat-Porat, RLFM-index, SSABS, SSEF, Setwise Boyer-Moore-Horspool, TVSBS, Tarhio-Ukkonen, Two-Way Nondeterministic DAWG Matching, Ukkonen cut-off, Vishkin's algorithm, Vishkin's dueling algorithm, Weak Factor Recognition.
- Folded into an existing answer as an alias (1): Backward search -> FM-index.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Exact Packed String Matching -> EPSM, Ukkonen's cut-off algorithm -> Ukkonen cut-off.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/string-matching-algorithm.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

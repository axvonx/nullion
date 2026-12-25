# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## sorting-algorithm

13 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Quantum sort | 0 | 4 | 3 | 0.80 | heisenbug | judge | heisenbug | — |
| Spreadsort | 0 | 1 | 2 | 0.80 | heisenbug | judge | heisenbug | — |
| Sorting network ⚠ counts said npe | 0 | 270 | 82 | 0.80 | race | judge (override) | race | — |
| Proportion extend sort | 0 | 1 | 1 | 0.65 | heisenbug | judge | heisenbug | — |
| Funnelsort | 0 | 0 | 2 | 0.40 | heisenbug | judge | heisenbug | — |
| Polyphase merge sort | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Splaysort | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Adaptive heap sort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| American flag sort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cascade merge sort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flashsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interpolation sort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X + Y sorting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Sorting network (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: batcher odd–even mergesort, bead sort, bitonic sort, block sort, bogosort, bubble sort, bucket sort, burstsort, cocktail shaker sort, comb sort, counting sort, cubesort, cycle sort, exchange sort, gnome sort, heapsort, hybridsort, insertion sort, introsort, kirkpatrick–reisch sort, library sort, merge sort, merge-insertion sort, multi-key quicksort, odd–even sort, oscillating merge sort, pairwise sorting network, pancake sorting, patience sorting, pdqsort, pigeonhole sort, powersort, proxmap sort, quicksort, radix sort, samplesort, selection sort, shell sort, sleep sort, slowsort, smoothsort, spaghetti sort, stalin sort, stooge sort, strand sort, swapsort, timsort, tournament sort, tree sort

## Pipeline report

Generated 2026-11-30 06:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage search failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/source-names.py sorting-algorithm` exited 1: st):
  File "/Users/axvon/nullion/scripts/bank/source-names.py", line 560, in <module>
    sys.exit(main())
             ~~~~^^
  File "/Users/axvon/nullion/scripts/bank/so**

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 13, pass B kept 12 of 343 harvested lines |
| link coverage | PASS | 58/62 answers have an article (15 found now) (94%); score.py looks up the rest itself |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 2 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 0 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 3 | 0 |
| Memory leak | 7 | 4 |
| Race condition | 12 | 9 |
| Heisenbug | 32 | 28 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## sorting-algorithm
_Name a sorting algorithm_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | pending |  |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 4 |
| aliases | done | 11 |
| recall | pending |  |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## Re-source report

2026-11-30 06:31 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 49 -> 62 (13 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 56): 41 -> 43 playable. Still missed (no source names them; add by hand if they belong): wikisort, grailsort, weak-heap sort, cartesian tree sort, driftsort, ipnsort, quadsort, fluxsort, crumsort, postman sort, ska sort, AKS sorting network, shearsort.
- Precision on added answers: 10/10 members; tier questionable: Sorting network.
- Sources added to the plan: Category:Comparison sorts, Category:Sorting algorithms, refs/wikipedia-lists/Sorting_algorithm.links.txt; scope Main sources written: Sorting algorithm, Sorting algorithms, Comparison sorts.
- Cost: 8 calls, 32,820 tokens in, 26,478 out; 140 s wall (scope 23s, memory 44s, pipeline 27s, names 31s, precision 15s).

### Added, by tier

- **Memory leak** (4): Sorting network, Splaysort, Polyphase merge sort, Interpolation sort
- **Race condition** (6): Proportion extend sort, Cascade merge sort, American flag sort, Flashsort, Spreadsort, Adaptive heap sort
- **Heisenbug** (3): Funnelsort, Quantum sort, X + Y sorting

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (3): Weak-heap sort, Fluxsort, Crumsort.
- Folded into an existing answer as an alias (4): In-place merge sort -> merge sort, LSD radix sort -> radix sort, MSD radix sort -> radix sort, Binary insertion sort -> insertion sort.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 2.
- Left for you in the Inbox: 1.

### 2026-12-01 03:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Cartesian tree sort.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:15 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): natural merge sort -> merge sort, postman sort -> bucket sort, bozosort -> bogosort.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:16 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): J sort.
- Folded into an existing answer as an alias (2): Histogram sort -> bucket sort, Bottom-up merge sort -> merge sort.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:34 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:58 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): AKS sorting network, Columnsort, Driftsort, Grailsort, Ipnsort, IPS4o, Shearsort.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:47 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): AA-sort, AlphaSort, LearnedSort, ShiversSort, address calculation sort, blitsort, block_indirect_sort, bucket oblivious sort, drop-merge sort, flat_stable_sort, Glidesort, Holy grailsort, melsort, Parallel sorting by regular sampling, Peeksort, Quadsort, Radix exchange sort, rotatesort, signature sort, Ska sort, spinsort, sqrtsort, Super Scalar String Sample Sort, Tree selection sort, VergeSort, vqsort, Zig-zag sort, α-merge sort, α-stack sort.
- Folded into an existing answer as an alias (2): TeraSort -> samplesort, Multiway powersort -> Powersort.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (17): 2-way merge sort -> merge sort, BlockQuicksort -> quicksort, CRadix sort -> radix sort, Cole's parallel merge sort -> merge sort, LCP merge sort -> merge sort, Onesweep -> radix sort, balanced k-way merge sort -> merge sort, balanced merge sort -> merge sort, dual-pivot quicksort -> quicksort, External merge sort -> merge sort, forward radix sort -> radix sort, Hyperquicksort -> quicksort, K-way merge sort -> merge sort, list insertion sort -> insertion sort, poplar sort -> smoothsort, Randomized Shellsort -> shell sort, rotate merge sort -> merge sort.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 17.
- Left for you in the Inbox: 18 (1 unsure, 17 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): adaptive ShiversSort -> ShiversSort.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sorting-algorithm.md: 0.
- Left for you in the Inbox: 17 (0 unsure, 17 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

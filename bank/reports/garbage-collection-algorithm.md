# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: garbage collection, garbage collector.

## garbage-collection-algorithm

42 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| reference counting | 4 | 26 | 5 | 0.80 | npe | counts | off-by-one | — |
| mark-sweep | 0 | 13 | 5 | 0.78 | npe | counts | off-by-one | — |
| generational garbage collection | 0 | 21 | 3 | 0.71 | npe | counts | npe | — |
| ZGC | 0 | 3 | 5 | 0.60 | womm | pin | — | — |
| accurate garbage collection | 0 | 9 | 1 | 0.49 | leak | judge | leak | — |
| conservative garbage collection | 0 | 8 | 1 | 0.47 | npe | judge | npe | — |
| G1 | 0 | 2 | 2 | 0.40 | npe | judge | npe | — |
| incremental garbage collection | 0 | 15 | 0 | 0.40 | leak | counts | npe | — |
| Immix | 0 | 1 | 2 | 0.35 | heisenbug | judge | heisenbug | — |
| Shenandoah | 0 | 2 | 1 | 0.31 | leak | judge | leak | — |
| mark-compact | 0 | 2 | 1 | 0.31 | npe | judge | npe | — |
| copying collector | 0 | 0 | 3 | 0.31 | off-by-one | judge | off-by-one | — |
| Concurrent Mark Sweep | 0 | 1 | 1 | 0.25 | leak | judge | leak | — |
| Metronome | 0 | 4 | 0 | 0.23 | heisenbug | judge | heisenbug | — |
| Train algorithm | 0 | 2 | 0 | 0.16 | bitflip | pin | — | — |
| Sapphire | 0 | 2 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| Parallel GC | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| Epsilon GC | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| Cheney's algorithm | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| Compressor | 0 | 0 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| C4 | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| deferred reference counting | 0 | 0 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| LXR | 0 | 0 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Beltway | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Ulterior reference counting | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Serial GC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tri-color marking ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| semispace collector ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Baker's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lisp2 algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Morris algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boehm GC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Deutsch-Schorr-Waite algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| weighted reference counting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bacon-Rajan cycle collection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Appel collector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orinoco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Generational ZGC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| snapshot-at-the-beginning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brooks forwarding pointer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mostly Parallel GC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RC Immix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Re-source report

2026-11-30 06:04 UTC, scripts/bank/resource.py (pipeline v1, 0572938+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 44 -> 44 (0 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 58): 31 -> 31 playable. Still missed (no source names them; add by hand if they belong): Lisp 2 mark-compact, Morris sliding compaction, Dijkstra on-the-fly collector, Hughes timestamp collector, GHC garbage collector, Cheney on the MTA, Baker's real-time copying, Bartlett mostly-copying, Lua incremental collector, Go's concurrent tri-color collector, Concurrent Copying collector, Stopless, Sliding views, Generational mark-sweep, Generation scavenging, V8 Scavenger, RGenGC, Erlang per-process GC, Lieberman-Hewitt, Appel simple generational, Region-based collection, Sticky Immix, CPython refcount with cycle collector, Automatic Reference Counting, Collins's reference counting, Recycler, Reference listing.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none. Note: kept plan source openjdk/jdk/src/hotspot/share/gc lists 7 entries now (below the floor of 8 for a new source).
- Cost: 1 calls, 4,968 tokens in, 19,997 out; 117 s wall (scope 26s, memory 77s, sources 13s, pipeline 1s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:24 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Appel-Ellis-Li real-time concurrent collection, Baker's real-time copying collection, Bartlett's mostly-copying collection, Goldberg's tagless garbage collection, One-bit reference counting.
- Folded into an existing answer as an alias (1): Treadmill garbage collection -> Baker's algorithm.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Boehm–Demers–Weiser garbage collector, Concurrent Mark Sweep (CMS) collector, Garbage-First (G1) collector, Mark-compact algorithm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:12 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Tracing garbage collection, Automatic Reference Counting.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:28 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 9/10; flagged (stayed in the Inbox): .NET garbage collector (A runtime's own collector as a product, not a named algorithm; it is a generational mark-compact design, so it is covered by those kinds.))

- Accepted into their suggested tiers as (auto), no source names them (24): Balanced GC, CPython reference counting with cycle collector, Collins's reference counting, Dijkstra on-the-fly collector, Doligez-Leroy-Gonthier, Fenichel-Yochelson, Gencon, Go's concurrent tri-color collector, Jonkers compaction, ParNew, Recycler, Steele's collector, Sticky Immix, Biased reference counting, coalesced reference counting, generational reference counting, lazy mark-scan cycle collection, Lazy sweeping, mark-copy, Mostly parallel collection, Mostly-copying collection, Older-first, Sticky mark bits, Two-finger compaction.
- Folded into an existing answer as an alias (1): McCarthy's mark-sweep -> mark-sweep.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:07 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Generation scavenging.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:43 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): ART Concurrent Copying, Age-oriented collection, Brooks's collector, CPython cycle collector, Dijkstra's on-the-fly collector, GHC nonmoving collector, Generational Immix, Haddon-Waite, Hughes's algorithm, Indirect reference counting, Jonkers's compaction, Ladin-Liskov collector, Lazy reference counting, Lease-based garbage collection, Lermen-Maurer, Lua incremental collector, MC², Minsky's copying collector, Mostly parallel garbage collection, Pauseless, Perceus, RGenGC, Reference listing, RincGC, Riptide, SGen, Scavenger, Schism, Staccato, Stopless, Balanced, optavgpause, optthruput.
- Folded into an existing answer as an alias (2): Deutsch-Bobrow -> deferred reference counting, iCMS -> Concurrent Mark Sweep.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:20 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Morris's sliding compaction.
- Folded into an existing answer as an alias (1): Java RMI distributed garbage collection -> Lease-based garbage collection.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/garbage-collection-algorithm.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

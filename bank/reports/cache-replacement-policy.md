# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cache.

## cache-replacement-policy

30 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| LRU | 17 | 144 | 207 | 1.00 | off-by-one | counts | off-by-one | — |
| CLOCK | 18 | 19 | 112 | 1.00 | off-by-one | counts | npe | — |
| FIFO | 9 | 20 | 53 | 0.99 | off-by-one | counts | off-by-one | — |
| ARC | 3 | 19 | 29 | 0.85 | womm | pin | npe | — |
| LFU | 0 | 11 | 40 | 0.70 | npe | counts | off-by-one | — |
| CAR ⚠ counts said npe | 0 | 16 | 23 | 0.70 | race | judge (override) | race | — |
| MQ ⚠ counts said npe | 11 | 3 | 8 | 0.61 | race | judge (override) | race | — |
| MRU | 1 | 11 | 5 | 0.57 | npe | counts | off-by-one | — |
| Random replacement | 0 | 12 | 8 | 0.56 | npe | counts | off-by-one | — |
| SIEVE | 0 | 6 | 11 | 0.51 | leak | counts | race | — |
| TinyLFU | 0 | 4 | 4 | 0.38 | leak | judge | leak | — |
| GDSF | 0 | 3 | 5 | 0.36 | heisenbug | judge | heisenbug | — |
| LIRS | 0 | 2 | 2 | 0.26 | womm | pin | race | — |
| LeCaR | 0 | 1 | 3 | 0.23 | bitflip | pin | heisenbug | — |
| GreedyDual | 0 | 2 | 1 | 0.22 | heisenbug | judge | heisenbug | — |
| LRFU | 0 | 1 | 2 | 0.20 | race | judge | race | — |
| LHD | 0 | 1 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| 2Q | 0 | 0 | 6 | 0.20 | npe | judge | npe | — |
| SLRU | 0 | 3 | 0 | 0.19 | npe | judge | npe | — |
| MGLRU | 2 | 0 | 1 | 0.16 | race | judge | race | — |
| Hyperbolic caching | 0 | 2 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| SRRIP | 0 | 0 | 3 | 0.14 | leak | judge | leak | — |
| W-TinyLFU | 0 | 0 | 2 | 0.11 | womm | pin | leak | — |
| NRU | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| CLOCK-Pro | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| LRU-K | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| DRRIP | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Tree-PLRU ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GreedyDual-Size ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRRIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): CAR (counts said npe, now race), MQ (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cache-replacement-policy
_Name a cache replacement policy_

Works on my machine:
- [ ] ARC
- [ ] LIRS
- [ ] W-TinyLFU
- [ ] other: 

Bit Flip:
- [ ] LeCaR
- [ ] Hyperbolic caching
- [ ] GreedyDual-Size
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 40 |
| harvest | done | 10 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 9 |
| obvious | done | 14 |
| recall | failed | 89 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:23 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cache-replacement-policy.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (LeCaR; ARC, LIRS, W-TinyLFU): the owner vets them
- scripts/bank/obvious-draft/cache-replacement-policy.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 2, pass B kept 30 of 117 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/cache-replacement-policy-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 28/60 answers have a verified link (47%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 6 | 6 |
| Race condition | 10 | 10 |
| Heisenbug | 30 | 30 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cache-replacement-policy
_Name a cache replacement policy_

Works on my machine:
- [ ] ARC
- [ ] LIRS
- [ ] W-TinyLFU
- [ ] other: 

Bit Flip:
- [ ] LeCaR
- [ ] Hyperbolic caching
- [ ] GreedyDual-Size
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 40 |
| harvest | done | 10 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 9 |
| obvious | done | 14 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 25 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:40 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): LIFO (No source line names LIFO as a cache policy; the only evidence is a Wikipedia disambiguation page, which covers a namesake (the stack discipline), not a cache eviction rule. LIFO is a generic stack ordering, not a named eviction policy in the cache literature. Its tier would also be far too deep for such a common CS term (off-by-one at most).))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:27 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Clock2Q+, FIFO-Merge, GLCache, QD-LP, S4-FIFO.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): 3LCache, LFU with dynamic aging.
- Folded into an existing answer as an alias (1): Hyperbolic -> Hyperbolic caching.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:57 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Working Set.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:12 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 5/6; flagged (stayed in the Inbox): Aging (Generic technique (used in LFU with aging, NFU aging), not a named replacement policy; no source.))

- Accepted into their suggested tiers as (auto), no source names them (5): EVA, LNC-R-W3, Leeway, Round-robin, WSClock.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:33 UTC (Sonnet; its 14 unsure to Opus, which answered 14; precision check 9/10; flagged (stayed in the Inbox): TOVA (TOVA (Token Omission Via Attention) is a KV-cache eviction method for LLM attention, not a classic cache replacement policy in this scope; the Wikipedia hit is an unrelated namesake and no source line backs it, so unsure it belongs.))

- Accepted into their suggested tiers as (auto), no source names them (43): Aging, NFU, AD-LRU, BPLRU, CART, CCF-LRU, CFDC, CFLRU, CLIMB, DBMIN, DULO, EAF, Enhanced second chance, FAB, FRD, Flush When Full, H2O, HALP, LB-CLOCK, LFO, LRU-Threshold, LRU-WSR, LRV, LUV, Log2-SIZE, Lowest Latency First, Marking algorithm, PBM, Parrot, Pitkow/Recker, RLR, Randomized marking, Raven, S4LRU, SARC, SEQ, Scissorhands, SnapKV, UBM, ULC, VMIN, WOW, q-LRU.
- Folded into an existing answer as an alias (3): In-cache LFU -> LFU, Perfect LFU -> LFU, Bélády's optimal algorithm -> Belady's MIN.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cache-replacement-policy.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CRDT, replicated, conflict-free.

## conflict-free-replicated-data-type

22 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CmRDT | 0 | 7 | 5 | 0.80 | race | judge | race | — |
| CvRDT ⚠ counts said npe | 0 | 11 | 14 | 0.80 | race | judge (override) | race | — |
| JSON CRDT | 0 | 6 | 2 | 0.65 | race | judge | race | — |
| G-Counter | 0 | 1 | 3 | 0.45 | off-by-one | judge | off-by-one | — |
| OR-Set | 0 | 0 | 5 | 0.40 | off-by-one | judge | off-by-one | — |
| G-Set | 0 | 1 | 2 | 0.39 | npe | judge | npe | — |
| WOOT | 0 | 0 | 4 | 0.36 | race | judge | race | — |
| Bounded counter | 0 | 0 | 3 | 0.31 | heisenbug | judge | heisenbug | — |
| Logoot | 0 | 1 | 1 | 0.30 | womm | pin | leak | — |
| 2P-Set | 0 | 0 | 2 | 0.25 | npe | judge | npe | — |
| LWW-Register | 0 | 0 | 1 | 0.15 | off-by-one | judge | off-by-one | — |
| MV-Register | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| RGA | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| LSEQ | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| Treedoc | 0 | 0 | 1 | 0.15 | womm | pin | leak | — |
| Causal Tree | 0 | 0 | 1 | 0.15 | womm | pin | leak | — |
| Peritext | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Riak DT map | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| PN-Counter ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LWW-Element-Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| YATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kleppmann's replicated tree | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): CvRDT (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## conflict-free-replicated-data-type
_Name a conflict-free replicated data type_

Works on my machine:
- [ ] Treedoc
- [ ] Logoot
- [ ] Causal Tree
- [ ] other: 

Bit Flip:
- [ ] Kleppmann's replicated tree
- [ ] Bounded counter
- [ ] Riak DT map
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 15 |
| obvious | done | 22 |
| recall | failed | 137 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 02:57 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/conflict-free-replicated-data-type.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Kleppmann's replicated tree; Treedoc, Logoot, Causal Tree): the owner vets them
- scripts/bank/obvious-draft/conflict-free-replicated-data-type.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 0, pass B kept 22 of 400 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 28/29 real probe answers playable (97%); 0 Inbox-only, 1 added to the Inbox; misses: Continuous Sequence (design/recall/conflict-free-replicated-data-type-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 13/32 answers have a verified link (41%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | WARN | 32 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 2 | 2 |
| Race condition | 10 | 10 |
| Heisenbug | 5 | 5 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## conflict-free-replicated-data-type
_Name a conflict-free replicated data type_

Works on my machine:
- [ ] Treedoc
- [ ] Logoot
- [ ] Causal Tree
- [ ] other: 

Bit Flip:
- [ ] Kleppmann's replicated tree
- [ ] Bounded counter
- [ ] Riak DT map
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 15 |
| obvious | done | 22 |
| recall | done | 16 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Max-register.
- Folded into an existing answer as an alias (8): CmRDT G-Set -> G-Set, CmRDT OR-Set -> OR-Set, CmRDT RGA -> RGA, CmRDT 2P-Set -> 2P-Set, CvRDT G-Set -> G-Set, CvRDT OR-Set -> OR-Set, CvRDT RGA -> RGA, CvRDT 2P-Set -> 2P-Set.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:16 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): LWW -> LWW-Register.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 61.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:26 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 2/3; flagged (stayed in the Inbox): Continuous Sequence (No source; I don't recognize 'Continuous Sequence' as a published CRDT name (could be confused with Logoot/LSEQ-style continuous-space identifiers). Not sure it exists.))

- Accepted into their suggested tiers as (auto), no source names them (2): Op-based counter, Replayable Event Graph.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:17 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): Add-Remove Partial Order, Add-only monotonic DAG, C-Set, Causal length set, Disable-wins flag, Enable-wins flag, OR-Map, Optimized OR-Set, RGASplit, Replicated Fixed-Size Array, Resettable counter, Riak flag, U-Set, WOOTH, WOOTO.
- Folded into an existing answer as an alias (1): Add-wins set -> OR-Set.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:01 UTC (Sonnet; its 14 unsure to Opus, which answered 13; precision check 9/10; flagged (stayed in the Inbox): G-Graph (No source; the grow-only graph is a generic description (2P2P-Graph is the named design), so I can't confirm G-Graph exists as a named CRDT.))

- Accepted into their suggested tiers as (auto), no source names them (22): Add-wins map, Causal CRDT, Causal counter, Computational CRDT, Eg-walker, FugueMax, G-Flag, G-Map, Handoff counter, LWW-Map, Lexicographic counter, Merkle-CRDT, OD-Flag, OE-Flag, ORMultiMap, PNCounterMap, Pure op-based CRDT, Recursive resets map, Remove-wins map, Riak EMCNTR, Sync9, Flag.
- Folded into an existing answer as an alias (1): Replicated Growable Array tree -> RGA.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): Replicated tree with move -> Kleppmann's replicated tree.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 4.
- Left for you in the Inbox: 6 (5 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:43 UTC (Sonnet; its 11 unsure to Opus, which answered 5; precision check 5/6; flagged (stayed in the Inbox): HyperLogLog CRDT (HyperLogLog is a cardinality sketch that happens to merge by max; not a distinctly named CRDT design, and the entry is a descriptive pairing, with no source evidence.))

- Accepted into their suggested tiers as (auto), no source names them (5): Pure operation-based CRDT, AWLWWMap, EMCounter, IVar, RGATreeSplit.
- Folded into an existing answer as an alias (2): AWORSet -> OR-Set, RWORSet -> OR-Set.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 3.
- Left for you in the Inbox: 10 (9 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Grow-only map -> G-Map.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/conflict-free-replicated-data-type.md: 2.
- Left for you in the Inbox: 7 (6 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

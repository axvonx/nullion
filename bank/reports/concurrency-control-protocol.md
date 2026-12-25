# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: transaction, concurrency control.

## concurrency-control-protocol

15 candidates; 2 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| optimistic concurrency control | 0 | 107 | 31 | 0.80 | npe | counts | off-by-one | — |
| snapshot isolation | 0 | 23 | 39 | 0.80 | npe | counts | off-by-one | — |
| multiversion concurrency control | 1 | 37 | 9 | 0.68 | npe | counts | off-by-one | — |
| two-phase locking | 0 | 15 | 13 | 0.67 | npe | counts | off-by-one | — |
| timestamp ordering | 0 | 17 | 5 | 0.58 | npe | counts | off-by-one | — |
| Silo | 0 | 1 | 26 | 0.49 | womm | pin | npe | — |
| commitment ordering | 2 | 4 | 5 | 0.42 | bitflip | pin | heisenbug | — |
| TicToc | 0 | 2 | 3 | 0.31 | heisenbug | judge | heisenbug | — |
| serializable snapshot isolation | 0 | 1 | 4 | 0.28 | npe | judge | npe | — |
| Calvin | 0 | 1 | 1 | 0.17 | womm | pin | leak | — |
| predicate locking | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| Thomas write rule | 0 | 0 | 1 | 0.08 | womm | pin | npe | — |
| ERMIA | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| multiple granularity locking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| locks with ordered sharing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## concurrency-control-protocol
_Name a concurrency control protocol_

Works on my machine:
- [ ] Thomas write rule
- [ ] Silo
- [ ] Calvin
- [ ] timestamp ordering
- [ ] snapshot isolation
- [ ] other: 

Bit Flip:
- [ ] commitment ordering
- [ ] locks with ordered sharing
- [ ] TicToc
- [ ] multiple granularity locking
- [ ] predicate locking
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 69 |
| harvest | done | 4 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 18 |
| obvious | done | 27 |
| recall | failed | 148 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 02:59 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/concurrency-control-protocol.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (commitment ordering; Thomas write rule, Silo, Calvin): the owner vets them
- scripts/bank/obvious-draft/concurrency-control-protocol.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 9 of 339 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Kung-Robinson optimistic concurrency control (design/recall/concurrency-control-protocol-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 25/61 answers have a verified link (41%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 5 | 5 |
| Race condition | 13 | 13 |
| Heisenbug | 29 | 29 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## concurrency-control-protocol
_Name a concurrency control protocol_

Works on my machine:
- [ ] Thomas write rule
- [ ] Silo
- [ ] Calvin
- [ ] timestamp ordering
- [ ] snapshot isolation
- [ ] other: 

Bit Flip:
- [ ] commitment ordering
- [ ] locks with ordered sharing
- [ ] TicToc
- [ ] multiple granularity locking
- [ ] predicate locking
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 69 |
| harvest | done | 4 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 18 |
| obvious | done | 27 |
| recall | done | 15 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Kung–Robinson optimistic concurrency control.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:17 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:26 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Index locking.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:17 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/10; flagged (stayed in the Inbox): ARIES/IM (ARIES/IM is a B-tree index management and recovery method (Mohan); it includes index concurrency control but is primarily a recovery algorithm, so it is out of scope. Memory only.))

- Accepted into their suggested tiers as (auto), no source names them (10): Altruistic locking, Cautious waiting, HyPer MVCC, LSA, MaaT, No-wait, Orthogonal key-value locking, Precision locking, Serialization graph testing, Wait-depth limited.
- Folded into an existing answer as an alias (1): Tree protocol -> Silberschatz-Kedem tree locking.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:01 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): FaRM (FaRM is a system, and its OCC protocol is a variant of generic OCC; the system name is not itself a named protocol, so treat as an alias.); OPT-SACRIFICE (Real-time database optimistic protocol (Haritsa et al.) is named OPT-SACRIFICE in the literature, but unsure it is a distinct protocol; unverified and dubious.); Lanin–Shasha (Lanin–Shasha is a B-link tree deletion/ restructuring algorithm, a variant of the Lehman–Yao family; it is a real named index concurrency design, but evidence is weak and it's primarily a deletion scheme, so not clearly a protocol.))

- Accepted into their suggested tiers as (auto), no source names them (32): ARIES/IM, 2PL-HP, Backward-oriented optimistic concurrency control, Bamboo, Caracal, Clock-SI, Detock, DrTM, Forward-oriented optimistic concurrency control, Granola, IC3, InvalSTM, JVSTM, Janus, MDCC, Multiversion optimistic concurrency control, OLFIT, OPT-WAIT, PWV, Percolator, Plor, Precisely Serializable Snapshot Isolation, Primary copy locking, Rococo, RSTM, Read/write priority ceiling protocol, SLOG, Speculative concurrency control, TAPIR, Very Lightweight Locking, WAIT-50, Escrow locking.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/concurrency-control-protocol.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

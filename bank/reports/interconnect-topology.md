# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## interconnect-topology

2 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Switched mesh | 0 | 14 | 0 | 0.40 | leak | counts | race | — |
| qtree | 0 | 2 | 1 | 0.40 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: arbitrated loop, bus, butterfly, cambridge ring, clos, concentrated mesh, crossbar, cube-connected cycles, dragonfly, fat tree, fibonacci cube, flattened butterfly, grid, hypercube, hypertree, k-ary n-cube, mesh, point-to-multipoint, point-to-point, ring, shuffle-exchange network, star, switched fabric, token ring, torus, tree

## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 1 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 1 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 1 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 14 |
| precision | failed | 31 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 1 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 14 |
| precision | done | 25 |
| report | running |  |

## Pipeline report

Generated 2026-11-29 16:07 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 18/59 real probe answers playable (31%); 41 Inbox-only, 0 added to the Inbox; misses: torus, full mesh, complete graph, unidirectional ring, bidirectional ring, chordal ring, Intel ring-stop interconnect, coaxial Ethernet bus, folded torus, Omega network, banyan network, Be**

Needs a human look:
- scripts/bank/plans/interconnect-topology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1, pass B kept 1 of 125 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | FAIL | 18/59 real probe answers playable (31%); 41 Inbox-only, 0 added to the Inbox; misses: torus, full mesh, complete graph, unidirectional ring, bidirectional ring, chordal ring, Intel ring-stop interconnect, coaxial Ethernet bus, folded torus, Omega network, banyan network, Benes network ... (design/recall/interconnect-topology-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 28 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 0 | 0 |
| Race condition | 1 | 1 |
| Heisenbug | 9 | 9 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 42.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 1 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

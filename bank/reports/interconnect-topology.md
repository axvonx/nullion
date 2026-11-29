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

## Precision sample

17/20 sampled answers are members (85%); 13/20 also have an acceptable tier. Not members: switched fabric (Generic term for a switch-based interconnect, a description rather than a named wiring pattern. It appears in Category:Network topology, but the Out rule on generic descriptions applies.), point-to-multipoint (Source line 'Point-to-multipoint communication' exists, but it names a generic one-to-many communication pattern, not a named topology. Leak tier is plausible for telecom people.), grid (Source line 'Grid network' exists, but grid is a synonym of mesh, which is already kept, so it is a duplicate. Off-by-one tier is plausible.).

## Pipeline report

Generated 2026-11-29 15:51 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 85% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py interconnect-topology` exited 1: interconnect-topology: below 90%; fix the source plan or the filter before approving**

Needs a human look:
- scripts/bank/plans/interconnect-topology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1, pass B kept 1 of 125 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/interconnect-topology-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 25/70 answers have a verified link (36%); prompt link yes |
| precision | FAIL | precision 85% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py interconnect-topology` exited 1: interconnect-topology: below 90%; fix the source plan or the filter before approving |
| answer count | PASS | 70 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 13 | 13 |
| Race condition | 17 | 17 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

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
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 14 |
| precision | failed | 31 |
| report | pending |  |

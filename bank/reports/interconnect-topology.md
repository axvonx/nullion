# Scoring report

No scoring report was written for interconnect-topology.

## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] ring
- [ ] tree
- [ ] star
- [ ] bus
- [ ] other: 

Bit Flip:
- [ ] bus
- [ ] tree
- [ ] ring
- [ ] star
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 15 |
| filter | done | 14 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-11-29 07:44 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: interconnect-topology: only 4 candidates survived the filter and escalation (a fresh draft needs 10): the plan's sources are too thin; fix the plan, then rerun with --from harvest**

Needs a human look:
- scripts/bank/plans/interconnect-topology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4, pass B kept 4 of 60 harvested lines |
| answer count | WARN | 0 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | WARN | 0 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 0 | 0 |
| Memory leak | 0 | 0 |
| Race condition | 0 | 0 |
| Heisenbug | 0 | 0 |
| Bit Flip | 0 | 0 |

Inbox (never accepted in play): 7.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## interconnect-topology
_Name an interconnect topology_

Works on my machine:
- [ ] ring
- [ ] star
- [ ] bus
- [ ] other: 

Bit Flip:
- [ ] tree
- [ ] bus
- [ ] star
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 17 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

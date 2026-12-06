# Scoring report

No scoring report was written for hardware-flaw.

## hardware-flaw
_Name a hardware defect or design flaw_

Works on my machine:
- [ ] Pentium F00F bug
- [ ] Cyrix coma bug
- [ ] Rowhammer
- [ ] Row hammer
- [ ] other: 

Bit Flip:
- [ ] CMD640 bug
- [ ] Cyrix coma bug
- [ ] Pentium F00F bug
- [ ] CMD640
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 10 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| aliases | pending |  |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## hardware-flaw
_Name a hardware defect or design flaw_

Works on my machine:
- [ ] Pentium F00F bug
- [ ] Row hammer
- [ ] Cyrix coma bug
- [ ] other: 

Bit Flip:
- [ ] CMD640
- [ ] Cyrix coma bug
- [ ] Pentium F00F bug
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 10 |
| filter | done | 9 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| aliases | pending |  |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## hardware-flaw
_Name a hardware defect or design flaw_

Works on my machine:
- [ ] Pentium F00F bug
- [ ] Row hammer
- [ ] Cyrix coma bug
- [ ] other: 

Bit Flip:
- [ ] CMD640
- [ ] Cyrix coma bug
- [ ] Pentium F00F bug
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 10 |
| filter | done | 9 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| aliases | pending |  |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:32 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: hardware-flaw: only 6 candidates survived the filter and escalation (a fresh draft needs 10): the plan's sources are too thin; fix the plan, then rerun with --from harvest**

Needs a human look:
- scripts/bank/plans/hardware-flaw.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 6, pass B kept 6 of 310 harvested lines |
| answer count | WARN | 0 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | WARN | 0 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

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

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## hardware-flaw
_Name a hardware defect or design flaw_

Works on my machine:
- [ ] Pentium F00F bug
- [ ] Rowhammer
- [ ] Pentium FDIV bug
- [ ] Red Ring of Death
- [ ] other: 

Bit Flip:
- [ ] CMD640 bug
- [ ] Cyrix coma bug
- [ ] Red Ring of Death
- [ ] Pentium F00F bug
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 11 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | failed | 0 |
| aliases | pending |  |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

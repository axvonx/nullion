# Scoring report

No scoring report was written for refactoring.

## Pipeline report

Generated 2026-11-29 07:47 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: refactoring: only 6 candidates survived the filter and escalation (a fresh draft needs 10): the plan's sources are too thin; fix the plan, then rerun with --from harvest**

Needs a human look:
- scripts/bank/plans/refactoring.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4, pass B kept 6 of 135 harvested lines |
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
## refactoring
_Name a refactoring_

Works on my machine:
- [ ] Inline Function
- [ ] Extract Variable
- [ ] Inline Variable
- [ ] Extract Method
- [ ] other: 

Bit Flip:
- [ ] Inline Function
- [ ] Extract Method
- [ ] Extract Variable
- [ ] Invert If
- [ ] Replace Nested Conditional with Guard Clauses
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 1 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

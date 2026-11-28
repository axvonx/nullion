# Scoring report

No scoring report was written for web-attack.

## Pipeline report

Generated 2026-11-28 17:23 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: web-attack: only 9 candidates survived the filter and escalation (a fresh draft needs 10): the plan's sources are too thin; fix the plan, then rerun with --from harvest**

Needs a human look:
- scripts/bank/plans/web-attack.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 9, pass B kept 7 of 70 harvested lines |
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
## web-attack
_Name a web attack_

Works on my machine:
- [ ] DOM clobbering
- [ ] Null byte injection
- [ ] Frame injection
- [ ] local file inclusion
- [ ] LDAP injection
- [ ] path traversal
- [ ] other: 

Bit Flip:
- [ ] DOM clobbering
- [ ] Frame injection
- [ ] Null byte injection
- [ ] command injection
- [ ] LDAP injection
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 645 |
| harvest | done | 7 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

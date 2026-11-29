# Scoring report

No scoring report was written for mcmc-sampling-algorithm.

## mcmc-sampling-algorithm
_Name an MCMC sampling algorithm_

Works on my machine:
- [ ] Demon algorithm
- [ ] Preconditioned Crank–Nicolson algorithm
- [ ] Metropolis-adjusted Langevin algorithm
- [ ] other: 

Bit Flip:
- [ ] Demon algorithm
- [ ] Preconditioned Crank–Nicolson algorithm
- [ ] Metropolis-adjusted Langevin algorithm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 0 |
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

## Pipeline report

Generated 2026-11-29 07:53 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: mcmc-sampling-algorithm: only 9 candidates survived the filter and escalation (a fresh draft needs 10): the plan's sources are too thin; fix the plan, then rerun with --from harvest**

Needs a human look:
- scripts/bank/plans/mcmc-sampling-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 10, pass B kept 9 of 203 harvested lines |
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
## mcmc-sampling-algorithm
_Name an MCMC sampling algorithm_

Works on my machine:
- [ ] replica exchange
- [ ] slice sampling
- [ ] Metropolis-adjusted Langevin algorithm
- [ ] Preconditioned Crank–Nicolson algorithm
- [ ] Demon algorithm
- [ ] other: 

Bit Flip:
- [ ] Demon algorithm
- [ ] expander walk sampling
- [ ] Preconditioned Crank–Nicolson algorithm
- [ ] replica exchange
- [ ] random-walk Metropolis
- [ ] slice sampling
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 40 |
| harvest | done | 1 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

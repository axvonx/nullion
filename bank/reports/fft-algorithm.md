# Scoring report

No scoring report was written for fft-algorithm.

## fft-algorithm
_Name an FFT algorithm_

Works on my machine:
- [ ] Winograd Fourier transform algorithm
- [ ] Rader's algorithm
- [ ] split-radix FFT
- [ ] Winograd FFT
- [ ] other: 

Bit Flip:
- [ ] radix-4 FFT
- [ ] radix-2 FFT
- [ ] Winograd Fourier transform algorithm
- [ ] Winograd FFT
- [ ] Rader's algorithm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 12 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-11-29 07:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: fft-algorithm: only 7 candidates survived the filter and escalation (a fresh draft needs 10): the plan's sources are too thin; fix the plan, then rerun with --from harvest**

Needs a human look:
- scripts/bank/plans/fft-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 7, pass B kept 0 of 141 harvested lines |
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
## fft-algorithm
_Name an FFT algorithm_

Works on my machine:
- [ ] Winograd
- [ ] Rader
- [ ] Bluestein
- [ ] other: 

Bit Flip:
- [ ] Goertzel
- [ ] Stockham
- [ ] split-radix
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 13 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | failed | 0 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: scheduling, scheduler, queue.

## scheduling-algorithm

20 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Delay scheduling ⚠ counts said npe | 0 | 65 | 22 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Max-min fairness ⚠ counts said npe | 0 | 30 | 24 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Drift plus penalty ⚠ counts said npe | 0 | 5 | 50 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| Leaky bucket | 0 | 9 | 4 | 0.61 | leak | judge | leak | — |
| WF2Q+ | 4 | 8 | 0 | 0.55 | heisenbug | judge | heisenbug | — |
| Fixed-priority pre-emptive scheduling | 0 | 8 | 1 | 0.47 | leak | judge | leak | — |
| Cyclic executive | 0 | 9 | 0 | 0.40 | leak | judge | leak | — |
| Least connection scheduling | 0 | 2 | 1 | 0.28 | race | judge | race | — |
| SCHED_IDLE | 4 | 0 | 1 | 0.25 | race | judge | race | — |
| SCHED_NORMAL | 6 | 0 | 0 | 0.20 | leak | judge | leak | — |
| mqprio | 12 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| DRM scheduler | 13 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| Coffman–Graham algorithm | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| O(n) scheduler | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| multiq | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| FINO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Top-nodes algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rotating Staircase Deadline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| skbprio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Expected delay scheduling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Drift plus penalty (counts said npe, now heisenbug), Delay scheduling (counts said npe, now heisenbug), Max-min fairness (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: adaptive partition scheduler, altq, anticipatory scheduler, anticipatory scheduling, backfilling, bfq, bfs, borrowed virtual time, c-look, c-scan, cake, choke, cilk, class-based queueing, codel, completely fair queueing, completely fair scheduler, core scheduling, credit scheduler, credit-based fair queuing, credit-based shaper, deadline scheduler, deadline-monotonic scheduling, deficit round robin, deficit weighted round robin, dominant resource fairness, dualpi2, earliest deadline first, earliest txtime first, eevdf, elevator algorithm, energy aware scheduling, enhanced transmission selection, fair queuing, first come first served, foreground-background, fq-codel, fq-pie, fscan, gang scheduling, generalized foreground-background, generalized processor sharing, generalized red, global edf, gmp scheduler, heavy-hitter filter, heterogeneous earliest finish time, hierarchical fair-service curve, hierarchical token bucket, highest response ratio next, interleaved polling with adaptive cycle time, kyber, least attained service, least slack time scheduling, longest job first, look, lottery scheduling, multifit algorithm, multilevel feedback queue, multilevel queue, muqss, n-step-scan, noop scheduler, o(1) scheduler, pfair scheduling, pie, pinwheel scheduling, priority queueing, priority scheduling, proportional share scheduling, proportional-fair scheduling, quick fair queueing, random early detection, rate-monotonic scheduling, round robin, sched_deadline, sched_fifo, scx_bpfland, scx_cake, scx_central, scx_chaos, scx_cosmos, scx_cpu0, scx_flatcg, scx_lavd, scx_layered, scx_mitosis, scx_p2dq, scx_pair, scx_pandemonium, scx_qmap, scx_rusty, scx_sdt, scx_simple, scx_userland, self-clocked fair queueing, shortest job first, shortest remaining time first, shortest seek first, stack resource policy, stochastic fair blue, stochastic fair queueing, stride scheduling, taprio, tetris, token bucket, ule, virtual clock, weighted fair queueing, weighted round robin, windows nt processor scheduling, work stealing, yds algorithm


## Precision sample

20/20 sampled answers are members (100%); 13/20 also have an acceptable tier. Not members: none.

## scheduling-algorithm
_Name a scheduling algorithm_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 12 |
| filter | done | 97 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 0 |
| precision | done | 19 |
| report | running |  |

## Pipeline report

Generated 2026-11-29 16:38 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 47/60 real probe answers playable (78%); 13 Inbox-only, 0 added to the Inbox; misses: Backfilling, GMP scheduler, MuQSS, Borrowed Virtual Time, Anticipatory scheduler, Pfair scheduling, Tetris, Cilk, Virtual Clock, Least Attained Service, Global EDF, Self-Clocked Fair Queue**

Needs a human look:
- scripts/bank/plans/scheduling-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 16 of 1220 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | FAIL | 47/60 real probe answers playable (78%); 13 Inbox-only, 0 added to the Inbox; misses: Backfilling, GMP scheduler, MuQSS, Borrowed Virtual Time, Anticipatory scheduler, Pfair scheduling, Tetris, Cilk, Virtual Clock, Least Attained Service, Global EDF, Self-Clocked Fair Queueing ... (design/recall/scheduling-algorithm-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 100 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 0 | 0 |
| Race condition | 6 | 6 |
| Heisenbug | 68 | 68 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## scheduling-algorithm
_Name a scheduling algorithm_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 12 |
| filter | done | 97 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

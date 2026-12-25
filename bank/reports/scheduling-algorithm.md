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

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:51 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (27): Coffman–Graham algorithm, Fixed-priority pre-emptive scheduling, Cyclic executive, O(n) scheduler, SCHED_NORMAL, Delay scheduling, Rotating Staircase Deadline, mqprio, multiq, skbprio, Max-min fairness, SCHED_IDLE, Least connection scheduling, Expected delay scheduling, Backfilling, Tetris, Cilk, Borrowed virtual time, MuQSS, Anticipatory scheduler, Pfair scheduling, Virtual Clock, Least Attained Service, Self-Clocked Fair Queueing, Credit Scheduler, GMP scheduler, Global EDF.
- Folded into an existing answer as an alias (1): WF2Q+ -> Weighted fair queueing.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:15 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): FINO, SCHED_RR, BEAM scheduler.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): Borg (Borg is Google's cluster manager, a product/system, not an algorithm. The source line is the paper title 'Large-scale cluster management at Google with Borg', and the scope lists bin-packing as in Borg as the algorithm, not Borg itself.))

- Accepted into their suggested tiers as (auto), no source names them (5): Drift plus penalty, DRM scheduler, Tokio scheduler, Fixed-priority preemptive, Two-level scheduling.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 3.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:44 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Aging (Aging is a technique (raising priority of waiting tasks to prevent starvation) used within priority schedulers, not a standalone named scheduling algorithm or policy. Though it appears in Wikipedia's Processor scheduling algorithms category, it is a mechanism rather than a scheduler that picks the next task. Race tier would also be too deep for such a commonly taught concept.))

- Accepted into their suggested tiers as (auto), no source names them (1): 4BSD scheduler.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 4.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Leaky bucket, Aging, Generic Cell Rate Algorithm, Hilbert curve scheduling, Low-latency queuing, Processor sharing, Time-driven priority.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 2.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:02 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 3/5; flagged (stayed in the Inbox): Best-fit bin packing (Generic bin-packing heuristic, not itself a scheduler; no source line names it. Cluster bin-packing is covered as a concept, but this is an OR/packing algorithm, not a named scheduling policy.); Bin-packing scheduling (Generic descriptive phrase, not a named algorithm or scheduler; no source evidence. The scope lists bin-packing (as in Borg) only as a sub-kind descriptor.))

- Accepted into their suggested tiers as (auto), no source names them (3): Top-nodes algorithm, z/OS Workload Manager, Transposition-driven scheduling.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 7.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:52 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 9/10; flagged (stayed in the Inbox): CapacityScheduler (Hadoop YARN CapacityScheduler is a named scheduler implementation in a real system, but it is a product/plugin name; its algorithm (capacity-based queue sharing) counts, name is borderline. Kept as a named scheduler implementation in a real runtime.))

- Accepted into their suggested tiers as (auto), no source names them (11): Affinity scheduling, Credit2, ForkJoinPool, Guaranteed scheduling, Quincy, SCHED_BATCH, Sparrow, Surplus Fair Scheduling, Windows NT thread scheduler, Work sharing, scx_rustland.
- Folded into an existing answer as an alias (1): Maximum urgency first -> Least slack time scheduling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:20 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): CapacityScheduler.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:41 UTC (Sonnet; its 22 unsure to Opus, which answered 21; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (94): ARINC 653 scheduler, BMQ, BORE, Blind Equal Throughput, CacULE, Cello, Clutch scheduler, Continuous batching, Deferrable server, EASY backfilling, EDF-VD, FIOPS, FIOS, Factoring, FastServe, Firmament, FlashFQ, Gandiva, Gavel, Guided self-scheduling, Hadoop Fair Scheduler, Hyper-V classic scheduler, LLREF, Maple, Max-weight scheduling, Null scheduler, Omega, PARDA, PD2, PDS, Parallel iterative matching, Pollux, Project C, ROW, RTDS, RUN, SCAN-EDF, SEDF, SIO, SP-PIFO, Sarathi-Serve, Shortest positioning time first, Solaris fair share scheduler, Solaris fixed-priority class, Solaris time-sharing class, Staircase Deadline scheduler, Staircase scheduler, TT scheduler, Themis, Tiresias, Total bandwidth server, Trapezoid self-scheduling, Virtual Token Counter, Xen null scheduler, YFQ, Zen I/O scheduler, Clustered EDF, Conservative backfilling, Core-stateless fair queueing, dmClock, Frame-based fair queueing, Group Ratio Round Robin, Help-first scheduling, iSLIP, Interactive class, mClock, pFabric, Parallel depth-first scheduling, Partitioned EDF, Relaxed co-scheduling, scx_nest, Sporadic server, Start-time fair queueing, Work-first, BF, CC-EDF, DP-WRAP, EDCL, EDF-US, EDHS, EDZL, EKG, EPDF, ER-PD2, FP, G-FL, LRE-TL, LSTR, MLLF, NVNLF, P-EDF, Partitioned Rate Monotonic, PriD, U-EDF.
- Folded into an existing answer as an alias (3): EDF2 -> Earliest deadline first, EDF_mono -> Earliest deadline first, Static_EDF -> Earliest deadline first.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 0.
- Left for you in the Inbox: 13 (12 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (8): Fixed_PEDF -> Partitioned EDF, G_FL_ZL -> G-FL, LB_P_EDF -> Partitioned EDF, LLREF2 -> LLREF, P_EDF2 -> Partitioned EDF, P-EDF-WF -> Partitioned EDF, WC-RUN -> RUN, WC-U-EDF -> U-EDF.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/scheduling-algorithm.md: 2.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:54 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/scheduling-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 16 of 1220 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 30/33 common and mid probe answers playable (91%); all depths 53/58 (91%); 0 Inbox-only, 5 added to the Inbox; misses: 4BSD scheduler, SCHED_RR, Tokio scheduler, BEAM scheduler, Best-fit bin packing (design/recall/scheduling-algorithm-probe.md) |
| link coverage | PASS | 91/127 answers have an article (0 found now) (72%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 127 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 5 | 5 |
| Race condition | 9 | 9 |
| Heisenbug | 86 | 86 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 5 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/scheduling-algorithm.md).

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
| aliases | done | 21 |
| recall | done | 165 |
| links | done | 0 |
| precision | done | 19 |
| search | done | 0 |
| report | running |  |

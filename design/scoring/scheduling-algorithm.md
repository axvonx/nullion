# Scoring: scheduling-algorithm (Name a scheduling algorithm)

246 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 27 (11%) | 27 | 0 |
| leak | 5 (2%) | 5 | 0 |
| race | 10 (4%) | 10 | 0 |
| heisenbug | 201 (82%) | 201 | 0 |

Same tier as today: 246/246 (100%).

## Off-by-one (3)

First come first served 5.2 [0c 0q 1f 0s 68p], Round robin 4.9 [3779c 390q 1f 0s 4p], Priority scheduling 4.6 [0c 0q 0f 0s 5p]

## Null pointer exception (27)

Shortest job first 4.4 [335c 0q 0f 0s 4p], Shortest remaining time first 3.6 [208c 0q 0f 0s 0p], SCHED_RR 3.5 [0c 0q 0f 0s 4p], Priority queueing 3.5 [0c 0q 1f 0s 0p], Longest job first 3.4 [340c 0q 0f 0s 0p], Shortest seek first 3.3 [0c 0q 0f 0s 1p], Multilevel feedback queue 3.2 [437c 0q 0f 0s 0p], Earliest deadline first 3.2 [640c 0q 0f 0s 0p], Elevator algorithm 3.2 [0c 0q 0f 0s 0p], Completely Fair Scheduler 3.0 [1366c 0q 0f 0s 2p], Multilevel queue 3.0 [63c 0q 0f 0s 0p], Weighted round robin 2.9 [410c 0q 0f 0s 0p], O(1) scheduler 2.8 [269c 0q 0f 0s 1p], SCHED_FIFO 2.7 [0c 0q 0f 0s 6p], C-SCAN 2.6 [0c 0q 0f 0s 0p], Aging 2.5 [113c 0q 0f 0s 0p], Processor sharing 2.5 [0c 0q 0f 0s 3p], Least connection scheduling 2.4 [0c 0q 0f 0s 0p], Deadline scheduler 2.4 [0c 0q 0f 0s 5p], Work stealing 2.3 [715c 35q 0f 0s 0p], Highest response ratio next 2.3 [99c 0q 0f 0s 0p], LOOK 2.3 [0c 0q 3f 0s 0p], SEDF 2.2 [0c 0q 0f 0s 0p], C-LOOK 2.2 [0c 0q 0f 0s 0p], Backfilling 2.1 [0c 0q 0f 0s 0p], Rate-monotonic scheduling 2.1 [666c 0q 0f 0s 2p], Fixed-priority preemptive 2.0 [0c 0q 0f 0s 0p]

## Memory leak (5)

ForkJoinPool 0.9 [0c 249q 0f 0s 3p], Cilk 0.4 [410c 72q 2f 0s 5p], scx_qmap 0.4 [0c 191q 0f 0s 0p], Factoring 0.3 [0c 59q 0f 0s 0p], FIOS 0.0* [0c 41q 0f 0s 0p]

## Race condition (10)

Token bucket 1.5 [3677c 0q 1f 85s 0p], Leaky bucket 1.4 [1805c 0q 0f 0s 0p], CoDel 1.0 [490c 0q 0f 0s 27p], SCHED_DEADLINE 0.8 [0c 16q 0f 0s 1p], scx_rusty 0.8 [0c 0q 1f 2267s 0p], Continuous batching 0.7 [0c 0q 0f 0s 47p], scx_lavd 0.6 [0c 0q 1f 2267s 15p], scx_bpfland 0.5 [0c 0q 1f 2267s 4p], scx_layered 0.5 [0c 0q 1f 2267s 0p], scx_rustland 0.5 [0c 0q 1f 2267s 0p]

## Heisenbug (201)

Proportional share scheduling 2.0 [164c 0q 1f 0s 1p], Foreground-background 2.0 [31c 0q 0f 0s 0p], Least Attained Service 2.0 [0c 0q 0f 0s 0p], Fixed-priority pre-emptive scheduling 1.9 [116c 0q 0f 0s 1p], Least slack time scheduling 1.9 [0c 0q 0f 0s 0p], Lottery scheduling 1.9 [107c 0q 0f 0s 1p], Weighted fair queueing 1.9 [465c 0q 0f 0s 1p], Proportional-fair scheduling 1.9 [0c 0q 0f 0s 0p], Completely fair queueing 1.9 [137c 0q 0f 0s 0p], mClock 1.8 [0c 0q 0f 0s 1p], RTDS 1.8 [0c 0q 0f 0s 0p], PIE 1.8 [0c 0q 0f 0s 0p], Fair queuing 1.7 [231c 0q 0f 0s 8p], Deadline-monotonic scheduling 1.7 [81c 0q 0f 0s 0p], Hadoop Fair Scheduler 1.7 [0c 0q 0f 0s 0p], Virtual Clock 1.7 [0c 0q 0f 0s 0p], Energy aware scheduling 1.7 [0c 0q 0f 0s 4p], Two-level scheduling 1.6 [14c 0q 0f 0s 0p], Time-driven priority 1.6 [0c 0q 0f 0s 0p], Max-min fairness 1.6 [422c 0q 0f 0s 0p], Deficit round robin 1.6 [339c 0q 0f 0s 0p], Credit Scheduler 1.6 [0c 0q 0f 0s 0p], CAKE 1.6 [0c 0q 0f 0s 2p], SCHED_NORMAL 1.6 [0c 0q 0f 0s 1p], Core scheduling 1.6 [0c 0q 0f 0s 16p], CapacityScheduler 1.6 [0c 0q 0f 0s 0p], Low-latency queuing 1.5 [0c 0q 0f 0s 0p], Max-weight scheduling 1.5 [0c 0q 0f 0s 0p], N-Step-SCAN 1.5 [0c 0q 0f 0s 0p], Affinity scheduling 1.5 [0c 0q 0f 0s 2p], YFQ 1.5 [0c 0q 0f 0s 0p], Global EDF 1.5 [0c 0q 0f 0s 1p], SCAN-EDF 1.5 [0c 0q 0f 0s 0p], Cyclic executive 1.4 [0c 0q 0f 0s 0p], FSCAN 1.4 [15c 0q 4f 0s 0p], SCHED_IDLE 1.3 [0c 0q 0f 0s 1p], Guaranteed scheduling 1.3 [0c 0q 0f 0s 0p], Windows NT thread scheduler 1.3 [0c 0q 0f 0s 0p], Credit-based fair queuing 1.3 [39c 0q 0f 0s 0p], Conservative backfilling 1.3 [0c 0q 0f 0s 0p], EPDF 1.3 [0c 0q 1f 0s 0p], Generalized processor sharing 1.3 [53c 0q 0f 0s 0p], Windows NT processor scheduling 1.2 [104c 0q 0f 0s 0p], Deficit Weighted Round Robin 1.2 [0c 0q 0f 0s 2p], Gang scheduling 1.2 [215c 0q 0f 0s 7p], Sporadic server 1.2 [0c 0q 0f 0s 0p], Work-first 1.2 [0c 0q 0f 0s 0p], Hierarchical token bucket 1.2 [0c 0q 0f 0s 0p], multiq 1.2 [0c 0q 0f 0s 0p], O(n) scheduler 1.2 [0c 0q 0f 0s 1p], Dominant resource fairness 1.2 [241c 0q 0f 0s 0p], Stride scheduling 1.1 [97c 0q 3f 0s 1p], YDS algorithm 1.1 [13c 0q 0f 0s 0p], Borrowed virtual time 1.1 [0c 0q 0f 0s 0p], SIO 1.1 [0c 0q 0f 0s 0p], Work sharing 1.1 [0c 0q 0f 0s 0p], Tokio scheduler 1.1 [0c 0q 0f 0s 3p], Stochastic Fair Queueing 1.1 [0c 0q 0f 0s 0p], GMP scheduler 1.1 [0c 4q 0f 0s 10p], CacULE 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

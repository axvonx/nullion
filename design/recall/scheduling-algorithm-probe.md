# Head-recall probe: scheduling-algorithm (Name a scheduling algorithm)

Head (common and mid): 91% playable. All depths: 53 of 58 real probe answers are playable (91%); 0 only in the Inbox; 5 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- cluster and batch: Best-fit bin packing
- kernel CPU: 4BSD scheduler, SCHED_RR
- multiprocessor and runtime: Tokio scheduler, BEAM scheduler

## Inbox only (rejected in play until promoted)

## Judged
- 4BSD scheduler (×1): **to the Inbox** as 4BSD scheduler (race): Classic FreeBSD/BSD kernel CPU scheduler, a named real-kernel scheduler in scope.
- SCHED_RR (×1): **to the Inbox** as SCHED_RR (npe): Documented Linux real-time scheduling policy, explicitly in scope as a policy name.
- Tokio scheduler (×1): **to the Inbox** as Tokio scheduler (leak): Work-stealing scheduler of the Tokio Rust async runtime, a named runtime scheduler.
- BEAM scheduler (×1): **to the Inbox** as BEAM scheduler (race): Run-queue scheduler inside the Erlang/OTP BEAM VM, a named language-runtime scheduler.
- Best-fit bin packing (×1): **to the Inbox** as Best-fit bin packing (race): Named bin-packing heuristic of the kind the scope lists for cluster placement, as in Borg.

## Covered
- First come first served
- Shortest job first
- Shortest remaining time first
- Round robin
- Priority scheduling
- Multilevel feedback queue
- Multilevel queue
- Highest response ratio next
- Completely Fair Scheduler
- O(1) scheduler
- Earliest eligible virtual deadline first
- BFS
- MuQSS
- ULE
- scx_rusty
- SCHED_FIFO
- SCHED_OTHER
- SCHED_IDLE
- Earliest deadline first
- Rate-monotonic scheduling
- Deadline-monotonic scheduling
- Least laxity first
- SCHED_DEADLINE
- Pfair scheduling
- Lottery scheduling
- Stride scheduling
- Borrowed virtual time
- Fair-share scheduling
- Virtual clock
- Work stealing
- Gang scheduling
- Go GMP scheduler
- Cilk scheduler
- SCAN
- C-SCAN
- LOOK
- Shortest seek time first
- Completely Fair Queueing
- Deadline I/O scheduler
- Budget Fair Queueing
- Kyber
- Noop scheduler
- Weighted fair queueing
- Deficit round robin
- Hierarchical token bucket
- FQ-CoDel
- CAKE
- PIE
- Priority queueing
- Backfilling
- Dominant resource fairness
- Coscheduling
- Max-min fairness

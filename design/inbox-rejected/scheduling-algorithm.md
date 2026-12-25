# Rejected from the scheduling-algorithm Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Flow-shop scheduling (suggested: race) — Flow-shop is operations-research job-shop scheduling, ruled out by scope.
- Open-shop scheduling (suggested: leak) — Open-shop scheduling is operations-research job-shop scheduling, out of scope.
- Windows Task Scheduler (suggested: leak) — Windows Task Scheduler is a product job runner, explicitly out of scope.

## 2026-12-07

- Borg | Large-scale cluster management at Google with Borg (suggested: race) — Borg is a cluster system/product; the listed alias is a paper title.
- Time-sharing (suggested: leak) — Time-sharing is a general concept, not a named scheduling policy.
- List scheduling (suggested: race) — List scheduling is compiler instruction scheduling, ruled out by scope.
- Server hog (suggested: heisenbug) — Server hog is a concept about resource use, not a scheduling algorithm.

## 2026-12-07

- Idle (suggested: race) — Bare 'Idle' is a disambiguation term, not a named scheduling algorithm.
- Cycle stealing (suggested: race) — Cycle stealing is a DMA/resource-sharing technique, not a scheduling algorithm.

## 2026-12-18

- Activity selection problem (suggested: race) — Optimization problem, not a named scheduling algorithm or policy
- Modified Due Date | Modified due-date scheduling heuristic (suggested: heisenbug) — Job-shop tardiness heuristic; operations research, ruled out like Johnson's rule
- Fractional job scheduling (suggested: heisenbug) — Operations-research problem class, not a named computing scheduler
- Loop scheduling (suggested: race) — Loop scheduling is compiler/parallel loop transformation or iteration distribution, not a named scheduler
- Pilot job (suggested: race) — Names a grid placeholder job and technique, not a scheduling policy
- Priority inheritance (suggested: leak) — Lock protocol against priority inversion, not a scheduling policy
- Scheduler activations (suggested: heisenbug) — Kernel-to-user threading mechanism, not a scheduling policy

## 2026-12-25

- Best-fit bin packing (suggested: race) — the precision check: Generic bin-packing heuristic, not itself a scheduler; no source line names it. Cluster bin-packing is covered as a concept, but this is an OR/packing algorithm, not a named scheduling policy.
- Bin-packing scheduling (suggested: race) — the precision check: Generic descriptive phrase, not a named algorithm or scheduler; no source evidence. The scope lists bin-packing (as in Borg) only as a sub-kind descriptor.

# Source audit: scheduling-algorithm (Name a scheduling algorithm)

Status draft, 127 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## kernel CPU · ~10 in bank · 2 verified missing

Missing: 4BSD scheduler, SCHED_RR

- ~ local `kernel/linux-src/kernel/sched`: 32 entries, 0 already in the bank, 32 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: rq offsets, cputime, core sched, stop task, deadline, cpudeadline, autogroup, topology, ext, syscalls
- ✗ local `src/freebsd/sys/kern`: no such path under ~/nullion-corpora
- ✓ github `sched-ext/scx scheds/rust`: 11 entries, 11 already in the bank, 0 new, 127% of it already in the tiers

## multiprocessor and runtime · ~4 in bank · 2 verified missing

Missing: Tokio scheduler, BEAM scheduler

- ~ github `golang/go src/runtime`: 792 entries, 0 already in the bank, 792 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: HACKING, abi test, alg, align runtime test, align test, arena, arena test, asan, asan0, asan amd64
- ~ github `tokio-rs/tokio tokio/src/runtime`: 14 entries, 0 already in the bank, 14 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: builder, config, context, driver, dump, handle, id, jspi, mod, park
- ✓ wiki `Category:Scheduling algorithms`: 101 entries, 60 already in the bank, 41 new, 55% of it already in the tiers. New: Active queue management, Activity selection problem, Aging, Critical path method, Delay gradient congestion control, Directed acyclic graph, Dynamic priority scheduling, Event chain diagram, Event chain methodology, Exponential backoff

## cluster and batch · ~4 in bank · 1 verified missing

Missing: Best-fit bin packing

- ~ github `SchedMD/slurm src/plugins/sched/backfill`: 4 entries, 0 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Makefile, backfill, backfill wrapper, oracle
- ✓ wiki `Category:Scheduling algorithms`: 101 entries, 60 already in the bank, 41 new, 55% of it already in the tiers. New: Active queue management, Activity selection problem, Aging, Critical path method, Delay gradient congestion control, Directed acyclic graph, Dynamic priority scheduling, Event chain diagram, Event chain methodology, Exponential backoff

## textbook CPU · ~8 in bank · 0 verified missing

- ✓ wiki `Category:Scheduling algorithms`: 101 entries, 60 already in the bank, 41 new, 55% of it already in the tiers. New: Active queue management, Activity selection problem, Aging, Critical path method, Delay gradient congestion control, Directed acyclic graph, Dynamic priority scheduling, Event chain diagram, Event chain methodology, Exponential backoff
- ✓ local `refs/wikipedia-lists/Scheduling_(computing).links.txt`: 337 entries, 37 already in the bank, 300 new, 11% of it already in the tiers. New: Network scheduler, Windows Task Scheduler, Scheduling, I/O scheduling, Job scheduler, Work conserving scheduler, Linux kernel, 3, API, Abraham Silberschatz

## real-time · ~6 in bank · 0 verified missing

- ~ wiki `Category:Real-time computing`: 152 entries, 5 already in the bank, 147 new, 3% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 4690 Operating System, AQuoSA, Apache Mynewt, Arthur Pollen, Asymmetric follow, Atom, Averest, BeRTOS, BlackBerry 10, BlackBerry Tablet OS
- ~ local `kernel/linux-src/kernel/sched`: 32 entries, 0 already in the bank, 32 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: rq offsets, cputime, core sched, stop task, deadline, cpudeadline, autogroup, topology, ext, syscalls

## proportional share · ~5 in bank · 0 verified missing

- ✓ wiki `Category:Scheduling algorithms`: 101 entries, 60 already in the bank, 41 new, 55% of it already in the tiers. New: Active queue management, Activity selection problem, Aging, Critical path method, Delay gradient congestion control, Directed acyclic graph, Dynamic priority scheduling, Event chain diagram, Event chain methodology, Exponential backoff
- ~ local `kernel/linux-src/kernel/sched`: 32 entries, 0 already in the bank, 32 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: rq offsets, cputime, core sched, stop task, deadline, cpudeadline, autogroup, topology, ext, syscalls

## disk and I/O · ~9 in bank · 0 verified missing

- ✓ wiki `Category:Disk scheduling algorithms`: 9 entries, 9 already in the bank, 0 new, 100% of it already in the tiers
- ✓ local `kernel/linux-src/block`: 61 entries, 4 already in the bank, 57 new, 7% of it already in the tiers. New: disk events, t10 pi, crypto fallback, merge, ioprio, crypto profile, map, wbt, error injection, ioprio
- ✓ local `refs/wikipedia-lists/I_O_scheduling.links.txt`: 26 entries, 9 already in the bank, 17 new, 35% of it already in the tiers. New: Scheduling, Process management, Access Time, Disk head, Disk seek, Hard disk drive, ISBN, Input/output, LIFO, Linux kernel

## packet · ~7 in bank · 0 verified missing

- ✓ local `kernel/linux-src/net/sched`: 81 entries, 27 already in the bank, 54 new, 54% of it already in the tiers. New: plug, cls basic, act mirred, act tunnel key, cls fw, act pedit, act ctinfo, act ife, act api, em cmp
- ✓ local `refs/wikipedia-lists/Network_scheduler.links.txt`: 228 entries, 15 already in the bank, 213 new, 7% of it already in the tiers. New: Scheduling, ACM Computing Classification System, Active queue management, Algorithm, Algorithm design, Algorithmic efficiency, Analysis of algorithms, Application security, Arbiter, Artificial intelligence

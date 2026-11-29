# Source audit: scheduling-algorithm (Name a scheduling algorithm)

Status draft, 100 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## real-time · ~10 in bank · 8 verified missing

Missing: Pfair, PD2 scheduling, Constant bandwidth server, Sporadic server, Deferrable server, Polling server, Earliest deadline zero laxity, Slack stealing

- ✓ wiki `Category:Real-time computing`: 152 entries, 5 already in the bank, 147 new. New: 4690 Operating System, AQuoSA, Apache Mynewt, Arthur Pollen, Asymmetric follow, Atom, Averest, BeRTOS, BlackBerry 10, BlackBerry Tablet OS
- ~ github `torvalds/linux kernel/sched`: 41 entries, 0 already in the bank, 41 new (shares almost nothing with the bank: probably not a list of this category). New: autogroup, autogroup, build policy, build utility, clock, completion, core, core sched, cpuacct, cpudeadline

## multiprocessor and runtime · ~5 in bank · 8 verified missing

Missing: Global earliest deadline first, Partitioned earliest deadline first, Longest processing time first, Affinity scheduling, Work sharing, Help-first scheduling, Work-first scheduling, Greedy list scheduling

- ~ github `golang/go src/runtime`: 817 entries, 0 already in the bank, 817 new (shares almost nothing with the bank: probably not a list of this category). New: HACKING, mkmalloc, abi test, alg, align runtime test, align test, arena, arena test, asan, asan
- ~ local `kernel/linux-src/kernel/sched`: 32 entries, 0 already in the bank, 32 new (shares almost nothing with the bank: probably not a list of this category). New: rq offsets, cputime, core sched, stop task, deadline, cpudeadline, autogroup, topology, ext, syscalls

## kernel CPU · ~26 in bank · 7 verified missing

Missing: SCHED_BATCH, SCHED_RR, Staircase deadline scheduler, PDS-mq, Solaris Time-Sharing scheduler, Solaris Fair Share Scheduler, Zircon fair scheduler

- ~ local `kernel/linux-src/kernel/sched`: 32 entries, 0 already in the bank, 32 new (shares almost nothing with the bank: probably not a list of this category). New: rq offsets, cputime, core sched, stop task, deadline, cpudeadline, autogroup, topology, ext, syscalls
- ✗ local `src/freebsd/sys/kern`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux kernel/sched`: 41 entries, 0 already in the bank, 41 new (shares almost nothing with the bank: probably not a list of this category). New: autogroup, autogroup, build policy, build utility, clock, completion, core, core sched, cpuacct, cpudeadline

## packet · ~32 in bank · 7 verified missing

Missing: Low latency queueing, Class-based weighted fair queueing, Weighted random early detection, Modified deficit round robin, Strict priority queueing, Blue, Adaptive random early detection

- ✓ local `kernel/linux-src/net/sched`: 81 entries, 27 already in the bank, 54 new. New: plug, cls basic, act mirred, act tunnel key, cls fw, act pedit, act ctinfo, act ife, act api, em cmp
- ✓ wiki `Category:Network scheduling algorithms`: 26 entries, 18 already in the bank, 8 new. New: Active queue management, Delay gradient congestion control, Exponential backoff, Generic cell rate algorithm, Maximum throughput scheduling, Network scheduler, Statistical time division multiplexing, Traffic shaping
- ✓ local `refs/wikipedia-lists/Network_scheduler.json`: a file (20080 bytes) naming 1 of the missing (Blue): needs an extract regex to harvest

## disk and I/O · ~13 in bank · 5 verified missing

Missing: Shortest access time first, Shortest positioning time first, Rotational position optimization, VSCAN, mq-deadline scheduler

- ✓ wiki `Category:Disk scheduling algorithms`: 9 entries, 9 already in the bank, 0 new
- ✓ local `kernel/linux-src/block`: 61 entries, 4 already in the bank, 57 new. New: disk events, t10 pi, crypto fallback, merge, ioprio, crypto profile, map, wbt, error injection, ioprio
- ✓ local `refs/wikipedia-lists/I_O_scheduling.json`: a file (5613 bytes) naming 0 of the missing: needs an extract regex to harvest

## textbook CPU · ~11 in bank · 4 verified missing

Missing: Longest remaining time first, Preemptive priority scheduling, Non-preemptive priority scheduling, Shortest elapsed time first

- ✓ wiki `Category:Scheduling algorithms`: 101 entries, 60 already in the bank, 41 new. New: Active queue management, Activity selection problem, Aging, Critical path method, Delay gradient congestion control, Directed acyclic graph, Dynamic priority scheduling, Event chain diagram, Event chain methodology, Exponential backoff
- ✓ local `refs/wikipedia-lists/Scheduling_(computing).json`: a file (52931 bytes) naming 0 of the missing: needs an extract regex to harvest

## proportional share · ~7 in bank · 4 verified missing

Missing: Start-time fair queueing, Surplus fair scheduling, Fair share scheduler, Virtual-time round robin

- ✓ wiki `Category:Scheduling algorithms`: 101 entries, 60 already in the bank, 41 new. New: Active queue management, Activity selection problem, Aging, Critical path method, Delay gradient congestion control, Directed acyclic graph, Dynamic priority scheduling, Event chain diagram, Event chain methodology, Exponential backoff
- ✗ local `src/freebsd/sys/kern`: no such path under ~/nullion-corpora

## cluster and batch · ~1 in bank · 4 verified missing

Missing: EASY backfilling, Conservative backfilling, Hadoop Fair Scheduler, Hadoop Capacity Scheduler

- ~ github `SchedMD/slurm src/plugins/sched/backfill`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: Makefile, Makefile, backfill, backfill, backfill wrapper, oracle, oracle
- ~ github `apache/hadoop hadoop-yarn-project/hadoop-yarn/hadoop-yarn-server/hadoop-yarn-server-resourcemanager/src/main/java/org/apache/hadoop/yarn/server/resourcemanager/scheduler/fair`: 30 entries, 0 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: AllocationConfiguration, AllocationConfigurationException, AllocationFileLoaderService, ConfigurableResource, FSAppAttempt, FSContext, FSLeafQueue, FSOpDurations, FSParentQueue, FSPreemptionThread

# Scoring: linux-perf-event (Name a Linux perf event)

171 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 19 (11%) | 16 | 0 |
| leak | 1 (1%) | 20 | 0 |
| race | 0 (0%) | 45 | 0 |
| heisenbug | 149 (87%) | 88 | 0 |

Same tier as today: 105/171 (61%).

## Off-by-one (2)

cycles 3.4 [0c 90q 0f 0s 505p], cache-misses 3.3 [0c 0q 0f 0s 0p]

## Null pointer exception (19)

instructions 3.3 [0c 582q 0f 0s 0p], branch-misses 3.1 [0c 0q 0f 0s 6p], context-switches 3.1 [1845c 0q 0f 0s 220p], branch-instructions 3.0 [789c 5458q 0f 0s 29p], page-faults 3.0 [0c 0q 0f 0s 99p], cpu-clock 2.8 [0c 0q 1f 0s 76p], IPC 2.8 [608c 0q 0f 0s 0p], cache-references 2.7 [0c 0q 0f 0s 0p], task-clock 2.6 [0c 0q 0f 0s 0p], CPU_CLK_UNHALTED.THREAD 2.5 [0c 0q 0f 0s 0p], minor-faults 2.3 [0c 0q 0f 0s 10p], LLC-load-misses 2.3 [0c 0q 0f 0s 0p], sched:sched_switch 2.3 [0c 0q 0f 0s 1p], major-faults 2.3 [0c 0q 0f 0s 4p], cpu-migrations 2.2 [646c 0q 0f 0s 0p], L1-dcache-loads 2.1 [0c 0q 0f 0s 0p], sched:sched_wakeup 2.0 [0c 0q 0f 0s 1p], CPU_CLK_UNHALTED.REF_TSC 2.0 [0c 0q 0f 0s 0p], syscalls:sys_enter_write 2.0 [0c 0q 0f 0s 0p]

## Memory leak (1)

slots 0.6 [0c 314q 0f 0s 0p]

## Race condition (0)



## Heisenbug (149)

sched:sched_waking 2.0 [0c 0q 0f 0s 0p], L1-dcache-load-misses 2.0 [0c 0q 0f 0s 0p], dTLB-load-misses 1.9 [0c 0q 0f 0s 0p], LL_CACHE_MISS_RD 1.9 [0c 0q 0f 0s 0p], syscalls:sys_enter_read 1.9 [0c 0q 0f 0s 0p], BR_MIS_PRED 1.8 [0c 0q 0f 0s 0p], LLC-loads 1.8 [0c 0q 0f 0s 0p], L1-icache-load-misses 1.8 [0c 0q 0f 0s 0p], L2D_CACHE 1.8 [0c 0q 0f 0s 0p], INST_RETIRED.ANY 1.8 [0c 0q 0f 0s 0p], syscalls:sys_enter_execve 1.7 [0c 0q 0f 0s 0p], L1I_CACHE_REFILL 1.7 [0c 0q 0f 0s 0p], syscalls:sys_enter_openat 1.7 [0c 0q 0f 0s 1p], iTLB-load-misses 1.7 [0c 0q 0f 0s 0p], raw_syscalls:sys_enter 1.7 [0c 0q 0f 0s 1p], net:net_dev_xmit 1.7 [0c 0q 0f 0s 0p], bus-cycles 1.7 [0c 0q 0f 0s 10p], kmem:kmalloc 1.6 [0c 0q 0f 0s 0p], branch-load-misses 1.6 [0c 0q 0f 0s 0p], raw_syscalls:sys_exit 1.6 [0c 0q 0f 0s 0p], stalled-cycles-frontend 1.6 [0c 0q 0f 0s 0p], LLC-store-misses 1.6 [0c 0q 0f 0s 0p], syscalls:sys_enter_mmap 1.6 [0c 0q 0f 0s 0p], MEM_LOAD_RETIRED.L3_MISS 1.6 [0c 0q 0f 0s 0p], sched:sched_process_exec 1.6 [0c 0q 0f 0s 0p], dTLB-store-misses 1.5 [0c 0q 0f 0s 0p], sched:sched_process_fork 1.5 [0c 0q 0f 0s 1p], stalled-cycles-backend 1.5 [0c 0q 0f 0s 0p], power:cpu_idle 1.5 [0c 0q 0f 0s 0p], tcp:tcp_retransmit_skb 1.5 [0c 0q 0f 0s 0p], BR_MISP_RETIRED.ALL_BRANCHES 1.5 [0c 0q 0f 0s 0p], node-loads 1.5 [0c 0q 0f 0s 1p], syscalls:sys_enter_connect 1.4 [0c 0q 0f 0s 0p], block:block_rq_issue 1.4 [0c 0q 0f 0s 0p], syscalls:sys_enter_futex 1.4 [0c 0q 0f 0s 0p], BR_INST_RETIRED.ALL_BRANCHES 1.4 [0c 0q 0f 0s 0p], MEM_INST_RETIRED.ALL_LOADS 1.4 [0c 0q 0f 0s 0p], L1-dcache-stores 1.4 [0c 0q 0f 0s 0p], kmem:mm_page_alloc 1.4 [0c 0q 0f 0s 0p], branch-loads 1.4 [0c 0q 0f 0s 1p], UOPS_ISSUED.ANY 1.4 [0c 0q 0f 0s 1p], PM_INST_CMPL 1.4 [0c 0q 0f 0s 0p], dTLB-loads 1.4 [0c 0q 0f 0s 0p], irq:irq_handler_entry 1.3 [0c 0q 0f 0s 0p], sched:sched_process_exit 1.3 [0c 0q 0f 0s 1p], kvm:kvm_exit 1.3 [0c 0q 0f 0s 0p], iTLB-loads 1.2 [0c 0q 0f 0s 0p], kmem:kfree 1.2 [0c 0q 0f 0s 0p], msr/tsc/ 1.2 [0c 0q 0f 0s 0p], block:block_rq_complete 1.2 [0c 0q 0f 0s 0p], L1-dcache-prefetches 1.2 [0c 0q 0f 0s 0p], sched:sched_migrate_task 1.2 [0c 0q 0f 0s 0p], kvm:kvm_entry 1.2 [0c 0q 0f 0s 0p], alignment-faults 1.2 [0c 0q 0f 0s 1p], PM_RUN_CYC 1.2 [0c 0q 0f 0s 0p], cgroup-switches 1.2 [0c 0q 0f 0s 0p], timer:timer_start 1.2 [0c 0q 0f 0s 0p], msr/aperf/ 1.2 [0c 0q 0f 0s 0p], tma_bad_speculation 1.2 [0c 0q 0f 0s 0p], tma_retiring 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

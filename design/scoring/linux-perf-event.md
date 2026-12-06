# Scoring: linux-perf-event (Name a Linux perf event)

61 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (26%) | 16 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 43 (70%) | 43 | 0 |

Same tier as today: 61/61 (100%).

## Off-by-one (2)

cycles 3.4 [0c 90q 0f 0s 505p], cache-misses 3.3 [0c 0q 0f 0s 0p]

## Null pointer exception (16)

instructions 3.3 [0c 582q 0f 0s 0p], branch-misses 3.1 [0c 0q 0f 0s 6p], context-switches 3.1 [1845c 0q 0f 0s 220p], branch-instructions 3.0 [789c 5458q 0f 0s 29p], page-faults 3.0 [0c 0q 0f 0s 99p], cpu-clock 2.8 [0c 0q 1f 0s 76p], IPC 2.8 [608c 0q 0f 0s 0p], cache-references 2.7 [0c 0q 0f 0s 0p], task-clock 2.6 [0c 0q 0f 0s 0p], minor-faults 2.3 [0c 0q 0f 0s 10p], LLC-load-misses 2.3 [0c 0q 0f 0s 0p], sched:sched_switch 2.3 [0c 0q 0f 0s 1p], major-faults 2.3 [0c 0q 0f 0s 4p], cpu-migrations 2.2 [646c 0q 0f 0s 0p], L1-dcache-loads 2.1 [0c 0q 0f 0s 0p], sched:sched_wakeup 2.0 [0c 0q 0f 0s 1p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (43)

sched:sched_waking 2.0 [0c 0q 0f 0s 0p], L1-dcache-load-misses 2.0 [0c 0q 0f 0s 0p], dTLB-load-misses 1.9 [0c 0q 0f 0s 0p], LLC-loads 1.8 [0c 0q 0f 0s 0p], L1-icache-load-misses 1.8 [0c 0q 0f 0s 0p], syscalls:sys_enter_openat 1.7 [0c 0q 0f 0s 1p], iTLB-load-misses 1.7 [0c 0q 0f 0s 0p], bus-cycles 1.7 [0c 0q 0f 0s 10p], kmem:kmalloc 1.6 [0c 0q 0f 0s 0p], stalled-cycles-frontend 1.6 [0c 0q 0f 0s 0p], LLC-store-misses 1.6 [0c 0q 0f 0s 0p], MEM_LOAD_RETIRED.L3_MISS 1.6 [0c 0q 0f 0s 0p], dTLB-store-misses 1.5 [0c 0q 0f 0s 0p], stalled-cycles-backend 1.5 [0c 0q 0f 0s 0p], node-loads 1.5 [0c 0q 0f 0s 1p], block:block_rq_issue 1.4 [0c 0q 0f 0s 0p], MEM_INST_RETIRED.ALL_LOADS 1.4 [0c 0q 0f 0s 0p], irq:irq_handler_entry 1.3 [0c 0q 0f 0s 0p], sched:sched_migrate_task 1.2 [0c 0q 0f 0s 0p], alignment-faults 1.2 [0c 0q 0f 0s 1p], cgroup-switches 1.2 [0c 0q 0f 0s 0p], armv8_pmuv3/inst_retired/ 1.1 [0c 0q 0f 0s 0p], node-load-misses 1.1 [0c 0q 0f 0s 0p], LLC-stores 1.1 [0c 0q 0f 0s 0p], LONGEST_LAT_CACHE.MISS 1.1 [0c 0q 0f 0s 0p], ex_ret_instr 1.1 [0c 0q 0f 0s 0p], mem-loads 1.0* [0c 0q 0f 0s 0p], power/energy-pkg/ 1.0 [0c 0q 0f 0s 0p], power/energy-ram/ 1.0 [0c 0q 0f 0s 0p], tlb:tlb_flush 0.9 [0c 0q 0f 0s 0p], bpf-output 0.9 [0c 0q 0f 0s 0p], emulation-faults 0.9 [0c 0q 0f 0s 0p], armv8_pmuv3/l1d_cache_refill/ 0.9 [0c 0q 0f 0s 0p], topdown-retiring 0.8 [0c 0q 0f 0s 0p], topdown-fe-bound 0.7 [0c 0q 0f 0s 0p], power/energy-cores/ 0.7 [0c 0q 0f 0s 2p], topdown-be-bound 0.7 [0c 0q 0f 0s 0p], ex_ret_brn_misp 0.7 [0c 0q 0f 0s 0p], ref-cycles 0.5 [0c 0q 0f 0s 1p], topdown-bad-spec 0.4 [0c 0q 0f 0s 0p], uncore_imc/cas_count_read/ 0.3 [0c 0q 0f 0s 0p], uncore_imc/cas_count_write/ 0.3 [0c 0q 0f 0s 0p], node-store-misses 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

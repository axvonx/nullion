# Scoring: linux-perf-event (Name a Linux perf event)

61 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (26%) | 16 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 43 (70%) | 43 | 0 |

Same tier as today: 61/61 (100%).

## Off-by-one (2)

cycles 3.4 [0c 90q 0f 0s], cache-misses 3.3 [0c 0q 0f 0s]

## Null pointer exception (16)

instructions 3.3 [0c 582q 0f 0s], branch-misses 3.1 [0c 0q 0f 0s], context-switches 3.1 [1845c 0q 0f 0s], branch-instructions 3.0 [789c 5458q 0f 0s], page-faults 3.0 [0c 0q 0f 0s], cpu-clock 2.8 [0c 0q 1f 0s], IPC 2.8 [608c 0q 0f 0s], cache-references 2.7 [0c 0q 0f 0s], task-clock 2.6 [0c 0q 0f 0s], minor-faults 2.3 [0c 0q 0f 0s], LLC-load-misses 2.3 [0c 0q 0f 0s], sched:sched_switch 2.3 [0c 0q 0f 0s], major-faults 2.3 [0c 0q 0f 0s], cpu-migrations 2.2 [646c 0q 0f 0s], L1-dcache-loads 2.1 [0c 0q 0f 0s], sched:sched_wakeup 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (43)

sched:sched_waking 2.0 [0c 0q 0f 0s], L1-dcache-load-misses 2.0 [0c 0q 0f 0s], dTLB-load-misses 1.9 [0c 0q 0f 0s], LLC-loads 1.8 [0c 0q 0f 0s], L1-icache-load-misses 1.8 [0c 0q 0f 0s], syscalls:sys_enter_openat 1.7 [0c 0q 0f 0s], iTLB-load-misses 1.7 [0c 0q 0f 0s], bus-cycles 1.7 [0c 0q 0f 0s], kmem:kmalloc 1.6 [0c 0q 0f 0s], stalled-cycles-frontend 1.6 [0c 0q 0f 0s], LLC-store-misses 1.6 [0c 0q 0f 0s], MEM_LOAD_RETIRED.L3_MISS 1.6 [0c 0q 0f 0s], dTLB-store-misses 1.5 [0c 0q 0f 0s], stalled-cycles-backend 1.5 [0c 0q 0f 0s], node-loads 1.5 [0c 0q 0f 0s], block:block_rq_issue 1.4 [0c 0q 0f 0s], MEM_INST_RETIRED.ALL_LOADS 1.4 [0c 0q 0f 0s], irq:irq_handler_entry 1.3 [0c 0q 0f 0s], sched:sched_migrate_task 1.2 [0c 0q 0f 0s], alignment-faults 1.2 [0c 0q 0f 0s], cgroup-switches 1.2 [0c 0q 0f 0s], armv8_pmuv3/inst_retired/ 1.1 [0c 0q 0f 0s], node-load-misses 1.1 [0c 0q 0f 0s], LLC-stores 1.1 [0c 0q 0f 0s], LONGEST_LAT_CACHE.MISS 1.1 [0c 0q 0f 0s], ex_ret_instr 1.1 [0c 0q 0f 0s], mem-loads 1.0* [0c 0q 0f 0s], power/energy-pkg/ 1.0 [0c 0q 0f 0s], power/energy-ram/ 1.0 [0c 0q 0f 0s], tlb:tlb_flush 0.9 [0c 0q 0f 0s], bpf-output 0.9 [0c 0q 0f 0s], emulation-faults 0.9 [0c 0q 0f 0s], armv8_pmuv3/l1d_cache_refill/ 0.9 [0c 0q 0f 0s], topdown-retiring 0.8 [0c 0q 0f 0s], topdown-fe-bound 0.7 [0c 0q 0f 0s], power/energy-cores/ 0.7 [0c 0q 0f 0s], topdown-be-bound 0.7 [0c 0q 0f 0s], ex_ret_brn_misp 0.7 [0c 0q 0f 0s], ref-cycles 0.5 [0c 0q 0f 0s], topdown-bad-spec 0.4 [0c 0q 0f 0s], uncore_imc/cas_count_read/ 0.3 [0c 0q 0f 0s], uncore_imc/cas_count_write/ 0.3 [0c 0q 0f 0s], node-store-misses 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

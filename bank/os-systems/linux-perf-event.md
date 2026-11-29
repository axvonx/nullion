# Name a Linux perf event
id: linux-perf-event · domain: os-systems · status: draft
> Any event name listed by perf list, including generic hardware, cache, software and tracepoint events.

## Off-by-one
- page-faults (auto)
- context-switches (auto)
- cache-misses (auto)

## Works on my machine
- alignment-faults
- bpf-output
- cgroup-switches

## Null pointer exception
- sched:sched_switch | sched_switch (auto)
- cycles | cpu-cycles (auto)
- instructions (auto)
- branch-misses (auto)
- cpu-migrations (auto)
- task-clock (auto)
- ref-cycles (auto)
- stalled-cycles-backend (auto)
- branch-instructions | branches (auto)
- minor-faults (auto)
- major-faults (auto)
- L1-dcache-loads (auto)
- stalled-cycles-frontend | idle-cycles-frontend (auto)
- sched:sched_wakeup | sched_wakeup (auto)
- LLC-loads | last level cache loads (auto)
- IPC (auto)

## Memory leak
- cache-references | cache refs (auto)
- emulation-faults (auto)
- dummy (auto)
- L1-icache-load-misses (auto)
- syscalls:sys_enter_openat (auto)

## Race condition
- dTLB-load-misses | data TLB load misses (auto)
- LLC-load-misses | last level cache load misses (auto)
- node-store-misses (auto)
- mem-loads (auto)
- sched:sched_migrate_task (auto)
- iTLB-load-misses | instruction TLB load misses (auto)
- LLC-stores | last level cache stores (auto)
- node-loads (auto)
- node-load-misses (auto)
- LLC-store-misses | last level cache store misses (auto)
- dTLB-store-misses | data TLB store misses (auto)

## Heisenbug
- sched:sched_waking | sched_waking (auto)
- kmem:kmalloc (auto)
- cpu-clock (auto)
- bus-cycles (auto)
- L1-dcache-load-misses (auto)
- block:block_rq_issue | block_rq_issue (auto)
- irq:irq_handler_entry | irq_handler_entry (auto)
- topdown-retiring (auto)
- topdown-fe-bound (auto)
- power/energy-pkg/ (auto)
- MEM_LOAD_RETIRED.L3_MISS | Intel MEM_LOAD_RETIRED.L3_MISS (auto)
- topdown-bad-spec (auto)
- topdown-be-bound (auto)
- power/energy-cores/ (auto)
- power/energy-ram/ (auto)
- uncore_imc/cas_count_write/ (auto)
- MEM_INST_RETIRED.ALL_LOADS (auto)
- ex_ret_instr (auto)
- ex_ret_brn_misp (auto)
- armv8_pmuv3/inst_retired/ | INST_RETIRED (auto)
- armv8_pmuv3/l1d_cache_refill/ | L1D_CACHE_REFILL (auto)
- LONGEST_LAT_CACHE.MISS (auto)
- tlb:tlb_flush (auto)

## Bit Flip
- uncore_imc/cas_count_read/

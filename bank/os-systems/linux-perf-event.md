# Name a Linux perf event
id: linux-perf-event · domain: os-systems · status: approved
> Any event name listed by perf list, including generic hardware, cache, software and tracepoint events.

## Off-by-one
- cache-misses (auto)
- cycles | cpu-cycles (auto)

## Works on my machine

## Null pointer exception
- sched:sched_switch | sched_switch (auto)
- instructions (auto)
- branch-misses (auto)
- cpu-migrations (auto)
- task-clock (auto)
- branch-instructions | branches (auto)
- minor-faults (auto)
- major-faults (auto)
- L1-dcache-loads (auto)
- sched:sched_wakeup | sched_wakeup (auto)
- IPC | instructions per cycle | instructions per clock | number of instructions per cycle | number of instructions per clock | instructions per clock cycle | Instruction per cycle (auto)
- page-faults (auto)
- context-switches (auto)
- cache-references | cache refs (auto)
- LLC-load-misses | last level cache load misses (auto)
- cpu-clock (auto)

## Heisenbug
- sched:sched_waking | sched_waking (auto)
- kmem:kmalloc (auto)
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
- tlb:tlb_flush | tlb_flush (auto)
- ref-cycles | reference cycles (auto)
- stalled-cycles-backend (auto)
- stalled-cycles-frontend | idle-cycles-frontend (auto)
- LLC-loads | last level cache loads (auto)
- alignment-faults (auto)
- bpf-output (auto)
- cgroup-switches (auto)
- emulation-faults (auto)
- L1-icache-load-misses (auto)
- syscalls:sys_enter_openat | sys_enter_openat (auto)
- dTLB-load-misses | data TLB load misses (auto)
- node-store-misses (auto)
- mem-loads (auto)
- sched:sched_migrate_task | sched_migrate_task (auto)
- iTLB-load-misses | instruction TLB load misses (auto)
- LLC-stores | last level cache stores (auto)
- node-loads (auto)
- node-load-misses (auto)
- LLC-store-misses | last level cache store misses (auto)
- dTLB-store-misses | data TLB store misses (auto)
- uncore_imc/cas_count_read/ (auto)
- dTLB-loads (auto)
- syscalls:sys_enter_read (auto)

## Bit Flip
- dummy
  note: perf_event_open(2) documents PERF_COUNT_SW_DUMMY as 'a placeholder event that counts nothing'; it exists so perf can collect side-band records such as mmap and comm without counting anything.

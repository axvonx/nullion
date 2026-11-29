# Source audit: linux-perf-event (Name a Linux perf event)

Status draft, 62 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## hardware cache events · ~14 in bank · 10 verified missing

Missing: L1-dcache-stores, L1-dcache-store-misses, L1-icache-loads, dTLB-loads, dTLB-stores, iTLB-loads, node-stores, branch-loads, branch-load-misses, LLC-prefetches

- ✓ local `kernel/linux-src/include/uapi/linux/perf_event.h`: a file (48034 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://man7.org/linux/man-pages/man1/perf-list.1.html`: HTTP 200, 29071 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## tracepoints · ~9 in bank · 10 verified missing

Missing: sched:sched_process_fork, sched:sched_process_exit, sched:sched_stat_runtime, irq:softirq_entry, irq:irq_handler_exit, kmem:kfree, block:block_rq_complete, syscalls:sys_enter_read, net:netif_receive_skb, kmem:mm_page_alloc

- ✗ local `kernel/linux-src/include/trace/events`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux include/trace/events`: 183 entries, 0 already in the bank, 183 new (shares almost nothing with the bank: probably not a list of this category). New: 9p, afs, alarmtimer, amdxdna, asoc, avc, bcache, block, bpf test run, bridge

## vendor PMU events · ~11 in bank · 10 verified missing

Missing: INST_RETIRED.ANY, CPU_CLK_UNHALTED.THREAD, BR_INST_RETIRED.ALL_BRANCHES, MEM_LOAD_RETIRED.L1_MISS, UOPS_ISSUED.ANY, CYCLE_ACTIVITY.STALLS_MEM_ANY, L2_RQSTS.MISS, ex_ret_cond, armv8_pmuv3/ld_retired/, armv8_pmuv3/br_mis_pred/

- ~ github `torvalds/linux tools/perf/pmu-events/arch`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: arm64, common, nds32, powerpc, riscv, s390, test, x86
- ✗ local `kernel/linux-src/tools/perf/pmu-events/arch`: no such path under ~/nullion-corpora

## derived metrics perf prints by name · ~1 in bank · 10 verified missing

Missing: CPI, branch-miss-rate, cache-miss-rate, insn per cycle, stalled cycles per insn, GHz, tma_retiring, tma_frontend_bound, tma_backend_bound, tma_bad_speculation

- ✓ url `https://man7.org/linux/man-pages/man1/perf-list.1.html`: HTTP 200, 29071 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `kernel/linux-src/tools/perf/pmu-events/arch`: no such path under ~/nullion-corpora

## uncore and RAPL energy events · ~5 in bank · 5 verified missing

Missing: power/energy-psys/, power/energy-gpu/, uncore_imc_0/cas_count_read/, uncore_imc_0/cas_count_write/, uncore_cbox_0/clockticks/

- ~ github `torvalds/linux arch/x86/events/intel`: 17 entries, 0 already in the bank, 17 new (shares almost nothing with the bank: probably not a list of this category). New: bts, core, cstate, ds, knc, lbr, p4, p6, pt, pt
- ~ local `kernel/linux-src/arch/x86/events`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## software events · ~12 in bank · 3 verified missing

Missing: duration_time, user_time, system_time

- ✓ local `kernel/linux-src/include/uapi/linux/perf_event.h`: a file (48034 bytes) naming 1 of the missing (user_time): needs an extract regex to harvest
- ~ github `torvalds/linux tools/perf/Documentation`: 72 entries, 0 already in the bank, 72 new (shares almost nothing with the bank: probably not a list of this category). New: Build, android, arm coresight, asciidoc, asciidoctor extensions, build docdep, build xed, callchain overhead calculation, cat texi, cpu and latency overheads

## hardware events · ~10 in bank · 1 verified missing

Missing: idle-cycles-backend

- ✓ local `kernel/linux-src/include/uapi/linux/perf_event.h`: a file (48034 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✗ local `kernel/linux-src/tools/perf/Documentation`: no such path under ~/nullion-corpora
- ✓ url `https://man7.org/linux/man-pages/man1/perf-list.1.html`: HTTP 200, 29071 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

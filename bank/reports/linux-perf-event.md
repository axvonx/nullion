# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: perf.

## linux-perf-event

34 candidates; 21 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| cycles | 23 | 0 | 2 | 0.60 | npe | counts | off-by-one | — |
| instructions | 12 | 0 | 9 | 0.60 | npe | counts | off-by-one | — |
| page-faults | 3 | 0 | 1 | 0.60 | off-by-one | judge | off-by-one | — |
| sched:sched_switch | 1 | 0 | 0 | 0.10 | npe | judge | npe | — |
| sched:sched_waking | 1 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| context-switches | 1 | 0 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| cache-misses | 1 | 0 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| dTLB-load-misses | 1 | 0 | 0 | 0.10 | race | judge | race | — |
| sched:sched_migrate_task | 1 | 0 | 0 | 0.10 | race | judge | race | — |
| kmem:kmalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| branch-misses ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cpu-migrations ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| task-clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ref-cycles ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| stalled-cycles-backend ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cache-references ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cpu-clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bus-cycles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| L1-dcache-load-misses ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LLC-load-misses ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| node-store-misses ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mem-loads ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| alignment-faults | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| emulation-faults ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bpf-output | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| dummy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cgroup-switches | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| block:block_rq_issue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| irq:irq_handler_entry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| topdown-retiring ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| topdown-fe-bound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| power/energy-pkg/ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uncore_imc/cas_count_read/ | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| MEM_LOAD_RETIRED.L3_MISS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## linux-perf-event
_Name a Linux perf event_

Works on my machine:
- [ ] sched:sched_switch
- [ ] sched:sched_waking
- [ ] kmem:kmalloc
- [ ] bpf-output
- [ ] alignment-faults
- [ ] cgroup-switches
- [ ] other: 

Bit Flip:
- [ ] kmem:kmalloc
- [ ] sched:sched_waking
- [ ] sched:sched_switch
- [ ] topdown-fe-bound
- [ ] uncore_imc/cas_count_read/
- [ ] power/energy-pkg/
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 53 |
| harvest | done | 9 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 48 |
| merge | done | 15 |
| obvious | done | 19 |
| recall | failed | 46 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 03:06 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-perf-event.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (uncore_imc/cas_count_read/; bpf-output, alignment-faults, cgroup-switches): the owner vets them
- scripts/bank/obvious-draft/linux-perf-event.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 3, pass B kept 32 of 2171 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-perf-event-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 48/62 answers have a verified link (77%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 16 | 16 |
| Memory leak | 5 | 5 |
| Race condition | 11 | 11 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-perf-event
_Name a Linux perf event_

Works on my machine:
- [ ] sched:sched_switch
- [ ] sched:sched_waking
- [ ] kmem:kmalloc
- [ ] bpf-output
- [ ] alignment-faults
- [ ] cgroup-switches
- [ ] other: 

Bit Flip:
- [ ] kmem:kmalloc
- [ ] sched:sched_waking
- [ ] sched:sched_switch
- [ ] topdown-fe-bound
- [ ] uncore_imc/cas_count_read/
- [ ] power/energy-pkg/
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 53 |
| harvest | done | 9 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 48 |
| merge | done | 15 |
| obvious | done | 19 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 26 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-perf-event.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-22 05:37 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (46): BR_INST_RETIRED.ALL_BRANCHES, BR_MISP_RETIRED.ALL_BRANCHES, BR_MIS_PRED, CPU_CLK_UNHALTED.REF_TSC, CPU_CLK_UNHALTED.THREAD, INST_RETIRED.ANY, L1-dcache-prefetches, L1-dcache-stores, L1D.REPLACEMENT, L1I_CACHE_REFILL, UOPS_ISSUED.ANY, UOPS_RETIRED.RETIRE_SLOTS, block:block_rq_complete, branch-load-misses, branch-loads, cstate_core/c6-residency/, cstate_pkg/c2-residency/, ex_ret_brn, ex_ret_cops, iTLB-loads, irq:softirq_entry, kmem:kfree, kmem:mm_page_alloc, msr/aperf/, msr/mperf/, msr/smi/, msr/tsc/, net:netif_receive_skb, node-stores, power/energy-gpu/, power/energy-psys/, power:cpu_idle, raw_syscalls:sys_enter, sched:sched_process_exec, sched:sched_process_exit, sched:sched_process_fork, signal:signal_generate, slots, sock:inet_sock_set_state, task:task_newtask, tcp:tcp_retransmit_skb, timer:timer_start, topdown-br-mispredict, topdown-fetch-lat, topdown-heavy-ops, topdown-mem-bound.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-perf-event.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:37 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 9/10; flagged (stayed in the Inbox): FW_SET_TIMER (Not a perf event I know of; no source. Unsure it exists.))

- Accepted into their suggested tiers as (auto), no source names them (62): BUS_ACCESS, CYCLE_ACTIVITY.STALLS_L3_MISS, DTLB_LOAD_MISSES.WALK_COMPLETED, EXC_TAKEN, FW_ILLEGAL_INSN, FW_IPI_SENT, FW_MISALIGNED_LOAD, IDQ_UOPS_NOT_DELIVERED.CORE, L1D_PEND_MISS.PENDING, L2D_CACHE, LD_BLOCKS.STORE_FORWARD, LL_CACHE_MISS_RD, MACHINE_CLEARS.COUNT, MACHINE_CLEARS.MEMORY_ORDERING, MEM_ACCESS, OFFCORE_REQUESTS.ALL_DATA_RD, PM_BR_MPRED_CMPL, PM_CMPLU_STALL, PM_INST_CMPL, PM_LD_MISS_L1, PM_RUN_CYC, STALL_BACKEND, STALL_FRONTEND, sw_incr, ex_div_busy, ex_div_count, ex_ret_brn_tkn, ex_ret_near_ret, ex_ret_ops, ext4:ext4_da_write_begin, ext4:ext4_sync_file_enter, ic_tag_hit_miss.instruction_cache_miss, kvm:kvm_cpuid, kvm:kvm_entry, kvm:kvm_exit, kvm:kvm_hypercall, kvm:kvm_inj_virq, kvm:kvm_mmio, kvm:kvm_msr, kvm:kvm_page_fault, kvm:kvm_pio, ls_dispatch.ld_dispatch, ls_not_halted_cyc, net:net_dev_xmit, nvme:nvme_complete_rq, nvme:nvme_setup_cmd, oom:mark_victim, raw_syscalls:sys_exit, skb:kfree_skb, syscalls:sys_enter_connect, syscalls:sys_enter_execve, syscalls:sys_enter_futex, syscalls:sys_enter_mmap, syscalls:sys_enter_write, syscalls:sys_exit_openat, timer:hrtimer_expire_entry, tma_backend_bound, tma_bad_speculation, tma_core_bound, tma_frontend_bound, tma_memory_bound, tma_retiring.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-perf-event.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-perf-event.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

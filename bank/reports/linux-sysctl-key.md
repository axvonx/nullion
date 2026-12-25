# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: sysctl, /proc/sys.

## linux-sysctl-key

33 candidates; 19 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| vm.swappiness | 6 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| kernel.panic | 7 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| kernel.sysrq | 10 | 0 | 0 | 0.20 | womm | pin | leak | — |
| kernel.softlockup_panic | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| vm.min_unmapped_ratio | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| vm.min_slab_ratio | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| vm.lowmem_reserve_ratio | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| kernel.hung_task_panic | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| net.core.optmem_max | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| net.core.rmem_max | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| net.core.wmem_max | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| kernel.pid_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| kernel.hardlockup_panic | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| kernel.sched_util_clamp_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vm.dirty_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vm.dirty_background_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vm.overcommit_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net.ipv4.ip_forward ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| net.ipv4.tcp_syncookies ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net.ipv4.tcp_fastopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net.ipv4.tcp_challenge_ack_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.ipv4.tcp_pacing_ss_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.ipv4.tcp_pacing_ca_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.netfilter.nf_conntrack_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kernel.core_pipe_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel.core_file_note_size_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel.oops_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel.unknown_nmi_panic | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| kernel.kexec_load_limit_panic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.core.skb_defer_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.netfilter.nf_conntrack_expect_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.ipv4.vs.sync_qlen_max | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| fs.file-max ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## linux-sysctl-key
_Name a Linux sysctl key_

Works on my machine:
- [ ] kernel.hung_task_panic
- [ ] kernel.hardlockup_panic
- [ ] kernel.sched_util_clamp_max
- [ ] net.ipv4.tcp_syncookies
- [ ] kernel.sysrq
- [ ] net.ipv4.tcp_fastopen
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.oops_limit
- [ ] kernel.core_file_note_size_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.core_pipe_limit
- [ ] other: 

Bit Flip:
- [ ] net.ipv4.tcp_pacing_ss_ratio
- [ ] vm.lowmem_reserve_ratio
- [ ] net.core.optmem_max
- [ ] vm.min_slab_ratio
- [ ] net.ipv4.tcp_pacing_ca_ratio
- [ ] vm.min_unmapped_ratio
- [ ] kernel.core_pipe_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.core_file_note_size_limit
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 11 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| obvious | done | 14 |
| recall | failed | 63 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-sysctl-key.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (net.ipv4.vs.sync_qlen_max; kernel.sysrq, kernel.hardlockup_panic, kernel.unknown_nmi_panic): the owner vets them
- scripts/bank/obvious-draft/linux-sysctl-key.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 32, pass B kept 32 of 2060 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-sysctl-key-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 76/80 answers have a verified link (95%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 80 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 17 | 17 |
| Race condition | 13 | 13 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-sysctl-key
_Name a Linux sysctl key_

Works on my machine:
- [ ] kernel.hung_task_panic
- [ ] kernel.hardlockup_panic
- [ ] kernel.sched_util_clamp_max
- [ ] net.ipv4.tcp_syncookies
- [ ] kernel.sysrq
- [ ] net.ipv4.tcp_fastopen
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.oops_limit
- [ ] kernel.core_file_note_size_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.core_pipe_limit
- [ ] other: 

Bit Flip:
- [ ] net.ipv4.tcp_pacing_ss_ratio
- [ ] vm.lowmem_reserve_ratio
- [ ] net.core.optmem_max
- [ ] vm.min_slab_ratio
- [ ] net.ipv4.tcp_pacing_ca_ratio
- [ ] vm.min_unmapped_ratio
- [ ] kernel.core_pipe_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.core_file_note_size_limit
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 11 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| obvious | done | 14 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 42 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): kernel.ctrl-alt-del.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): unaligned-trap (The documented key is kernel.unaligned-trap (an arch-specific key). The bare form is an alias lacking the subtree prefix, so it is not a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (58): kernel.acct, vm.admin_reserve_kbytes, kernel.bpf_stats_enabled, kernel.cap_last_cap, vm.memory_failure_early_kill, vm.memory_failure_recovery, vm.mmap_rnd_bits, vm.mmap_rnd_compat_bits, kernel.modprobe, kernel.msg_next_id, kernel.msgmax, kernel.msgmni, kernel.ngroups_max, vm.nr_hugepages_mempolicy, vm.nr_overcommit_hugepages, kernel.ns_last_pid, kernel.numa_balancing, vm.numa_stat, vm.oom_dump_tasks, kernel.oops_all_cpu_backtrace, kernel.osrelease, vm.overcommit_kbytes, vm.page_lock_unfairness, kernel.panic_on_io_nmi, kernel.panic_on_oops, kernel.panic_on_rcu_stall, kernel.panic_on_stackoverflow, kernel.panic_on_unrecovered_nmi, kernel.panic_on_warn, kernel.panic_print, vm.percpu_pagelist_high_fraction, kernel.perf_cpu_time_max_percent, kernel.perf_event_max_contexts_per_stack, kernel.perf_event_max_stack, kernel.shmall, kernel.shmmax, kernel.shmmni, kernel.soft_watchdog, kernel.softlockup_all_cpu_backtrace, kernel.split_lock_mitigate, vm.stat_interval, vm.stat_refresh, kernel.sysctl_writes_strict, kernel.tainted, kernel.task_delayacct, kernel.threads-max, kernel.timer_migration, kernel.traceoff_on_warning, kernel.tracepoint_printk, vm.unprivileged_userfaultfd, vm.user_reserve_kbytes, kernel.warn_limit, kernel.watchdog, kernel.watchdog_cpumask, kernel.watchdog_thresh, vm.watermark_boost_factor, perf_user_access, powersave-nap.
- Folded into an existing answer as an alias (8): core_pipe_limit -> kernel.core_pipe_limit, ctrl-alt-del -> kernel.ctrl-alt-del, ftrace_dump_on_oops -> kernel.ftrace_dump_on_oops, hardlockup_panic -> kernel.hardlockup_panic, hung_task_panic -> kernel.hung_task_panic, hung_task_timeout_secs -> kernel.hung_task_timeout_secs, io_uring_disabled -> kernel.io_uring_disabled, kexec_load_limit_panic -> kernel.kexec_load_limit_panic.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 2.
- Left for you in the Inbox: 55 (55 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (39): kernel.auto_msgmni, compact_memory, compact_unevictable_allowed, compaction_proactiveness, core_uses_pid, dentry-state, dirty_background_bytes, dirty_bytes, dirty_expire_centisecs, dirty_writeback_centisecs, dirtytime_expire_seconds, drop_caches, enable_soft_offline, extfrag_threshold, ftrace_enabled, hardlockup_all_cpu_backtrace, highmem_is_dirtyable, hugetlb_shm_group, hung_task_all_cpu_backtrace, hung_task_check_count, hung_task_check_interval_secs, hung_task_detect_count, hung_task_warnings, hyperv_record_panic_msg, ignore-unaligned-usertrap, io_uring_group, kexec_load_disabled, kexec_load_limit_reboot, legacy_va_layout, perf_event_mlock_kb, pipe-user-pages-hard, pipe-user-pages-soft, printk, printk_delay, printk_devkmsg, printk_ratelimit, printk_ratelimit_burst, protected_fifos, kernel.numa_balancing_promote_rate_limit_MBps.
- Folded into an existing answer as an alias (1): sched_util_clamp_max -> kernel.sched_util_clamp_max.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 5.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:59 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): protected_hardlinks, protected_regular, reboot-cmd, sched_energy_aware, sched_schedstats, sched_util_clamp_min, sched_util_clamp_min_rt_default, shm_rmid_forced, max_rcu_stall_to_panic, mem_profiling, movable_gigantic_pages, nmi_wd_lpm_factor, nr_trim_pages, unaligned-trap.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:37 UTC (Sonnet; its 1 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): debug.kprobes-optimization, dev.cdrom.autoclose, dev.cdrom.autoeject, dev.hpet.max-user-freq, dev.scsi.logging_level, fs.file-nr, fs.inotify.max_user_instances, fs.mqueue.msg_max, kernel.sched_autogroup_enabled, kernel.sched_rt_runtime_us, net.core.busy_poll, net.core.netdev_budget, net.core.rmem_default, net.core.wmem_default, net.ipv4.icmp_echo_ignore_broadcasts, net.ipv4.ip_nonlocal_bind, net.ipv4.ip_unprivileged_port_start, net.ipv4.tcp_congestion_control, net.ipv4.tcp_ecn, net.ipv4.tcp_max_syn_backlog, net.ipv4.tcp_max_tw_buckets, net.ipv4.tcp_notsent_lowat, net.ipv4.tcp_rmem, net.ipv4.tcp_sack, net.ipv4.tcp_slow_start_after_idle, net.ipv4.tcp_wmem, user.max_cgroup_namespaces, user.max_mnt_namespaces, user.max_net_namespaces, user.max_pid_namespaces, user.max_uts_namespaces, vm.laptop_mode.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (90): abi.cp15_barrier, abi.riscv_v_default_allow, abi.setend, abi.sme_default_vector_length, abi.sve_default_vector_length, abi.swp, abi.tagged_addr_disabled, dev.cdrom.check_media, dev.cdrom.info, dev.i915.oa_max_sample_rate, dev.i915.perf_stream_paranoid, dev.tty.legacy_tiocsti, fs.aio-nr, fs.dir-notify-enable, fs.fuse.max_pages_limit, fs.lease-break-time, fs.leases-enable, fs.mqueue.msgsize_max, fs.mqueue.queues_max, fs.nfs.nlm_grace_period, fs.nfs.nlm_tcpport, fs.overflowuid, fs.xfs.error_level, fs.xfs.inherit_noatime, fs.xfs.panic_mask, fs.xfs.rotorstep, fs.xfs.xfssyncd_centisecs, kernel.keys.gc_delay, kernel.keys.maxkeys, kernel.keys.root_maxbytes, kernel.random.boot_id, kernel.random.entropy_avail, kernel.random.uuid, kernel.seccomp.actions_avail, kernel.seccomp.actions_logged, net.bridge.bridge-nf-call-ip6tables, net.bridge.bridge-nf-call-iptables, net.core.bpf_jit_harden, net.core.busy_read, net.core.dev_weight, net.core.rps_sock_flow_entries, net.ipv4.conf.all.accept_source_route, net.ipv4.conf.all.arp_announce, net.ipv4.conf.all.arp_ignore, net.ipv4.conf.all.log_martians, net.ipv4.conf.all.proxy_arp, net.ipv4.conf.all.route_localnet, net.ipv4.conf.all.rp_filter, net.ipv4.conf.all.send_redirects, net.ipv4.neigh.default.base_reachable_time_ms, net.ipv4.neigh.default.gc_thresh1, net.ipv4.tcp_window_scaling, net.ipv6.anycast_src_echo_reply, net.ipv6.auto_flowlabels, net.ipv6.bindv6only, net.ipv6.conf.all.accept_ra, net.ipv6.conf.all.disable_ipv6, net.ipv6.conf.all.forwarding, net.ipv6.conf.all.use_tempaddr, net.ipv6.fib_multipath_hash_policy, net.ipv6.flowlabel_consistency, net.ipv6.icmp.ratelimit, net.ipv6.idgen_retries, net.ipv6.ip_nonlocal_bind, net.ipv6.route.gc_thresh, net.ipv6.seg6_flowlabel, net.mpls.platform_labels, net.mptcp.add_addr_timeout, net.mptcp.checksum_enabled, net.mptcp.enabled, net.mptcp.scheduler, net.netfilter.nf_conntrack_acct, net.netfilter.nf_conntrack_checksum, net.netfilter.nf_conntrack_count, net.netfilter.nf_conntrack_events, net.netfilter.nf_conntrack_helper, net.netfilter.nf_conntrack_log_invalid, net.netfilter.nf_conntrack_tcp_be_liberal, net.netfilter.nf_conntrack_tcp_loose, net.netfilter.nf_conntrack_tcp_timeout_established, net.netfilter.nf_conntrack_timestamp, net.sctp.addip_enable, net.sctp.auth_enable, net.sctp.hb_interval, net.sctp.rto_initial, net.unix.max_dgram_qlen, sunrpc.rpc_debug, sunrpc.tcp_slot_table_entries, vm.cmm_pages, vm.cmm_timeout.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): entropy_avail -> kernel.random.entropy_avail.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring: linux-sysctl-key (Name a Linux sysctl key)

79 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 26 (33%) | 26 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 51 (65%) | 51 | 0 |

Same tier as today: 79/79 (100%).

## Off-by-one (2)

vm.swappiness 3.5 [0c 12q 0f 0s 43p], net.ipv4.ip_forward 3.5 [0c 0q 0f 0s 13p]

## Null pointer exception (26)

fs.file-max 3.3 [0c 0q 0f 0s 2p], kernel.randomize_va_space 3.1 [0c 0q 0f 0s 2p], kernel.printk 2.9 [0c 0q 0f 0s 0p], net.ipv4.tcp_syncookies 2.9 [604c 0q 0f 0s 0p], vm.overcommit_memory 2.8 [0c 0q 0f 0s 15p], kernel.panic 2.8 [5594c 492q 3f 0s 2p], net.core.somaxconn 2.8 [0c 0q 0f 0s 0p], net.ipv4.tcp_keepalive_time 2.8 [0c 0q 0f 0s 2p], kernel.core_pattern 2.6 [0c 0q 0f 0s 0p], vm.dirty_ratio 2.6 [0c 0q 0f 0s 3p], vm.min_free_kbytes 2.6 [0c 0q 0f 0s 5p], net.ipv4.ip_local_port_range 2.6 [0c 0q 0f 0s 0p], vm.max_map_count 2.5 [0c 0q 0f 0s 2p], kernel.pid_max 2.5 [0c 0q 0f 0s 0p], net.ipv4.tcp_tw_reuse 2.5 [0c 0q 0f 0s 1p], net.core.rmem_max 2.4 [0c 0q 0f 0s 2p], kernel.ctrl-alt-del 2.4 [0c 0q 0f 0s 0p], vm.dirty_background_ratio 2.4 [0c 0q 0f 0s 3p], net.ipv4.tcp_timestamps 2.3 [0c 0q 0f 0s 0p], fs.nr_open 2.3 [0c 0q 0f 0s 0p], vm.nr_hugepages 2.2 [0c 0q 0f 0s 3p], vm.overcommit_ratio 2.2 [0c 0q 0f 0s 9p], vm.vfs_cache_pressure 2.2 [0c 0q 0f 0s 3p], net.ipv4.icmp_echo_ignore_all 2.1 [0c 0q 0f 0s 0p], net.core.wmem_max 2.1 [0c 0q 0f 0s 2p], net.core.default_qdisc 2.0 [0c 0q 0f 0s 1p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (51)

net.ipv4.tcp_fastopen 1.9 [504c 0q 0f 0s 0p], net.netfilter.nf_conntrack_max 1.9 [0c 0q 0f 0s 1p], kernel.dmesg_restrict 1.9 [0c 0q 0f 0s 0p], kernel.kptr_restrict 1.9 [0c 0q 0f 0s 0p], fs.inotify.max_user_watches 1.8 [0c 0q 0f 0s 4p], kernel.modules_disabled 1.8 [0c 0q 0f 0s 3p], kernel.perf_event_paranoid 1.8 [0c 0q 0f 0s 0p], fs.protected_symlinks 1.7 [0c 0q 0f 0s 0p], kernel.yama.ptrace_scope 1.7 [0c 0q 0f 0s 8p], vm.panic_on_oom 1.7 [0c 0q 0f 0s 2p], vm.oom_kill_allocating_task 1.7 [0c 0q 0f 0s 4p], vm.mmap_min_addr 1.6 [0c 0q 0f 0s 2p], vm.page-cluster 1.6 [0c 0q 0f 0s 6p], net.core.netdev_max_backlog 1.6 [0c 0q 0f 0s 0p], kernel.hung_task_timeout_secs 1.4 [0c 0q 0f 0s 0p], user.max_user_namespaces 1.3 [0c 0q 0f 0s 2p], kernel.oops_limit 1.3 [0c 0q 0f 0s 0p], net.core.optmem_max 1.3 [0c 0q 0f 0s 0p], net.ipv4.tcp_mtu_probing 1.3 [0c 0q 0f 0s 1p], net.ipv4.tcp_rfc1337 1.3 [0c 0q 0f 0s 0p], kernel.hung_task_panic 1.2 [0c 0q 0f 0s 0p], fs.aio-max-nr 1.2 [0c 0q 0f 0s 0p], kernel.nmi_watchdog 1.2 [0c 0q 0f 0s 1p], dev.cdrom.lock 1.2 [0c 0q 0f 0s 0p], fs.pipe-max-size 1.1 [0c 0q 0f 0s 1p], kernel.core_pipe_limit 1.1 [0c 0q 0f 0s 0p], kernel.unprivileged_bpf_disabled 1.1 [0c 0q 0f 0s 0p], kernel.softlockup_panic 1.1 [0c 0q 0f 0s 0p], debug.exception-trace 1.1 [0c 0q 0f 0s 0p], vm.min_slab_ratio 1.1 [0c 0q 0f 0s 0p], vm.min_unmapped_ratio 1.1 [0c 0q 0f 0s 0p], vm.lowmem_reserve_ratio 1.1 [0c 0q 0f 0s 0p], fs.suid_dumpable 1.0 [0c 0q 0f 0s 0p], kernel.sched_util_clamp_max 0.9 [0c 0q 0f 0s 0p], vm.watermark_scale_factor 0.9 [0c 0q 0f 0s 3p], kernel.hardlockup_panic 0.9 [0c 0q 0f 0s 0p], net.core.bpf_jit_enable 0.8 [0c 0q 0f 0s 0p], kernel.io_uring_disabled 0.8 [0c 0q 0f 0s 3p], vm.zone_reclaim_mode 0.8 [0c 0q 0f 0s 0p], net.netfilter.nf_conntrack_expect_max 0.8 [0c 0q 0f 0s 0p], user.max_ipc_namespaces 0.7 [0c 0q 0f 0s 0p], abi.vsyscall32 0.7 [0c 0q 0f 0s 0p], dev.tty.ldisc_autoload 0.7 [0c 0q 0f 0s 0p], net.ipv4.tcp_pacing_ca_ratio 0.6 [0c 0q 0f 0s 0p], kernel.unknown_nmi_panic 0.6 [0c 0q 0f 0s 0p], kernel.ftrace_dump_on_oops 0.5 [0c 0q 0f 0s 0p], net.ipv4.tcp_pacing_ss_ratio 0.5 [0c 0q 0f 0s 0p], net.core.skb_defer_max 0.5 [0c 0q 0f 0s 0p], kernel.core_file_note_size_limit 0.4 [0c 0q 0f 0s 0p], net.ipv4.vs.sync_qlen_max 0.2 [0c 0q 0f 0s 0p], kernel.kexec_load_limit_panic 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

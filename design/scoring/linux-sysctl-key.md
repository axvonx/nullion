# Scoring: linux-sysctl-key (Name a Linux sysctl key)

315 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 48 (15%) | 48 | 0 |
| leak | 1 (0%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 264 (84%) | 264 | 0 |

Same tier as today: 315/315 (100%).

## Off-by-one (2)

vm.swappiness 3.5 [0c 12q 0f 0s 43p], net.ipv4.ip_forward 3.5 [0c 0q 0f 0s 13p]

## Null pointer exception (48)

fs.file-max 3.3 [0c 0q 0f 0s 2p], kernel.randomize_va_space 3.1 [0c 0q 0f 0s 2p], kernel.hostname 2.9 [0c 0q 0f 0s 0p], drop_caches 2.9 [0c 0q 0f 0s 17p], kernel.printk 2.9 [0c 0q 0f 0s 0p], net.ipv4.tcp_syncookies 2.9 [604c 0q 0f 0s 0p], kernel.osrelease 2.8 [0c 0q 1f 0s 0p], vm.overcommit_memory 2.8 [0c 0q 0f 0s 15p], kernel.panic 2.8 [5594c 492q 3f 0s 2p], net.core.somaxconn 2.8 [0c 0q 0f 0s 0p], net.ipv4.tcp_keepalive_time 2.8 [0c 0q 0f 0s 2p], kernel.core_pattern 2.6 [0c 0q 0f 0s 0p], vm.dirty_ratio 2.6 [0c 0q 0f 0s 3p], net.ipv4.tcp_congestion_control 2.6 [0c 0q 0f 0s 4p], vm.min_free_kbytes 2.6 [0c 0q 0f 0s 5p], kernel.panic_on_oops 2.6 [0c 0q 0f 0s 0p], net.ipv4.ip_local_port_range 2.6 [0c 0q 0f 0s 0p], vm.max_map_count 2.5 [0c 0q 0f 0s 2p], printk 2.5 [0c 95q 0f 0s 0p], kernel.pid_max 2.5 [0c 0q 0f 0s 0p], net.ipv4.tcp_tw_reuse 2.5 [0c 0q 0f 0s 1p], net.ipv4.tcp_max_syn_backlog 2.5 [0c 0q 0f 0s 0p], net.core.rmem_max 2.4 [0c 0q 0f 0s 2p], net.ipv6.conf.all.disable_ipv6 2.4 [0c 0q 0f 0s 3p], fs.file-nr 2.4 [0c 0q 0f 0s 0p], net.ipv4.tcp_rmem 2.4 [0c 0q 0f 0s 1p], net.ipv4.tcp_sack 2.4 [0c 0q 0f 0s 0p], kernel.ctrl-alt-del 2.4 [0c 0q 0f 0s 0p], vm.dirty_background_ratio 2.4 [0c 0q 0f 0s 3p], net.ipv4.tcp_fin_timeout 2.3 [0c 0q 0f 0s 0p], net.ipv4.tcp_timestamps 2.3 [0c 0q 0f 0s 0p], fs.nr_open 2.3 [0c 0q 0f 0s 0p], net.ipv4.conf.all.rp_filter 2.3 [0c 0q 0f 0s 5p], dirty_bytes 2.2 [0c 0q 0f 0s 2p], vm.nr_hugepages 2.2 [0c 0q 0f 0s 3p], vm.overcommit_ratio 2.2 [0c 0q 0f 0s 9p], vm.vfs_cache_pressure 2.2 [0c 0q 0f 0s 3p], net.ipv4.tcp_window_scaling 2.2 [0c 0q 0f 0s 0p], net.ipv4.tcp_wmem 2.2 [0c 0q 0f 0s 2p], net.ipv4.conf.all.send_redirects 2.2 [0c 0q 0f 0s 0p], net.ipv4.icmp_echo_ignore_all 2.1 [0c 0q 0f 0s 0p], kernel.threads-max 2.1 [0c 0q 0f 0s 0p], kernel.shmmax 2.1 [0c 8q 0f 0s 0p], net.core.wmem_max 2.1 [0c 0q 0f 0s 2p], net.core.rmem_default 2.1 [0c 0q 0f 0s 1p], net.core.default_qdisc 2.0 [0c 0q 0f 0s 1p], kernel.random.entropy_avail 2.0 [0c 0q 0f 0s 0p], kernel.panic_on_warn 2.0 [0c 0q 0f 0s 0p]

## Memory leak (1)

kernel.modprobe 1.6 [0c 208q 0f 0s 0p]

## Race condition (0)



## Heisenbug (264)

net.ipv6.conf.all.forwarding 2.0 [0c 0q 0f 0s 1p], printk_ratelimit 2.0 [0c 0q 0f 0s 0p], net.ipv4.tcp_fastopen 1.9 [504c 0q 0f 0s 0p], kernel.random.boot_id 1.9 [0c 0q 0f 0s 0p], net.netfilter.nf_conntrack_max 1.9 [0c 0q 0f 0s 1p], kernel.dmesg_restrict 1.9 [0c 0q 0f 0s 0p], net.ipv4.ip_unprivileged_port_start 1.9 [0c 0q 0f 0s 4p], kernel.kptr_restrict 1.9 [0c 0q 0f 0s 0p], kernel.random.uuid 1.9 [0c 0q 0f 0s 1p], net.core.wmem_default 1.9 [0c 0q 0f 0s 1p], net.ipv4.tcp_ecn 1.9 [0c 0q 0f 0s 0p], kernel.watchdog 1.8 [0c 0q 16f 0s 0p], fs.inotify.max_user_watches 1.8 [0c 0q 0f 0s 4p], dirty_background_bytes 1.8 [0c 0q 0f 0s 2p], kernel.tainted 1.8 [0c 0q 0f 0s 0p], kernel.modules_disabled 1.8 [0c 0q 0f 0s 3p], vm.overcommit_kbytes 1.8 [0c 0q 0f 0s 0p], kernel.perf_event_paranoid 1.8 [0c 0q 0f 0s 0p], net.ipv4.conf.all.log_martians 1.7 [0c 0q 0f 0s 0p], kernel.panic_print 1.7 [0c 0q 0f 0s 0p], vm.oom_dump_tasks 1.7 [0c 0q 0f 0s 0p], net.ipv4.tcp_max_tw_buckets 1.7 [0c 0q 0f 0s 0p], fs.protected_symlinks 1.7 [0c 0q 0f 0s 0p], hung_task_warnings 1.7 [0c 0q 0f 0s 0p], kernel.yama.ptrace_scope 1.7 [0c 0q 0f 0s 8p], vm.panic_on_oom 1.7 [0c 0q 0f 0s 2p], vm.oom_kill_allocating_task 1.7 [0c 0q 0f 0s 4p], kernel.msgmni 1.6 [0c 0q 0f 0s 0p], kernel.msgmax 1.6 [0c 0q 0f 0s 0p], kernel.warn_limit 1.6 [0c 0q 0f 0s 0p], net.ipv4.icmp_echo_ignore_broadcasts 1.6 [0c 0q 0f 0s 0p], vm.mmap_min_addr 1.6 [0c 0q 0f 0s 2p], vm.page-cluster 1.6 [0c 0q 0f 0s 6p], net.core.netdev_max_backlog 1.6 [0c 0q 0f 0s 0p], net.ipv6.icmp.ratelimit 1.6 [0c 0q 0f 0s 0p], kernel.numa_balancing 1.6 [0c 0q 0f 0s 0p], kernel.acct 1.6 [0c 0q 15f 0s 0p], net.bridge.bridge-nf-call-iptables 1.5 [0c 0q 0f 0s 0p], net.ipv4.conf.all.arp_announce 1.5 [0c 0q 0f 0s 0p], net.ipv4.ip_nonlocal_bind 1.5 [0c 0q 0f 0s 1p], net.netfilter.nf_conntrack_count 1.5 [0c 0q 0f 0s 0p], protected_fifos 1.5 [0c 0q 0f 0s 0p], kernel.hung_task_timeout_secs 1.4 [0c 0q 0f 0s 0p], vm.mmap_rnd_bits 1.4 [0c 0q 0f 0s 1p], kernel.watchdog_thresh 1.4 [0c 0q 0f 0s 0p], net.ipv4.conf.all.accept_source_route 1.4 [0c 0q 0f 0s 0p], net.ipv6.bindv6only 1.4 [0c 0q 0f 0s 1p], protected_hardlinks 1.4 [0c 0q 0f 0s 1p], net.ipv6.conf.all.accept_ra 1.4 [0c 0q 0f 0s 0p], net.core.netdev_budget 1.4 [0c 0q 0f 0s 0p], net.netfilter.nf_conntrack_tcp_timeout_established 1.4 [0c 0q 0f 0s 0p], kernel.shmall 1.4 [0c 0q 0f 0s 0p], fs.protected_hardlinks 1.3 [0c 0q 0f 0s 1p], unaligned-trap 1.3 [0c 0q 0f 0s 0p], dev.cdrom.autoeject 1.3 [0c 0q 0f 0s 0p], kernel.shmmni 1.3 [0c 0q 0f 0s 0p], user.max_user_namespaces 1.3 [0c 0q 0f 0s 2p], net.ipv4.conf.all.arp_ignore 1.3 [0c 0q 0f 0s 1p], core_uses_pid 1.3 [0c 0q 0f 0s 0p], kernel.oops_limit 1.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

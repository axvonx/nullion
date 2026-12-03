# Name a Linux sysctl key
id: linux-sysctl-key · domain: os-systems · status: approved
> Any dotted tunable name that appears under /proc/sys and is documented in the kernel Documentation/admin-guide or sysctl.conf references.

## Off-by-one
- net.ipv4.ip_forward | /proc/sys/net/ipv4/ip_forward | ip_forward | ipv4.ip_forward (auto)
- vm.swappiness | vm_swappiness | /proc/sys/vm/swappiness | swappiness (auto)

## Works on my machine
- kernel.sysrq | /proc/sys/kernel/sysrq

## Null pointer exception
- kernel.pid_max | /proc/sys/kernel/pid_max | pid_max (auto)
- net.core.rmem_max | /proc/sys/net/core/rmem_max | rmem_max (auto)
- net.core.wmem_max | /proc/sys/net/core/wmem_max | wmem_max (auto)
- kernel.randomize_va_space | randomize_va_space | /proc/sys/kernel/randomize_va_space (auto)
- vm.overcommit_memory | overcommit_memory | /proc/sys/vm/overcommit_memory (auto)
- net.core.somaxconn | somaxconn (auto)
- vm.max_map_count | max_map_count (auto)
- kernel.core_pattern | core_pattern (auto)
- kernel.panic | /proc/sys/kernel/panic | panic (auto)
- fs.file-max | /proc/sys/fs/file-max | file-max (auto)
- vm.dirty_ratio | /proc/sys/vm/dirty_ratio | dirty_ratio (auto)
- vm.dirty_background_ratio | /proc/sys/vm/dirty_background_ratio | dirty_background_ratio (auto)
- net.ipv4.tcp_syncookies | /proc/sys/net/ipv4/tcp_syncookies | tcp_syncookies | syncookies (auto)
- vm.nr_hugepages (auto)
- vm.vfs_cache_pressure | vfs_cache_pressure (auto)
- net.ipv4.tcp_tw_reuse | tw_reuse (auto)
- net.ipv4.tcp_keepalive_time (auto)
- kernel.printk (auto)
- net.ipv4.ip_local_port_range | ip_local_port_range (auto)
- net.ipv4.tcp_timestamps (auto)
- net.ipv4.icmp_echo_ignore_all (auto)
- vm.overcommit_ratio | /proc/sys/vm/overcommit_ratio (auto)
- vm.min_free_kbytes | min_free_kbytes (auto)
- net.core.default_qdisc | default_qdisc (auto)
- fs.nr_open (auto)

## Race condition
- kernel.io_uring_disabled (auto)

## Heisenbug
- kernel.hung_task_panic | /proc/sys/kernel/hung_task_panic (auto)
- kernel.softlockup_panic | /proc/sys/kernel/softlockup_panic (auto)
- kernel.sched_util_clamp_max | /proc/sys/kernel/sched_util_clamp_max (auto)
- vm.min_unmapped_ratio | /proc/sys/vm/min_unmapped_ratio (auto)
- vm.min_slab_ratio | /proc/sys/vm/min_slab_ratio (auto)
- vm.lowmem_reserve_ratio | /proc/sys/vm/lowmem_reserve_ratio (auto)
- net.ipv4.tcp_challenge_ack_limit | /proc/sys/net/ipv4/tcp_challenge_ack_limit (auto)
- net.ipv4.tcp_pacing_ss_ratio | /proc/sys/net/ipv4/tcp_pacing_ss_ratio (auto)
- net.ipv4.tcp_pacing_ca_ratio | /proc/sys/net/ipv4/tcp_pacing_ca_ratio (auto)
- net.core.optmem_max | /proc/sys/net/core/optmem_max (auto)
- kernel.core_pipe_limit | /proc/sys/kernel/core_pipe_limit (auto)
- kernel.core_file_note_size_limit | /proc/sys/kernel/core_file_note_size_limit (auto)
- kernel.oops_limit | /proc/sys/kernel/oops_limit (auto)
- kernel.kexec_load_limit_panic | /proc/sys/kernel/kexec_load_limit_panic (auto)
- net.core.skb_defer_max | /proc/sys/net/core/skb_defer_max (auto)
- kernel.yama.ptrace_scope | ptrace_scope (auto)
- kernel.perf_event_paranoid | perf_event_paranoid (auto)
- net.netfilter.nf_conntrack_expect_max | /proc/sys/net/netfilter/nf_conntrack_expect_max (auto)
- kernel.unprivileged_bpf_disabled | unprivileged_bpf_disabled (auto)
- vm.page-cluster (auto)
- vm.watermark_scale_factor (auto)
- kernel.ftrace_dump_on_oops (auto)
- kernel.modules_disabled | modules_disabled (auto)
- net.ipv4.tcp_rfc1337 (auto)
- fs.pipe-max-size (auto)
- fs.aio-max-nr (auto)
- user.max_ipc_namespaces (auto)
- abi.vsyscall32 (auto)
- debug.exception-trace (auto)
- dev.cdrom.lock (auto)
- dev.tty.ldisc_autoload (auto)
- fs.inotify.max_user_watches | max_user_watches | inotify max_user_watches | /proc/sys/fs/inotify/max_user_watches (auto)
- net.netfilter.nf_conntrack_max | /proc/sys/net/netfilter/nf_conntrack_max | nf_conntrack_max | ip_conntrack_max (auto)
- vm.panic_on_oom | panic_on_oom (auto)
- kernel.kptr_restrict | kptr_restrict (auto)
- kernel.dmesg_restrict | dmesg_restrict (auto)
- fs.suid_dumpable | suid_dumpable (auto)
- vm.mmap_min_addr | mmap_min_addr (auto)
- net.ipv4.tcp_fastopen | /proc/sys/net/ipv4/tcp_fastopen (auto)
- kernel.hung_task_timeout_secs (auto)
- net.core.netdev_max_backlog | netdev_max_backlog (auto)
- fs.protected_symlinks | protected_symlinks (auto)
- user.max_user_namespaces (auto)
- vm.zone_reclaim_mode | zone_reclaim_mode (auto)
- vm.oom_kill_allocating_task | oom_kill_allocating_task (auto)
- kernel.nmi_watchdog | nmi_watchdog (auto)
- net.ipv4.tcp_mtu_probing (auto)
- net.core.bpf_jit_enable | bpf_jit_enable (auto)
- kernel.hardlockup_panic | /proc/sys/kernel/hardlockup_panic (auto)
- kernel.unknown_nmi_panic | /proc/sys/kernel/unknown_nmi_panic (auto)

## Bit Flip
- net.ipv4.vs.sync_qlen_max | /proc/sys/net/ipv4/vs/sync_qlen_max

## Inbox
- kernel.ctrl-alt-del (suggested: race)

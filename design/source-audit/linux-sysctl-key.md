# Source audit: linux-sysctl-key (Name a Linux sysctl key)

Status draft, 80 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## vm · ~18 in bank · 10 verified missing

Missing: vm.dirty_expire_centisecs, vm.dirty_writeback_centisecs, vm.drop_caches, vm.compact_memory, vm.numa_balancing, vm.admin_reserve_kbytes, vm.user_reserve_kbytes, vm.oom_dump_tasks, vm.stat_interval, vm.dirty_bytes

- ✗ local `kernel/linux-src/Documentation/admin-guide/sysctl/vm.rst`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux Documentation/admin-guide/sysctl`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: abi, crypto, debug, fs, kernel, net, sunrpc, user, vm, xen

## kernel · ~24 in bank · 10 verified missing

Missing: kernel.shmmax, kernel.shmall, kernel.threads-max, kernel.sem, kernel.msgmax, kernel.sched_rt_runtime_us, kernel.sched_autogroup_enabled, kernel.hostname, kernel.tainted, kernel.acct

- ✗ local `kernel/linux-src/Documentation/admin-guide/sysctl/kernel.rst`: no such path under ~/nullion-corpora
- ✓ local `kernel/linux-src/kernel/sysctl.c`: a file (41042 bytes) naming 0 of the missing: needs an extract regex to harvest

## net.ipv4 · ~14 in bank · 10 verified missing

Missing: net.ipv4.tcp_syn_retries, net.ipv4.tcp_fin_timeout, net.ipv4.tcp_max_syn_backlog, net.ipv4.tcp_congestion_control, net.ipv4.tcp_rmem, net.ipv4.tcp_wmem, net.ipv4.tcp_sack, net.ipv4.tcp_keepalive_intvl, net.ipv4.tcp_keepalive_probes, net.ipv4.tcp_retries2

- ✗ local `kernel/linux-src/Documentation/networking/ip-sysctl.rst`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux Documentation/networking`: 128 entries, 0 already in the bank, 128 new (shares almost nothing with the bank: probably not a list of this category). New: 6lowpan, af xdp, alias, arcnet hardware, arcnet, atm, bareudp, batman adv, bonding, bridge

## net.core · ~8 in bank · 10 verified missing

Missing: net.core.rmem_default, net.core.wmem_default, net.core.netdev_budget, net.core.netdev_budget_usecs, net.core.busy_poll, net.core.busy_read, net.core.message_cost, net.core.dev_weight, net.core.bpf_jit_harden, net.core.bpf_jit_limit

- ✗ local `kernel/linux-src/Documentation/admin-guide/sysctl/net.rst`: no such path under ~/nullion-corpora
- ✓ local `kernel/linux-src/net/core/sysctl_net_core.c`: a file (21042 bytes) naming 0 of the missing: needs an extract regex to harvest

## fs · ~7 in bank · 10 verified missing

Missing: fs.file-nr, fs.inode-nr, fs.dentry-state, fs.protected_hardlinks, fs.protected_fifos, fs.protected_regular, fs.inotify.max_user_instances, fs.epoll.max_user_watches, fs.leases-enable, fs.mqueue.msg_max

- ✗ local `kernel/linux-src/Documentation/admin-guide/sysctl/fs.rst`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux Documentation/admin-guide/sysctl`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: abi, crypto, debug, fs, kernel, net, sunrpc, user, vm, xen

## user · ~2 in bank · 6 verified missing

Missing: user.max_net_namespaces, user.max_pid_namespaces, user.max_uts_namespaces, user.max_mnt_namespaces, user.max_cgroup_namespaces, user.max_time_namespaces

- ✗ local `kernel/linux-src/Documentation/admin-guide/sysctl/user.rst`: no such path under ~/nullion-corpora
- ✓ local `kernel/linux-src/kernel/user_namespace.c`: a file (37547 bytes) naming 0 of the missing: needs an extract regex to harvest

## debug · ~1 in bank · 1 verified missing

Missing: debug.kprobes-optimization

- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/sysctl/index.html`: HTTP 200, 16114 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `torvalds/linux Documentation/admin-guide/sysctl`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: abi, crypto, debug, fs, kernel, net, sunrpc, user, vm, xen

## kernel.yama · ~1 in bank · 0 verified missing

- ✗ local `kernel/linux-src/Documentation/admin-guide/LSM/Yama.rst`: no such path under ~/nullion-corpora
- ✗ local `kernel/linux-src/security/yama/yama_lsm.c`: no such path under ~/nullion-corpora

## abi · ~1 in bank · 0 verified missing

- ✗ local `kernel/linux-src/Documentation/admin-guide/sysctl/abi.rst`: no such path under ~/nullion-corpora

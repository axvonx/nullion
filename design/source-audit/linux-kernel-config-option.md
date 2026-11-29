# Source audit: linux-kernel-config-option (Name a Linux kernel config option)

Status draft, 229 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## memory · ~22 in bank · 10 verified missing

Missing: CONFIG_MEMCG, CONFIG_ZONE_DMA, CONFIG_HUGETLB_PAGE, CONFIG_MIGRATION, CONFIG_SPARSEMEM_VMEMMAP, CONFIG_MEMORY_HOTREMOVE, CONFIG_ZONE_DEVICE, CONFIG_PAGE_REPORTING, CONFIG_HMM_MIRROR, CONFIG_IDLE_PAGE_TRACKING

- ✓ github `torvalds/linux mm`: 159 entries, 17 already in the bank, 142 new. New: Kconfig, Kconfig, alloc tag, arch numa, backing dev, balloon, bpf memcontrol, char mem, cma debug, cma sysfs
- ✓ local `kernel/linux-src/mm`: 136 entries, 15 already in the bank, 121 new. New: gup test, filemap, shrinker debug, percpu km, page frag cache, slab common, pgtable generic, char mem, cma debug, bpf memcontrol

## security · ~17 in bank · 10 verified missing

Missing: CONFIG_STACKPROTECTOR_STRONG, CONFIG_RANDOMIZE_BASE, CONFIG_HARDENED_USERCOPY, CONFIG_FORTIFY_SOURCE, CONFIG_STRICT_KERNEL_RWX, CONFIG_SECURITY_DMESG_RESTRICT, CONFIG_RETPOLINE, CONFIG_SHADOW_CALL_STACK, CONFIG_INIT_ON_ALLOC_DEFAULT_ON, CONFIG_SECURITY_YAMA

- ✓ github `torvalds/linux security`: 26 entries, 12 already in the bank, 14 new. New: Kconfig, Kconfig.hardening, commoncap, commoncap test, device cgroup, inode, integrity, keys, lsm audit, lsm init
- ✓ local `kernel/linux-src/security`: 14 entries, 10 already in the bank, 4 new. New: Kconfig, Kconfig.hardening, integrity, keys

## scheduling and preemption · ~9 in bank · 10 verified missing

Missing: CONFIG_PREEMPT, CONFIG_PREEMPT_DYNAMIC, CONFIG_PREEMPT_VOLUNTARY, CONFIG_SCHED_SMT, CONFIG_FAIR_GROUP_SCHED, CONFIG_RT_GROUP_SCHED, CONFIG_NO_HZ_FULL, CONFIG_HIGH_RES_TIMERS, CONFIG_IOSCHED_DEADLINE, CONFIG_BFQ_GROUP_IOSCHED

- ✓ local `kernel/linux-src/kernel/Kconfig.preempt`: a file (7164 bytes) naming 3 of the missing (CONFIG_PREEMPT, CONFIG_PREEMPT_DYNAMIC, CONFIG_PREEMPT_VOLUNTARY): needs an extract regex to harvest
- ~ github `torvalds/linux kernel/sched`: 41 entries, 2 already in the bank, 39 new (shares almost nothing with the bank: probably not a list of this category). New: autogroup, autogroup, build policy, build utility, clock, completion, core, core sched, cpuacct, cpudeadline
- ✓ github `torvalds/linux block`: 78 entries, 4 already in the bank, 74 new. New: Kconfig, Kconfig.iosched, badblocks, bdev, bfq cgroup, bfq iosched, bfq iosched, bfq wf2q, bio integrity auto, bio integrity fs

## networking · ~41 in bank · 10 verified missing

Missing: CONFIG_NET, CONFIG_INET, CONFIG_VXLAN, CONFIG_MACVLAN, CONFIG_IPVLAN, CONFIG_BONDING, CONFIG_TEAM, CONFIG_PPP, CONFIG_IP_VS, CONFIG_TCP_CONG_BBR

- ✓ github `torvalds/linux net`: 72 entries, 37 already in the bank, 35 new. New: 802, Kconfig, Kconfig, can, compat, core, dcb, devlink, devres, dns resolver
- ✓ local `kernel/linux-src/net`: 72 entries, 37 already in the bank, 35 new. New: Kconfig, can, strparser, llc, compat, core, vmw vsock, dcb, mac802154, handshake
- ~ github `torvalds/linux net/sched`: 82 entries, 0 already in the bank, 82 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, act api, act bpf, act connmark, act csum, act ct, act ctinfo, act gact, act gate, act ife

## filesystems · ~70 in bank · 10 verified missing

Missing: CONFIG_VFAT_FS, CONFIG_MSDOS_FS, CONFIG_NTFS3_FS, CONFIG_SYSV_FS, CONFIG_BFS_FS, CONFIG_FSCACHE, CONFIG_DLM, CONFIG_ZISOFS, CONFIG_NFS_V4, CONFIG_EXT4_FS

- ✓ github `torvalds/linux fs`: 154 entries, 64 already in the bank, 90 new. New: Kconfig, Kconfig.binfmt, aio, anon inodes, attr, backing file, bad inode, binfmt elf, binfmt elf fdpic, binfmt flat
- ✓ local `kernel/linux-src/fs`: 151 entries, 64 already in the bank, 87 new. New: super, proc, eventpoll, bpf fs kfuncs, file table, notify, fs pin, buffer, splice, sysctls
- ✓ local `refs/wikipedia-lists/Comparison_of_file_systems.json`: a file (172086 bytes) naming 0 of the missing: needs an extract regex to harvest

## containers · ~9 in bank · 10 verified missing

Missing: CONFIG_CGROUP_PIDS, CONFIG_CGROUP_DEVICE, CONFIG_CGROUP_SCHED, CONFIG_NET_NS, CONFIG_UTS_NS, CONFIG_IPC_NS, CONFIG_TIME_NS, CONFIG_BLK_CGROUP, CONFIG_CGROUP_HUGETLB, CONFIG_CGROUP_RDMA

- ~ local `kernel/linux-src/init`: 12 entries, 1 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: do mounts rd, do mounts, do mounts initrd, initramfs test, version timestamp, Kconfig, init task, main, calibrate, version
- ✓ github `torvalds/linux kernel/cgroup`: 15 entries, 3 already in the bank, 12 new. New: cgroup internal, cgroup v1, cpuset internal, cpuset v1, debug, dmem, legacy freezer, misc, namespace, pids

## debugging and tracing · ~33 in bank · 10 verified missing

Missing: CONFIG_DEBUG_INFO, CONFIG_SCHED_DEBUG, CONFIG_PROVE_LOCKING, CONFIG_DEBUG_LIST, CONFIG_DEBUG_ATOMIC_SLEEP, CONFIG_FAULT_INJECTION, CONFIG_LATENCYTOP, CONFIG_DEBUG_VM, CONFIG_KPROBE_EVENTS, CONFIG_UPROBE_EVENTS

- ~ local `kernel/linux-src/kernel/trace`: 67 entries, 2 already in the bank, 65 new (shares almost nothing with the bank: probably not a list of this category). New: events hist, btf, sched switch, simple ring buffer, trace, kprobe selftest, power traces, irqsoff, events, nop
- ~ github `torvalds/linux kernel/trace`: 85 entries, 2 already in the bank, 83 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, bpf trace, bpf trace, error report traces, fgraph, fprobe, ftrace internal, kprobe event gen test, pid list, pid list
- ✓ local `refs/linux-ftrace-tracers.txt`: a file (133 bytes) naming 0 of the missing: needs an extract regex to harvest

## boot and power · ~11 in bank · 10 verified missing

Missing: CONFIG_PM, CONFIG_PM_SLEEP, CONFIG_CPU_IDLE, CONFIG_PM_DEVFREQ, CONFIG_EFI_STUB, CONFIG_CPU_FREQ_GOV_ONDEMAND, CONFIG_INTEL_IDLE, CONFIG_APM, CONFIG_CRASH_DUMP, CONFIG_RELOCATABLE

- ✓ local `kernel/linux-src/kernel/power`: 17 entries, 3 already in the bank, 14 new. New: em netlink autogen, energy model, process, wakelock, user, em netlink, Kconfig, qos, snapshot, console
- ✓ github `torvalds/linux kernel/power`: 20 entries, 3 already in the bank, 17 new. New: Kconfig, autosleep, console, em netlink, em netlink, em netlink autogen, em netlink autogen, energy model, main, power
- ✓ github `torvalds/linux drivers/acpi`: 98 entries, 3 already in the bank, 95 new. New: Kconfig, ac, acpi adxl, acpi apd, acpi configfs, acpi dbg, acpi extlog, acpi ffh, acpi fpdt, acpi ipmi

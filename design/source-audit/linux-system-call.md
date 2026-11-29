# Source audit: linux-system-call (Name a Linux system call)

Status approved, 440 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Credentials, security, namespaces and mounts · ~35 in bank · 10 verified missing

Missing: landlock_create_ruleset, landlock_add_rule, landlock_restrict_self, fsopen, fsconfig, fsmount, fspick, move_mount, open_tree, statmount

- ~ local `kernel/linux-src/security/landlock`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/security/keys`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, keys
- ✓ local `kernel/linux-src/fs/fsopen.c`: a file (11785 bytes) naming 3 of the missing (fsopen, fsconfig, fspick): needs an extract regex to harvest

## Memory management · ~35 in bank · 4 verified missing

Missing: mseal, cachestat, map_shadow_stack, set_mempolicy_home_node

- ✓ local `kernel/linux-src/mm`: 136 entries, 10 already in the bank, 126 new; lists 1 of the missing (mseal). New: gup test, filemap, shrinker debug, percpu km, page frag cache, slab common, pgtable generic, char mem, cma debug, bpf memcontrol
- ✗ local `kernel/linux-src/fs/userfaultfd.c`: no such path under ~/nullion-corpora

## Multiplexing, IPC and async I/O · ~40 in bank · 4 verified missing

Missing: io_uring_setup, io_uring_enter, io_uring_register, io_pgetevents

- ~ local `kernel/linux-src/io_uring`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ✓ local `kernel/linux-src/fs/eventpoll.c`: a file (85174 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✗ local `kernel/linux-src/ipc`: no such path under ~/nullion-corpora

## Signals, futex and synchronization · ~30 in bank · 3 verified missing

Missing: futex_waitv, futex_wait, futex_wake

- ✓ local `kernel/linux-src/kernel/signal.c`: a file (136631 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `torvalds/linux kernel/futex`: 6 entries, 1 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: core, pi, requeue, syscalls, waitwake

## Paths, links and file metadata · ~55 in bank · 1 verified missing

Missing: fchmodat2

- ✓ local `kernel/linux-src/fs/stat.c`: a file (27312 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `kernel/linux-src/fs/xattr.c`: a file (46772 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://man7.org/linux/man-pages/dir_section_2.html`: HTTP 200, 90247 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Processes, threads, scheduling and tracing · ~55 in bank · 1 verified missing

Missing: rseq

- ✓ local `kernel/linux-src/kernel/sys.c`: a file (74599 bytes) naming 1 of the missing (rseq): needs an extract regex to harvest
- ✓ github `torvalds/linux kernel/sched`: 41 entries, 3 already in the bank, 38 new. New: autogroup, autogroup, build policy, build utility, clock, completion, core, core sched, cpuacct, cpudeadline
- ~ local `kernel/linux-src/kernel/trace`: 67 entries, 1 already in the bank, 66 new (shares almost nothing with the bank: probably not a list of this category). New: ftrace, events hist, btf, sched switch, simple ring buffer, trace, kprobe selftest, power traces, irqsoff, events

## Architecture-specific and legacy · ~50 in bank · 1 verified missing

Missing: riscv_flush_icache

- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: 32, 64
- ✓ local `kernel/linux-src/include/uapi/asm-generic/unistd.h`: a file (32020 bytes) naming 0 of the missing: needs an extract regex to harvest

## File I/O and descriptors · ~60 in bank · 0 verified missing

- ✓ local `kernel/linux-src/fs`: 151 entries, 15 already in the bank, 136 new. New: super, xfs, proc, eventpoll, btrfs, orangefs, 9p, verity, omfs, bpf fs kfuncs
- ✓ url `https://man7.org/linux/man-pages/dir_section_2.html`: HTTP 200, 90247 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Networking and sockets · ~25 in bank · 0 verified missing

- ✓ local `kernel/linux-src/net/socket.c`: a file (96950 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `torvalds/linux net/core`: 75 entries, 0 already in the bank, 75 new (shares almost nothing with the bank: probably not a list of this category). New: bpf ksock, bpf sk storage, datagram, dev, dev, dev addr lists, dev addr lists test, dev api, dev ioctl, devmem

## Clocks, timers and system administration · ~30 in bank · 0 verified missing

- ~ local `kernel/linux-src/kernel/time`: 34 entries, 1 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: ntp, timekeeping debug, test udelay, sleep timeout, timer, timecounter, timer migration, tick broadcast, posix cpu timers, posix stubs
- ~ local `kernel/linux-src/kernel/module`: 17 entries, 1 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: tree lookup, decompress, tracking, strict rwx, signing, Kconfig, stats, kdb, procfs, main
- ✓ local `kernel/linux-src/kernel/reboot.c`: a file (36962 bytes) naming 0 of the missing: needs an extract regex to harvest

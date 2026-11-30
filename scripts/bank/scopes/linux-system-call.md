# Scope: Name a Linux system call
id: linux-system-call · by: claude (draft: the owner may veto any line)

A system call is the kernel entry point through which a Linux program asks the kernel for a service: files, processes, memory, signals, sockets, time, security, and more. The prompt accepts any call documented in Linux man-pages section 2 or listed in the kernel's syscall table for any architecture, including calls that exist on only one CPU family. Players name the call by its plain name.

## Sub-kinds
- file and I/O: read, openat, lseek, fsync, io_uring_enter
- processes and threads: fork, clone3, execve, wait4, exit_group
- memory: mmap, brk, mprotect, madvise, remap_file_pages
- signals: rt_sigaction, kill, rt_sigreturn, signalfd4
- networking: socket, bind, accept4, sendmmsg
- IPC and synchronisation: futex, msgget, semop, shmat, eventfd2, mq_open
- time, timers and scheduling: clock_nanosleep, timerfd_create, sched_setaffinity, sched_yield
- security and credentials: setuid, capset, prctl, seccomp, landlock_create_ruleset
- mounts and namespaces: mount, pivot_root, fsopen, unshare, setns
- kernel and modules: init_module, bpf, kexec_load
- architecture-specific: subpage_prot (PowerPC), arch_prctl (x86-64), modify_ldt (x86)

## In
- Any syscall in man-pages section 2 or the kernel syscall table, for any architecture, including architecture-specific ones such as subpage_prot and arch_prctl.
- Retired, deprecated or stubbed calls that remain listed there, such as uselib and afs_syscall.
- The call named by its plain name, as futex, not as a kernel-internal symbol.

## Out
- libc wrappers and functions that are not syscalls: printf, malloc, fopen, pthread_create.
- Kernel-internal helpers never exposed to userspace: do_fork, copy_from_user.
- Constants, flags, errno values and structs: O_CREAT, EINTR, struct stat.
- ioctl request codes and syscall numbers: TCGETS, FIONREAD, __NR_read.
- Calls that exist only on non-Linux kernels: kqueue, NtCreateFile.
- Tools that trace or filter calls: strace, seccomp profiles.

## Examples
- off-by-one: read
- npe: mmap
- leak: ioctl
- race: clone
- heisenbug: io_uring_setup

# Scope: Name a Linux sysctl key
id: linux-sysctl-key · by: claude (draft: the owner may veto any line)

A tunable kernel parameter, named by its dotted key as documented in the kernel's `Documentation/admin-guide/sysctl/` and the `sysctl(8)` man page, with its `/proc/sys/` path form counting as the same key. The sysctl key is the answer itself, so the bank's usual "config symbols never count" rule does not apply here. Keys are accepted from every subtree (`kernel`, `vm`, `net`, `fs`, `user`, `abi`, `debug`, `dev`) and for any architecture, as long as a current kernel or its docs name the key.

## Sub-kinds
- vm: memory management keys such as `vm.swappiness`, `vm.overcommit_memory`, `vm.dirty_ratio`, `vm.min_free_kbytes`
- kernel: core behaviour such as `kernel.panic`, `kernel.sysrq`, `kernel.pid_max`, `kernel.randomize_va_space`, `kernel.hung_task_panic`
- kernel.yama: the Yama LSM's keys, such as `kernel.yama.ptrace_scope`
- net.ipv4: IPv4 stack keys such as `net.ipv4.ip_forward`, `net.ipv4.tcp_syncookies`, `net.ipv4.tcp_fastopen`
- net.core: socket and device-queue keys such as `net.core.somaxconn`, `net.core.rmem_max`
- fs: filesystem keys such as `fs.file-max`, `fs.inotify.max_user_watches`, `fs.protected_symlinks`, `fs.suid_dumpable`
- user: per-user limits such as `user.max_user_namespaces`
- abi and debug: architecture and debugging keys such as `abi.vsyscall32`, `debug.exception-trace`, `dev.cdrom.lock` for device-specific sysctls

## In
- Any dotted key a kernel defines under `/proc/sys/`, under any subtree, on any architecture.
- The key in its dotted form (`vm.swappiness`) or its path form (`/proc/sys/vm/swappiness`), both as one key.
- Keys that appear in kernel docs, man pages, or the kernel's own sysctl table, even if only in one architecture's documentation.

## Out
- Commands and programs: `sysctl`, `sysctl -w`, `sysctl(8)`, `sysctl.d`, `sysctl.conf`, `/etc/sysctl.d/*.conf` file names.
- The syscall or API: `sysctl(2)`, `sysctl()` as a function, `prctl`, `ioctl` calls.
- Values and settings: `1`, `0`, `100`, `vm.swappiness=10`, `net.ipv4.ip_forward = 1`.
- Per-instance paths: `net.ipv4.conf.eth0.rp_filter`, `dev.raid.speed_limit_min` per array, or a PID. Name the key, not the instance.
- Kernel module parameters under `/sys/module/<mod>/parameters/` and boot command-line options (`mitigations=`, `transparent_hugepage=`), which are not sysctls.
- Keys that no current kernel defines, and keys from other systems (FreeBSD `kern.*`, macOS `kern.*`).

## Examples
- off-by-one: kernel.panic, vm.swappiness, net.ipv4.ip_forward, fs.file-max
- npe: kernel.randomize_va_space, vm.overcommit_memory, net.core.somaxconn, kernel.pid_max
- leak: fs.inotify.max_user_watches, vm.dirty_ratio, kernel.yama.ptrace_scope, net.ipv4.tcp_syncookies
- race: user.max_user_namespaces, fs.protected_symlinks, net.ipv4.tcp_fastopen, vm.min_free_kbytes
- heisenbug: abi.vsyscall32, debug.exception-trace, kernel.hung_task_panic

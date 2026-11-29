# Scope: Name a Linux capability
id: linux-capability · by: claude (draft: the owner may veto any line)

A named Linux kernel privilege, identified by a CAP_ name documented in capabilities(7) or the kernel docs, that splits root's all-or-nothing power into separately granted units. Counts when the answer is the CAP_ name itself, as used in the kernel, its man pages, or a real codebase, docs, or paper. Commands, API calls, capability sets, and other security mechanisms that use capabilities are out.

## Sub-kinds
- file access: bypass ownership and permission checks, e.g. CAP_DAC_OVERRIDE, CAP_DAC_READ_SEARCH, CAP_CHOWN, CAP_FOWNER, CAP_SETFCAP
- network: bind low ports, configure or sniff networks, e.g. CAP_NET_BIND_SERVICE, CAP_NET_ADMIN, CAP_NET_RAW, CAP_NET_BROADCAST
- process and identity: change or signal other processes' identity and state, e.g. CAP_SETUID, CAP_SETGID, CAP_SETPCAP, CAP_KILL, CAP_SYS_PTRACE
- system administration: broad or boot-level control, e.g. CAP_SYS_ADMIN, CAP_SYS_BOOT, CAP_SYS_TIME, CAP_SYS_MODULE, CAP_SYS_CHROOT
- resources and scheduling: limits, priority, and locking, e.g. CAP_SYS_RESOURCE, CAP_SYS_NICE, CAP_IPC_LOCK, CAP_SYS_PACCT, CAP_WAKE_ALARM
- devices and kernel interfaces: raw hardware and MAC policy, e.g. CAP_SYS_RAWIO, CAP_MKNOD, CAP_SYS_TTY_CONFIG, CAP_MAC_OVERRIDE, CAP_MAC_ADMIN
- audit and observability: logs, tracing, and checkpointing, e.g. CAP_AUDIT_WRITE, CAP_AUDIT_CONTROL, CAP_SYSLOG, CAP_BPF, CAP_PERFMON, CAP_CHECKPOINT_RESTORE

## In
- Any CAP_ name the Linux kernel defines, current or removed, as listed in capabilities(7) and the kernel source docs.
- A capability named by its CAP_ identifier, or by its short form when that is how people say it (e.g. "net_bind_service").
- Capabilities named in real codebases, distro docs, or papers, including ones added after the kernel's original set.

## Out
- Capability sets and flags: permitted, effective, inheritable, bounding, and ambient sets; securebits; no_new_privs.
- Other mechanisms: seccomp, SELinux, AppArmor, namespaces, cgroups, and non-Linux systems such as FreeBSD's Capsicum, Solaris privileges, and Windows tokens.
- Commands and tools: setcap, getcap, capsh, and Docker's --cap-add or --cap-drop flags.
- API calls and symbols: capget, capset, prctl, libcap functions such as cap_get_proc, numeric bit values, and the security.capability xattr.
- Per-instance facts: one process's capability set or one binary's file capabilities, such as ping's file caps.
- Generic terms: root, superuser, privilege, sudo, POSIX capabilities as a standard name.

## Examples
- off-by-one: CAP_KILL, CAP_CHOWN, CAP_NET_BIND_SERVICE, CAP_SYS_ADMIN, CAP_DAC_OVERRIDE
- npe: CAP_SYS_CHROOT, CAP_MKNOD, CAP_SETPCAP, CAP_AUDIT_WRITE, CAP_NET_BROADCAST
- leak: CAP_SYS_TIME, CAP_SYS_PACCT, CAP_IPC_LOCK, CAP_LEASE, CAP_BLOCK_SUSPEND
- race: CAP_WAKE_ALARM, CAP_SYS_RESOURCE, CAP_SYS_NICE, CAP_DAC_READ_SEARCH, CAP_FOWNER
- heisenbug: CAP_SYS_RAWIO, CAP_BPF, CAP_PERFMON, CAP_CHECKPOINT_RESTORE, CAP_MAC_OVERRIDE

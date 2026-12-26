var e=`# Name a Linux capability
id: linux-capability · domain: os-systems · status: approved
> Any CAP_ name defined in capabilities(7) for the current Linux kernel.

## Off-by-one
- CAP_SETUID | SETUID (auto)
- CAP_SYS_ADMIN | SYS_ADMIN (auto)

## Works on my machine

## Null pointer exception
- CAP_SETPCAP | SETPCAP (auto)
- CAP_CHOWN | CHOWN (auto)
- CAP_DAC_OVERRIDE | DAC_OVERRIDE (auto)
- CAP_KILL | KILL (auto)
- CAP_NET_ADMIN | NET_ADMIN (auto)
- CAP_NET_BIND_SERVICE | NET_BIND_SERVICE (auto)
- CAP_NET_RAW | NET_RAW (auto)
- CAP_SETGID | SETGID (auto)
- CAP_SYS_PTRACE | SYS_PTRACE (auto)
- CAP_SYS_NICE | SYS_NICE (auto)

## Memory leak
- CAP_MKNOD | MKNOD (auto)
- CAP_SYSLOG | SYSLOG (auto)

## Heisenbug
- CAP_CHECKPOINT_RESTORE | CHECKPOINT_RESTORE (auto)
- CAP_MAC_OVERRIDE | MAC_OVERRIDE (auto)
- CAP_AUDIT_WRITE | AUDIT_WRITE (auto)
- CAP_FSETID | FSETID (auto)
- CAP_LINUX_IMMUTABLE | LINUX_IMMUTABLE (auto)
- CAP_NET_BROADCAST | NET_BROADCAST (auto)
- CAP_SETFCAP | SETFCAP (auto)
- CAP_SYS_BOOT | SYS_BOOT (auto)
- CAP_SYS_CHROOT | SYS_CHROOT (auto)
- CAP_SYS_MODULE | SYS_MODULE (auto)
- CAP_SYS_TTY_CONFIG | SYS_TTY_CONFIG (auto)
- CAP_AUDIT_CONTROL | AUDIT_CONTROL (auto)
- CAP_BLOCK_SUSPEND | BLOCK_SUSPEND (auto)
- CAP_IPC_LOCK | IPC_LOCK (auto)
- CAP_IPC_OWNER | IPC_OWNER (auto)
- CAP_LEASE (auto)
- CAP_MAC_ADMIN | MAC_ADMIN (auto)
- CAP_SYS_PACCT | SYS_PACCT (auto)
- CAP_SYS_TIME | SYS_TIME (auto)
- CAP_FOWNER | FOWNER (auto)
- CAP_SYS_RESOURCE | SYS_RESOURCE (auto)
- CAP_WAKE_ALARM | WAKE_ALARM (auto)
- CAP_BPF (auto)
- CAP_PERFMON | PERFMON (auto)
- CAP_SYS_RAWIO | SYS_RAWIO (auto)
- CAP_AUDIT_READ | AUDIT_READ (auto)

## Bit Flip
- CAP_DAC_READ_SEARCH | DAC_READ_SEARCH
  note: In 2014 Sebastian Krahmer's 'shocker' exploit used CAP_DAC_READ_SEARCH and open_by_handle_at() to escape a Docker container and read the host's /etc/shadow, and Docker then dropped it from its default capabilities.
`;export{e as default};
# Scope: Name a Linux errno value
id: linux-errno · by: claude (draft: the owner may veto any line)

A named error code that a Linux kernel or C library defines as an errno macro, such as ENOENT, EAGAIN or EPROBE_DEFER. That includes the POSIX base set, Linux additions, and the kernel-internal restart and probe codes the kernel's own headers name. An alias macro that points at one of them (EWOULDBLOCK for EAGAIN) is the same answer as its target. The question is about the error values themselves: the errno variable, its accessor functions, numbers, message strings, and other systems' error names do not count.

## Sub-kinds
- POSIX base: EPERM, ENOENT, EINTR, EIO, EACCES, EEXIST, EINVAL, EPIPE, ENOMEM.
- Filesystem and storage: ENOSPC, EROFS, EXDEV, EDQUOT, ENOTEMPTY, EISDIR, ENOTDIR, ELOOP, ENAMETOOLONG.
- Networking: ECONNREFUSED, EADDRINUSE, ENETUNREACH, EHOSTUNREACH, ECONNRESET, ETIMEDOUT, EINPROGRESS.
- Processes and signals: ECHILD, ESRCH, EAGAIN (fork limits), ERESTARTSYS and ERESTARTNOHAND (kernel-internal restart codes).
- Keys and security: ENOKEY, EKEYEXPIRED, EKEYREVOKED, EKEYREJECTED, EACCES-family permission codes the LSM layer returns.
- Hardware and memory: EHWPOISON, ENODEV, ENXIO, ENOMEDIUM, EMEDIUMTYPE, EBADFD.
- Driver and kernel-internal: EPROBE_DEFER, EIOCBQUEUED, ENOIOCTLCMD, ENOTSUPP (kernel-only, distinct from ENOTSUP), ERESTART_RESTARTBLOCK.
- NFS and protocol-internal: EBADHANDLE, EBADCOOKIE, ESTALE.

## In
- Any errno macro defined in Linux's headers (`include/uapi/asm-generic/errno*.h`, `include/linux/errno.h`) or glibc's `<errno.h>`, whether user-visible or kernel-internal.
- Aliases of an errno macro (EWOULDBLOCK, EDEADLOCK, ENOTSUP): the same answer as the target, so one entry scores them.
- The `E` name as the kernel or glibc spells it, with no prefix or qualifier needed (a player who types ENOENT is right).

## Out
- The `errno` variable and its accessors (`__errno_location`, `perror`, `strerror`), and the functions that set or read it.
- Numbers (2, -EPERM as a bare integer) and message strings ("No such file or directory").
- Errno-like names defined only by other systems (ENOATTR, EAUTH, EPROCUNAVAIL, BSD and macOS codes) and Windows or Winsock codes (ERROR_FILE_NOT_FOUND, WSAECONNRESET).
- Protocol status codes that are not errno macros (HTTP 404, NFS3ERR_*, SMB status names).
- Signals (SIGPIPE, SIGSEGV), exit codes, and syscall names (open, read, ioctl).
- Config symbols and per-instance messages (a specific ENOSPC log line, a driver's own error enum).

## Examples
- off-by-one: ENOENT, EACCES, EEXIST, EPERM, EINTR
- npe: EXDEV, ENOTEMPTY, EROFS, EDQUOT, EPIPE
- leak: ENOKEY, EHWPOISON, ENOMEDIUM, EBADFD, ENOTSUPP
- race: ERESTARTSYS, ERESTARTNOHAND, EPROBE_DEFER, EIOCBQUEUED, ENOIOCTLCMD
- heisenbug: ERESTART_RESTARTBLOCK, EBADHANDLE, EBADCOOKIE, EKEYREJECTED, EMEDIUMTYPE

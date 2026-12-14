# Scope: Name a Linux device node
id: linux-device-node · by: claude (draft: the owner may veto any line)
subtitle: A fixed device file path under /dev, not numbered instances like /dev/sda1

A character or block device node under /dev that the Linux kernel or a driver creates, named by its path. Players name the node itself (its path or its documented name), not the driver, module, tool or instance that uses it. Nodes are judged by the names the kernel documents, in its devices.txt and driver docs, and by the names programs open in practice.

## Sub-kinds
- memory and kernel pseudo-devices: /dev/null, /dev/zero, /dev/full, /dev/random, /dev/urandom, /dev/kmsg, /dev/mem, /dev/kmem, /dev/port
- terminals and pseudo-terminals: /dev/tty, /dev/console, /dev/ptmx, /dev/vcs
- block and mapper control nodes: /dev/loop-control, /dev/mapper/control
- hardware and platform nodes: /dev/watchdog, /dev/rtc, /dev/hpet, /dev/nvram, /dev/hwrng, /dev/uinput, /dev/kvm
- subsystem and vendor subdirectories: /dev/input/mice, /dev/dri/renderD128, /dev/scanners/cuecat

## In
- Character or block device nodes created under /dev by the Linux kernel or a driver, including ones in subdirectories (/dev/scanners/cuecat).
- Named nodes documented in the kernel's devices.txt or driver documentation, even if rarely used.
- Nodes whose name is a fixed path rather than a number (/dev/kvm, not /dev/kvm0).
- /dev/stderr (align 2026-12-09: Universally known /dev path; fair player counts it, no owner ruling excludes.)
- /dev/stdin (align 2026-12-09: Universally known /dev path; fair player counts it, no owner ruling excludes.)
- /dev/stdout (align 2026-12-09: Universally known /dev path; fair player counts it, no owner ruling excludes.)

## Out
- Per-instance numbered nodes: /dev/sda1, /dev/tty3, /dev/pts/4, /dev/loop0, /dev/fb0.
- Sockets, FIFOs and symlinks under /dev: /dev/log, /dev/initctl, /dev/stdin, /dev/cdrom.
- Directories under /dev: /dev/shm, /dev/pts, /dev/dri, /dev/input.
- Tools and daemons that create or manage nodes: mknod, MAKEDEV, udevd.
- Entries outside /dev: /proc/kcore, /sys/class/* paths.
- Windows device names and \\.\ paths.
- Driver and module names given in place of a node path.

## Examples
- off-by-one: /dev/null, /dev/zero, /dev/console, /dev/tty, /dev/random
- npe: /dev/uinput, /dev/loop-control, /dev/watchdog, /dev/nvram, /dev/input/mice
- leak: /dev/kmsg, /dev/mem, /dev/port, /dev/kmem, /dev/hwrng
- race: /dev/ptmx, /dev/kvm, /dev/mapper/control, /dev/dri/renderD128, /dev/hpet
- heisenbug: /dev/scanners/cuecat, /dev/vcs, /dev/rtc, /dev/full, /dev/nvram

## Rulings
- 2026-12-09 · /dev/stderr is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-09 · /dev/stdin is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-09 · /dev/stdout is in · by: align (two Sonnet calls agreed) · owner may veto

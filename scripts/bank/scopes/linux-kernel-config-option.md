# Scope: Name a Linux kernel config option
id: linux-kernel-config-option · by: claude (draft: the owner may veto any line)

A named feature, subsystem or driver family that you switch on or off in the Linux kernel's configuration (`make menuconfig` or a `Kconfig` file), counted by the name its Kconfig prompt, its help text or the kernel docs use for it. Name the feature, not the `CONFIG_` symbol that controls it: `CONFIG_KASLR` is spelled as KASLR, so it scores as KASLR. Build options that aren't features (compiler flags, the defconfig, individual device models) and runtime settings (sysctls, boot parameters) don't count.

## Sub-kinds
- memory: swap, zswap, zram, transparent huge pages, KSM (kernel samepage merging), NUMA balancing
- security: SELinux, AppArmor, seccomp, KASLR (`RANDOMIZE_BASE`), Landlock, lockdown
- scheduling and preemption: preemption models (PREEMPT_RT, PREEMPT_VOLUNTARY), cgroup CPU control, autogroups
- networking: IPv6, netfilter, WireGuard, bridging, the Bluetooth stack
- filesystems: ext4, Btrfs, XFS, OverlayFS, FUSE, NFS client (each filesystem driver family is one option)
- containers: cgroups, namespaces, user namespaces, seccomp-bpf
- debugging and tracing: ftrace, kprobes, KGDB, lockdep, KCOV, KASAN, UBSAN, KFENCE
- boot and power: kexec, hibernation, modules (loadable module support), initramfs, cpufreq, ACPI

## In
- Any Kconfig option the kernel's own menus, help text or docs name as a feature, subsystem or driver family, current or long-removed.
- A filesystem, protocol stack or security framework named by its project name when that is how people say it (ext4, Btrfs, SELinux, WireGuard).
- A feature named by a well-known shorthand (KASLR, KSM, KCOV, KFENCE) or by its spelled-out form ("kernel address space layout randomization").
- An option with its `CONFIG_` prefix (CONFIG_BPF) is that option. (owner, 2026-12-27)

## Out
- Kconfig file names, make targets and tool names (`defconfig`, `menuconfig`, `Kconfig`, `oldconfig`).
- Runtime settings and knobs: sysctls (`vm.swappiness`), boot parameters (`mitigations=off`), `/proc` and `/sys` paths.
- Individual device drivers and boards (e1000e, a particular laptop's touchpad driver), except a whole driver family named as a family.
- Kconfig menu headings that group options ("General setup", "Networking support", "Processor type and features").
- Config states and values (`=y`, `=m`, built-in, modular, "disabled").
- Kernel API calls and functions (kmalloc, request_irq) and kernel version names.

## Examples
- off-by-one: IPv6, swap, ext4, cgroups, modules
- npe: KASLR, seccomp, Btrfs, zswap, kexec
- leak: zram, KSM, WireGuard, Landlock, hibernation
- race: PREEMPT_RT, OverlayFS, netfilter, kprobes, ftrace
- heisenbug: KCOV, lockdep, KFENCE, UBSAN, KGDB

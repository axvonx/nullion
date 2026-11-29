# Scope: Name a Linux kernel boot parameter
id: linux-boot-parameter · by: claude (draft: the owner may veto any line)

A keyword on the Linux kernel's command line, read at boot from GRUB, systemd-boot or an EFI stub, that changes how the kernel starts or runs: its root filesystem, consoles, memory, CPUs, security mitigations, security modules and devices. Any mainline version counts, including parameters since removed that the kernel's own documentation still names. The answer is the keyword itself, not a value, a build option or a runtime knob.

## Sub-kinds
- root and init: where the kernel finds its root and what it runs first: root, rootfstype, rootwait, init, rdinit
- console and early output: console, earlycon, earlyprintk, loglevel, ignore_loglevel, quiet, debug
- memory: mem, memmap, memtest, movable_node, hugepagesz, transparent_hugepage, numa
- CPUs and scheduling: maxcpus, nosmt, isolcpus, nohz_full, rcu_nocbs, idle, clocksource, threadirqs
- security mitigations and hardening: mitigations, pti, spectre_v2, retbleed, nokaslr, init_on_alloc, randomize_kstack_offset, slab_nomerge
- security modules and audit: selinux, enforcing, apparmor, security, audit, lockdown, ima_policy
- devices and buses: intel_iommu, iommu, pci, noapic, hpet, acpi, usbcore.autosuspend
- storage and filesystems: rootflags, rootdelay, resume, noresume, scsi_mod.scan

## In
- Any parameter the kernel's own documentation names, chiefly `Documentation/admin-guide/kernel-parameters.txt`.
- Module parameters written `module.param` on the command line, when the kernel docs list them (usbcore.autosuspend).
- Removed or renamed parameters that the kernel docs or changelog still name, counted as historical.
- The bare keyword counts even when the docs give it only with `=value` (mitigations counts, as does mitigations=off).

## Out
- Build-time options: CONFIG_RANDOMIZE_BASE, CONFIG_HZ, and every CONFIG_ symbol.
- Runtime sysctl keys and /proc or /sys knobs: vm.swappiness, /sys/kernel/mm/transparent_hugepage/enabled.
- Values and instances: `root=/dev/sda1`, `console=ttyS0,115200`, `isolcpus=2-5`. Name the keyword, not the value.
- Bootloader, initramfs and userspace options: GRUB_CMDLINE_LINUX, grubby, GRUB's gfxmode, dracut's rd.lvm.vg, systemd's systemd.unit=. These are read by userspace, not the kernel.
- Kernel macros and functions that register parameters: `early_param()`, `__setup()`, `parse_args()`. These are API.

## Examples
- off-by-one: root, quiet, init, console, selinux
- npe: mitigations, nohz_full, rcu_nocbs, transparent_hugepage, earlycon
- leak: memmap, rootflags, pci, init_on_alloc, ima_policy
- race: maxcpus, nosmt, clocksource, threadirqs, rootdelay
- heisenbug: memtest, noapic, slab_nomerge, hpet, randomize_kstack_offset

# Source audit: hypervisor (Name a hypervisor)

Status draft, 61 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## type 1 (bare metal) · ~20 in bank · 6 verified missing

Missing: Proxmox VE, Hyper-V Server, IBM PR/SM, Scale Computing HyperCore, Parallels Server Bare Metal, Hitachi Virtage

- ✗ wiki `Category:Hypervisors`: no such category in the local index
- ~ github `libvirt/libvirt src/hypervisor`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: cgroup, cgroup, driver, driver, interface, interface, logcontext, logcontext, meson, qemu agent
- ~ local `kernel/linux-src/arch/x86/kvm`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## historical · ~18 in bank · 5 verified missing

Missing: VM/XA, VM/SP, Disco, CP-370, Connectix Virtual PC

- ✓ url `https://en.wikipedia.org/wiki/Timeline_of_virtualization_development`: HTTP 200, 151157 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Virtualization software`: 237 entries, 24 already in the bank, 213 new. New: AI assisted virtualization software, ALGOL 68C, Abstract rewriting machine, AirWatch, Amazon Machine Image, Amiga Disk File, Apache CloudStack, AppScale, Apple container, Apptainer

## type 2 (hosted) · ~9 in bank · 4 verified missing

Missing: Connectix Virtual PC, UTM, GNOME Boxes, virt-manager

- ✓ wiki `Category:Virtualization software`: 237 entries, 24 already in the bank, 213 new; lists 3 of the missing (UTM, GNOME Boxes, virt-manager). New: AI assisted virtualization software, ALGOL 68C, Abstract rewriting machine, AirWatch, Amazon Machine Image, Amiga Disk File, Apache CloudStack, AppScale, Apple container, Apptainer
- ~ github `libvirt/libvirt src/hypervisor`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: cgroup, cgroup, driver, driver, interface, interface, logcontext, logcontext, meson, qemu agent

## separation kernels and microhypervisors · ~16 in bank · 4 verified missing

Missing: seL4, L4Re, Fiasco.OC, Quest-V

- ✗ local `src/linux/arch/arm64/kvm/hyp/nvhe`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Hypervisors`: no such category in the local index

## microVM and device monitors · ~3 in bank · 4 verified missing

Missing: Propolis, Solo5, libkrun, Ukvm

- ~ github `firecracker-microvm/firecracker src`: 12 entries, 1 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: acpi tables, clippy tracing, cpu template helper, jailer, log instrument macros, log instrument, rebase snap, seccompiler, snapshot editor, utils
- ~ github `google/crosvm src`: 5 entries, 2 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: main, sys, sys

## kernel-integrated · ~7 in bank · 3 verified missing

Missing: kvmtool, Windows Hypervisor Platform, Hypervisor.framework

- ✓ github `qemu/qemu accel`: 20 entries, 3 already in the bank, 17 new. New: Kconfig, accel blocker, accel common, accel internal, accel irq, accel qmp, accel system, accel user, dummy cpus, dummy cpus
- ✗ local `src/freebsd/sys/amd64/vmm`: no such path under ~/nullion-corpora
- ~ local `kernel/linux-src/arch/x86/kvm`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## emulator-hypervisors · ~1 in bank · 3 verified missing

Missing: Bochs, Hercules, 86Box

- ✓ github `qemu/qemu accel`: 20 entries, 3 already in the bank, 17 new. New: Kconfig, accel blocker, accel common, accel internal, accel irq, accel qmp, accel system, accel user, dummy cpus, dummy cpus
- ✓ wiki `Category:Virtualization software`: 237 entries, 24 already in the bank, 213 new. New: AI assisted virtualization software, ALGOL 68C, Abstract rewriting machine, AirWatch, Amazon Machine Image, Amiga Disk File, Apache CloudStack, AppScale, Apple container, Apptainer

## cloud-vendor hypervisors · ~5 in bank · 2 verified missing

Missing: Huawei FusionCompute, Alibaba Feitian

- ✗ wiki `Category:Hypervisors`: no such category in the local index
- ✓ url `https://en.wikipedia.org/wiki/Timeline_of_virtualization_development`: HTTP 200, 151157 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

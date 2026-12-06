# Scoring: linux-boot-parameter (Name a Linux kernel boot parameter)

149 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 32 (21%) | 32 | 0 |
| leak | 4 (3%) | 4 | 0 |
| race | 3 (2%) | 3 | 0 |
| heisenbug | 108 (72%) | 108 | 0 |

Same tier as today: 149/149 (100%).

## Off-by-one (2)

root 3.8 [0c 0q 16f 0s 1p], quiet 3.4 [0c 0q 3f 0s 0p]

## Null pointer exception (32)

init 3.3 [0c 2509q 1f 0s 4p], console 3.2 [0c 0q 0f 0s 3p], debug 3.1 [0c 53409q 0f 0s 0p], nomodeset 3.0 [0c 21q 0f 0s 4p], oops 3.0* [0c 62192q 2f 20s 1p], acpi 3.0 [0c 701q 29f 0s 1p], loglevel 2.9 [0c 87q 0f 0s 0p], initrd 2.9 [1449c 293q 1f 0s 114p], selinux 2.9 [0c 2157q 1f 0s 4p], resume 2.8 [0c 0q 0f 0s 5p], rw 2.7 [0c 0q 0f 0s 0p], panic 2.7 [0c 0q 0f 0s 1p], mem 2.6 [0c 0q 0f 0s 0p], ipv6.disable 2.5 [0c 0q 0f 0s 1p], memtest 2.4 [0c 69q 0f 0s 0p], ro 2.4 [0c 0q 0f 0s 5p], maxcpus 2.3 [0c 0q 0f 0s 2p], efi 2.3 [0c 0q 0f 0s 0p], iommu 2.2 [0c 78q 0f 0s 3p], disable_ipv6 2.2 [0c 0q 0f 0s 3p], mitigations 2.2 [0c 0q 0f 0s 12p], noresume 2.2 [0c 0q 0f 0s 0p], spectre_v2 2.2 [0c 0q 0f 0s 0p], isolcpus 2.2 [0c 0q 0f 0s 7p], hugepages 2.1 [0c 212q 0f 0s 34p], idle 2.1 [0c 0q 1f 0s 0p], hibernate 2.1 [0c 0q 0f 0s 0p], pci 2.1 [0c 0q 0f 0s 1p], intel_iommu 2.0 [0c 0q 0f 0s 2p], numa 2.0 [0c 424q 2f 0s 0p], nfsroot 2.0 [0c 0q 0f 0s 1p], security 2.0* [0c 0q 0f 0s 3p]

## Memory leak (4)

apparmor 1.8 [2417c 325q 23f 0s 1p], lockdown 1.8 [0c 41q 2f 0s 1p], ftrace 1.2 [184c 148q 0f 0s 23p], vmalloc 1.0 [0c 35q 0f 0s 0p]

## Race condition (3)

memmap 1.7 [0c 20q 0f 0s 15p], audit 1.5 [0c 0q 30f 747s 0p], mce 1.2 [0c 22q 0f 0s 0p]

## Heisenbug (108)

noapic 2.0 [0c 0q 0f 0s 3p], transparent_hugepage 1.9 [0c 0q 0f 0s 4p], modprobe.blacklist 1.9 [0c 0q 0f 0s 0p], nohibernate 1.8 [0c 0q 0f 0s 0p], enforcing 1.8 [0c 0q 0f 0s 3p], nospectre_v2 1.8 [0c 0q 0f 0s 0p], amd_iommu 1.8 [0c 0q 0f 0s 2p], noexec 1.8 [0c 6q 1f 0s 0p], ignore_loglevel 1.8 [0c 0q 0f 0s 0p], rootfstype 1.7 [0c 0q 0f 0s 1p], crashkernel 1.7 [0c 0q 1f 0s 0p], nohlt 1.7 [0c 0q 0f 0s 0p], earlyprintk 1.7 [0c 0q 0f 0s 0p], rootdelay 1.6 [0c 0q 0f 0s 0p], nowatchdog 1.6 [0c 0q 0f 0s 0p], ramdisk_size 1.6 [1173c 0q 0f 0s 0p], pti 1.6 [382c 0q 0f 0s 4p], mds 1.6 [150c 0q 0f 0s 1p], nohz 1.6 [0c 0q 0f 0s 8p], rootflags 1.6 [0c 0q 0f 0s 1p], earlycon 1.5 [0c 0q 0f 0s 0p], rdinit 1.5 [0c 0q 0f 0s 1p], l1tf 1.5 [0c 0q 0f 0s 7p], nosmt 1.5 [0c 0q 0f 0s 2p], hugepagesz 1.5 [0c 0q 0f 0s 1p], rootwait 1.5 [0c 0q 0f 0s 0p], nox2apic 1.5 [0c 0q 0f 0s 0p], noefi 1.4 [0c 0q 0f 0s 0p], spec_store_bypass_disable 1.4 [0c 0q 0f 0s 0p], printk.time 1.4 [0c 0q 0f 0s 0p], nokaslr 1.4 [0c 0q 0f 0s 0p], lsm 1.3 [0c 0q 0f 0s 0p], nvme.quirks 1.3 [0c 0q 0f 0s 0p], clocksource 1.3 [0c 0q 0f 0s 0p], usbcore.autosuspend 1.3 [0c 0q 0f 0s 4p], numa_balancing 1.2 [0c 0q 0f 0s 0p], kmemleak 1.2 [0c 0q 0f 0s 0p], retbleed 1.2 [0c 0q 0f 0s 5p], nohz_full 1.2 [0c 0q 0f 0s 6p], nopat 1.2 [0c 0q 0f 0s 0p], tsc 1.2 [0c 0q 0f 0s 2p], hpet 1.1 [685c 7q 0f 0s 0p], threadirqs 1.1 [0c 0q 0f 0s 1p], cgroup_disable 1.1 [0c 0q 0f 0s 0p], reserve_mem 1.1 [0c 0q 0f 0s 0p], pcie_ports 1.1 [0c 0q 0f 0s 0p], bootconfig 1.1 [0c 0q 1f 0s 0p], spectre_bhi 1.0 [0c 0q 0f 0s 0p], intel_idle.max_cstate 1.0 [0c 0q 0f 0s 1p], slub_debug 1.0 [0c 0q 0f 0s 0p], elevator 1.0* [426c 0q 0f 0s 0p], nmi_watchdog 1.0 [0c 0q 0f 0s 1p], hung_task_panic 1.0 [0c 0q 0f 0s 0p], pcie_aspm 1.0 [1017c 0q 1f 0s 1p], kernelcore 1.0 [0c 0q 0f 0s 0p], libata.force 0.9 [0c 0q 0f 0s 0p], lapic 0.9 [0c 0q 0f 0s 3p], slab_nomerge 0.9 [0c 0q 0f 0s 0p], processor.max_cstate 0.9 [0c 0q 0f 0s 0p], init_on_alloc 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

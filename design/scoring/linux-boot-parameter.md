# Scoring: linux-boot-parameter (Name a Linux kernel boot parameter)

147 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 32 (22%) | 33 | 0 |
| leak | 5 (3%) | 5 | 0 |
| race | 6 (4%) | 6 | 0 |
| heisenbug | 102 (69%) | 101 | 0 |

Same tier as today: 146/147 (99%).

## Off-by-one (2)

root 3.8 [0c 0q 16f 0s], quiet 3.4 [0c 0q 3f 0s]

## Null pointer exception (32)

init 3.3 [0c 2509q 1f 0s], console 3.2 [0c 0q 0f 0s], debug 3.1 [0c 53409q 0f 0s], nomodeset 3.0 [0c 21q 0f 0s], oops 3.0* [0c 62192q 2f 20s], acpi 3.0 [0c 701q 29f 0s], loglevel 2.9 [0c 87q 0f 0s], initrd 2.9 [1449c 293q 1f 0s], selinux 2.9 [0c 2157q 1f 0s], resume 2.8 [0c 0q 0f 0s], rw 2.7 [0c 0q 0f 0s], panic 2.7 [0c 0q 0f 0s], mem 2.6 [0c 0q 0f 0s], ipv6.disable 2.5 [0c 0q 0f 0s], memtest 2.4 [0c 69q 0f 0s], ro 2.4 [0c 0q 0f 0s], maxcpus 2.3 [0c 0q 0f 0s], efi 2.3 [0c 0q 0f 0s], iommu 2.2 [0c 78q 0f 0s], disable_ipv6 2.2 [0c 0q 0f 0s], mitigations 2.2 [0c 0q 0f 0s], noresume 2.2 [0c 0q 0f 0s], spectre_v2 2.2 [0c 0q 0f 0s], isolcpus 2.2 [0c 0q 0f 0s], hugepages 2.1 [0c 212q 0f 0s], idle 2.1 [0c 0q 1f 0s], hibernate 2.1 [0c 0q 0f 0s], pci 2.1 [0c 0q 0f 0s], intel_iommu 2.0 [0c 0q 0f 0s], numa 2.0 [0c 424q 2f 0s], nfsroot 2.0 [4757c 0q 0f 0s], security 2.0* [0c 0q 0f 0s]

## Memory leak (5)

apparmor 1.8 [2417c 325q 23f 0s], lockdown 1.8 [0c 41q 2f 0s], ftrace 1.2 [184c 148q 0f 0s], pcie_ports 1.1 [25520c 0q 0f 0s], vmalloc 1.0 [0c 35q 0f 0s]

## Race condition (6)

memmap 1.7 [0c 20q 0f 0s], nosmt 1.5 [2031c 0q 0f 0s], audit 1.5 [0c 0q 30f 747s], nokaslr 1.4 [4073c 0q 0f 0s], mce 1.2 [0c 22q 0f 0s], cgroup_disable 1.1 [3135c 0q 0f 0s]

## Heisenbug (102)

noapic 2.0 [0c 0q 0f 0s], transparent_hugepage 1.9 [0c 0q 0f 0s], modprobe.blacklist 1.9 [0c 0q 0f 0s], nohibernate 1.8 [0c 0q 0f 0s], enforcing 1.8 [0c 0q 0f 0s], nospectre_v2 1.8 [0c 0q 0f 0s], amd_iommu 1.8 [0c 0q 0f 0s], noexec 1.8 [0c 6q 1f 0s], ignore_loglevel 1.8 [0c 0q 0f 0s], rootfstype 1.7 [0c 0q 0f 0s], crashkernel 1.7 [0c 0q 1f 0s], nohlt 1.7 [0c 0q 0f 0s], earlyprintk 1.7 [0c 0q 0f 0s], rootdelay 1.6 [0c 0q 0f 0s], nowatchdog 1.6 [0c 0q 0f 0s], ramdisk_size 1.6 [1173c 0q 0f 0s], pti 1.6 [382c 0q 0f 0s], mds 1.6 [150c 0q 0f 0s], nohz 1.6 [0c 0q 0f 0s], rootflags 1.6 [0c 0q 0f 0s], earlycon 1.5 [0c 0q 0f 0s], rdinit 1.5 [0c 0q 0f 0s], l1tf 1.5 [0c 0q 0f 0s], hugepagesz 1.5 [0c 0q 0f 0s], rootwait 1.5 [0c 0q 0f 0s], nox2apic 1.5 [0c 0q 0f 0s], noefi 1.4 [0c 0q 0f 0s], spec_store_bypass_disable 1.4 [0c 0q 0f 0s], printk.time 1.4 [0c 0q 0f 0s], lsm 1.3 [0c 0q 0f 0s], nvme.quirks 1.3 [0c 0q 0f 0s], clocksource 1.3 [0c 0q 0f 0s], usbcore.autosuspend 1.3 [0c 0q 0f 0s], numa_balancing 1.2 [0c 0q 0f 0s], kmemleak 1.2 [0c 0q 0f 0s], retbleed 1.2 [0c 0q 0f 0s], nohz_full 1.2 [0c 0q 0f 0s], tsc 1.2 [0c 0q 0f 0s], hpet 1.1 [685c 7q 0f 0s], threadirqs 1.1 [0c 0q 0f 0s], reserve_mem 1.1 [0c 0q 0f 0s], bootconfig 1.1 [0c 0q 1f 0s], spectre_bhi 1.0 [0c 0q 0f 0s], intel_idle.max_cstate 1.0 [0c 0q 0f 0s], elevator 1.0* [426c 0q 0f 0s], nmi_watchdog 1.0 [0c 0q 0f 0s], hung_task_panic 1.0 [0c 0q 0f 0s], pcie_aspm 1.0 [1017c 0q 1f 0s], kernelcore 1.0 [0c 0q 0f 0s], libata.force 0.9 [0c 0q 0f 0s], lapic 0.9 [0c 0q 0f 0s], slab_nomerge 0.9 [0c 0q 0f 0s], processor.max_cstate 0.9 [0c 0q 0f 0s], init_on_alloc 0.9 [0c 0q 0f 0s], nosmap 0.9 [0c 0q 0f 0s], irqpoll 0.9 [0c 0q 0f 0s], cpuidle.off 0.9 [0c 0q 0f 0s], noirqdebug 0.8 [0c 0q 0f 0s], softlockup_panic 0.8 [0c 0q 0f 0s], tsx_async_abort 0.8 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

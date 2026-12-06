# Scoring: linux-kernel-config-option (Name a Linux kernel config option)

230 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 95 (41%) | 95 | 0 |
| leak | 20 (9%) | 19 | 0 |
| race | 13 (6%) | 9 | 0 |
| heisenbug | 101 (44%) | 106 | 0 |

Same tier as today: 224/230 (97%).

## Off-by-one (1)

swap 6.0* [0c 0q 7f 0s 0p]

## Null pointer exception (95)

USB 3.8 [33118c 0q 0f 0s 0p], IPv6 3.6 [17513c 6334q 0f 0s 2459p], ext4 3.5 [5414c 2290q 0f 0s 444p], KVM 3.5 [4789c 0q 0f 0s 0p], ACPI 3.5 [0c 701q 29f 0s 281p], CONFIG_MODULES 3.4 [0c 0q 0f 0s 2p], procfs 3.4 [662c 805q 0f 0s 31p], NFS 3.4 [0c 14q 0f 0s 0p], loadable kernel module 3.3 [0c 24083q 1f 0s 332p], IPv4 3.3 [18887c 2132q 0f 0s 1858p], cgroups 3.3 [3135c 891q 1f 0s 335p], FUSE 3.3 [2927c 0q 0f 0s 5p], KASLR 3.2 [4073c 0q 0f 0s 29p], FAT 3.2 [8907c 3287q 0f 0s 19p], CONFIG_SMP 3.2 [1383c 0q 0f 0s 9p], Bluetooth 3.1 [47980c 20206q 0f 0s 0p], ALSA 3.1 [1145c 2170q 0f 0s 0p], ext2 3.1 [1090c 241q 0f 0s 71p], initial ramdisk 3.1 [1449c 726q 1f 0s 157p], SELinux 3.1 [0c 2157q 1f 0s 401p], seccomp 3.0 [1778c 113q 0f 0s 286p], BPF 3.0 [2347c 761q 0f 0s 722p], WireGuard 2.9 [10568c 1109q 9f 0s 1709p], tmpfs 2.9 [846c 421q 0f 0s 203p], XFS 2.9 [3007c 0q 0f 0s 0p], ext3 2.9 [909c 691q 0f 0s 34p], evdev 2.9 [465c 126q 0f 0s 18p], NUMA 2.9 [0c 424q 2f 0s 276p], VirtIO 2.9 [0c 131q 1f 0s 178p], Btrfs 2.9 [7973c 1540q 0f 0s 771p], loop device 2.8 [839c 217q 0f 0s 0p], ISO 9660 2.8 [3270c 36q 0f 0s 11p], PREEMPT RT 2.8 [1103c 59q 0f 0s 19p], dm-crypt 2.8 [817c 221q 0f 0s 34p], user namespaces 2.8 [0c 24q 0f 0s 95p], Netfilter 2.7 [1525c 7342q 0f 0s 72p], CIFS 2.7 [0c 1429q 0f 0s 64p], 802.1Q VLAN 2.7 [7307c 2055q 0f 0s 0p], inotify 2.6 [758c 947q 0f 0s 93p], network namespaces 2.6 [0c 161q 0f 0s 66p], zram 2.6 [2893c 4q 1f 0s 172p], Linux namespaces 2.6 [2590c 12505q 0f 0s 72p], bridge 2.6 [1995c 0q 4f 0s 19p], debugfs 2.6 [0c 37q 1f 0s 9p], OverlayFS 2.6 [1403c 177q 0f 0s 91p], transparent huge pages 2.6 [0c 0q 0f 0s 14p], cpufreq 2.6 [0c 39q 1f 0s 14p], CONFIG_PRINTK 2.5 [0c 0q 0f 0s 9p], audit 2.5 [0c 118q 30f 747s 3p], quota 2.5 [0c 0q 24f 0s 0p], NTFS 2.5 [6748c 4188q 0f 0s 446p], sysfs 2.5 [438c 409q 0f 0s 31p], kdump 2.5 [0c 31q 2f 27s 7p], nftables 2.5 [1391c 710q 38f 0s 190p], kernel page-table isolation 2.5 [382c 0q 0f 0s 4p], SLUB 2.5 [213c 0q 0f 0s 0p], Direct Rendering Manager 2.5 [2172c 0q 0f 0s 0p], RAM drive 2.4 [1173c 569q 0f 0s 0p], Linux Security Modules 2.4 [660c 0q 0f 0s 4p], ramfs 2.4 [0c 0q 1f 0s 21p] ...

## Memory leak (20)

KGDB 2.0 [0c 75q 0f 0s 5p], futex 1.9 [1127c 109q 0f 0s 90p], MPTCP 1.9 [6364c 25q 1f 0s 87p], JFFS2 1.9 [413c 34q 0f 0s 3p], bcache 1.7 [346c 71q 1f 0s 23p], eCryptfs 1.7 [251c 241q 0f 0s 6p], memtest 1.7 [0c 69q 0f 0s 0p], SCTP 1.6 [3073c 241q 0f 0s 105p], Open vSwitch 1.6 [511c 352q 22f 0s 8p], OProfile 1.6 [59c 78q 18f 0s 0p], bcachefs 1.5 [1732c 5q 1f 0s 312p], Ceph 1.5 [2890c 826q 17f 0s 38p], MPLS 1.5 [3768c 68q 3f 0s 71p], SunRPC 1.4 [509c 45q 0f 0s 7p], HFS+ 1.4 [1586c 252q 2f 0s 2p], SocketCAN 1.4 [540c 153q 0f 0s 3p], UBIFS 1.4 [487c 83q 0f 0s 4p], NFC 1.3 [10938c 0q 0f 0s 0p], epoll 1.0* [824c 803q 0f 0s 207p], OCFS2 0.8 [197c 65q 0f 0s 4p]

## Race condition (13)

livepatch 1.9 [0c 0q 0f 0s 18p], cpuset 1.8 [0c 25q 8f 0s 6p], binfmt misc 1.8 [0c 0q 0f 0s 48p], UDF 1.6 [1558c 0q 0f 0s 0p], GFS2 1.6 [626c 26q 0f 0s 1p], KSMBD 1.5 [0c 0q 0f 0s 18p], block tracer 1.4 [0c 17q 17f 0s 2p], EROFS 1.4 [864c 0q 0f 0s 19p], 9P 1.3 [2171c 0q 0f 0s 13p], userfaultfd 1.1 [0c 0q 0f 0s 23p], 6LoWPAN 1.0 [1018c 10q 0f 0s 5p], IEEE 802.15.4 1.0 [4035c 0q 0f 0s 9p], ATM 0.7 [1936c 0q 0f 0s 0p]

## Heisenbug (101)

rfkill 2.0 [0c 0q 6f 0s 6p], journaling block device 2.0 [0c 0q 0f 0s 1p], network scheduler 1.9 [425c 0q 0f 0s 0p], mac80211 1.9 [0c 0q 0f 0s 2p], CONFIG_LOCKDEP 1.9 [0c 0q 0f 0s 2p], Linux DM Multipath 1.9 [105c 0q 0f 0s 0p], lockdep 1.9 [0c 0q 1f 0s 2p], libATA 1.9 [0c 4q 0f 0s 4p], kmemleak 1.9 [0c 0q 0f 0s 0p], kprobes 1.8 [0c 0q 0f 0s 11p], Open Sound System 1.8 [416c 0q 0f 0s 0p], tracefs 1.8 [0c 0q 0f 0s 1p], memory hotplug 1.8 [0c 0q 0f 0s 3p], UFS 1.8 [1199c 9q 0f 0s 0p], swsusp 1.8 [0c 0q 0f 0s 1p], CONFIG_KASAN 1.8 [0c 0q 0f 0s 12p], hugetlbfs 1.8 [0c 0q 0f 0s 3p], network block device 1.7 [581c 9q 0f 0s 0p], lockdown 1.7 [0c 0q 2f 0s 15p], Memory Technology Device 1.7 [210c 0q 0f 0s 0p], stack tracer 1.7 [0c 0q 0f 0s 0p], Yama 1.7 [0c 0q 0f 0s 0p], energy-aware scheduling 1.7 [0c 0q 0f 0s 4p], XDP 1.7 [0c 0q 0f 0s 0p], romfs 1.7 [0c 0q 0f 0s 3p], configfs 1.7 [0c 0q 0f 0s 4p], function tracer 1.7 [0c 0q 0f 0s 0p], XFRM 1.6 [0c 0q 1f 0s 5p], KSM 1.6 [0c 0q 0f 0s 1p], NUMA balancing 1.6 [0c 0q 0f 0s 3p], dynamic debug 1.6 [0c 0q 0f 0s 0p], dm-cache 1.5 [0c 2q 0f 0s 11p], fs-verity 1.5 [0c 0q 0f 0s 7p], memory compaction 1.5 [0c 0q 0f 0s 0p], raw device 1.5 [84c 0q 0f 0s 0p], cramfs 1.5 [318c 0q 10f 0s 3p], IMA 1.5 [0c 0q 0f 0s 0p], Landlock 1.5 [0c 0q 0f 0s 0p], AFS 1.5 [797c 0q 0f 0s 6p], core scheduling 1.4 [0c 0q 0f 0s 0p], pstore 1.4 [0c 0q 0f 0s 4p], freezer 1.4 [0c 0q 1f 0s 2p], CMA 1.4 [0c 0q 0f 0s 0p], efivarfs 1.4 [0c 2q 0f 0s 4p], vboxsf 1.4 [0c 0q 0f 0s 0p], HFS 1.3 [0c 0q 0f 0s 0p], TOMOYO 1.3 [0c 0q 0f 0s 6p], KCOV 1.2 [0c 0q 17f 842s 1p], TIPC 1.2 [0c 9q 0f 0s 0p], KFENCE 1.2 [0c 0q 0f 0s 0p], lguest 1.2 [26c 0q 0f 0s 0p], autogroups 1.2 [0c 0q 0f 0s 1p], IIO Framework 1.2 [0c 0q 0f 0s 0p], LoadPin 1.2 [0c 0q 0f 0s 1p], SLOB 1.2 [80c 0q 1f 0s 0p], cachefiles 1.2 [0c 0q 0f 0s 0p], function graph tracer 1.1 [0c 0q 0f 0s 0p], KCSAN 1.1 [0c 0q 0f 0s 0p], irqsoff tracer 1.1 [0c 0q 0f 0s 0p], resctrl 1.1 [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

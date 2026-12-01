# Scoring: linux-kernel-config-option (Name a Linux kernel config option)

228 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 94 (41%) | 94 | 0 |
| leak | 22 (10%) | 22 | 0 |
| race | 11 (5%) | 11 | 0 |
| heisenbug | 100 (44%) | 100 | 0 |

Same tier as today: 228/228 (100%).

## Off-by-one (1)

swap 6.0* [0c 0q 7f 0s]

## Null pointer exception (94)

USB 3.8 [33118c 0q 0f 0s], IPv6 3.6 [17513c 6334q 0f 0s], ext4 3.5 [5414c 2290q 0f 0s], KVM 3.5 [4789c 0q 0f 0s], ACPI 3.5 [0c 701q 29f 0s], CONFIG_MODULES 3.4 [0c 0q 0f 0s], procfs 3.4 [662c 805q 0f 0s], NFS 3.4 [0c 14q 0f 0s], Loadable kernel module 3.3 [0c 24083q 1f 0s], IPv4 3.3 [18887c 2132q 0f 0s], cgroups 3.3 [3135c 891q 1f 0s], FUSE 3.3 [2927c 0q 0f 0s], KASLR 3.2 [4073c 0q 0f 0s], FAT 3.2 [8907c 3287q 0f 0s], CONFIG_SMP 3.2 [1383c 0q 0f 0s], Bluetooth 3.1 [47980c 20206q 0f 0s], ALSA 3.1 [1145c 2170q 0f 0s], ext2 3.1 [1090c 241q 0f 0s], Initial ramdisk 3.1 [1449c 726q 1f 0s], SELinux 3.1 [0c 2157q 1f 0s], Seccomp 3.0 [1778c 113q 0f 0s], Magic SysRq key 3.0 [6055c 10q 0f 0s], BPF 3.0 [2347c 761q 0f 0s], WireGuard 2.9 [10568c 1109q 9f 0s], tmpfs 2.9 [846c 421q 0f 0s], XFS 2.9 [3007c 0q 0f 0s], ext3 2.9 [909c 691q 0f 0s], Evdev 2.9 [465c 126q 0f 0s], NUMA 2.9 [0c 424q 2f 0s], VirtIO 2.9 [0c 131q 1f 0s], Btrfs 2.9 [7973c 1540q 0f 0s], Loop device 2.8 [839c 217q 0f 0s], ISO 9660 2.8 [3270c 36q 0f 0s], PREEMPT RT 2.8 [0c 59q 0f 0s], Dm-crypt 2.8 [817c 221q 0f 0s], user namespaces 2.8 [0c 24q 0f 0s], Netfilter 2.7 [1525c 7342q 0f 0s], CIFS 2.7 [0c 1429q 0f 0s], 802.1Q VLAN 2.7 [7307c 2055q 0f 0s], Inotify 2.6 [758c 947q 0f 0s], zram 2.6 [2893c 4q 1f 0s], Linux namespaces 2.6 [2590c 12505q 0f 0s], bridge 2.6 [1995c 0q 4f 0s], debugfs 2.6 [0c 37q 1f 0s], OverlayFS 2.6 [1403c 177q 0f 0s], Transparent huge pages 2.6 [0c 0q 0f 0s], cpufreq 2.6 [0c 39q 1f 0s], CONFIG_PRINTK 2.5 [0c 0q 0f 0s], audit 2.5 [0c 118q 30f 747s], quota 2.5 [0c 0q 24f 0s], NTFS 2.5 [6748c 4188q 0f 0s], sysfs 2.5 [438c 409q 0f 0s], Kdump 2.5 [0c 31q 2f 27s], nftables 2.5 [1391c 710q 38f 0s], Kernel page-table isolation 2.5 [382c 0q 0f 0s], SLUB 2.5 [213c 0q 0f 0s], Direct Rendering Manager 2.5 [2172c 0q 0f 0s], RAM drive 2.4 [1173c 569q 0f 0s], Linux Security Modules 2.4 [660c 0q 0f 0s], ramfs 2.4 [0c 0q 1f 0s] ...

## Memory leak (22)

KGDB 2.0 [0c 75q 0f 0s], Futex 1.9 [1127c 109q 0f 0s], MPTCP 1.9 [6364c 25q 1f 0s], JFFS2 1.9 [413c 34q 0f 0s], Bcache 1.7 [346c 71q 1f 0s], Lockdown 1.7 [0c 41q 2f 0s], eCryptfs 1.7 [251c 241q 0f 0s], memtest 1.7 [0c 69q 0f 0s], SCTP 1.6 [3073c 241q 0f 0s], Open vSwitch 1.6 [511c 352q 22f 0s], OProfile 1.6 [59c 78q 18f 0s], Ceph 1.5 [2890c 826q 17f 0s], MPLS 1.5 [3768c 68q 3f 0s], SunRPC 1.4 [509c 45q 0f 0s], HFS+ 1.4 [1586c 252q 2f 0s], SocketCAN 1.4 [540c 153q 0f 0s], UBIFS 1.4 [487c 83q 0f 0s], vboxsf 1.4 [8748c 0q 0f 0s], NFC 1.3 [10938c 0q 0f 0s], Epoll 1.0* [824c 803q 0f 0s], OCFS2 0.8 [197c 65q 0f 0s], ADFS 0.6 [0c 2454q 0f 0s]

## Race condition (11)

Journaling block device 2.0 [1966c 0q 0f 0s], cpuset 1.8 [0c 25q 8f 0s], UDF 1.6 [1558c 0q 0f 0s], GFS2 1.6 [626c 26q 0f 0s], Bcachefs 1.5 [1732c 5q 1f 0s], block tracer 1.4 [0c 17q 17f 0s], 9P 1.3 [2171c 0q 0f 0s], KCOV 1.2 [0c 14q 17f 842s], 6LoWPAN 1.0 [1018c 10q 0f 0s], IEEE 802.15.4 1.0 [4035c 0q 0f 0s], ATM 0.7 [1936c 0q 0f 0s]

## Heisenbug (100)

rfkill 2.0 [0c 0q 6f 0s], Network scheduler 1.9 [0c 0q 0f 0s], mac80211 1.9 [0c 0q 0f 0s], CONFIG_LOCKDEP 1.9 [0c 0q 0f 0s], Linux DM Multipath 1.9 [105c 0q 0f 0s], lockdep 1.9 [0c 0q 1f 0s], libATA 1.9 [0c 4q 0f 0s], kmemleak 1.9 [0c 0q 0f 0s], kprobes 1.8 [0c 0q 0f 0s], Open Sound System 1.8 [416c 0q 0f 0s], tracefs 1.8 [0c 0q 0f 0s], memory hotplug 1.8 [0c 0q 0f 0s], UFS 1.8 [1199c 9q 0f 0s], Swsusp 1.8 [0c 0q 0f 0s], Binfmt misc 1.8 [0c 0q 0f 0s], CONFIG_KASAN 1.8 [0c 0q 0f 0s], hugetlbfs 1.8 [0c 0q 0f 0s], Network block device 1.7 [581c 9q 0f 0s], Memory Technology Device 1.7 [210c 0q 0f 0s], stack tracer 1.7 [0c 0q 0f 0s], Yama 1.7 [0c 0q 0f 0s], energy-aware scheduling 1.7 [0c 0q 0f 0s], XDP 1.7 [0c 0q 0f 0s], romfs 1.7 [0c 0q 0f 0s], configfs 1.7 [0c 0q 0f 0s], function tracer 1.7 [0c 0q 0f 0s], XFRM 1.6 [0c 0q 1f 0s], KSM 1.6 [0c 0q 0f 0s], NUMA balancing 1.6 [0c 0q 0f 0s], dynamic debug 1.6 [0c 0q 0f 0s], Dm-cache 1.5 [0c 2q 0f 0s], fs-verity 1.5 [0c 0q 0f 0s], memory compaction 1.5 [0c 0q 0f 0s], KSMBD 1.5 [0c 0q 0f 0s], Raw device 1.5 [84c 0q 0f 0s], cramfs 1.5 [318c 0q 10f 0s], IMA 1.5 [0c 0q 0f 0s], Landlock 1.5 [0c 0q 0f 0s], AFS 1.5 [797c 0q 0f 0s], core scheduling 1.4 [0c 0q 0f 0s], pstore 1.4 [0c 0q 0f 0s], freezer 1.4 [0c 0q 1f 0s], CMA 1.4 [0c 0q 0f 0s], efivarfs 1.4 [0c 2q 0f 0s], EROFS 1.4 [864c 0q 0f 0s], HFS 1.3 [0c 0q 0f 0s], TOMOYO 1.3 [0c 0q 0f 0s], TIPC 1.2 [0c 9q 0f 0s], KFENCE 1.2 [0c 0q 0f 0s], Lguest 1.2 [26c 0q 0f 0s], autogroups 1.2 [0c 0q 0f 0s], IIO Framework 1.2 [0c 0q 0f 0s], LoadPin 1.2 [0c 0q 0f 0s], SLOB 1.2 [0c 0q 1f 0s], cachefiles 1.2 [0c 0q 0f 0s], userfaultfd 1.1 [0c 0q 0f 0s], function graph tracer 1.1 [0c 0q 0f 0s], KCSAN 1.1 [0c 0q 0f 0s], irqsoff tracer 1.1 [0c 0q 0f 0s], resctrl 1.1 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

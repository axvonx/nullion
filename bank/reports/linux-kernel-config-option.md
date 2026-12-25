# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Linux, kernel.

## linux-kernel-config-option

200 candidates; 58 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Loadable kernel module | 1040 | 180 | 1293 | 1.00 | off-by-one | counts | off-by-one | — |
| bridge ⚠ counts said off-by-one | 129 | 54 | 580 | 0.97 | leak | judge (override) | leak | — |
| FUSE | 40 | 71 | 737 | 0.93 | off-by-one | counts | npe | — |
| IPE ⚠ counts said npe | 166 | 26 | 94 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| audit | 31 | 28 | 201 | 0.79 | npe | counts | leak | — |
| swap | 65 | 10 | 80 | 0.66 | npe | counts | off-by-one | — |
| BPF | 369 | 10 | 27 | 0.65 | npe | counts | npe | — |
| NUMA | 93 | 11 | 41 | 0.64 | npe | counts | npe | — |
| KVM | 206 | 13 | 20 | 0.64 | npe | counts | npe | — |
| IPv6 | 28 | 18 | 23 | 0.61 | npe | counts | off-by-one | — |
| cgroups | 85 | 8 | 27 | 0.58 | npe | counts | off-by-one | — |
| XDP | 33 | 13 | 13 | 0.55 | leak | counts | race | — |
| NFS | 103 | 6 | 17 | 0.54 | leak | counts | npe | — |
| PREEMPT RT | 99 | 14 | 3 | 0.52 | leak | counts | race | — |
| Linux Security Modules | 23 | 10 | 8 | 0.49 | leak | counts | leak | — |
| High memory | 37 | 2 | 50 | 0.48 | leak | counts | leak | — |
| SMC ⚠ counts said leak | 5 | 7 | 23 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Linux kernel crypto API | 265 | 2 | 12 | 0.46 | leak | counts | race | — |
| Seccomp | 20 | 4 | 13 | 0.43 | leak | counts | npe | — |
| DSA ⚠ counts said leak | 67 | 1 | 30 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| TLS ⚠ counts said leak | 41 | 1 | 29 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| ext4 ⚠ counts said leak | 34 | 2 | 15 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Netlink ⚠ counts said leak | 93 | 4 | 3 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| XFS | 83 | 3 | 5 | 0.40 | leak | counts | npe | — |
| SELinux | 39 | 2 | 11 | 0.39 | leak | counts | npe | — |
| RDS ⚠ counts said leak | 17 | 2 | 16 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Bluetooth | 10 | 4 | 8 | 0.38 | leak | counts | npe | — |
| FAT | 7 | 2 | 21 | 0.38 | leak | counts | npe | — |
| AFS | 40 | 1 | 15 | 0.37 | leak | counts | race | — |
| MPTCP ⚠ counts said leak | 9 | 2 | 14 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| User-mode Linux ⚠ counts said leak | 22 | 11 | 0 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Netfilter | 11 | 4 | 4 | 0.35 | leak | counts | race | — |
| NOVA ⚠ counts said leak | 45 | 2 | 4 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| ATM ⚠ counts said leak | 10 | 4 | 3 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Ftrace | 70 | 1 | 5 | 0.33 | leak | counts | race | — |
| Btrfs | 21 | 2 | 5 | 0.33 | leak | counts | npe | — |
| IPv4 ⚠ counts said leak | 18 | 1 | 10 | 0.32 | off-by-one | judge (override) | off-by-one | — |
| IMA ⚠ counts said leak | 25 | 1 | 8 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| MPLS | 7 | 4 | 3 | 0.32 | leak | judge | leak | — |
| KSM | 32 | 2 | 3 | 0.32 | race | counts | leak | — |
| CMA | 30 | 1 | 6 | 0.31 | race | counts | heisenbug | — |
| ext3 ⚠ counts said race | 13 | 3 | 2 | 0.30 | npe | judge (override) | npe | — |
| Open vSwitch | 2 | 3 | 6 | 0.30 | heisenbug | judge | heisenbug | — |
| perf events | 38 | 1 | 4 | 0.30 | race | counts | leak | — |
| NTFS | 15 | 2 | 3 | 0.29 | race | counts | leak | — |
| Landlock | 67 | 1 | 2 | 0.28 | race | counts | leak | — |
| ext2 ⚠ counts said race | 24 | 1 | 4 | 0.28 | npe | judge (override) | npe | — |
| Phonet | 6 | 2 | 4 | 0.28 | heisenbug | judge | heisenbug | — |
| F2FS | 50 | 1 | 2 | 0.27 | race | counts | race | — |
| Futex | 49 | 1 | 2 | 0.27 | race | counts | leak | — |
| quota | 43 | 0 | 6 | 0.25 | race | counts | leak | — |
| NLS | 15 | 0 | 10 | 0.25 | race | counts | heisenbug | — |
| io_uring | 18 | 0 | 8 | 0.24 | race | counts | race | — |
| ACPI ⚠ counts said race | 274 | 0 | 1 | 0.24 | npe | judge (override) | npe | — |
| SLUB | 34 | 1 | 1 | 0.24 | race | counts | leak | — |
| CIFS | 37 | 0 | 4 | 0.23 | race | counts | leak | — |
| UFS | 6 | 1 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| Coda | 31 | 0 | 4 | 0.22 | race | counts | heisenbug | — |
| SCTP | 9 | 1 | 2 | 0.22 | leak | judge | leak | — |
| debugfs ⚠ counts said heisenbug | 139 | 0 | 1 | 0.22 | leak | judge (override) | leak | — |
| tmpfs ⚠ counts said heisenbug | 25 | 0 | 4 | 0.21 | leak | judge (override) | leak | — |
| HFS+ | 5 | 0 | 10 | 0.21 | heisenbug | counts | heisenbug | — |
| Linux namespaces | 0 | 2 | 4 | 0.21 | npe | judge | npe | — |
| sysfs ⚠ counts said heisenbug | 315 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| ALSA ⚠ counts said heisenbug | 42 | 1 | 0 | 0.20 | npe | judge (override) | npe | — |
| KASAN | 38 | 1 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| HFS | 2 | 0 | 10 | 0.19 | heisenbug | counts | heisenbug | — |
| Device mapper ⚠ counts said heisenbug | 28 | 1 | 0 | 0.19 | leak | judge (override) | leak | — |
| zram ⚠ counts said heisenbug | 16 | 0 | 3 | 0.19 | leak | judge (override) | leak | — |
| TOMOYO | 7 | 1 | 1 | 0.19 | womm | pin | heisenbug | — |
| IEEE 802.15.4 | 6 | 1 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| mac80211 | 41 | 0 | 1 | 0.17 | heisenbug | counts | heisenbug | — |
| JFS | 18 | 0 | 2 | 0.17 | heisenbug | counts | race | — |
| AppArmor ⚠ counts said heisenbug | 16 | 0 | 2 | 0.17 | npe | judge (override) | npe | — |
| exFAT | 3 | 1 | 1 | 0.16 | leak | judge | leak | — |
| KCM | 7 | 0 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Kexec ⚠ counts said heisenbug | 94 | 0 | 0 | 0.16 | npe | judge (override) | npe | — |
| UBIFS | 11 | 0 | 2 | 0.16 | heisenbug | counts | heisenbug | — |
| Lockdown | 6 | 0 | 3 | 0.15 | race | judge | race | — |
| Kdump | 67 | 0 | 0 | 0.15 | heisenbug | counts | race | — |
| SquashFS | 8 | 0 | 2 | 0.15 | leak | judge | leak | — |
| XFRM | 17 | 0 | 1 | 0.14 | heisenbug | counts | heisenbug | — |
| Initial ramdisk ⚠ counts said heisenbug | 59 | 0 | 0 | 0.14 | npe | judge (override) | npe | — |
| JFFS2 | 7 | 0 | 2 | 0.14 | race | judge | race | — |
| ramfs | 7 | 0 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Network block device | 0 | 1 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| userfaultfd | 14 | 0 | 1 | 0.14 | heisenbug | counts | race | — |
| ReiserFS | 1 | 1 | 1 | 0.14 | womm | pin | race | — |
| zswap ⚠ counts said heisenbug | 13 | 0 | 1 | 0.14 | npe | judge (override) | npe | — |
| Dm-crypt ⚠ counts said heisenbug | 13 | 0 | 1 | 0.14 | leak | judge (override) | leak | — |
| fs-verity | 46 | 0 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| procfs ⚠ counts said heisenbug | 12 | 0 | 1 | 0.13 | npe | judge (override) | npe | — |
| Epoll ⚠ counts said heisenbug | 12 | 0 | 1 | 0.13 | leak | judge (override) | leak | — |
| Raw device | 5 | 0 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| cpuset ⚠ counts said heisenbug | 41 | 0 | 0 | 0.13 | leak | judge (override) | leak | — |
| kmemleak | 40 | 0 | 0 | 0.13 | heisenbug | counts | race | — |
| KGDB | 40 | 0 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| OverlayFS | 4 | 0 | 2 | 0.12 | race | judge | race | — |
| Transparent huge pages | 4 | 0 | 2 | 0.12 | leak | judge | leak | — |
| UBSAN | 9 | 0 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| NFSD | 33 | 0 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| KCSAN | 31 | 0 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| configfs ⚠ counts said heisenbug | 30 | 0 | 0 | 0.12 | leak | judge (override) | leak | — |
| Ceph | 3 | 0 | 2 | 0.12 | leak | judge | leak | — |
| RxRPC | 26 | 0 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| memory hotplug ⚠ counts said heisenbug | 24 | 0 | 0 | 0.11 | leak | judge (override) | leak | — |
| ADFS | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| SunRPC | 23 | 0 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| TIPC | 21 | 0 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| SocketCAN | 21 | 0 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| UDF | 2 | 0 | 2 | 0.11 | leak | judge | leak | — |
| switchdev | 18 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| OCFS2 | 17 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| pstore | 17 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| tracefs | 16 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| rfkill | 16 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| autofs ⚠ counts said heisenbug | 15 | 0 | 0 | 0.10 | leak | judge (override) | leak | — |
| OrangeFS | 14 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| Kernel page-table isolation | 1 | 1 | 0 | 0.09 | leak | judge | leak | — |
| MINIX | 1 | 1 | 0 | 0.09 | race | judge | race | — |
| function graph tracer | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| batman-adv | 3 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Smack | 13 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| hugetlbfs ⚠ counts said heisenbug | 13 | 0 | 0 | 0.09 | leak | judge (override) | leak | — |
| KSMBD | 12 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| EROFS | 11 | 0 | 0 | 0.09 | heisenbug | counts | race | — |
| zsmalloc | 11 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| freezer | 11 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| Binfmt misc | 10 | 0 | 0 | 0.08 | heisenbug | counts | heisenbug | — |
| resctrl | 9 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| libATA | 9 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Bcache | 8 | 0 | 0 | 0.08 | race | judge | race | — |
| Swsusp | 8 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| timerlat tracer | 8 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Inotify | 7 | 0 | 0 | 0.07 | leak | judge | leak | — |
| Evdev | 7 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Dm-cache | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Network scheduler | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Direct Rendering Manager | 1 | 0 | 1 | 0.07 | leak | judge | leak | — |
| OProfile | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Video4Linux | 6 | 0 | 0 | 0.07 | race | judge | race | — |
| LoadPin | 6 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| cachefiles | 6 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| osnoise tracer | 6 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| GFS2 | 6 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| HPFS | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| befs | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| eCryptfs | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Linux framebuffer | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| X.25 | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| LAPB | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Yama | 4 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| MCTP | 4 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NFC | 4 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NetLabel | 4 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| devpts | 3 | 0 | 0 | 0.05 | race | judge | race | — |
| 9P | 3 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Magic SysRq key | 3 | 0 | 0 | 0.05 | leak | judge | leak | — |
| Memory Technology Device | 3 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Dnotify | 3 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Lguest | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| nftables | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| cramfs | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| NILFS2 | 2 | 0 | 0 | 0.04 | race | judge | race | — |
| TUN/TAP | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| stack tracer | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Loop device | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| 6LoWPAN | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ISO 9660 | 1 | 0 | 0 | 0.02 | npe | judge | npe | — |
| romfs | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| SafeSetID | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| memtest | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| QNX4 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| function tracer | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| Kernel marker | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| Transcendent memory | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| secretmem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| efivarfs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QNX6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiga Fast File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bcachefs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Journaling block device ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anticipatory scheduling | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| SLOB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OMFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenPROMFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vboxsf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zonefs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xiafs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Completely fair queueing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| irqsoff tracer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wakeup tracer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hwlat tracer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| block tracer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TUX web server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IIO Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RAM drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Linux DM Multipath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Sound System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.1Q VLAN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): zswap (counts said heisenbug, now npe), zram (counts said heisenbug, now leak), ext2 (counts said race, now npe), ext3 (counts said race, now npe), ext4 (counts said leak, now off-by-one), configfs (counts said heisenbug, now leak), debugfs (counts said heisenbug, now leak), procfs (counts said heisenbug, now npe), sysfs (counts said heisenbug, now npe), tmpfs (counts said heisenbug, now leak), Epoll (counts said heisenbug, now leak), Kexec (counts said heisenbug, now npe), Initial ramdisk (counts said heisenbug, now npe), Device mapper (counts said heisenbug, now leak), Dm-crypt (counts said heisenbug, now leak), ALSA (counts said heisenbug, now npe), Netlink (counts said leak, now heisenbug), IPv4 (counts said leak, now off-by-one), AppArmor (counts said heisenbug, now npe), IPE (counts said npe, now heisenbug), memory hotplug (counts said heisenbug, now leak), autofs (counts said heisenbug, now leak), hugetlbfs (counts said heisenbug, now leak), NOVA (counts said leak, now heisenbug), cpuset (counts said heisenbug, now leak), ACPI (counts said race, now npe), IMA (counts said leak, now heisenbug), User-mode Linux (counts said leak, now heisenbug), bridge (counts said off-by-one, now leak), MPTCP (counts said leak, now heisenbug), RDS (counts said leak, now heisenbug), SMC (counts said leak, now heisenbug), TLS (counts said leak, now heisenbug), DSA (counts said leak, now heisenbug), ATM (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## linux-kernel-config-option
_Name a Linux kernel config option_

Works on my machine:
- [ ] ReiserFS
- [ ] TOMOYO
- [ ] Lguest
- [ ] Tomoyo Linux
- [ ] Transcendent memory
- [ ] other: 

Bit Flip:
- [ ] LoadPin
- [ ] SafeSetID
- [ ] Kernel marker
- [ ] Lguest
- [ ] Anticipatory scheduling
- [ ] Binfmt misc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 64 |
| harvest | done | 11 |
| filter | done | 216 |
| compare | done | 0 |
| escalate | done | 92 |
| merge | done | 10 |
| obvious | done | 51 |
| recall | failed | 50 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: sysfs (CONFIG_SYSFS names the /sys interface, a runtime path the Out list excludes. It is always-on infrastructure rather than a feature a user switches. Tier is plausible if it were counted.).

## Pipeline report

Generated 2026-11-29 03:07 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-kernel-config-option.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Anticipatory scheduling; ReiserFS, TOMOYO, Transcendent memory): the owner vets them
- scripts/bank/obvious-draft/linux-kernel-config-option.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 201, pass B kept 118 of 1284 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: ftrace (its names match 2 different answers) |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-kernel-config-option-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 195/229 answers have a verified link (85%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 229 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 8 | 8 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 25 | 25 |
| Memory leak | 45 | 45 |
| Race condition | 28 | 28 |
| Heisenbug | 119 | 119 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-kernel-config-option
_Name a Linux kernel config option_

Works on my machine:
- [ ] ReiserFS
- [ ] TOMOYO
- [ ] Lguest
- [ ] Tomoyo Linux
- [ ] Transcendent memory
- [ ] other: 

Bit Flip:
- [ ] LoadPin
- [ ] SafeSetID
- [ ] Kernel marker
- [ ] Lguest
- [ ] Anticipatory scheduling
- [ ] Binfmt misc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 64 |
| harvest | done | 11 |
| filter | done | 216 |
| compare | done | 0 |
| escalate | done | 92 |
| merge | done | 10 |
| obvious | done | 51 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 81 |
| precision | done | 29 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:12 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): TCP BBR, network namespaces, livepatch.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (6): CONFIG_KCOV -> KCOV, CONFIG_KEXEC -> kexec, CONFIG_KFENCE -> KFENCE, CONFIG_KGDB -> KGDB, CONFIG_KPROBES -> kprobes, CONFIG_KSM -> KSM.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 17.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:20 UTC (Sonnet; precision check 0/10, second sample 0/2; flagged (stayed in the Inbox): CONFIG_EFI_STUB (Listed on cateee.net, so it exists, but the scope bars CONFIG_ symbols as their own answers. The feature name (EFI boot stub) would be the entry.); CONFIG_KUSER_HELPERS (Real symbol per cateee.net (ARM kuser helpers), but the CONFIG_ form is out of scope.); CONFIG_EFI_VARS (Real symbol per cateee.net, but it is a CONFIG_ spelling. The feature is the EFI variable filesystem interface, so the symbol form is out.); CONFIG_KMEMCHECK (Real, long-removed symbol per cateee.net. The feature (kmemcheck) would count, but the CONFIG_ form does not.); CONFIG_KSTACK_ERASE (Real symbol per cateee.net (stack erasing, formerly STACKLEAK), but the CONFIG_ form is out of scope.); CONFIG_KVM_AMD_SEV (Real symbol per cateee.net (KVM AMD SEV support), but the CONFIG_ form is out of scope. The feature would be AMD SEV for KVM.); CONFIG_ETHERNET (Real symbol per cateee.net, but it is a CONFIG_ spelling. The feature name would be Ethernet, and the symbol form is not a separate answer.); CONFIG_EVA (Real symbol per cateee.net (MIPS Enhanced Virtual Addressing), but it is a CONFIG_ spelling and out of scope.); CONFIG_EFS_FS (Real symbol per cateee.net. The filesystem would count as EFS, but the CONFIG_ form is out of scope.); CONFIG_ETHTOOL_NETLINK (Real symbol per cateee.net, but the CONFIG_ form is not an allowed answer. The feature would be ethtool netlink.); CONFIG_EISA (cateee.net lists it, so it exists, but the scope spec rules out CONFIG_ symbols as answers. The feature name is 'EISA' (bus support), and that would be the entry, so this spelling is a variant of it.); CONFIG_KMEMTRACE (cateee.net lists it, so it exists, but the scope spec rules out CONFIG_ symbols as answers. The feature name is 'kmemtrace' (a long-removed tracer), and that would be the entry, so this spelling is a variant of it.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (9): CONFIG_EXT2_FS -> ext2, CONFIG_EXT3_FS -> ext3, CONFIG_EXT4DEV_FS -> ext4, CONFIG_EXT4_FS -> ext4, CONFIG_KASAN_GENERIC -> KASAN, CONFIG_KASAN_HW_TAGS -> KASAN, CONFIG_KASAN_SW_TAGS -> KASAN, CONFIG_KEXEC_CORE -> kexec, CONFIG_KEXEC_FILE -> kexec.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 1089.
- Left for you in the Inbox: 234 (234 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 03:02 UTC (Sonnet; its 132 unsure to Opus, which answered 132; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): CONFIG_EXTCON, CONFIG_KERNEL_MODE_NEON, CONFIG_KEXEC_HANDOVER, CONFIG_KEXEC_JUMP, CONFIG_KEY_DH_OPERATIONS, CONFIG_KMEMCHECK, CONFIG_KMEMTRACE.
- Folded into an existing answer as an alias (38): CONFIG_KCSAN -> KCSAN, CONFIG_KVM -> KVM, CONFIG_KVM_AMD -> KVM, CONFIG_KVM_SMM -> KVM, CONFIG_KVM_VFIO -> KVM, CONFIG_KVM_XEN -> KVM, CONFIG_6LOWPAN -> 6LoWPAN, CONFIG_6LOWPAN_IPHC -> 6LoWPAN, CONFIG_6LOWPAN_NHC -> 6LoWPAN, CONFIG_6LOWPAN_NHC_DEST -> 6LoWPAN, CONFIG_6LOWPAN_NHC_FRAGMENT -> 6LoWPAN, CONFIG_6LOWPAN_NHC_HOP -> 6LoWPAN, CONFIG_6LOWPAN_NHC_IPV6 -> 6LoWPAN, CONFIG_6LOWPAN_NHC_MOBILITY -> 6LoWPAN, CONFIG_6LOWPAN_NHC_ROUTING -> 6LoWPAN, CONFIG_6LOWPAN_NHC_UDP -> 6LoWPAN, CONFIG_9P_FS -> 9P, CONFIG_9P_FSCACHE -> 9P, CONFIG_9P_FS_POSIX_ACL -> 9P, CONFIG_9P_FS_SECURITY -> 9P, CONFIG_ECRYPT_FS -> eCryptfs, CONFIG_EFIVAR_FS -> efivarfs, CONFIG_EPOLL -> epoll, CONFIG_EROFS_FS -> EROFS, CONFIG_EXFAT_FS -> exFAT, CONFIG_EXT4_FS_SECURITY -> ext4, CONFIG_EXT4_FS_XATTR -> ext4, CONFIG_EXT4_USE_FOR_EXT2 -> ext4, CONFIG_EXT4_USE_FOR_EXT23 -> ext4, CONFIG_KGDB_SERIAL_CONSOLE -> KGDB, CONFIG_KRETPROBES -> kprobes, CONFIG_KVM_ARM_HOST -> KVM, CONFIG_KVM_BOOK3S_32 -> KVM, CONFIG_KVM_BOOK3S_64 -> KVM, CONFIG_KVM_BOOK3S_64_HV -> KVM, CONFIG_KVM_BOOK3S_64_PR -> KVM, CONFIG_KVM_BOOK3S_PR -> KVM, CONFIG_KVM_INTEL -> KVM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 103.
- Left for you in the Inbox: 86 (86 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:37 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): CONFIG_CFS_BANDWIDTH, CONFIG_NO_HZ, CONFIG_PREEMPT_VOLUNTARY, CONFIG_SCHED_AUTOGROUP, CONFIG_CGROUP_SCHED, CONFIG_MEMCG, CONFIG_SCHED_CLASS_EXT, CONFIG_UPROBES, CONFIG_UCLAMP_TASK.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 0.
- Left for you in the Inbox: 86 (86 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 0/1; flagged (stayed in the Inbox): CONFIG_KALLSYMS (This is the CONFIG_ symbol itself, which the scope rules out as its own answer. The feature is named 'kallsyms' (kernel symbol table), so the symbol form is an alias of that and not a separate entry. The lkddb listing shows the symbol exists, but the answer should be the feature name.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 0.
- Left for you in the Inbox: 86 (86 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:38 UTC (Sonnet; its 26 unsure to Opus, which answered 25; precision check 7/10, second sample 7/10; below 90%: every accepted line reviewed (110 more, 3 more flagged); flagged (stayed in the Inbox): CONFIG_DIO (A CONFIG_ symbol spelled out as an answer is out of scope; DIO is also a niche bus (HP DIO) driver, not a clear feature name. Alias form of the symbol.); CONFIG_MOST (CONFIG_ symbol form is out of scope; the underlying MOST driver subsystem would be a family, but this entry is a symbol spelling.); CONFIG_IIO (Written as a CONFIG_ symbol, which is out of scope; the feature itself is the Industrial I/O subsystem, which would be a valid answer under the name IIO.); CONFIG_I3C (Spelled as a CONFIG_ symbol, which the scope excludes; the feature itself is I3C, and the alias is just the directory name.); CONFIG_MMC (Spelled as a CONFIG_ symbol, which the scope excludes; the feature is MMC/SD/SDIO card support. Null pointer exception tier would also be too common.); CONFIG_DPLL (Entry is spelled as the CONFIG_ symbol; the scope says to name the feature, not the symbol. Alias 'dpll' is just the directory name; a DPLL subsystem entry would be the feature name instead.); CONFIG_OF (Open Firmware/device tree is a real symbol, but the alias 'of' is under 3 characters and a common English word, too generic; the answer is a bare CONFIG_ symbol.); RESET (Reset controller framework exists, but the bare name 'RESET' is a generic word and not how the feature is named; 'reset controller' would be the name.); TC (drivers/tc is TURBOchannel bus support; the name 'TC' is too short and ambiguous (traffic control, etc.) and is only a directory abbreviation, so it is an alias, not a distinct named feature.))

- Accepted into their suggested tiers as (auto), no source names them (121): 5-level paging, AMD SEV, AMD Secure Memory Encryption, BFQ, BSD process accounting, CAKE, CUBIC, DECnet, EFI stub, Econet, FQ-CoDel, Fault injection, Fortify source, Framebuffer console, GPIO, HTB, Hardened usercopy, Hyper-V guest support, I2C, IPX, InfiniBand, Intel SGX, Intel TDX, IrDA, KMSAN, KUnit, Kyber, Memory Tagging Extension, POSIX message queues, Rust support, Shadow stack, Soft lockup detector, System V IPC, TCP Vegas, VFIO, VXLAN, Watchdog timer, blk-iocost, blk-throttle, Block integrity, cpuidle, dm-verity, Energy model, Full dynticks, Indirect branch tracking, CONFIG_ATA, CONFIG_AUXDISPLAY, CONFIG_BCMA, CONFIG_BLOCK, CONFIG_CDROM, clk, CONFIG_COMEDI, CONFIG_CONNECTOR, CONFIG_COUNTER, CONFIG_DAX, CONFIG_DCA, dibs, CONFIG_FIREWIRE, CONFIG_FPGA, CONFIG_FSI, CONFIG_FWCTL, CONFIG_GNSS, CONFIG_GPIB, CONFIG_GREYBUS, CONFIG_HID, CONFIG_HSI, CONFIG_HTE, CONFIG_HWMON, CONFIG_HWSPINLOCK, CONFIG_INPUT, CONFIG_INTERCONNECT, CONFIG_IOMMU_SUPPORT, CONFIG_IPACK_BUS, CONFIG_IRQCHIP, CONFIG_NEW_LEDS, CONFIG_MAILBOX, CONFIG_MCB, CONFIG_MD, CONFIG_MEDIA_SUPPORT, CONFIG_MEMSTICK, CONFIG_MFD_CORE, CONFIG_MULTIPLEXER, CONFIG_NTB, nubus, CONFIG_LIBNVDIMM, CONFIG_NVMEM, OPP, PARPORT, PCMCIA, PECI, PERF, PHY, PINCTRL, PNP, POWERCAP, PPS, PTP, PWM, RAPIDIO, RAS, REGULATOR, REMOTEPROC, RPMSG, RTC, SBus, SCSI, SIOX, SLIMbus, SoundWire, SPI, SPMI, SSB, TEE, Thermal, Thunderbolt, TTY, UIO, VDPA, W1, Watchdog, Zorro.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 25.
- Left for you in the Inbox: 113 (113 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:50 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (47): AMD memory encryption, CONFIG_BLK_INLINE_ENCRYPTION, CONFIG_X86_INTEL_PSTATE, CONFIG_MQ_IOSCHED_DEADLINE, CONFIG_NET_SCH_NETEM, CONFIG_CPU_FREQ_GOV_ONDEMAND, CONFIG_PSI, CONFIG_RSEQ, CONFIG_RETPOLINE, CONFIG_CPU_FREQ_GOV_SCHEDUTIL, CONFIG_X86_USER_SHADOW_STACK, CONFIG_VHOST, CONFIG_VHOST_NET, CONFIG_VIRTIO_BALLOON, CONFIG_BLK_WBT, CONFIG_X86_X32_ABI, CONFIG_DPLL, CONFIG_I3C, CONFIG_IIO, CONFIG_MMC, CONFIG_MOST, CONFIG_BPF_JIT, CONFIG_CALL_DEPTH_TRACKING, CONFIG_CFI_CLANG, CONFIG_DEBUG_PAGEALLOC, CONFIG_BLK_DEV_DRBD, CONFIG_PREEMPT_DYNAMIC, CONFIG_HIGH_RES_TIMERS, CONFIG_IKCONFIG, CONFIG_IOMMUFD, CONFIG_INTEL_TDX_GUEST, CONFIG_MACVLAN, CONFIG_ARM64_PTR_AUTH, CONFIG_CPU_SRSO, CONFIG_SYN_COOKIES, CONFIG_SHADOW_CALL_STACK, CONFIG_STACKPROTECTOR, CONFIG_RANDSTRUCT, CONFIG_X86_UMIP, CONFIG_PM_DEVFREQ, CONFIG_DETECT_HUNG_TASK, CONFIG_KALLSYMS, CONFIG_X86_INTEL_MEMORY_PROTECTION_KEYS, CONFIG_MICROCODE, CONFIG_PARAVIRT, CONFIG_VETH, CONFIG_BLK_DEV_ZONED.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 4.
- Left for you in the Inbox: 88 (88 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (8): CONFIG_KMSAN -> KMSAN, CONFIG_KUNIT -> KUnit, CONFIG_ECONET -> Econet, CONFIG_EFI_GENERIC_STUB -> EFI stub, CONFIG_EFI_STUB -> EFI stub, CONFIG_ENERGY_MODEL -> Energy model, CONFIG_KALLSYMS_ALL -> CONFIG_KALLSYMS, CONFIG_KVM_AMD_SEV -> AMD SEV.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-config-option.md: 2.
- Left for you in the Inbox: 78 (78 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

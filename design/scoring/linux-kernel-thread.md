# Scoring: linux-kernel-thread (Name a Linux kernel thread)

122 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 10 (8%) | 8 | 0 |
| leak | 3 (2%) | 1 | 0 |
| race | 0 (0%) | 24 | 0 |
| heisenbug | 107 (88%) | 87 | 0 |

Same tier as today: 96/122 (79%).

## Off-by-one (2)

kworker 3.2 [0c 0q 0f 0s 4p], kthreadd 3.0 [0c 0q 0f 0s 1p]

## Null pointer exception (10)

watchdog 3.0 [0c 0q 16f 0s 0p], kswapd 2.7 [0c 0q 0f 0s 4p], ksoftirqd 2.5 [0c 0q 0f 0s 2p], kjournald 2.4 [0c 11q 15f 0s 0p], nfsd 2.4 [0c 0q 0f 0s 9p], kflushd 2.1 [0c 0q 0f 0s 0p], pdflush 2.1 [0c 0q 0f 0s 0p], kauditd 2.0 [0c 0q 0f 0s 0p], usb-storage 2.0 [0c 660q 0f 0s 0p], khungtaskd 2.0 [0c 0q 0f 0s 0p]

## Memory leak (3)

aio 1.8 [839c 7574q 1f 0s 2p], napi 1.4 [0c 60q 1f 0s 0p], vhost 1.2 [0c 2783q 0f 0s 0p]

## Race condition (0)



## Heisenbug (107)

kblockd 2.0 [0c 0q 0f 0s 0p], irq thread 1.9 [0c 0q 0f 0s 0p], kirqd 1.9 [0c 0q 0f 0s 0p], kondemand 1.9 [0c 0q 0f 0s 0p], kcryptd 1.9 [0c 0q 0f 0s 0p], swapper 1.8 [0c 0q 1f 0s 0p], khubd 1.8 [0c 0q 0f 0s 0p], bdflush 1.8 [0c 0q 0f 0s 0p], rcub 1.8 [0c 0q 2f 0s 0p], migration 1.8 [0c 0q 0f 0s 9p], kslowd 1.8 [0c 0q 0f 0s 0p], xfslogd 1.7 [0c 0q 0f 0s 0p], kupdated 1.7 [0c 0q 0f 0s 0p], xfsdatad 1.7 [0c 0q 0f 0s 0p], ktimersoftd 1.6 [0c 0q 0f 0s 0p], kcompactd 1.6 [0c 0q 0f 0s 0p], kdmflush 1.6 [0c 0q 0f 0s 0p], scsi_eh 1.6 [0c 0q 0f 0s 0p], jbd2 1.6 [0c 0q 0f 0s 1p], kseriod 1.5 [0c 0q 0f 0s 0p], nfsiod 1.5 [0c 0q 0f 0s 0p], ext4lazyinit 1.5 [0c 0q 0f 0s 0p], xfsconvertd 1.5 [0c 0q 0f 0s 0p], oom_reaper 1.5 [0c 0q 0f 0s 7p], kacpid 1.5 [0c 0q 0f 0s 0p], rcuop 1.5 [0c 0q 0f 0s 0p], kpsmoused 1.4 [0c 0q 0f 0s 0p], psimon 1.4 [0c 0q 0f 0s 0p], rcu_sched 1.4 [0c 0q 0f 0s 0p], khelper 1.4 [0c 0q 0f 0s 0p], kpktgend 1.4 [0c 0q 0f 0s 0p], rpciod 1.3 [0c 0q 0f 0s 0p], kdevtmpfs 1.3 [0c 0q 0f 0s 0p], cifsd 1.3 [0c 0q 0f 0s 0p], kacpi_hotplug 1.3 [0c 0q 0f 0s 0p], khugepaged 1.3 [0c 0q 0f 0s 2p], ksmd 1.3 [339c 0q 0f 0s 0p], cpuhp 1.3 [0c 0q 0f 0s 0p], kthrotld 1.3 [0c 0q 0f 0s 0p], kmemleak 1.3 [0c 0q 0f 0s 0p], kintegrityd 1.3 [0c 0q 0f 0s 0p], rcu_preempt 1.3 [0c 0q 0f 0s 0p], mmcqd 1.3 [0c 0q 0f 0s 0p], kreclaimd 1.3 [0c 0q 0f 0s 0p], btrfs-cleaner 1.2 [0c 0q 0f 0s 2p], krdsd 1.2 [0c 0q 0f 0s 0p], ksnapd 1.2 [0c 0q 0f 0s 0p], rcuc 1.2 [0c 0q 0f 0s 0p], btrfs-transaction 1.2 [0c 0q 0f 0s 0p], hwrng 1.2 [0c 0q 0f 0s 8p], xen-balloon 1.2 [0c 0q 0f 0s 0p], lockd 1.2 [0c 0q 1f 0s 4p], nvme-wq 1.2 [0c 0q 0f 0s 0p], bdi-default 1.1 [0c 0q 0f 0s 0p], kmirrord 1.1 [0c 0q 0f 0s 0p], rcu_bh 1.1 [0c 0q 0f 0s 0p], rcuog 1.0 [0c 0q 0f 0s 0p], events 1.0* [0c 0q 0f 0s 0p], kapmd 1.0* [0c 0q 0f 0s 0p], kstopmachine 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

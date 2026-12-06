# Scoring: linux-kernel-thread (Name a Linux kernel thread)

59 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 8 (14%) | 8 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 49 (83%) | 49 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (2)

kworker 3.2 [0c 0q 0f 0s 4p], kthreadd 3.0 [0c 0q 0f 0s 1p]

## Null pointer exception (8)

watchdog 3.0 [0c 0q 16f 0s 0p], kswapd 2.7 [0c 0q 0f 0s 4p], ksoftirqd 2.5 [0c 0q 0f 0s 2p], kjournald 2.4 [0c 11q 15f 0s 0p], nfsd 2.4 [0c 0q 0f 0s 9p], pdflush 2.1 [0c 0q 0f 0s 0p], kauditd 2.0 [0c 0q 0f 0s 0p], khungtaskd 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (49)

kblockd 2.0 [0c 0q 0f 0s 0p], kcryptd 1.9 [0c 0q 0f 0s 0p], khubd 1.8 [0c 0q 0f 0s 0p], bdflush 1.8 [0c 0q 0f 0s 0p], migration 1.8 [0c 0q 0f 0s 9p], aio 1.8 [839c 0q 0f 0s 2p], xfslogd 1.7 [0c 0q 0f 0s 0p], kupdated 1.7 [0c 0q 0f 0s 0p], xfsdatad 1.7 [0c 0q 0f 0s 0p], kcompactd 1.6 [0c 0q 0f 0s 0p], jbd2 1.6 [0c 0q 0f 0s 1p], ext4lazyinit 1.5 [0c 0q 0f 0s 0p], xfsconvertd 1.5 [0c 0q 0f 0s 0p], oom_reaper 1.5 [0c 0q 0f 0s 7p], kacpid 1.5 [0c 0q 0f 0s 0p], rcuop 1.5 [0c 0q 0f 0s 0p], kpsmoused 1.4 [0c 0q 0f 0s 0p], rcu_sched 1.4 [0c 0q 0f 0s 0p], khelper 1.4 [0c 0q 0f 0s 0p], kdevtmpfs 1.3 [0c 0q 0f 0s 0p], khugepaged 1.3 [0c 0q 0f 0s 2p], ksmd 1.3 [339c 0q 0f 0s 0p], cpuhp 1.3 [0c 0q 0f 0s 0p], kthrotld 1.3 [0c 0q 0f 0s 0p], kmemleak 1.3 [0c 0q 0f 0s 0p], kintegrityd 1.3 [0c 0q 0f 0s 0p], rcu_preempt 1.3 [0c 0q 0f 0s 0p], btrfs-cleaner 1.2 [0c 0q 0f 0s 2p], btrfs-transaction 1.2 [0c 0q 0f 0s 0p], lockd 1.2 [0c 0q 1f 0s 4p], kmirrord 1.1 [0c 0q 0f 0s 0p], rcu_bh 1.1 [0c 0q 0f 0s 0p], rcuog 1.0 [0c 0q 0f 0s 0p], events 1.0* [0c 0q 0f 0s 0p], ecryptfs-kthread 0.9 [251c 0q 0f 0s 0p], kcopyd 0.9 [0c 0q 0f 0s 0p], kmpathd 0.8 [0c 0q 0f 0s 0p], xfsaild 0.7 [0c 0q 0f 0s 0p], jfsIO 0.7 [0c 0q 0f 0s 0p], rcu_tasks_kthread 0.7 [0c 0q 0f 0s 0p], gfs2_logd 0.7 [0c 0q 0f 0s 0p], dlm_recoverd 0.6 [0c 0q 0f 0s 0p], jfsCommit 0.5 [0c 0q 0f 0s 0p], rcu_tasks_trace_kthread 0.4 [0c 0q 0f 0s 0p], gfs2_quotad 0.3 [0c 0q 0f 0s 0p], dlm_scand 0.3 [0c 0q 0f 0s 0p], rcu_tasks_rude_kthread 0.3 [0c 0q 0f 0s 0p], kmpath_rdacd 0.2 [0c 0q 0f 0s 0p], kdamond 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

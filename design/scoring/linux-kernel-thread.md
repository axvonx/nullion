# Scoring: linux-kernel-thread (Name a Linux kernel thread)

58 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 8 (14%) | 8 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 45 (78%) | 45 | 0 |

Same tier as today: 56/58 (97%).

## Off-by-one (2)

kworker 3.2 [0c 0q 0f 0s], kthreadd 3.0 [0c 0q 0f 0s]

## Null pointer exception (8)

watchdog 3.0 [2883c 0q 16f 0s], kswapd 2.7 [0c 0q 0f 0s], ksoftirqd 2.5 [0c 0q 0f 0s], kjournald 2.4 [0c 11q 15f 0s], nfsd 2.4 [4757c 0q 0f 0s], pdflush 2.1 [0c 0q 0f 0s], kauditd 2.0 [0c 0q 0f 0s], khungtaskd 2.0 [0c 0q 0f 0s]

## Memory leak (2)

ext4lazyinit 1.5 [5414c 0q 0f 0s], events 1.0* [0c 38228q 0f 0s]

## Race condition (1)

oom_reaper 1.5 [2556c 0q 0f 0s]

## Heisenbug (45)

kblockd 2.0 [0c 0q 0f 0s], kcryptd 1.9 [0c 0q 0f 0s], khubd 1.8 [0c 0q 0f 0s], bdflush 1.8 [0c 0q 0f 0s], migration 1.8 [0c 0q 0f 0s], aio 1.8 [839c 0q 0f 0s], xfslogd 1.7 [0c 0q 0f 0s], kupdated 1.7 [0c 0q 0f 0s], xfsdatad 1.7 [0c 0q 0f 0s], kcompactd 1.6 [0c 0q 0f 0s], jbd2 1.6 [0c 0q 0f 0s], xfsconvertd 1.5 [0c 0q 0f 0s], kacpid 1.5 [0c 0q 0f 0s], rcuop 1.5 [0c 0q 0f 0s], rcu_sched 1.4 [0c 0q 0f 0s], khelper 1.4 [0c 0q 0f 0s], kdevtmpfs 1.3 [0c 0q 0f 0s], khugepaged 1.3 [0c 0q 0f 0s], ksmd 1.3 [339c 0q 0f 0s], cpuhp 1.3 [0c 0q 0f 0s], kthrotld 1.3 [0c 0q 0f 0s], kmemleak 1.3 [0c 0q 0f 0s], kintegrityd 1.3 [0c 0q 0f 0s], rcu_preempt 1.3 [0c 0q 0f 0s], btrfs-cleaner 1.2 [0c 0q 0f 0s], btrfs-transaction 1.2 [0c 0q 0f 0s], lockd 1.2 [0c 0q 1f 0s], kmirrord 1.1 [0c 0q 0f 0s], rcuog 1.0 [0c 0q 0f 0s], ecryptfs-kthread 0.9 [251c 0q 0f 0s], kcopyd 0.9 [0c 0q 0f 0s], kmpathd 0.8 [0c 0q 0f 0s], xfsaild 0.7 [0c 0q 0f 0s], jfsIO 0.7 [0c 0q 0f 0s], rcu_tasks_kthread 0.7 [0c 0q 0f 0s], idle_inject 0.7 [0c 0q 0f 0s], gfs2_logd 0.7 [0c 0q 0f 0s], dlm_recoverd 0.6 [0c 0q 0f 0s], jfsCommit 0.5 [0c 0q 0f 0s], rcu_tasks_trace_kthread 0.4 [0c 0q 0f 0s], gfs2_quotad 0.3 [0c 0q 0f 0s], dlm_scand 0.3 [0c 0q 0f 0s], rcu_tasks_rude_kthread 0.3 [0c 0q 0f 0s], kmpath_rdacd 0.2 [0c 0q 0f 0s], kdamond 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

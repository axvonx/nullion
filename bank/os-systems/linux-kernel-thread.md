# Name a Linux kernel thread
id: linux-kernel-thread · domain: os-systems · status: draft
> Any named kernel thread that appears as a kernel process in the Linux kernel source or in ps output.

## Off-by-one
- kswapd | swap daemon (auto)
- kthreadd | kthread daemon (auto)
- ksoftirqd | soft irq daemon (auto)
- kworker | kernel worker (auto)

## Works on my machine
- khugepaged | huge page daemon
- watchdog

## Null pointer exception
- migration | migration thread (auto)
- rcu_preempt (auto)
- kcompactd (auto)
- kblockd (auto)
- nfsd (auto)

## Memory leak
- khungtaskd (auto)
- oom_reaper (auto)
- kauditd (auto)
- jbd2 | journaling block device 2 (auto)
- kdevtmpfs (auto)

## Race condition
- ksmd | ksm daemon (auto)
- kthrotld (auto)
- kcryptd (auto)
- kjournald (auto)
- rcu_sched (auto)
- kmemleak (auto)
- khubd (auto)
- xfsaild | xfs ail thread (auto)
- rcuog (auto)
- rcuop (auto)
- rcu_tasks_kthread (auto)
- ext4lazyinit (auto)
- btrfs-cleaner (auto)
- btrfs-transaction (auto)
- lockd (auto)
- kcopyd (auto)

## Heisenbug
- kdamond (auto)
- pdflush | pdflush daemon (auto)
- bdflush | buffer dirty flush (auto)
- kupdated | update daemon (auto)
- kintegrityd (auto)
- cpuhp | cpu hotplug thread (auto)
- idle_inject | idle injection thread (auto)
- kmpath_rdacd (auto)
- ecryptfs-kthread (auto)
- rcu_tasks_trace_kthread (auto)
- rcu_tasks_rude_kthread (auto)
- jfsIO (auto)
- jfsCommit (auto)
- gfs2_logd (auto)
- gfs2_quotad (auto)
- xfslogd (auto)
- xfsdatad (auto)
- xfsconvertd (auto)
- kmirrord (auto)
- kmpathd (auto)
- aio | asynchronous io (auto)
- events (auto)
- kacpid | acpi daemon (auto)
- khelper | kernel helper (auto)
- dlm_scand (auto)
- dlm_recoverd (auto)

## Bit Flip
- kpsmoused

## Inbox
- rcu_bh (suggested: race)

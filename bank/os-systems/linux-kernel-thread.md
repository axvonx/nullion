# Name a Linux kernel thread
id: linux-kernel-thread · domain: os-systems · status: approved
> Any named kernel thread that appears as a kernel process in the Linux kernel source or in ps output.

## Off-by-one
- kworker | kernel worker | kworker/0:1 (auto)
- kthreadd | kthread daemon (auto)

## Works on my machine

## Null pointer exception
- nfsd (auto)
- kswapd | swap daemon | kswapd0 (auto)
- ksoftirqd | soft irq daemon | ksoftirqd/0 (auto)
- khungtaskd (auto)
- kauditd (auto)
- kjournald (auto)
- pdflush | pdflush daemon (auto)
- watchdog | watchdog/0 (auto)

## Heisenbug
- kdamond (auto)
- bdflush | buffer dirty flush (auto)
- kupdated | update daemon (auto)
- kintegrityd (auto)
- cpuhp | cpu hotplug thread | cpuhp/0 (auto)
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
- aio | asynchronous io | Asynchronous Input/Output | Async I/O | Async input/output (auto)
- kacpid | acpi daemon (auto)
- khelper | kernel helper (auto)
- dlm_scand (auto)
- dlm_recoverd (auto)
- migration | migration thread | migration/0 (auto)
- rcu_preempt (auto)
- kcompactd | kcompactd0 (auto)
- kblockd (auto)
- khugepaged | huge page daemon (auto)
- jbd2 | journaling block device 2 | jbd2/sda1-8 (auto)
- kdevtmpfs (auto)
- ksmd | ksm daemon (auto)
- kthrotld (auto)
- kcryptd (auto)
- rcu_sched (auto)
- kmemleak (auto)
- khubd (auto)
- xfsaild | xfs ail thread (auto)
- rcuog (auto)
- rcuop (auto)
- rcu_tasks_kthread (auto)
- btrfs-cleaner (auto)
- btrfs-transaction (auto)
- lockd (auto)
- kcopyd (auto)
- ext4lazyinit (auto)
- oom_reaper (auto)
- rcu_bh (auto)
- events (auto)
- kpsmoused (auto)
- kdmflush (auto)
- irq thread | irq/9-acpi (auto)
- swapper | idle task (auto)

## Bit Flip
- idle_inject | idle injection thread
  note: The idle_inject kernel threads (drivers/powercap/idle_inject.c) cool an overheating CPU by forcing it to run idle cycles, so their whole job is to make the CPU do nothing.

# Scope: Name a Linux kernel thread
id: linux-kernel-thread · by: claude (draft: the owner may veto any line)

A background thread that runs inside the Linux kernel itself, which the kernel's source, docs or papers name by its family: memory reclaim, deferred work, interrupt bottom halves, RCU grace periods, the journal, the writeback and audit queues, and the historical 2.4/2.6 daemons. Named by family, not by its per-CPU or per-node copy. User-space daemons on Linux (systemd, sshd, udevd) are not kernel threads and belong to the Unix daemon prompt.

## Sub-kinds
- memory: kswapd (page reclaim, one per NUMA node), kcompactd (defragmentation), khugepaged (collapses pages into huge pages), ksmd (KSM page merging), kdamond (DAMON monitoring), oom_reaper (frees an OOM victim's memory)
- spawning and scheduling: kthreadd (parent of every other kernel thread), migration (per-CPU stopper), watchdog (lockup detector), khungtaskd (hung-task detector)
- softirq and deferred work: ksoftirqd (per-CPU softirq runner), kworker (generic workqueue workers), kblockd (block-layer workqueue), kintegrityd, kcryptd (dm-crypt), kpsmoused (PS/2 mouse workqueue)
- RCU: rcu_preempt, rcu_sched (grace-period threads)
- filesystems and block: jbd2 (ext4 journal), kjournald (ext3 journal), kdevtmpfs (devtmpfs population), kthrotld (block throttling)
- audit: kauditd (audit event queue)
- historical writeback: pdflush and bdflush (2.4/2.6), kupdated (2.4 update daemon)

## In
- Kernel threads named by family in the kernel's own source, Documentation, man pages or kernel papers (kswapd, ksmd, rcu_preempt).
- Thread names that are kthread-based workers by their family name (kworker, kblockd), when the kernel's docs call them threads.
- Historical Linux kernel threads (pdflush, bdflush, kupdated), which are still named in kernel history and papers.
- irq thread (align 2026-12-14: Threaded-IRQ handlers are real kernel threads; add the irq family, this instance aliasing it.)
- swapper (align 2026-12-14: PID 0 idle task is a kernel thread players would reasonably name.)

## Out
- User-space daemons on Linux (systemd, sshd, udevd, journald, NetworkManager): the Unix daemon prompt covers them.
- Per-instance names: kswapd0, kcompactd1, kworker/0:1, kworker/u8:0, jbd2/sda1-8, migration/0, irq/9-acpi, rcu_preempt's per-CPU forms. Name the family, not the instance.
- Mechanisms that do not name a thread: softirq, tasklet, workqueue, RCU itself, timer, bottom half, interrupt handler.
- Kernel API calls: kthread_create, kthread_run, kthread_stop, kthread_should_stop.
- Config options, sysctl and /proc knobs (CONFIG_KSM, vm.swappiness, /proc/sys/vm/...), module names and systemd unit names.
- Windows kernel threads and system threads (ruled out with the Unix scope).

## Examples
- off-by-one: kthreadd, kswapd, ksoftirqd, kworker, khugepaged
- npe: migration, watchdog, rcu_preempt, kcompactd, kblockd
- leak: khungtaskd, oom_reaper, kauditd, jbd2, kdevtmpfs
- race: ksmd, kdamond, kthrotld, kcryptd, kjournald
- heisenbug: pdflush, bdflush, kupdated, kintegrityd, kpsmoused

## Rulings
- 2026-12-14 · irq thread is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · swapper is in · by: align (two Sonnet calls agreed) · owner may veto

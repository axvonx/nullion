# Source audit: linux-kernel-thread (Name a Linux kernel thread)

Status draft, 59 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## filesystems and block · ~26 in bank · 8 verified missing

Missing: f2fs_ckpt, f2fs_discard, btrfs-endio, btrfs-worker, btrfs-delalloc, xfs-cil, xfs-reclaim, ext4-rsv-conversion

- ~ github `torvalds/linux fs/btrfs`: 130 entries, 0 already in the bank, 130 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, accessors, accessors, acl, acl, async thread, async thread, backref, backref, bio
- ~ github `torvalds/linux fs/xfs`: 136 entries, 0 already in the bank, 136 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, libxfs, scrub, acl, acl, aops, aops, attr inactive, attr item, attr list
- ~ github `torvalds/linux fs/f2fs`: 32 entries, 0 already in the bank, 32 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, acl, acl, cache, cache, checkpoint, compress, data, debug, dir

## softirq and deferred work · ~10 in bank · 5 verified missing

Missing: rpciod, ipv6_addrconf, netns, xfs-buf, nvme-wq

- ~ github `torvalds/linux kernel`: 146 entries, 2 already in the bank, 144 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, Kconfig.freezer, Kconfig, Kconfig, Kconfig, Kconfig.preempt, acct, async, audit, audit
- ~ wiki `Category:Linux kernel`: 223 entries, 0 already in the bank, 223 new (shares almost nothing with the bank: probably not a list of this category). New: AMD Software, AMDgpu, AQuoSA, Advanced Linux Sound Architecture, Amiga Fast File System, Android, Anticipatory scheduling, AppArmor, Aufs, Bcache
- ✗ local `src/linux/kernel`: no such path under ~/nullion-corpora

## RCU · ~7 in bank · 3 verified missing

Missing: rcu_gp, rcu_exp_gp_kthread_worker, rcu_exp_par_gp_kthread_worker

- ~ github `torvalds/linux kernel/rcu`: 20 entries, 0 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, Kconfig, rcu, rcu segcblist, rcu segcblist, rcuscale, rcutorture, refscale, srcutiny, srcutree
- ✗ local `src/linux/kernel/rcu`: no such path under ~/nullion-corpora

## historical writeback · ~3 in bank · 1 verified missing

Missing: flush-8:0

- ✓ github `torvalds/linux fs`: 154 entries, 4 already in the bank, 150 new. New: 9p, Kconfig, Kconfig.binfmt, adfs, affs, afs, anon inodes, attr, autofs, backing file
- ✗ local `src/linux/mm`: no such path under ~/nullion-corpora

## memory · ~7 in bank · 0 verified missing

- ~ github `torvalds/linux mm`: 159 entries, 2 already in the bank, 157 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, Kconfig, alloc tag, arch numa, backing dev, balloon, bpf memcontrol, char mem, cma, cma
- ✗ local `src/linux/mm`: no such path under ~/nullion-corpora

## spawning and scheduling · ~4 in bank · 0 verified missing

- ~ github `torvalds/linux kernel`: 146 entries, 2 already in the bank, 144 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, Kconfig.freezer, Kconfig, Kconfig, Kconfig, Kconfig.preempt, acct, async, audit, audit
- ✗ local `src/linux/kernel/sched`: no such path under ~/nullion-corpora

## audit · ~1 in bank · 0 verified missing

- ~ github `torvalds/linux kernel`: 146 entries, 2 already in the bank, 144 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, Kconfig.freezer, Kconfig, Kconfig, Kconfig, Kconfig.preempt, acct, async, audit, audit
- ~ wiki `Category:Linux kernel`: 223 entries, 0 already in the bank, 223 new (shares almost nothing with the bank: probably not a list of this category). New: AMD Software, AMDgpu, AQuoSA, Advanced Linux Sound Architecture, Amiga Fast File System, Android, Anticipatory scheduling, AppArmor, Aufs, Bcache

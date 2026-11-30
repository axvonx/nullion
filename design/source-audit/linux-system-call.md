# Source audit: linux-system-call (Name a Linux system call)

Status approved, 440 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## file and I/O · ~11 in bank · 2 verified missing

Missing: io_uring_enter, io_uring_setup

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64
- ✓ wiki `Category:System calls`: 25 entries, 19 already in the bank, 6 new, 76% of it already in the tiers. New: Entropy supplying system calls, Execute Channel Program in Real Storage, FreeBSD jail, Kqueue, Supervisor Call instruction, System call

## mounts and namespaces · ~6 in bank · 2 verified missing

Missing: fsopen, open_tree

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64

## processes and threads · ~9 in bank · 1 verified missing

Missing: rseq

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64
- ~ local `kernel/linux-src/arch/x86/entry/syscalls`: 3 entries, 0 already in the bank, 3 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, Makefile, 64

## memory · ~8 in bank · 1 verified missing

Missing: process_mrelease

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ✓ wiki `Category:System calls`: 25 entries, 19 already in the bank, 6 new, 76% of it already in the tiers. New: Entropy supplying system calls, Execute Channel Program in Real Storage, FreeBSD jail, Kqueue, Supervisor Call instruction, System call

## IPC and synchronisation · ~8 in bank · 1 verified missing

Missing: futex_waitv

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64

## security and credentials · ~5 in bank · 1 verified missing

Missing: landlock_create_ruleset

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ✓ wiki `Category:System calls`: 25 entries, 19 already in the bank, 6 new, 76% of it already in the tiers. New: Entropy supplying system calls, Execute Channel Program in Real Storage, FreeBSD jail, Kqueue, Supervisor Call instruction, System call

## signals · ~6 in bank · 0 verified missing

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64

## networking · ~7 in bank · 0 verified missing

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ✓ wiki `Category:System calls`: 25 entries, 19 already in the bank, 6 new, 76% of it already in the tiers. New: Entropy supplying system calls, Execute Channel Program in Real Storage, FreeBSD jail, Kqueue, Supervisor Call instruction, System call

## time, timers and scheduling · ~8 in bank · 0 verified missing

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64

## kernel and modules · ~6 in bank · 0 verified missing

- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p
- ~ github `torvalds/linux arch/x86/entry/syscalls`: 2 entries, 0 already in the bank, 2 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, 64

## architecture-specific · ~3 in bank · 0 verified missing

- ~ local `kernel/linux-src/arch/x86/entry/syscalls`: 3 entries, 0 already in the bank, 3 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 32, Makefile, 64
- ~ github `torvalds/linux arch/powerpc/kernel`: 158 entries, 9 already in the bank, 148 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 85xx entry mapping, align, asm offsets, audit 32, btext, cacheinfo, cpu setup 44x, cpu setup 6xx, cpu setup e500, cpu setup pa6t
- ✓ github `mkerrisk/man-pages man2`: 497 entries, 461 already in the bank, 36 new, 90% of it already in the tiers. New: inb, inb p, inl, inl p, insb, insl, insw, intro, inw, inw p

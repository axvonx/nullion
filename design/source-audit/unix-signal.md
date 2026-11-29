# Source audit: unix-signal (Name a Unix signal)

Status draft, 56 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Historical and platform-specific · ~24 in bank · 2 verified missing

Missing: SIGAIO, SIGCKPT

- ~ local `kernel/linux include/uapi/asm-generic`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: Documentation, Makefile, Kconfig, Kbuild, MAINTAINERS, README, COPYING, AGENTS, CREDITS
- ~ local `src/illumos-gate usr/src/uts/common/sys`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: usr
- ~ local `src/xnu bsd/sys`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: bsd

## Termination and interrupt · ~5 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ wiki `Category:Unix signals`: 2 entries, 1 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Sigaction

## Faults and traps · ~7 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 1 already in the bank, 37 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64

## Abnormal exit · ~2 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ wiki `Category:Unix signals`: 2 entries, 1 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Sigaction

## Job control · ~5 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 1 already in the bank, 37 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64

## Timers and profiling · ~3 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ wiki `Category:Unix signals`: 2 entries, 1 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Sigaction

## Child, pipe and I/O notices · ~7 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 1 already in the bank, 37 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64

## User-defined · ~2 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest

## Real-time range · ~2 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/signal.7 man7/signal.7`: a file (29936 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 1 already in the bank, 37 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64

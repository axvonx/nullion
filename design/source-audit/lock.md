# Source audit: lock (Name a type of lock)

Status approved, 118 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## spin locks · ~6 in bank · 0 verified missing

- ✓ local `kernel/linux-src/kernel/locking`: 21 entries, 9 already in the bank, 12 new, 43% of it already in the tiers. New: lock events, spinlock debug, test ww mutex, rtmutex api, irqflag debug, rwbase rt, locktorture, ww rt mutex, lockdep, lockdep proc
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory

## blocking mutexes and semaphores · ~9 in bank · 0 verified missing

- ✓ local `kernel/linux-src/kernel/locking`: 21 entries, 9 already in the bank, 12 new, 43% of it already in the tiers. New: lock events, spinlock debug, test ww mutex, rtmutex api, irqflag debug, rwbase rt, locktorture, ww rt mutex, lockdep, lockdep proc
- ~ local `kernel/linux-src/kernel/futex`: 5 entries, 0 already in the bank, 5 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: syscalls, waitwake, requeue, core, pi
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory

## reader-writer and read-mostly schemes · ~7 in bank · 0 verified missing

- ✓ local `kernel/linux-src/kernel/locking`: 21 entries, 9 already in the bank, 12 new, 43% of it already in the tiers. New: lock events, spinlock debug, test ww mutex, rtmutex api, irqflag debug, rwbase rt, locktorture, ww rt mutex, lockdep, lockdep proc
- ~ github `facebook/folly folly/synchronization`: 44 entries, 2 already in the bank, 42 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: AsymmetricThreadFence, AtomicNotification, AtomicNotification inl, AtomicRef, AtomicStruct, AtomicTraits, AtomicUtil, AtomicUtil inl, BUCK, Baton
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory

## software-only mutual exclusion · ~4 in bank · 0 verified missing

- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory
- ✓ local `refs/wikipedia-lists/Lock_(computer_science).links.txt`: 188 entries, 16 already in the bank, 172 new, 10% of it already in the tiers. New: Lock, Barrier, .NET, Abstract factory pattern, Action–domain–responder, Active object, Active record pattern, Ada, Adapter pattern, Anti pattern

## NUMA-aware and scalable locks · ~7 in bank · 0 verified missing

- ✓ github `torvalds/linux kernel/locking`: 29 entries, 10 already in the bank, 19 new, 34% of it already in the tiers. New: irqflag debug, lock events, lock events list, lockdep, lockdep internals, lockdep proc, lockdep states, locktorture, mcs spinlock, mutex debug
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory
- ✓ local `refs/wikipedia-lists/Lock_(computer_science).links.txt`: 188 entries, 16 already in the bank, 172 new, 10% of it already in the tiers. New: Lock, Barrier, .NET, Abstract factory pattern, Action–domain–responder, Active object, Active record pattern, Ada, Adapter pattern, Anti pattern

## database and transaction locks · ~9 in bank · 0 verified missing

- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 2 already in the bank, 12 new, 14% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, condition variable, proc, deadlock
- ~ github `postgres/postgres src/backend/storage/lmgr`: 13 entries, 2 already in the bank, 10 new, 15% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: README, README SSI, condition variable, deadlock, generate lwlocknames, lmgr, lock, meson, predicate, proc

## lock modes · ~4 in bank · 0 verified missing

- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 2 already in the bank, 12 new, 14% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, condition variable, proc, deadlock
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory

## OS, file and kernel-global locks · ~10 in bank · 0 verified missing

- ✓ local `kernel/linux-src/fs/locks.c`: a file (85066 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✗ local `src/xnu/osfmk/kern`: no such path under ~/nullion-corpora
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory

## runtime and distributed locks · ~6 in bank · 0 verified missing

- ~ github `python/cpython Python`: 126 entries, 1 already in the bank, 125 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Python ast, Python tokenize, README, contextvars, strptime, warnings, asdl, asm trampoline aarch64, asm trampoline riscv64, asm trampoline x86 64
- ~ github `openjdk/jdk src/hotspot/share/runtime`: 134 entries, 2 already in the bank, 132 new, 2% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: abstract vm version, arguments, atomic, atomicAccess, basicLock, basicLock.inline, continuation, continuationEntry, continuationEntry.inline, continuationFreezeThaw
- ✓ wiki `Category:Concurrency control`: 175 entries, 29 already in the bank, 146 new, 18% of it already in the tiers. New: ACID, Advanced Synchronization Facility, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data, Big memory

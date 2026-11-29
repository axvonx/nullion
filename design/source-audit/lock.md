# Source audit: lock (Name a type of lock)

Status approved, 108 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Spinlocks and atomic-primitive locks · ~13 in bank · 6 verified missing

Missing: compare-and-swap lock, load-linked/store-conditional lock, hardware lock elision, speculative lock elision, transactional lock elision, pthread spinlock

- ✓ github `torvalds/linux kernel/locking`: 32 entries, 12 already in the bank, 20 new. New: irqflag debug, lock events, lock events, lock events list, lockdep, lockdep internals, lockdep proc, lockdep states, locktorture, mcs spinlock
- ✓ local `kernel/linux-src/kernel/locking`: 21 entries, 9 already in the bank, 12 new. New: lock events, spinlock debug, test ww mutex, rtmutex api, irqflag debug, rwbase rt, locktorture, ww rt mutex, lockdep, lockdep proc

## Database concurrency-control protocols · ~3 in bank · 6 verified missing

Missing: strict two-phase locking, rigorous two-phase locking, conservative two-phase locking, wait-die scheme, wound-wait scheme, multiversion two-phase locking

- ✓ url `https://en.wikipedia.org/wiki/Two-phase_locking`: HTTP 200, 93360 bytes, naming 3 of the missing (strict two-phase locking, rigorous two-phase locking, conservative two-phase locking): needs fetching (fetch-references.py) and an extract
- ~ github `postgres/postgres src/backend/storage/lmgr`: 14 entries, 2 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, README, README SSI, README.barrier, condition variable, deadlock, generate lwlocknames, lmgr, lock, meson

## Software-only mutual exclusion algorithms · ~4 in bank · 5 verified missing

Missing: Lamport's fast mutex algorithm, Szymanski's algorithm, Burns's algorithm, Kessels's algorithm, tournament lock

- ✓ local `refs/wikipedia-lists/Lock_(computer_science).json`: a file (35223 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/Mutual_exclusion`: HTTP 200, 158579 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Reader-writer, sequence locks and RCU · ~14 in bank · 5 verified missing

Missing: pthread rwlock, ReentrantReadWriteLock, seqcount lock, hazard pointers, userspace RCU

- ~ local `kernel/linux-src/kernel/rcu`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: rcuscale, Kconfig, srcutiny, tiny, Kconfig, update, refscale, rcutorture, srcutree, rcu segcblist
- ✓ github `torvalds/linux kernel/locking`: 32 entries, 12 already in the bank, 20 new. New: irqflag debug, lock events, lock events, lock events list, lockdep, lockdep internals, lockdep proc, lockdep states, locktorture, mcs spinlock

## Database lock modes and granularity · ~28 in bank · 5 verified missing

Missing: tuple lock, metadata lock, key lock, RangeS-S lock, transaction lock

- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 2 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, condition variable, proc, deadlock
- ~ github `postgres/postgres src/backend/storage/lmgr`: 14 entries, 2 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, README, README SSI, README.barrier, condition variable, deadlock, generate lwlocknames, lmgr, lock, meson

## Distributed locks · ~2 in bank · 5 verified missing

Missing: Chubby, Ricart-Agrawala algorithm, Maekawa's algorithm, Suzuki-Kasami algorithm, Raymond's tree-based algorithm

- ✓ url `https://en.wikipedia.org/wiki/Distributed_lock_manager`: HTTP 200, 120647 bytes, naming 1 of the missing (Chubby): needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Mutual_exclusion`: HTTP 200, 158579 bytes, naming 1 of the missing (Maekawa's algorithm): needs fetching (fetch-references.py) and an extract

## Mutexes and runtime monitors · ~16 in bank · 4 verified missing

Missing: sync.Mutex, fat lock, global VM lock, Hoare monitor

- ~ github `golang/go src/sync`: 34 entries, 1 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: atomic, cond, cond test, counter, counter bench test, counter block, counter block test, counter stripe, counter stripe test, counter test
- ✓ local `kernel/linux-src/kernel/locking`: 21 entries, 9 already in the bank, 12 new. New: lock events, spinlock debug, test ww mutex, rtmutex api, irqflag debug, rwbase rt, locktorture, ww rt mutex, lockdep, lockdep proc
- ✓ url `https://en.wikipedia.org/wiki/Monitor_(synchronization)`: HTTP 200, 357296 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Queue-based fair spin locks · ~17 in bank · 4 verified missing

Missing: Graunke-Thakkar lock, Oyama lock, array-based queueing lock, flat combining

- ✓ local `refs/wikipedia-lists/Lock_(computer_science).json`: a file (35223 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/Lock_(computer_science)`: HTTP 200, 231533 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## File and byte-range locks · ~3 in bank · 4 verified missing

Missing: lockf, oplock, file lease, byte-range lock

- ~ local `kernel/linux-src/fs`: 151 entries, 0 already in the bank, 151 new (shares almost nothing with the bank: probably not a list of this category). New: super, xfs, proc, eventpoll, btrfs, orangefs, 9p, verity, omfs, bpf fs kfuncs
- ~ github `torvalds/linux fs`: 154 entries, 0 already in the bank, 154 new (shares almost nothing with the bank: probably not a list of this category). New: 9p, Kconfig, Kconfig.binfmt, adfs, affs, afs, aio, anon inodes, attr, autofs

## Semaphores and eventcounts · ~3 in bank · 2 verified missing

Missing: eventcount, sequencer

- ✓ github `torvalds/linux kernel/locking`: 32 entries, 12 already in the bank, 20 new. New: irqflag debug, lock events, lock events, lock events list, lockdep, lockdep internals, lockdep proc, lockdep states, locktorture, mcs spinlock
- ✓ url `https://en.wikipedia.org/wiki/Semaphore_(programming)`: HTTP 200, 260357 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

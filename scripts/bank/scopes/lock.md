# Scope: Name a type of lock
id: lock · by: claude (draft: the owner may veto any line)

A locking or mutual-exclusion primitive, algorithm or scheme that controls concurrent access to shared state in operating systems, language runtimes, databases, hardware-backed kernels or distributed systems, current or historical. Named types and named algorithms both count. Lock modes count as types of lock.

## Sub-kinds
- spin locks: spinlock, ticket lock, MCS lock, CLH lock, Anderson lock, test-and-test-and-set lock, backoff lock, queue lock, qspinlock
- blocking mutexes and semaphores: mutex, adaptive mutex, rt mutex, ww mutex, fast mutex, futex, semaphore, counting semaphore, binary semaphore
- reader-writer and read-mostly schemes: read-write lock, SRW lock, rw semaphore, qrwlock, percpu rwsem, seqlock, RCU
- software-only mutual exclusion: Peterson lock, Dekker's algorithm, bakery lock, filter lock
- NUMA-aware and scalable locks: lock cohorting, CNA lock, HMCS lock, hierarchical backoff lock, partitioned ticket lock, Hemlock, reciprocating lock, TWA lock, Malthusian lock, shuffle lock
- database and transaction locks: row-level lock, table lock, page lock, gap lock, next-key lock, predicate lock, ACCESS EXCLUSIVE lock, optimistic lock, pessimistic lock, two-phase locking, latch
- lock modes: exclusive lock, shared lock, update lock, intention lock, IS lock, IX lock, SIX lock
- OS, file and kernel-global locks: file lock, advisory lock, mandatory lock, record lock, big kernel lock, Giant, brlock, lglock, local lock, push lock, executive spin lock, ERESOURCE, critical section
- runtime and distributed locks: global interpreter lock, intrinsic lock, named mutex, biased lock, thin lock, distributed lock, Redlock

## Main sources
- Lock (computer science): linked lock algorithm articles (172 names new to the bank)
- Concurrency control: named lock algorithms (146 names new to the bank)
- torvalds/linux/kernel/locking: queued and NUMA-aware spinlock variants (19 names new to the bank)

## In
- Any named lock, mutex, semaphore or lock-based synchronization scheme from any kernel, language runtime, database or distributed system.
- Software algorithms that achieve mutual exclusion using only ordinary memory operations (Peterson lock, Dekker's algorithm).
- Lock modes and lock granularities that are named as types in a database or OS (row-level lock, shared lock).

## Out
- Lock-free and wait-free data structures and algorithms (Treiber stack, Michael-Scott queue): they avoid locks rather than being locks.
- Atomic instructions and memory primitives (compare-and-swap, fetch-and-add, load-linked/store-conditional, memory barriers, fences): building blocks, not locks.
- Priority-inversion protocols (priority inheritance, priority ceiling protocol, immediate ceiling): scheduling rules applied to a lock's holder, not types of lock.
- Deadlock problems and handling (deadlock, livelock, banker's algorithm, wait-for graph): concern locks but are not types of lock.
- Lock APIs, system calls and commands (pthread_mutex_lock, flock(2), flock(1), lockfile(1)): these call or use locks.
- Lock files and on-disk lock state (.lock files, PID lock files, /var/lock).
- Non-computing locks (Caps Lock, screen lock, padlock, passphrase lock).
- Lock contention, lock granularity and lock hierarchy as measurements or concepts, not named kinds.

## Examples
- off-by-one: mutex, spinlock, semaphore, read-write lock, file lock
- npe: ticket lock, binary semaphore, advisory lock, Peterson lock, row-level lock
- leak: MCS lock, futex, seqlock, two-phase locking, global interpreter lock
- race: Redlock, big kernel lock, shuffle lock, bakery lock, intention lock
- heisenbug: Dekker's algorithm, lock cohorting, percpu rwsem, gap lock, biased lock

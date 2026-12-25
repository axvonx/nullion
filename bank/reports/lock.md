# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## lock

1 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| room synchronization | 0 | 2 | 1 | 0.80 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: access exclusive lock, access share lock, adaptive mutex, advisory lock, anderson lock, auto-inc lock, backoff lock, bakery lock, biased lock, big kernel lock, binary semaphore, bit spinlock, bpf spin lock, brlock, clh lock, cna lock, counting semaphore, critical section, dekker's algorithm, distributed lock, eisenberg & mcguire algorithm, eresource, exclusive lock, executive spin lock, fair lock, fast mutex, file lock, filter lock, fissile lock, futex, gap lock, giant, global interpreter lock, guarded mutex, heavyweight lock, hemlock, hierarchical backoff lock, hmcs lock, in-stack queued spin lock, insert intention lock, intention lock, interrupt spin lock, intrinsic lock, is lock, ix lock, key-range lock, lamport's distributed mutual exclusion algorithm, latch, lglock, local lock, lock cohorting, lockmgr lock, locks with ordered sharing, lwlock, maekawa's algorithm, malthusian lock, mandatory lock, mcs lock, multiple granularity locking, mutex, naimi–trehel algorithm, named mutex, next-key lock, optimistic lock, osq lock, page lock, parking lot lock, partitioned ticket lock, percpu rwsem, pessimistic lock, peterson lock, predicate lock, priority ceiling protocol, priority inheritance, push lock, qrwlock, qspinlock, queue lock, raw spinlock, raymond's algorithm, rcu, read-write lock, reciprocating lock, record lock, recursive mutex, redlock, relation extension lock, remove lock, rmlock, row exclusive lock, row share lock, row-level lock, rt mutex, rw semaphore, schema lock, semaphore, seqlock, share row exclusive lock, share update exclusive lock, shared lock, shuffle lock, six lock, sleep mutex, spin mutex, spinlock, srw lock, stampedlock, sx lock, szymański's algorithm, table lock, test-and-set lock, test-and-test-and-set lock, thin lock, ticket lock, twa lock, two-phase locking, update lock, ww mutex

## Re-source report

2026-11-30 18:28 UTC, scripts/bank/resource.py (pipeline v1, 10859a3+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 118 -> 119 (1 added). Scope: existing.
- Head recall (probe of 62): 62 -> 62 playable. Still missed (no source names them; add by hand if they belong): none.
- Precision on added answers: 1/1 members; tier questionable: room synchronization.
- Sources added to the plan: torvalds/linux/kernel/locking; scope Main sources written: Lock (computer science), Concurrency control, torvalds/linux/kernel/locking. Note: hand-added plan sources not harvested before: torvalds/linux/kernel/locking.
- Cost: 6 calls, 32,502 tokens in, 25,149 out; 110 s wall (memory 50s, sources 5s, pipeline 38s, names 13s, precision 5s).

### Added, by tier

- **Heisenbug** (1): room synchronization

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:24 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): local_lock_t -> local lock, rwlock_t -> read-write lock.
- Rejected to design/inbox-rejected/lock.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:16 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Robust Mutex, Sleeping lock.
- Folded into an existing answer as an alias (4): raw_spinlock_t -> spinlock, Generic Mutex Subsystem -> mutex, Lightweight PI-futex -> futex, Per-CPU read-write semaphores -> percpu rwsem.
- Rejected to design/inbox-rejected/lock.md: 7.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): Wound-Wait (Wound-wait is a deadlock-prevention scheme, which the scope puts out. The kernel doc is about ww_mutex, so that is the lock type, and 'Wound-Wait' itself is not.))

- Accepted into their suggested tiers as (auto), no source names them (4): Funnel, Index locking, Ricart–Agrawala algorithm, Suzuki–Kasami algorithm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/lock.md: 2.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:00 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 2/4; flagged (stayed in the Inbox): mtx_pool (FreeBSD mtx_pool(9) is an API for a pool of mutexes (a facility/functions), not a named lock kind; it is a binding of mutex.); Data Locking (Generic granularity concept (lock data vs code) from Oracle docs; duplicates the idea of fine-grained locking rather than a named kind of lock.))

- Accepted into their suggested tiers as (auto), no source names them (2): Code locking, Wound-Wait.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/lock.md: 3.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:38 UTC (Sonnet; its 15 unsure to Opus, which answered 15; precision check 5/10, second sample 9/10; flagged (stayed in the Inbox): lck_mtx (XNU's lck_mtx_t is a plain binding of a generic mutex in the Darwin kernel, so it counts as an alias of mutex.); runqueue lock (A specific instance (rq->lock) guarding one scheduler structure, not a named kind of lock.); Consul lock (A binding/usage of a distributed lock recipe in Consul (session-based KV lock) rather than a distinct named kind; alias of distributed lock.); Redisson lock (A library's binding of a Redis-based distributed lock (Redlock-like); an alias of distributed lock/Redlock, not a new kind.); zone lock (A specific field (zone->lock) guarding one Linux memory zone, an instance rather than a kind.); rename_lock (Linux VFS rename_lock is a specific seqlock instance (a variable), not a kind of lock.))

- Accepted into their suggested tiers as (auto), no source names them (51): mtx_pool, AHMCS lock, BRAVO lock, Burns-Lamport algorithm, C-BO-MCS lock, Chubby lock, DistributedMutex, HCLH lock, K42 lock, Kessels' algorithm, Lamport's fast mutex, MCS-TP lock, MicroLock, Mutexee, OSSpinLock, RH lock, RLock, RTNL lock, ReentrantReadWriteLock, SRCU, ShedLock, Yang-Anderson lock, ZooKeeper lock, Batch oplock, Black-white bakery algorithm, Bulk update lock, Byte-range lock, etcd lock, Fenced lock, File lease, Filter oplock, Folio lock, Inode lock, Kernel mutex, Kernel semaphore, lck_rw, Lockref, Metadata lock, mmap_lock, Open file description lock, Opportunistic lock, os_unfair_lock, Page table lock, per-VMA lock, reader-writer spinlock, Remote Core Locking, schema stability lock, tasklist_lock, timed mutex, tournament lock, turnstile.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): RWMutex -> read-write lock.
- Rejected to design/inbox-rejected/lock.md: 1.
- Left for you in the Inbox: 11 (10 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Chubby -> Chubby lock, Lamport's fast mutual exclusion -> Lamport's fast mutex, std::timed_mutex -> timed mutex.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): Byte-range lock -> record lock.
- Rejected to design/inbox-rejected/lock.md: 7.
- Left for you in the Inbox: 2 (0 unsure, 2 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

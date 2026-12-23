# Name a type of lock
id: lock · domain: os-systems · status: approved
> Any locking or mutual-exclusion primitive, algorithm or scheme.

## Off-by-one
- mutex | mutual exclusion lock | std::mutex | pthread mutex | pthread_mutex | struct mutex | unnamed mutex | Generic Mutex Subsystem
- spinlock | spin lock | spinlock_t | slock_t | raw_spinlock_t
- semaphore | struct semaphore | unnamed semaphore | Semaphore (programming)

## Works on my machine
- RCU | read-copy-update
  note: Not technically a lock, which is why everyone says it.

## Null pointer exception
- read-write lock | rwlock | readers-writer lock | reader-writer lock | shared-exclusive lock | std::shared_mutex | rw_lock | struct rwlock | Read/write lock pattern | rwlock_t
- test-and-set lock | tas lock | test and set lock
- optimistic lock | optimistic locking | optimistic concurrency control
- pessimistic lock | pessimistic locking
- two-phase locking | 2pl
- shared lock | s lock | SHARE lock | ShareLock | read lock
- row-level lock | row lock
- table lock | table-level lock | relation-level lock
- file lock | flock | file locking | file_lock | fcntl lock
- distributed lock
- global interpreter lock | GIL
- counting semaphore
- binary semaphore

## Memory leak
- recursive mutex | reentrant lock | reentrant mutex | recursive lock | ReentrantLock | std::recursive_mutex
- adaptive mutex | adaptive lock
- ticket lock | ticket spinlock
- seqlock | sequence lock | seqcount | sequential lock
- futex | fast userspace mutex | fast user mutex | Lightweight PI-futex | Lightweight PI-futexes
- test-and-test-and-set lock | ttas lock | test and test and set lock | Test and test-and-set
- backoff lock | exponential backoff lock
- Peterson lock | peterson's algorithm | petersons lock
- bakery lock | lamport's bakery algorithm | bakery algorithm | Lamport's bakery lock
- Dekker's algorithm | dekker lock | dekkers algorithm
- exclusive lock | x lock | ExclusiveLock | write lock
- advisory lock | session-level advisory lock | transaction-level advisory lock
- queue lock | queuing lock | queue-based lock
- critical section | CRITICAL_SECTION | Critical sections
- record lock | posix lock | Record locking
- page lock | page-level lock
- latch
- intrinsic lock | monitor lock | Monitor | Monitor (synchronization)
- named mutex

## Race condition
- MCS lock | mellor-crummey scott lock | Mellor-Crummey and Scott lock | mcs_spinlock
- CLH lock | craig landin hagersten lock | Craig, Landin, and Hagersten lock
- qspinlock | queued spinlock
- big kernel lock | bkl
- Anderson lock | array-based queue lock | array lock | Array Based Queuing Locks | array-based queuing lock
- filter lock
- intention lock | intent lock
- Redlock
- biased lock | biased locking
- SRW lock | slim reader/writer lock | slim reader-writer lock | SRWLOCK
- IX lock | intention exclusive lock
- IS lock | intention shared lock
- update lock | U lock
- gap lock
- next-key lock
- predicate lock | SIREAD lock
- executive spin lock | KSPIN_LOCK
- Giant | Giant lock | giant mutex
- mandatory lock
- ACCESS EXCLUSIVE lock | AccessExclusiveLock
- Sleeping lock | Sleeping locks (auto)
- Funnel (auto)
- Index locking | Index lock (auto)
- Ricart–Agrawala algorithm (auto)
- Code locking (auto)
- Wound-Wait | Wound/Wait Deadlock-Proof Mutex Design (auto)

## Heisenbug
- qrwlock | queued rwlock | queued read-write lock
- hierarchical backoff lock | hbo lock
- lock cohorting | cohort lock | cohort locks
- CNA lock | compact numa-aware lock
- HMCS lock | hierarchical mcs lock
- shuffle lock | shfllock
- Hemlock
- reciprocating lock
- TWA lock | ticket lock with waiting array
- partitioned ticket lock
- thin lock
- rw semaphore | rwsem | read-write semaphore | rw_semaphore
- percpu rwsem | per-cpu rwsem | percpu rw semaphore | percpu_rw_semaphore | Per-CPU read-write semaphores | Percpu rw semaphores
- local lock | local_lock | local_lock_t
- rt mutex | rtmutex | rt_mutex
- ww mutex | wound/wait mutex | wound-wait mutex | ww_mutex
- lglock | local/global lock
- brlock | big reader lock
- osq lock | optimistic spin queue | osq
- SIX lock | shared intention exclusive lock
- ERESOURCE | executive resource
- push lock | pushlock | EX_PUSH_LOCK
- fast mutex | FAST_MUTEX
- guarded mutex | KGUARDED_MUTEX
- in-stack queued spin lock | in-stack queued spinlock
- rmlock | read-mostly lock | sleepable read-mostly lock
- sx lock | sx(9)
- lockmgr lock | lockmgr
- sleep mutex
- insert intention lock
- AUTO-INC lock | auto-increment lock
- key-range lock
- schema lock | Sch-M lock
- LWLock | lightweight lock | light-weight lock | LW lock
- StampedLock | stamped lock
- parking lot lock | WTF::Lock
- raw spinlock | raw_spinlock | raw_spin_lock
- bit spinlock | bit_spin_lock
- remove lock
- interrupt spin lock
- BPF spin lock | bpf_spin_lock
- spin mutex
- heavyweight lock
- relation extension lock
- ACCESS SHARE lock | AccessShareLock
- ROW EXCLUSIVE lock | RowExclusiveLock
- ROW SHARE lock | RowShareLock
- SHARE ROW EXCLUSIVE lock | ShareRowExclusiveLock
- SHARE UPDATE EXCLUSIVE lock | ShareUpdateExclusiveLock
- fair lock | FIFO lock (auto)
- Eisenberg & McGuire algorithm | Eisenberg and McGuire algorithm (auto)
- locks with ordered sharing (auto)
- Maekawa's algorithm (auto)
- Naimi–Trehel algorithm (auto)
- Szymański's algorithm (auto)
- Raymond's algorithm (auto)
- Lamport's distributed mutual exclusion algorithm (auto)
- multiple granularity locking | MGL (auto)
- room synchronization | room sync (auto)
- fissile lock (auto)
  note: Dice & Kogan, 2020: a TAS fast path that fissions into an MCS-like slow path.
- Robust Mutex | Setting the Mutex's Robust Attribute (auto)
- Suzuki–Kasami algorithm (auto)

## Bit Flip
- Malthusian lock
  note: Dave Dice's 2017 lock, named after Thomas Malthus: when too many threads wait, it deliberately puts the surplus to sleep, and the smaller crowd that keeps competing gets more work done.

## Inbox
- Data Locking (suggested: race)
- mtx_pool (suggested: leak)
- AHMCS lock (suggested: heisenbug)
- BRAVO lock (suggested: race)
- Burns-Lamport algorithm (suggested: leak)
- C-BO-MCS lock (suggested: heisenbug)
- Chubby (suggested: race)
- Chubby lock (suggested: leak)
- Consul lock (suggested: race)
- DistributedMutex (suggested: leak)
- HCLH lock (suggested: heisenbug)
- K42 lock (suggested: heisenbug)
- Kessels' algorithm (suggested: heisenbug)
- Lamport's fast mutex (suggested: race)
- Lamport's fast mutual exclusion (suggested: race)
- MCS-TP lock (suggested: heisenbug)
- MicroLock (suggested: leak)
- Mutexee (suggested: heisenbug)
- OSSpinLock (suggested: race)
- RH lock (suggested: heisenbug)
- RLock (suggested: leak)
- RTNL lock (suggested: race)
- RWMutex (suggested: leak)
- Redisson lock (suggested: race)
- ReentrantReadWriteLock (suggested: leak)
- SRCU (suggested: heisenbug)
- ShedLock (suggested: race)
- Yang-Anderson lock (suggested: race)
- ZooKeeper lock (suggested: race)
- Batch oplock (suggested: heisenbug)
- Black-white bakery algorithm (suggested: heisenbug)
- Bulk update lock (suggested: heisenbug)
- Byte-range lock (suggested: race)
- etcd lock (suggested: race)
- Fenced lock (suggested: race)
- File lease (suggested: race)
- Filter oplock (suggested: heisenbug)
- Folio lock (suggested: heisenbug)
- hlist_bl lock (suggested: heisenbug)
- Inode lock (suggested: race)
- Kernel mutex (suggested: npe)
- Kernel semaphore (suggested: leak)
- lck_mtx (suggested: heisenbug)
- lck_rw (suggested: heisenbug)
- Lockref (suggested: heisenbug)
- Metadata lock (suggested: race)
- mmap_lock (suggested: race)
- Open file description lock (suggested: heisenbug)
- Opportunistic lock (suggested: race)
- os_unfair_lock (suggested: race)
- Page table lock (suggested: race)
- per-VMA lock (suggested: race)
- reader-writer spinlock (suggested: leak)
- Remote Core Locking (suggested: heisenbug)
- rename_lock (suggested: heisenbug)
- runqueue lock (suggested: race)
- schema stability lock (suggested: heisenbug)
- std::timed_mutex (suggested: leak)
- tasklist_lock (suggested: race)
- timed mutex (suggested: leak)
- tournament lock (suggested: heisenbug)
- turnstile (suggested: heisenbug)
- zone lock (suggested: race)

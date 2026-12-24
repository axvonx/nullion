# Scoring: lock (Name a type of lock)

172 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 3 | 1 |
| npe | 36 (21%) | 14 | 15 |
| leak | 1 (1%) | 29 | 0 |
| race | 2 (1%) | 44 | 2 |
| heisenbug | 131 (76%) | 82 | 29 |

Same tier as today: 91/172 (53%).

## Off-by-one (2)

read-write lock 5.0* [0c 96q 0f 0s 65p], mutex 4.8 [1271c 4734q 0f 0s 662p]

## Null pointer exception (36)

file lock 3.9 [0c 376q 1f 991s 0p], exclusive lock 3.9 [0c 12q 1f 0s 0p], spinlock 3.7 [1293c 337q 0f 0s 65p], distributed lock 3.6 [188c 53q 0f 0s 0p], pessimistic lock 3.5 [0c 182q 0f 0s 0p], optimistic lock 3.4 [2406c 431q 0f 0s 0p], semaphore 3.4 [0c 0q 0f 0s 0p], row-level lock 3.4 [0c 0q 0f 0s 0p], global interpreter lock 3.4 [1804c 392q 0f 0s 0p], critical section 3.3 [659c 535q 0f 0s 0p], Kernel mutex 3.0 [0c 0q 0f 0s 1p], futex 3.0* [1127c 109q 0f 0s 90p], named mutex 3.0* [0c 0q 0f 0s 3p], shared lock 3.0 [0c 4q 19f 0s 16p], two-phase locking 2.9 [520c 0q 0f 0s 0p], test-and-set lock 2.8 [747c 0q 0f 0s 0p], binary semaphore 2.8 [0c 45q 0f 0s 0p], intrinsic lock 2.7 [1120c 0q 2f 0s 0p], heavyweight lock 2.7 [0c 0q 0f 0s 0p], table lock 2.7 [0c 42q 0f 0s 0p], counting semaphore 2.6 [0c 4q 0f 0s 0p], rw semaphore 2.6 [0c 0q 0f 0s 1p], Kernel semaphore 2.6 [0c 0q 0f 0s 0p], recursive mutex 2.5 [193c 233q 0f 0s 4p], spin mutex 2.3 [0c 0q 0f 0s 0p], page lock 2.3 [0c 0q 0f 0s 0p], Inode lock 2.3 [0c 0q 0f 0s 0p], thin lock 2.2 [0c 0q 0f 0s 3p], RLock 2.2 [0c 0q 0f 0s 2p], Sleeping lock 2.2 [0c 0q 0f 0s 0p], ZooKeeper lock 2.2 [0c 0q 0f 0s 0p], DistributedMutex 2.2 [0c 0q 0f 0s 0p], key-range lock 2.1 [0c 0q 0f 0s 0p], Page table lock 2.0 [0c 0q 0f 0s 0p], latch 2.0* [0c 0q 1f 0s 0p], ReentrantReadWriteLock 2.0 [0c 78q 0f 0s 0p]

## Memory leak (1)

ShedLock 1.1 [0c 71q 0f 0s 2p]

## Race condition (2)

record lock 1.9 [0c 25q 0f 0s 0p], seqlock 1.4 [577c 10q 0f 0s 4p]

## Heisenbug (131)

interrupt spin lock 2.0 [0c 0q 0f 0s 0p], Index locking 1.9 [36c 0q 0f 0s 0p], bakery lock 1.9 [770c 0q 0f 0s 0p], reader-writer spinlock 1.9 [0c 0q 0f 0s 1p], update lock 1.9 [0c 0q 0f 0s 0p], big kernel lock 1.8 [158c 0q 0f 0s 0p], queue lock 1.8 [0c 0q 0f 0s 0p], Metadata lock 1.8 [0c 0q 0f 0s 0p], ROW EXCLUSIVE lock 1.8 [0c 0q 0f 0s 0p], multiple granularity locking 1.8 [0c 0q 0f 0s 0p], timed mutex 1.8 [0c 0q 0f 0s 0p], Dekker's algorithm 1.8 [872c 0q 0f 0s 3p], sleep mutex 1.8 [0c 0q 0f 0s 0p], ticket lock 1.7 [159c 0q 0f 0s 0p], File lease 1.7 [0c 0q 0f 0s 1p], biased lock 1.7 [0c 8q 0f 0s 0p], Peterson lock 1.7 [1497c 0q 0f 0s 1p], mandatory lock 1.7 [0c 0q 0f 0s 0p], ERESOURCE 1.7 [0c 0q 0f 0s 0p], fair lock 1.6 [0c 0q 0f 0s 0p], intention lock 1.6 [0c 0q 0f 0s 0p], etcd lock 1.6 [0c 0q 0f 0s 0p], Redlock 1.6 [0c 9q 0f 0s 7p], Fenced lock 1.6 [0c 0q 0f 0s 0p], LWLock 1.6 [0c 0q 0f 0s 1p], Bulk update lock 1.6 [0c 0q 0f 0s 0p], rt mutex 1.6 [0c 0q 0f 0s 1p], next-key lock 1.6 [0c 0q 0f 0s 0p], ACCESS EXCLUSIVE lock 1.6 [0c 0q 0f 0s 5p], Opportunistic lock 1.6 [0c 0q 0f 0s 5p], Raymond's algorithm 1.5 [0c 0q 0f 0s 0p], advisory lock 1.5 [0c 0q 0f 0s 0p], SRW lock 1.5 [0c 0q 0f 0s 13p], IX lock 1.5 [0c 0q 0f 0s 0p], OSSpinLock 1.4 [0c 0q 0f 0s 0p], brlock 1.4 [0c 0q 0f 0s 0p], Black-white bakery algorithm 1.4 [0c 0q 0f 0s 0p], ROW SHARE lock 1.4 [0c 0q 0f 0s 1p], raw spinlock 1.4 [0c 0q 0f 0s 1p], test-and-test-and-set lock 1.4 [162c 0q 0f 0s 0p], backoff lock 1.3 [0c 0q 0f 0s 0p], MCS lock 1.3 [0c 0q 0f 0s 0p], schema stability lock 1.3 [0c 0q 0f 0s 1p], os_unfair_lock 1.3 [0c 0q 0f 0s 0p], tournament lock 1.3 [0c 0q 0f 0s 0p], executive spin lock 1.2 [0c 0q 0f 0s 0p], AHMCS lock 1.2 [0c 0q 0f 0s 0p], mtx_pool 1.2 [0c 0q 0f 0s 0p], C-BO-MCS lock 1.2 [0c 0q 0f 0s 0p], adaptive mutex 1.2 [0c 0q 0f 0s 1p], qspinlock 1.2 [0c 0q 0f 0s 0p], insert intention lock 1.2 [0c 0q 0f 0s 0p], schema lock 1.2 [0c 0q 0f 0s 0p], gap lock 1.1 [0c 0q 0f 0s 0p], RTNL lock 1.1 [0c 0q 0f 0s 0p], ACCESS SHARE lock 1.1 [0c 0q 0f 0s 0p], MicroLock 1.1 [0c 0q 0f 0s 0p], AUTO-INC lock 1.1 [0c 0q 0f 0s 1p], Burns-Lamport algorithm 1.1 [0c 0q 0f 0s 0p], Giant 1.1 [0c 0q 0f 0s 0p] ...

## Confirmed lines the scores disagree with (never moved)

- spinlock: off-by-one in the bank, scores say npe (spinlock 3.7 [1293c 337q 0f 0s 65p])
- semaphore: off-by-one in the bank, scores say npe (semaphore 3.4 [0c 0q 0f 0s 0p])
- read-write lock: npe in the bank, scores say off-by-one (read-write lock 5.0* [0c 96q 0f 0s 65p])
- recursive mutex: leak in the bank, scores say npe (recursive mutex 2.5 [193c 233q 0f 0s 4p])
- adaptive mutex: leak in the bank, scores say heisenbug (adaptive mutex 1.2 [0c 0q 0f 0s 1p])
- ticket lock: leak in the bank, scores say heisenbug (ticket lock 1.7 [159c 0q 0f 0s 0p])
- seqlock: leak in the bank, scores say race (seqlock 1.4 [577c 10q 0f 0s 4p])
- futex: leak in the bank, scores say npe (futex 3.0* [1127c 109q 0f 0s 90p])
- test-and-test-and-set lock: leak in the bank, scores say heisenbug (test-and-test-and-set lock 1.4 [162c 0q 0f 0s 0p])
- backoff lock: leak in the bank, scores say heisenbug (backoff lock 1.3 [0c 0q 0f 0s 0p])
- Peterson lock: leak in the bank, scores say heisenbug (Peterson lock 1.7 [1497c 0q 0f 0s 1p])
- bakery lock: leak in the bank, scores say heisenbug (bakery lock 1.9 [770c 0q 0f 0s 0p])
- Dekker's algorithm: leak in the bank, scores say heisenbug (Dekker's algorithm 1.8 [872c 0q 0f 0s 3p])
- exclusive lock: leak in the bank, scores say npe (exclusive lock 3.9 [0c 12q 1f 0s 0p])
- advisory lock: leak in the bank, scores say heisenbug (advisory lock 1.5 [0c 0q 0f 0s 0p])
- queue lock: leak in the bank, scores say heisenbug (queue lock 1.8 [0c 0q 0f 0s 0p])
- critical section: leak in the bank, scores say npe (critical section 3.3 [659c 535q 0f 0s 0p])
- record lock: leak in the bank, scores say race (record lock 1.9 [0c 25q 0f 0s 0p])
- page lock: leak in the bank, scores say npe (page lock 2.3 [0c 0q 0f 0s 0p])
- latch: leak in the bank, scores say npe (latch 2.0* [0c 0q 1f 0s 0p])
- intrinsic lock: leak in the bank, scores say npe (intrinsic lock 2.7 [1120c 0q 2f 0s 0p])
- named mutex: leak in the bank, scores say npe (named mutex 3.0* [0c 0q 0f 0s 3p])
- MCS lock: race in the bank, scores say heisenbug (MCS lock 1.3 [0c 0q 0f 0s 0p])
- CLH lock: race in the bank, scores say heisenbug (CLH lock 0.7 [0c 0q 0f 0s 1p])
- qspinlock: race in the bank, scores say heisenbug (qspinlock 1.2 [0c 0q 0f 0s 0p])
- big kernel lock: race in the bank, scores say heisenbug (big kernel lock 1.8 [158c 0q 0f 0s 0p])
- Anderson lock: race in the bank, scores say heisenbug (Anderson lock 0.9 [0c 0q 0f 0s 0p])
- filter lock: race in the bank, scores say heisenbug (filter lock 0.0* [0c 0q 0f 0s 0p])
- intention lock: race in the bank, scores say heisenbug (intention lock 1.6 [0c 0q 0f 0s 0p])
- Redlock: race in the bank, scores say heisenbug (Redlock 1.6 [0c 9q 0f 0s 7p])
- biased lock: race in the bank, scores say heisenbug (biased lock 1.7 [0c 8q 0f 0s 0p])
- SRW lock: race in the bank, scores say heisenbug (SRW lock 1.5 [0c 0q 0f 0s 13p])
- IX lock: race in the bank, scores say heisenbug (IX lock 1.5 [0c 0q 0f 0s 0p])
- IS lock: race in the bank, scores say heisenbug (IS lock 1.0 [0c 0q 0f 0s 0p])
- update lock: race in the bank, scores say heisenbug (update lock 1.9 [0c 0q 0f 0s 0p])
- gap lock: race in the bank, scores say heisenbug (gap lock 1.1 [0c 0q 0f 0s 0p])
- next-key lock: race in the bank, scores say heisenbug (next-key lock 1.6 [0c 0q 0f 0s 0p])
- predicate lock: race in the bank, scores say heisenbug (predicate lock 0.7 [0c 0q 0f 0s 0p])
- executive spin lock: race in the bank, scores say heisenbug (executive spin lock 1.2 [0c 0q 0f 0s 0p])
- Giant: race in the bank, scores say heisenbug (Giant 1.1 [0c 0q 0f 0s 0p])
- mandatory lock: race in the bank, scores say heisenbug (mandatory lock 1.7 [0c 0q 0f 0s 0p])
- ACCESS EXCLUSIVE lock: race in the bank, scores say heisenbug (ACCESS EXCLUSIVE lock 1.6 [0c 0q 0f 0s 5p])
- thin lock: heisenbug in the bank, scores say npe (thin lock 2.2 [0c 0q 0f 0s 3p])
- rw semaphore: heisenbug in the bank, scores say npe (rw semaphore 2.6 [0c 0q 0f 0s 1p])
- key-range lock: heisenbug in the bank, scores say npe (key-range lock 2.1 [0c 0q 0f 0s 0p])
- spin mutex: heisenbug in the bank, scores say npe (spin mutex 2.3 [0c 0q 0f 0s 0p])
- heavyweight lock: heisenbug in the bank, scores say npe (heavyweight lock 2.7 [0c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

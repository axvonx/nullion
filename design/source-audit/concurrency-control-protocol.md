# Source audit: concurrency-control-protocol (Name a concurrency control protocol)

Status draft, 61 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Tree and page latching · ~5 in bank · 4 verified missing

Missing: Optimistic latch coupling, Hand-over-hand locking, Kung-Lehman B-tree protocol, Ellis B-tree locking

- ~ github `postgres/postgres src/backend/access/nbtree`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: README, meson, nbtcompare, nbtdedup, nbtinsert, nbtpage, nbtpreprocesskeys, nbtreadpage, nbtree, nbtsearch
- ✗ local `src/postgres/src/backend/access/nbtree`: no such path under ~/nullion-corpora
- ✓ wiki `Category:Concurrency control algorithms`: 18 entries, 3 already in the bank, 15 new. New: Array Based Queuing Locks, Banker's algorithm, Dekker's algorithm, Eisenberg & McGuire algorithm, Lamport's bakery algorithm, Lamport's distributed mutual exclusion algorithm, Maekawa's algorithm, Naimi–Trehel algorithm, Non blocking algorithm, Peterson's algorithm

## Predicate and key-range locking · ~4 in bank · 4 verified missing

Missing: Gap locking, Previous-key locking, Precision locking, Index-range locking

- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, s lock, condition variable, lwlock
- ~ github `cockroachdb/cockroach pkg/kv/kvserver/concurrency`: 19 entries, 0 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: BUILD, concurrency control, concurrency manager, concurrency manager test, datadriven util test, isolation, keylocks interval btree, keylocks interval btree test, latch manager, lock
- ✓ wiki `Category:Concurrency control algorithms`: 18 entries, 3 already in the bank, 15 new. New: Array Based Queuing Locks, Banker's algorithm, Dekker's algorithm, Eisenberg & McGuire algorithm, Lamport's bakery algorithm, Lamport's distributed mutual exclusion algorithm, Maekawa's algorithm, Naimi–Trehel algorithm, Non blocking algorithm, Peterson's algorithm

## Deterministic and transactional-memory protocols · ~18 in bank · 4 verified missing

Missing: Lazy snapshot algorithm, SkySTM, Hardware lock elision, Restricted Transactional Memory

- ~ github `gcc-mirror/gcc libitm`: 37 entries, 0 already in the bank, 37 new (shares almost nothing with the bank: probably not a list of this category). New: ChangeLog, Makefile, Makefile, aatree, aatree, acinclude, aclocal, alloc, alloc c, alloc cpp
- ~ wiki `Category:Transactional memory`: 21 entries, 0 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: Advanced Synchronization Facility, Broadwell, Cannon Lake, Cascade Lake, Coffee Lake, Cooper Lake, Haswell, IBM A2, IBM Blue Gene, IBM Z

## Two-phase locking family · ~9 in bank · 3 verified missing

Missing: Altruistic locking, Escrow locking, Intention locking

- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, s lock, condition variable, lwlock
- ~ github `facebook/rocksdb utilities/transactions`: 33 entries, 0 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: lock, optimistic transaction, optimistic transaction, optimistic transaction db impl, optimistic transaction db impl, optimistic transaction test, pessimistic transaction, pessimistic transaction, pessimistic transaction db, pessimistic transaction db
- ✓ wiki `Category:Concurrency control algorithms`: 18 entries, 3 already in the bank, 15 new. New: Array Based Queuing Locks, Banker's algorithm, Dekker's algorithm, Eisenberg & McGuire algorithm, Lamport's bakery algorithm, Lamport's distributed mutual exclusion algorithm, Maekawa's algorithm, Naimi–Trehel algorithm, Non blocking algorithm, Peterson's algorithm

## Deadlock-handling rules that define a protocol · ~2 in bank · 3 verified missing

Missing: No-wait locking, Cautious waiting, Immediate restart

- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, s lock, condition variable, lwlock
- ~ github `cockroachdb/cockroach pkg/kv/kvserver/concurrency`: 19 entries, 0 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: BUILD, concurrency control, concurrency manager, concurrency manager test, datadriven util test, isolation, keylocks interval btree, keylocks interval btree test, latch manager, lock

## Optimistic protocols · ~6 in bank · 3 verified missing

Missing: Backward-oriented optimistic concurrency control, Forward-oriented optimistic concurrency control, Validation-based protocol

- ✓ wiki `Category:Concurrency control algorithms`: 18 entries, 3 already in the bank, 15 new. New: Array Based Queuing Locks, Banker's algorithm, Dekker's algorithm, Eisenberg & McGuire algorithm, Lamport's bakery algorithm, Lamport's distributed mutual exclusion algorithm, Maekawa's algorithm, Naimi–Trehel algorithm, Non blocking algorithm, Peterson's algorithm
- ~ github `facebook/rocksdb utilities/transactions`: 33 entries, 0 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: lock, optimistic transaction, optimistic transaction, optimistic transaction db impl, optimistic transaction db impl, optimistic transaction test, pessimistic transaction, pessimistic transaction, pessimistic transaction db, pessimistic transaction db

## Timestamp ordering · ~6 in bank · 2 verified missing

Missing: Timestamp locking, Dynamic timestamp allocation

- ✓ wiki `Category:Concurrency control algorithms`: 18 entries, 3 already in the bank, 15 new. New: Array Based Queuing Locks, Banker's algorithm, Dekker's algorithm, Eisenberg & McGuire algorithm, Lamport's bakery algorithm, Lamport's distributed mutual exclusion algorithm, Maekawa's algorithm, Naimi–Trehel algorithm, Non blocking algorithm, Peterson's algorithm
- ~ local `src/postgres/src/backend/storage/lmgr`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: generate lwlocknames, lmgr, Makefile, predicate, README.barrier, README, meson, s lock, condition variable, lwlock

## Multiversion protocols · ~11 in bank · 2 verified missing

Missing: Read committed snapshot isolation, Multiversion read consistency

- ✗ local `src/postgres/src/backend/access/heap`: no such path under ~/nullion-corpora
- ~ github `postgres/postgres src/backend/access/heap`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: README, README.tuplock, heapam, heapam handler, heapam indexscan, heapam visibility, heapam xlog, heaptoast, hio, meson
- ✓ wiki `Category:Concurrency control algorithms`: 18 entries, 3 already in the bank, 15 new. New: Array Based Queuing Locks, Banker's algorithm, Dekker's algorithm, Eisenberg & McGuire algorithm, Lamport's bakery algorithm, Lamport's distributed mutual exclusion algorithm, Maekawa's algorithm, Naimi–Trehel algorithm, Non blocking algorithm, Peterson's algorithm

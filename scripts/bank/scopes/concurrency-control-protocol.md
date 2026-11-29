# Scope: Name a concurrency control protocol
id: concurrency-control-protocol · by: claude (draft: the owner may veto any line)

A protocol that decides how concurrent transactions, or the threads and tree operations that stand in for them, may interleave reads and writes on shared data so that the outcome is correct under a defined rule (usually serializability). It applies to database engines, software transactional memory and index structures such as B-trees. The prompt asks for the protocol's name, not a lock implementation, a commit protocol or a consistency model.

## Sub-kinds
- Two-phase locking family: two-phase locking (2PL), strict 2PL, rigorous 2PL, strong strict 2PL, conservative (static) 2PL, two-version 2PL
- Tree and page latching: Silberschatz–Kedem tree locking, Bayer–Schkolnick B-tree locking, lock coupling, Lehman–Yao B-link protocol
- Deadlock-handling rules that define a protocol: wait-die, wound-wait
- Predicate and key-range locking: predicate locking (Eswaran et al.), next-key locking
- Timestamp ordering: basic timestamp ordering, Thomas write rule, multiversion timestamp ordering (Reed)
- Optimistic protocols: Kung–Robinson optimistic concurrency control (OCC), Silo, Hekaton's optimistic MVCC
- Multiversion protocols: snapshot isolation (SI), serializable snapshot isolation (SSI, as PostgreSQL implements it), multiversion concurrency control (MVCC) as a named scheme
- Deterministic and transactional-memory protocols: Calvin, TL2, NOrec, SwissTM, TinySTM, DSTM

## In
- Named protocols, variants and designs from textbooks, papers or a system's own docs, by the name experts use (strict 2PL, Silo, Calvin).
- Variants that change one rule and have their own name (Thomas write rule, strong strict 2PL) count as their own entries.
- Protocols for transactions in databases, transactional memory and index structures.
- Project names when that is how people say it (PostgreSQL's SSI, Hekaton).

## Out
- Mutual exclusion and lock implementations: spinlock, ticket lock, MCS lock, CLH lock, Peterson's algorithm, Lamport's bakery. They order threads, not transactions.
- Progress guarantees and lock-free structures: lock-free, wait-free, Michael–Scott queue.
- Commit and consensus protocols: two-phase commit (2PC, not 2PL), three-phase commit, Paxos, Raft, Zab.
- Isolation levels: read committed, repeatable read, serializable. These are what a protocol delivers, not protocols.
- Generic phrases: "locking", "pessimistic locking", and "optimistic locking" as an application's version-column pattern (Hibernate's `@Version`). The named protocol "optimistic concurrency control" is in.
- Memory reclamation and read-side mechanisms: read-copy-update (RCU), hazard pointers, epoch-based reclamation.
- Deadlock detection by waits-for graph cycle checks.
- API calls, config and per-instance names: `SELECT FOR UPDATE`, `NOWAIT`, `SKIP LOCKED`, `pg_locks`, `innodb_lock_wait_timeout`, one table's lock mode, one engine's lock manager.

## Examples
- off-by-one: two-phase locking, MVCC, snapshot isolation, optimistic concurrency control, timestamp ordering
- npe: strict two-phase locking, serializable snapshot isolation, Thomas write rule, Silo, wound-wait
- leak: Calvin, TL2, NOrec, predicate locking, lock coupling
- race: multiversion timestamp ordering, conservative two-phase locking, Lehman–Yao B-link protocol, SwissTM
- heisenbug: two-version two-phase locking, Silberschatz–Kedem tree locking, Bayer–Schkolnick B-tree locking, Reed's multiversion timestamping, strong strict two-phase locking

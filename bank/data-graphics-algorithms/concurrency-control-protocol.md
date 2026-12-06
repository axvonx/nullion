# Name a concurrency control protocol
id: concurrency-control-protocol · domain: data-graphics-algorithms · status: approved
> Any named protocol from the database or transaction literature for serializing concurrent transactions.

## Off-by-one
- two-phase locking | 2PL (auto)
- multiversion concurrency control | MVCC (auto)

## Works on my machine

## Null pointer exception
- optimistic concurrency control | OCC | optimistic concurrency (auto)
- snapshot isolation (auto)
- timestamp ordering | timestamp-based concurrency control (auto)
- strict two-phase locking | strict 2PL | S2PL (auto)
- wait-die (auto)
- Calvin (auto)
- basic timestamp ordering | BTO (auto)
- rigorous two-phase locking (auto)
- multiversion timestamp ordering | MVTO (auto)
- key-range locking (auto)
- strong snapshot isolation (auto)
- strict timestamp ordering (auto)
- TLRW (auto)

## Heisenbug
- TicToc (auto)
- locks with ordered sharing (auto)
- ERMIA (auto)
- strong strict two-phase locking | SS2PL (auto)
- mostly-optimistic concurrency control | MOCC (auto)
- Bayer-Schkolnick B-tree locking (auto)
- optimistic lock coupling | OLC (auto)
- Silberschatz-Kedem tree locking (auto)
- write snapshot isolation | WSI (auto)
- two-version two-phase locking | 2V2PL (auto)
- Cicada (auto)
- BOHM (auto)
- Aria (auto)
- QueCC (auto)
- Sundial (auto)
- Serial Safety Net | SSN (auto)
- parallel snapshot isolation (auto)
- ARIES/KVL (auto)
- transactional boosting (auto)
- RingSTM (auto)
- McRT-STM (auto)
- Bartok-STM (auto)
- transactional mutex lock | TML (auto)
- Hybrid NOrec (auto)
- TCC | Transactional Coherence and Consistency (auto)
- LogTM (auto)
- serializable snapshot isolation | SSI (auto)
- wound-wait (auto)
- Silo (auto)
- predicate locking (auto)
- next-key locking (auto)
- lock coupling | latch coupling (auto)
- TL2 | Transactional Locking II (auto)
- NOrec | No Ownership Records (auto)
- multiple granularity locking (auto)
- conservative two-phase locking | C2PL (auto)
- Hekaton (auto)
- multiversion two-phase locking | MV2PL (auto)
- TinySTM (auto)
- SwissTM (auto)
- generalized snapshot isolation | GSI (auto)
- conservative timestamp ordering (auto)
- DSTM | Dynamic Software Transactional Memory (auto)
- Thomas write rule (auto)
- Kung–Robinson optimistic concurrency control (auto)
- commitment ordering (auto)

## Bit Flip
- Lehman-Yao B-link protocol
  note: Lehman and Yao's 1981 B-link tree adds right-link pointers so that searches take no locks at all, and PostgreSQL's B-tree indexes (nbtree) implement it to this day.

## Inbox
- Priority Ceiling Protocol (suggested: race)
- Priority Inheritance Protocol | Priority inheritance (suggested: leak)
- Intel TSX | Transactional Synchronization Extensions (suggested: race)
- Transactional memory (suggested: npe)

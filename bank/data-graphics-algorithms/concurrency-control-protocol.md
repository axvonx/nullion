# Name a concurrency control protocol
id: concurrency-control-protocol · domain: data-graphics-algorithms · status: approved
> Any named protocol from the database or transaction literature for serializing concurrent transactions.

## Off-by-one
- two-phase locking | 2PL | 2-phase locking (auto)
- multiversion concurrency control | MVCC | MCC (auto)

## Works on my machine

## Null pointer exception
- optimistic concurrency control | OCC | optimistic concurrency (auto)
- snapshot isolation (auto)
- timestamp ordering | timestamp-based concurrency control | T/O (auto)
- strict two-phase locking | strict 2PL | S2PL (auto)
- wait-die (auto)
- Calvin (auto)
- basic timestamp ordering | BTO (auto)
- rigorous two-phase locking | rigorous 2PL (auto)
- multiversion timestamp ordering | MVTO (auto)
- key-range locking (auto)
- strong snapshot isolation (auto)
- strict timestamp ordering (auto)
- TLRW (auto)

## Race condition
- Index locking | Index lock (auto)
- Altruistic locking (auto)
- HyPer MVCC (auto)
- No-wait (auto)
- Precision locking (auto)
- Serialization graph testing | SGT (auto)

## Heisenbug
- TicToc (auto)
- locks with ordered sharing (auto)
- ERMIA (auto)
- strong strict two-phase locking | SS2PL | strong strict 2PL (auto)
- mostly-optimistic concurrency control | MOCC (auto)
- Bayer-Schkolnick B-tree locking (auto)
- optimistic lock coupling | OLC (auto)
- Silberschatz-Kedem tree locking | Tree protocol (auto)
- write snapshot isolation | WSI (auto)
- two-version two-phase locking | 2V2PL | two-version 2PL (auto)
- Cicada (auto)
- BOHM (auto)
- Aria (auto)
- QueCC (auto)
- Sundial (auto)
- Serial Safety Net | SSN (auto)
- parallel snapshot isolation | PSI (auto)
- ARIES/KVL | KVL (auto)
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
- lock coupling | latch coupling | lock crabbing | latch crabbing (auto)
- TL2 | Transactional Locking II (auto)
- NOrec | No Ownership Records (auto)
- multiple granularity locking | MGL (auto)
- conservative two-phase locking | C2PL | conservative 2PL | static 2PL (auto)
- Hekaton | SQL Server In-Memory OLTP (auto)
- multiversion two-phase locking | MV2PL | multiversion 2PL (auto)
- TinySTM (auto)
- SwissTM (auto)
- generalized snapshot isolation | GSI (auto)
- conservative timestamp ordering (auto)
- DSTM | Dynamic Software Transactional Memory (auto)
- Thomas write rule | TWR (auto)
- Kung–Robinson optimistic concurrency control | Kung-Robinson OCC (auto)
- commitment ordering | Commit ordering (auto)
- Cautious waiting (auto)
- LSA (auto)
- MaaT (auto)
- Orthogonal key-value locking | OKVL (auto)
- Wait-depth limited (auto)

## Bit Flip
- Lehman-Yao B-link protocol
  note: Lehman and Yao's 1981 B-link tree adds right-link pointers so that searches take no locks at all, and PostgreSQL's B-tree indexes (nbtree) implement it to this day.

## Inbox
- ARIES/IM (suggested: race)

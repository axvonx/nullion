# Name a concurrency control protocol
id: concurrency-control-protocol · domain: data-graphics-algorithms · status: draft
> Any named protocol from the database or transaction literature for serializing concurrent transactions.

## Off-by-one
- Basic timestamp ordering | BTO (auto)

## Works on my machine
- Thomas write rule
- Silo
- Calvin

## Null pointer exception
- two-phase locking | 2PL (auto)
- optimistic concurrency control | OCC | optimistic concurrency (auto)
- multiversion concurrency control | MVCC (auto)
- snapshot isolation (auto)
- timestamp ordering | timestamp-based concurrency control (auto)
- serializable snapshot isolation | SSI (auto)
- strict two-phase locking | strict 2PL | S2PL (auto)
- Wait-die (auto)
- Wound-wait (auto)

## Memory leak
- predicate locking (auto)
- Next-key locking (auto)
- Lock coupling | latch coupling (auto)
- TL2 | Transactional Locking II (auto)
- NOrec | No Ownership Records (auto)

## Race condition
- multiple granularity locking (auto)
- Rigorous two-phase locking (auto)
- Conservative two-phase locking | C2PL (auto)
- Multiversion timestamp ordering | MVTO (auto)
- Hekaton (auto)
- Multiversion two-phase locking | MV2PL (auto)
- Lehman-Yao B-link protocol (auto)
- TinySTM (auto)
- SwissTM (auto)
- generalized snapshot isolation | GSI (auto)
- conservative timestamp ordering (auto)
- key-range locking (auto)
- DSTM | Dynamic Software Transactional Memory (auto)

## Heisenbug
- TicToc (auto)
- locks with ordered sharing (auto)
- ERMIA (auto)
- Strong strict two-phase locking | SS2PL (auto)
- Mostly-optimistic concurrency control | MOCC (auto)
- Bayer-Schkolnick B-tree locking (auto)
- Optimistic lock coupling | OLC (auto)
- Silberschatz-Kedem tree locking (auto)
- Write snapshot isolation | WSI (auto)
- Two-version two-phase locking | 2V2PL (auto)
- Cicada (auto)
- BOHM (auto)
- Aria (auto)
- QueCC (auto)
- Sundial (auto)
- Serial Safety Net | SSN (auto)
- parallel snapshot isolation (auto)
- strong snapshot isolation (auto)
- strict timestamp ordering (auto)
- ARIES/KVL (auto)
- transactional boosting (auto)
- RingSTM (auto)
- McRT-STM (auto)
- Bartok-STM (auto)
- TLRW (auto)
- transactional mutex lock | TML (auto)
- Hybrid NOrec (auto)
- TCC | Transactional Coherence and Consistency (auto)
- LogTM (auto)

## Bit Flip
- commitment ordering

## Inbox
- Kung–Robinson optimistic concurrency control (suggested: off-by-one)

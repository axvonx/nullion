# Name a conflict-free replicated data type
id: conflict-free-replicated-data-type · domain: data-graphics-algorithms · status: draft
> Any named CRDT design, counter, register, set or sequence, from the literature or a published implementation.

## Off-by-one
- G-Counter | grow-only counter | GCounter design (auto)
- PN-Counter | positive-negative counter (auto)
- OR-Set | Observed-remove set (auto)
- LWW-Register | Last-writer-wins register (auto)
- counter (auto)

## Works on my machine
- Logoot
- Treedoc
- Causal Tree

## Null pointer exception
- G-Set | grow-only set (auto)
- 2P-Set | Two-phase set | 2-phase set (auto)
- LWW-Element-Set | last-writer-wins element set (auto)
- MV-Register | Multi-value register (auto)
- RGA | Replicated Growable Array (auto)
- set (auto)

## Memory leak
- LSEQ (auto)
- LogootSplit (auto)

## Race condition
- WOOT | WithOut Operational Transformation (auto)
- YATA | Yet Another Transformation Approach (auto)
- Peritext (auto)
- JSON CRDT (auto)
- CmRDT | op-based CRDT | commutative replicated data type | operation-based CRDT (auto)
- CvRDT | state-based CRDT | convergent replicated data type (auto)
- ORSWOT (auto)
- RW-Set (auto)
- Fugue (auto)
- PN-Set (auto)

## Heisenbug
- Riak DT map | Riak data type map (auto)
- Bounded counter (auto)
- Chronofold (auto)
- Logoot-Undo (auto)
- 2P2P-Graph (auto)

## Bit Flip
- Kleppmann's replicated tree

## Inbox
- Continuous Sequence (suggested: leak)

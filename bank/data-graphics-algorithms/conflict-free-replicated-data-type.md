# Name a conflict-free replicated data type
id: conflict-free-replicated-data-type · domain: data-graphics-algorithms · status: approved
> Any named CRDT design, counter, register, set or sequence, from the literature or a published implementation.

## Off-by-one
- LWW-Register | Last-writer-wins register | LWW (auto)
- set | set ADT | Set data structure (auto)

## Works on my machine

## Null pointer exception
- G-Set | grow-only set | CmRDT G-Set | CRDT.Cm.GSet | CvRDT G-Set | CRDT.Cv.GSet (auto)
- 2P-Set | Two-phase set | 2-phase set | CmRDT 2P-Set | CRDT.Cm.TwoPSet | CvRDT 2P-Set | CRDT.Cv.TwoPSet (auto)
- LWW-Element-Set | last-writer-wins element set (auto)
- G-Counter | grow-only counter | GCounter design (auto)
- PN-Counter | positive-negative counter (auto)
- OR-Set | Observed-remove set | CmRDT OR-Set | CRDT.Cm.ORSet | CvRDT OR-Set | CRDT.Cv.ORSet (auto)
- counter (auto)
- RW-Set | Remove-wins set (auto)

## Memory leak
- Op-based counter | CRDT.Cm.Counter (auto)

## Race condition
- Max-register | CRDT.Cv.Max (auto)

## Heisenbug
- Riak DT map | Riak data type map (auto)
- Bounded counter (auto)
- Chronofold (auto)
- Logoot-Undo (auto)
- 2P2P-Graph (auto)
- MV-Register | Multi-value register | Multi-valued register (auto)
- RGA | Replicated Growable Array | CmRDT RGA | CRDT.Cm.RGA | CvRDT RGA | CRDT.Cv.RGA (auto)
- Treedoc (auto)
- Causal Tree (auto)
- LSEQ (auto)
- LogootSplit (auto)
- WOOT | WithOut Operational Transformation (auto)
- YATA | Yet Another Transformation Approach (auto)
- Peritext (auto)
- JSON CRDT (auto)
- CmRDT | op-based CRDT | commutative replicated data type | operation-based CRDT (auto)
- CvRDT | state-based CRDT | convergent replicated data type (auto)
- ORSWOT | Observed-remove set without tombstones (auto)
- Fugue (auto)
- PN-Set (auto)
- Logoot (auto)
- Replayable Event Graph (auto)

## Bit Flip
- Kleppmann's replicated tree
  note: Martin Kleppmann and colleagues proved in Isabelle/HOL in 2021 that their move operation keeps concurrent moves on different replicas from turning a tree into a cycle.

## Inbox
- Continuous Sequence (suggested: leak)

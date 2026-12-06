# Name a conflict-free replicated data type
id: conflict-free-replicated-data-type · domain: data-graphics-algorithms · status: approved
> Any named CRDT design, counter, register, set or sequence, from the literature or a published implementation.

## Off-by-one
- LWW-Register | Last-writer-wins register (auto)
- set (auto)

## Works on my machine

## Null pointer exception
- G-Set | grow-only set (auto)
- 2P-Set | Two-phase set | 2-phase set (auto)
- LWW-Element-Set | last-writer-wins element set (auto)
- G-Counter | grow-only counter | GCounter design (auto)
- PN-Counter | positive-negative counter (auto)
- OR-Set | Observed-remove set (auto)
- counter (auto)
- RW-Set (auto)

## Heisenbug
- Riak DT map | Riak data type map (auto)
- Bounded counter (auto)
- Chronofold (auto)
- Logoot-Undo (auto)
- 2P2P-Graph (auto)
- MV-Register | Multi-value register (auto)
- RGA | Replicated Growable Array (auto)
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
- ORSWOT (auto)
- Fugue (auto)
- PN-Set (auto)
- Logoot (auto)

## Bit Flip
- Kleppmann's replicated tree

## Inbox
- Continuous Sequence (suggested: leak)
- Op-based counter | CRDT.Cm.Counter (suggested: leak)
- Max-register | CRDT.Cv.Max (suggested: race)
- CmRDT G-Set | CRDT.Cm.GSet (suggested: npe)
- CmRDT OR-Set | CRDT.Cm.ORSet (suggested: npe)
- CmRDT RGA | CRDT.Cm.RGA (suggested: leak)
- CmRDT 2P-Set | CRDT.Cm.TwoPSet (suggested: leak)
- CvRDT G-Set | CRDT.Cv.GSet (suggested: npe)
- CvRDT OR-Set | CRDT.Cv.ORSet (suggested: npe)
- CvRDT RGA | CRDT.Cv.RGA (suggested: leak)
- CvRDT 2P-Set | CRDT.Cv.TwoPSet (suggested: leak)

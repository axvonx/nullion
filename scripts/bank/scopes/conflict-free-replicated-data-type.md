# Scope: Name a conflict-free replicated data type
id: conflict-free-replicated-data-type · by: claude (draft: the owner may veto any line)

A named data type, with its own merge rule, that replicas can update independently and merge without coordination while still converging. Covers the published designs (state-based and operation-based) for counters, sets, registers, sequences (text and lists), maps and trees, including the names experts use for them in papers, docs and codebases. Products, libraries and techniques that build on CRDTs are not types.

## Sub-kinds
- counters: G-Counter (grow-only), PN-Counter (increment and decrement as two G-Counters), Bounded counter
- sets: G-Set (grow-only), 2P-Set (two-phase, removal is final), OR-Set (observed-remove, add wins), LWW-Element-Set
- registers: LWW-Register (last writer wins), MV-Register (keeps concurrent values as siblings)
- sequences and text: RGA (Replicated Growable Array), WOOT, Logoot, LSEQ, Treedoc, YATA (the Yjs algorithm), Causal Tree
- rich text: Peritext
- maps and documents: Riak DT map, JSON CRDT (Kleppmann and Biendonk)
- trees and graphs: Kleppmann's replicated tree with move operations

## In
- A named design from a paper, spec or project doc, under its published name or its acronym (RGA, YATA, OR-Set).
- Named sub-designs that experts treat as their own type (LSEQ, Treedoc, Peritext), even where they are variants of a broader family.
- The "CmRDT" and "CvRDT" families as names, when a source uses them as the kind of thing (for example "op-based CRDT").

## Out
- Mechanisms the types rely on, not types: vector clock, version vector, dotted version vector, Lamport timestamp, hybrid logical clock, causal delivery, tombstones, delta-state dissemination.
- Neighbouring consistency models and algorithms that are not CRDTs: operational transformation (OT), Paxos, Raft, eventual consistency, causal consistency.
- Products and libraries: Automerge, Yjs, Riak, Redis Enterprise, Cassandra, Akka Distributed Data. The type inside a product counts only under its own name (YATA, Riak DT map).
- API classes and calls: Y.Map, Y.Text, `GCounter` in a library, `counter.increment()`.
- Per-instance or config names: a field called `likes` in one app, a flag such as `crdt_enabled`.
- Generic names with no CRDT meaning: "replicated set", "distributed counter", "shared document".

## Examples
- off-by-one: G-Counter, OR-Set, LWW-Register, PN-Counter
- npe: MV-Register, 2P-Set, LWW-Element-Set, RGA
- leak: Logoot, LSEQ, Treedoc, Causal Tree
- race: YATA, Peritext, JSON CRDT, WOOT
- heisenbug: Bounded counter, Riak DT map, Kleppmann's replicated tree

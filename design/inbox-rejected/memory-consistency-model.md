# Rejected from the memory-consistency-model Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Eventual consistency (suggested: npe) — Eventual consistency is explicitly Out as replicated-database/service consistency level.
- One-copy serializability (suggested: race) — Serializability is a transaction isolation concept, explicitly Out.
- Session guarantees (suggested: race) — Session guarantees (read-your-writes etc.) are replicated-service levels, explicitly Out.

## 2026-12-07

- Cross-Client Monotonicity [ 23 ] (suggested: heisenbug) — Session guarantee for replicated services, with a citation marker in the name.

## 2026-12-07

- Eventual consistency | W. Vogels. Eventually Consistent. CACM 52 (suggested: npe) — Eventual consistency is a replicated-service level, excluded; the alias is a citation.
- fadhilkurnia/xdn (suggested: heisenbug) — A GitHub repository name, not a model.
- monotonic atomic view (suggested: heisenbug) — Replicated-database session/transaction guarantee, excluded by scope.
- monotonic reads (suggested: race) — Session guarantee for replicated services, excluded by scope.
- monotonic writes (suggested: heisenbug) — Session guarantee for replicated services, excluded by scope.
- read your writes (suggested: race) — Read-your-writes is explicitly excluded.
- Serializable (suggested: npe) — Transaction isolation level, excluded.
- Snapshot isolation (suggested: race) — Snapshot isolation is explicitly excluded.
- Strict serializability | strict serializable (suggested: race) — Transaction and database consistency level, excluded.
- Writes-Follow-Reads (suggested: race) — Session guarantee for replicated services, excluded by scope.

## 2026-12-18

- Causal+ consistency | Causal+ consistency [ 21 ] [ 22 ] (suggested: race) — COPS geo-replicated key-value store consistency level; replicated-database levels are out of scope
- Fork consistency (suggested: race) — Untrusted-server service consistency, not shared-memory ordering; out as service consistency level.
- Strong consistency (suggested: npe) — Generic term for strict replica consistency, not a specific named memory model.
- Vector-field consistency (suggested: heisenbug) — Replica consistency for multiplayer games, not a shared-memory ordering model.
- Safe semantics (suggested: heisenbug) — Lamport single-register semantics, not ordering across locations; like coherence

## 2026-12-22

- Speculative sequential consistency (suggested: heisenbug) — Hardware implementation technique for enforcing SC, not a model.
- Quiescent consistency (suggested: heisenbug) — Concurrent-object correctness condition, not a memory ordering model.
- Regular register (suggested: heisenbug) — Lamport register semantics level, not a memory consistency model.
- x86-CC (suggested: heisenbug) — x86-CC is not an established model name; x86-TSO is the real one.

## 2026-12-22

- PTSO (suggested: heisenbug) — Persistency model for NVM ordering; its consistency part is plain x86-TSO.

## 2026-12-25

- Delta consistency (suggested: race) — the precision check: Wikipedia lists it under consistency models, but it is a replicated-service/distributed-systems time-bounded consistency level (eventual consistency variant), out of scope per spec's replicated-database consistency levels.
- Flat model (suggested: race) — the precision check: Generic phrase, not a recognized memory consistency model name; no evidence it exists as one.
- Properly labeled models (suggested: heisenbug) — the precision check: Properly-labeled (PL) programs are a class of programs in Gharachorloo's work on release consistency, not a distinct named model; generic plural description.

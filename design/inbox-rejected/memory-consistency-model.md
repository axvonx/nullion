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

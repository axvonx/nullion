# Rejected from the concurrency-control-protocol Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Priority Ceiling Protocol (suggested: race) — Real-time scheduling protocol for resource locks; not a transaction concurrency control protocol.
- Priority Inheritance Protocol | Priority inheritance (suggested: leak) — Real-time thread scheduling protocol avoiding priority inversion; not transaction serialization.
- Intel TSX | Transactional Synchronization Extensions (suggested: race) — Hardware instruction set extension, not a named protocol; product-level thing.
- Transactional memory (suggested: npe) — General concept/mechanism, not a named protocol; specific protocols like TL2 are listed.

## 2026-12-07

- Giant lock (suggested: race) — Giant lock is a mutual exclusion lock implementation, out of scope.

## 2026-12-25

- FaRM (suggested: heisenbug) — the precision check: FaRM is a system, and its OCC protocol is a variant of generic OCC; the system name is not itself a named protocol, so treat as an alias.
- Lanin–Shasha (suggested: heisenbug) — the precision check: Lanin–Shasha is a B-link tree deletion/ restructuring algorithm, a variant of the Lehman–Yao family; it is a real named index concurrency design, but evidence is weak and it's primarily a deletion scheme, so not clearly a protocol.
- OPT-SACRIFICE (suggested: heisenbug) — the precision check: Real-time database optimistic protocol (Haritsa et al.) is named OPT-SACRIFICE in the literature, but unsure it is a distinct protocol; unverified and dubious.

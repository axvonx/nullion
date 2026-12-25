# Rejected from the routing-protocol Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Distributed Bellman-Ford | DBF (suggested: leak) — Distributed Bellman-Ford is an algorithm, which the scope excludes.

## 2026-12-18

- Server Routing Protocol (suggested: heisenbug) — Application-layer protocol, not exchanging network routing information between routers

## 2026-12-23

- Amazon Sidewalk (suggested: leak) — Product network service, not a routing protocol
- Bluetooth Mesh | Bluetooth mesh networking (suggested: leak) — Mesh networking standard/stack, not a named routing protocol; it uses managed flooding.
- Fast automatic restoration (suggested: heisenbug) — A network restoration technique, not a named routing protocol.
- IQRF (suggested: race) — Wireless platform/technology; IQRF mesh is not a named routing protocol.
- Insteon (suggested: race) — Home automation product/protocol, not a routing protocol.
- MENTOR | MENTOR routing algorithm (suggested: heisenbug) — Network topology design algorithm, not a routing protocol.
- Meshtastic (suggested: race) — Mesh radio project/product; not a routing protocol itself.
- Serval Project (suggested: leak) — Software project, though it includes Serval Mesh; not a routing protocol name.
- TerraNet AB (suggested: heisenbug) — A company, not a protocol.
- Z-Wave (suggested: leak) — Home automation wireless standard, not a named routing protocol.
- Zigbee (suggested: npe) — Wireless standard/stack, not a named routing protocol.

## 2026-12-23, taken out of play by accepted-audit.py

- batman-adv | B.A.T.M.A.N. Advanced — Linux kernel implementation of B.A.T.M.A.N., i.e. routing software, not a protocol

## 2026-12-25

- MORE | MORE protocol (suggested: heisenbug) — the precision check: MORE protocol on Wikipedia is MAC-independent Opportunistic Routing & Encoding, which is a network-coding-based opportunistic routing scheme for wireless mesh networks. Yet the listed name 'MORE' is ambiguous and the evidence page is a disambiguation. It is closer to a forwarding/coding scheme than a protocol exchanging routing info to build forwarding tables.

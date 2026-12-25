# Rejected from the distributed-hash-table Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Gnutella (suggested: leak) — Unstructured flooding network, not a DHT.
- LimeWire (suggested: race) — Gnutella client application, not a DHT design.
- ZeroNet (suggested: race) — Tracker-based P2P web platform, not a DHT design.
- Rawflow (suggested: heisenbug) — P2P streaming product, not a known DHT.

## 2026-12-07

- Vivaldi (suggested: heisenbug) — Vivaldi is a coordinate algorithm, not a DHT; the Wikipedia title is the composer.
- JXTA (suggested: leak) — JXTA is a P2P protocol framework; its SRDI is not a named DHT.
- LBRY (suggested: race) — LBRY is a blockchain content protocol; its DHT is just Kademlia.
- Osiris (suggested: heisenbug) — Osiris is a different kind of thing, not a DHT; the Wikipedia title is a deity.

## 2026-12-18

- BitTorrent (suggested: npe) — A protocol/client, not a DHT itself; Mainline DHT is the answer.
- I2P (suggested: race) — Anonymity network; uses Kademlia netDb but not named as a DHT.
- Tox (suggested: race) — Messaging protocol; uses a DHT but is not itself one.
- YaCy (suggested: race) — P2P search engine using a DHT, not a DHT design.
- Tuotu (suggested: heisenbug) — File-sharing client, not a named DHT design or system
- etree (suggested: heisenbug) — Listed as a Wikipedia DHT page link, but it is a music archive, not a DHT.
- Cjdns (suggested: race) — Mesh IPv6 network that uses a DHT internally, not named as one

## 2026-12-22

- Scribe (suggested: leak) — Application-level multicast built on Pastry, not a DHT itself.
- SplitStream (suggested: heisenbug) — Streaming multicast built on Scribe/Pastry, not a DHT.
- Squirrel (suggested: heisenbug) — Web cache application built on Pastry, not a DHT.

## 2026-12-22

- Amazon DynamoDB (suggested: npe) — Managed database service, not the Dynamo ring design; partition-leader architecture
- Overlay Weaver (suggested: heisenbug) — Toolkit hosting several DHT algorithms, not a single DHT
- RetroShare DHT (suggested: heisenbug) — RetroShare's bitdht joins Mainline DHT; application-specific name, not own design
- Aquiles (suggested: heisenbug) — Cassandra client library, out of scope.
- Hector (suggested: heisenbug) — Cassandra client library, out of scope.
- I2P-Bote (suggested: heisenbug) — Email application that uses a Kademlia DHT, not a DHT itself
- LokiTorrent (suggested: heisenbug) — Defunct BitTorrent tracker website, not a DHT
- PeerTracker (suggested: heisenbug) — BitTorrent tracker software, not a DHT design
- Perfect Dark (suggested: heisenbug) — File-sharing application using a DHT, not a DHT itself
- Rainberry (suggested: heisenbug) — Company, not a DHT.
- RetroShare (suggested: race) — Communication application that uses a DHT, not a DHT itself
- Tox | Tox instant messenger (suggested: race) — Instant messenger that uses a DHT for discovery, not a DHT itself
- Twister (suggested: heisenbug) — Microblogging application built on a DHT, not a DHT itself

## 2026-12-25

- Chimera (suggested: race) — the precision check: Listed in Wikipedia's Distributed data storage category, but the evidence is only a disambiguation page, and I know of no DHT named Chimera. Likely a namesake.
- HyperDex (suggested: race) — the precision check: HyperDex is a real distributed key-value store, but it uses hyperspace hashing with a coordinator, not a DHT ring. It is not usually called a DHT, so it is out of scope. If kept, leak would fit better than race.
- Ulysses (suggested: heisenbug) — the precision check: Ulysses is a butterfly-based overlay proposed for P2P (Kumar et al.) with logarithmic diameter, but I am unsure it is a DHT as such, and nothing confirms it exists as one. The Wikipedia hit is a namesake.
- rrDHT (suggested: heisenbug) — the precision check: No source line names it. Holochain's DHT is called rrDHT (relay-routed DHT) in its docs, but I'm not sure the name is established, so I'm rejecting it as unverified.

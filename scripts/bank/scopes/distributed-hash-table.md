# Scope: Name a distributed hash table
id: distributed-hash-table · by: claude (draft: the owner may veto any line)

A distributed hash table (DHT) is a decentralized key-value lookup structure in which keys are mapped to nodes by a hashing scheme, so that any participant can find the node responsible for a key without a central index. Accepted answers are named DHT designs, protocols, routing geometries, and well-known named systems or primitives built on them, across peer-to-peer research, storage and overlay networks, and production distributed databases.

## Sub-kinds
- Ring-based DHTs: Chord, Pastry, Kademlia (XOR metric), Tapestry, Koorde
- Content-addressed and P2P networks: BitTorrent Mainline DHT (Kademlia-based), IPFS Kademlia DHT, Ethereum discv5/Kademlia-style node discovery
- CAN-style and coordinate-space DHTs: CAN (Content-Addressable Network), Pastry's locality variant, Vivaldi-coordinate overlays
- Hypercube and skip-graph overlays: Viceroy, Skip Graphs, SkipNet, Koorde
- Distributed storage DHTs: Amazon Dynamo (consistent hashing ring), Apache Cassandra's token ring, Riak, Voldemort
- Consistent-hashing primitives: consistent hashing, rendezvous (highest-random-weight) hashing, jump consistent hashing, Maglev hashing
- Membership and routing protocols used inside DHTs: Kademlia's k-buckets, Chord finger tables, Pastry leaf sets
- Named DHT systems and services: OpenDHT, Freenet's key routing, Coral, CoralCDN, Hyperswarm

## In
- Named DHT protocols, routing geometries, and published overlay designs from papers or project documentation.
- Consistent-hashing schemes that are named and used to locate keys across nodes (Dynamo's ring, rendezvous hashing).
- Production systems named by their DHT design, including Dynamo-style stores and Cassandra's token ring.
- Program or project names when people name them as the DHT (IPFS DHT, Mainline DHT).

## Out
- Generic hash tables and data structures: HashMap, dict, unordered_map, cuckoo hashing, Robin Hood hashing.
- Hash functions and digests: SHA-256, MD5, xxHash, MurmurHash, CRC32.
- Individual API calls, client libraries, config keys, and flags: put/get, ring.yaml, dht_bootstrap_nodes.
- Per-instance node names or specific deployments: node-7, a particular cluster.
- Plain key-value stores with a central index or single-leader design (Redis, etcd, ZooKeeper), unless they are named as a DHT.
- Distributed databases that do not use hash-based key placement (Spanner, CockroachDB range partitioning) and general sharding schemes without a name.

## Examples
- off-by-one: Chord, Kademlia, Pastry, CAN, Dynamo
- npe: Tapestry, Viceroy, Skip Graphs, Cassandra's token ring, rendezvous hashing
- leak: Mainline DHT, IPFS Kademlia DHT, OpenDHT, Riak, Maglev hashing
- race: Koorde, SkipNet, Coral, Voldemort, jump consistent hashing
- heisenbug: Freenet's key routing, Hyperswarm, Vivaldi-coordinate overlays, Pastry's locality variant, Ethereum discv5

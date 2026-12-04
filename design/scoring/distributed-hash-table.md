# Scoring: distributed-hash-table (Name a distributed hash table)

59 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 6 (10%) | 6 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 4 (7%) | 5 | 0 |
| heisenbug | 46 (78%) | 45 | 0 |

Same tier as today: 58/59 (98%).

## Off-by-one (2)

Chord 3.3 [0c 0q 2f 0s], Kademlia 3.2 [0c 109q 0f 0s]

## Null pointer exception (6)

S/Kademlia 3.2 [0c 0q 0f 0s], Dynamo 2.9 [317c 0q 0f 0s], BitTorrent Mainline DHT 2.6 [1574c 0q 0f 0s], Consistent hashing 2.5 [2847c 126q 0f 0s], Riak 2.5 [465c 791q 1f 1276s], IPFS Kademlia DHT 2.1 [0c 0q 0f 0s]

## Memory leak (1)

Voldemort 1.0* [0c 37q 1f 0s]

## Race condition (4)

OpenDHT 1.5 [0c 0q 15f 1152s], Rendezvous hashing 1.0 [1649c 0q 0f 0s], Maglev hashing 0.9 [0c 10q 0f 0s], Hyperswarm 0.8 [0c 0q 1f 1349s]

## Heisenbug (46)

eCAN 1.9 [0c 0q 0f 0s], Tapestry 1.6 [55c 0q 0f 0s], Pastry 1.6 [0c 0q 1f 0s], Swarm Kademlia 1.6 [0c 0q 0f 0s], Skip Graphs 1.5 [134c 0q 0f 0s], Chord finger tables 1.5 [0c 0q 0f 0s], Koorde 1.4 [29c 0q 0f 0s], Tox DHT 1.3 [0c 0q 0f 0s], D2B 1.3 [0c 0q 0f 0s], Content-addressable network 1.3 [131c 0q 0f 0s], Chord successor list 1.2 [0c 0q 0f 0s], CoralCDN 1.1 [0c 0q 0f 0s], Symphony 1.1 [0c 0q 2f 0s], SkipNet 1.1 [0c 0q 0f 0s], DKS 1.0 [0c 0q 0f 0s], Coral 1.0 [0c 0q 0f 0s], Cassandra token ring 1.0 [0c 0q 0f 0s], Pastry routing table 1.0 [0c 0q 0f 0s], CFS 1.0* [0c 0q 0f 0s], PAST 1.0 [0c 0q 0f 0s], Overnet 0.9 [0c 0q 1f 0s], OceanStore 0.9 [0c 0q 0f 0s], EpiChord 0.9 [0c 0q 0f 0s], Ethereum discv4 0.8 [0c 0q 0f 0s], Plaxton mesh 0.8 [0c 0q 0f 0s], Freenet key routing 0.8 [0c 0q 0f 0s], Bamboo DHT 0.8 [0c 0q 0f 0s], Ketama hashing 0.8 [0c 0q 0f 0s], Scalaris 0.8 [0c 0q 0f 0s], Brunet 0.8 [0c 0q 0f 0s], Vivaldi-coordinate overlays 0.7 [0c 0q 0f 0s], Multi-probe consistent hashing 0.6 [0c 0q 0f 0s], Pastry's locality variant 0.6 [0c 0q 0f 0s], Ethereum discv5 0.6 [0c 0q 0f 0s], Bounded-load consistent hashing 0.6 [0c 0q 0f 0s], Pastry leaf sets 0.6 [0c 0q 0f 0s], RandomPartitioner 0.6 [0c 0q 0f 0s], Cycloid 0.5 [0c 0q 0f 0s], Accordion 0.5 [0c 0q 0f 0s], Viceroy 0.5 [0c 0q 1f 0s], GNUnet R5N 0.4 [0c 0q 0f 0s], Murmur3Partitioner 0.4 [0c 0q 0f 0s], Jump consistent hashing 0.4 [0c 0q 0f 0s], Anchor hashing 0.4 [0c 0q 0f 0s], Brocade 0.2 [0c 0q 0f 0s], Kademlia k-buckets 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

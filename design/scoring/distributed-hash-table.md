# Scoring: distributed-hash-table (Name a distributed hash table)

99 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 8 (8%) | 7 | 0 |
| leak | 3 (3%) | 5 | 0 |
| race | 4 (4%) | 26 | 0 |
| heisenbug | 82 (83%) | 59 | 0 |

Same tier as today: 71/99 (72%).

## Off-by-one (2)

Chord 3.3 [0c 0q 2f 0s 0p], Kademlia 3.2 [0c 109q 0f 0s 35p]

## Null pointer exception (8)

S/Kademlia 3.2 [0c 0q 0f 0s 0p], Dynamo 2.9 [317c 0q 0f 0s 10p], Kad network 2.8 [333c 0q 0f 0s 2p], Chord# 2.8 [0c 0q 0f 0s 0p], BitTorrent Mainline DHT 2.6 [1574c 0q 0f 0s 21p], consistent hashing 2.5 [2847c 126q 0f 0s 53p], Riak 2.5 [465c 791q 1f 1276s 35p], IPFS Kademlia DHT 2.1 [0c 768q 0f 0s 4p]

## Memory leak (3)

ScyllaDB 1.7 [1238c 366q 1f 0s 111p], Cassandra token ring 1.0 [0c 20820q 0f 0s 0p], Voldemort 1.0* [0c 37q 1f 0s 1p]

## Race condition (4)

OpenDHT 1.5 [0c 0q 15f 1152s 3p], rendezvous hashing 1.0 [1649c 0q 0f 0s 14p], Hyperswarm 0.8 [0c 0q 1f 1349s 9p], Dynomite 0.8 [0c 0q 3f 4206s 0p]

## Heisenbug (82)

eCAN 1.9 [0c 0q 0f 0s 0p], Open Chord 1.8 [0c 0q 0f 0s 0p], Tapestry 1.6 [55c 0q 0f 0s 0p], Pastry 1.6 [0c 0q 1f 0s 0p], Swarm Kademlia 1.6 [0c 0q 0f 0s 0p], skip graphs 1.5 [134c 0q 0f 0s 0p], Chord finger tables 1.5 [0c 0q 0f 0s 0p], Freenet 1.5 [0c 3q 6f 0s 0p], Koorde 1.4 [29c 0q 0f 0s 0p], Tox DHT 1.3 [0c 0q 0f 0s 0p], D2B 1.3 [0c 0q 0f 0s 0p], Content-addressable network 1.3 [131c 0q 0f 0s 0p], RELOAD 1.2 [0c 0q 0f 0s 0p], Vuze DHT 1.2 [0c 0q 0f 0s 0p], P-Ring 1.2 [0c 0q 0f 0s 0p], Swarm 1.2 [0c 0q 0f 0s 0p], Chord successor list 1.2 [0c 0q 0f 0s 0p], CoralCDN 1.1 [0c 0q 0f 0s 2p], Symphony 1.1 [0c 0q 2f 0s 0p], GlusterFS DHT 1.1 [0c 0q 0f 0s 0p], SkipNet 1.1 [0c 0q 0f 0s 0p], OpenStack Swift ring 1.1 [0c 0q 0f 0s 0p], Broose 1.1 [0c 0q 0f 0s 0p], DKS 1.0 [0c 0q 0f 0s 0p], Coral 1.0 [0c 0q 0f 0s 0p], Znet 1.0 [0c 0q 0f 0s 0p], Beehive 1.0 [0c 0q 3f 0s 0p], DHash 1.0 [0c 0q 0f 0s 0p], Pastry routing table 1.0 [0c 0q 0f 0s 0p], CFS 1.0* [0c 0q 0f 0s 0p], GNUnet 1.0 [0c 0q 19f 0s 14p], PAST 1.0 [0c 0q 0f 0s 0p], OceanStore 0.9 [0c 0q 0f 0s 0p], Maglev hashing 0.9 [0c 0q 0f 0s 0p], OneHop 0.9 [0c 0q 0f 0s 0p], EpiChord 0.9 [0c 0q 0f 0s 0p], Kelips 0.8 [0c 0q 0f 0s 0p], P-Grid 0.8 [0c 0q 0f 0s 0p], Ethereum discv4 0.8 [0c 0q 0f 0s 0p], Mercury 0.8 [0c 0q 0f 0s 0p], Plaxton mesh 0.8 [0c 0q 0f 0s 0p], Holochain 0.8 [0c 8q 0f 0s 2p], Freenet key routing 0.8 [0c 0q 0f 0s 0p], Bamboo DHT 0.8 [0c 0q 0f 0s 0p], Ketama hashing 0.8 [0c 2q 0f 0s 4p], Scalaris 0.8 [0c 0q 0f 0s 0p], Brunet 0.8 [0c 0q 0f 0s 0p], TON DHT 0.7 [0c 0q 0f 0s 0p], GlusterFS elastic hash 0.7 [0c 0q 0f 0s 0p], TomP2P 0.7 [0c 0q 0f 0s 0p], Vivaldi-coordinate overlays 0.7 [0c 0q 0f 0s 0p], Canon 0.7 [0c 0q 0f 0s 0p], multi-probe consistent hashing 0.6 [0c 0q 0f 0s 0p], BATON 0.6 [0c 0q 1f 0s 0p], Elliptics 0.6 [0c 0q 0f 0s 0p], HyperDHT 0.6 [0c 0q 0f 0s 3p], Pastry's locality variant 0.6 [0c 0q 0f 0s 0p], I2P NetDB 0.6 [0c 0q 0f 0s 0p], Ethereum discv5 0.6 [0c 0q 0f 0s 0p], bounded-load consistent hashing 0.6 [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

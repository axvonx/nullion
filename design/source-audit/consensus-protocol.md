# Source audit: consensus-protocol (Name a consensus protocol)

Status draft, 68 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Blockchain and finality · ~15 in bank · 8 verified missing

Missing: CBC Casper, GRANDPA, BABE, TowerBFT, Lachesis, Aura, Clique, Filecoin Expected Consensus

- ✗ wiki `Category:Blockchain`: no such category in the local index
- ✗ url `https://en.wikipedia.org/wiki/List_of_consensus_algorithms`: HTTPError: HTTP Error 404: Not Found

## Graph-based · ~7 in bank · 7 verified missing

Missing: Narwhal, Sailfish, Shoal, IOTA Tangle, Conflux, Blockmania, Braid

- ✓ url `https://en.wikipedia.org/wiki/Directed_acyclic_graph`: HTTP 200, 386062 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ wiki `Category:Blockchain`: no such category in the local index

## Byzantine fault tolerant · ~20 in bank · 6 verified missing

Missing: BFT-SMaRt, Prime, Spinning, Q/U, FaB Paxos, Upright

- ✓ url `https://en.wikipedia.org/wiki/Byzantine_fault`: HTTP 200, 264860 bytes, naming 1 of the missing (Q/U): needs fetching (fetch-references.py) and an extract
- ✗ url `https://en.wikipedia.org/wiki/List_of_consensus_algorithms`: HTTPError: HTTP Error 404: Not Found

## Crash-fault (Paxos family) · ~10 in bank · 5 verified missing

Missing: WPaxos, Ring Paxos, Matchmaker Paxos, Speculative Paxos, Stoppable Paxos

- ✓ github `tlaplus/Examples specifications`: 113 entries, 13 already in the bank, 100 new. New: Bakery Boulangerie, BlockingQueue, CCF, CarTalkPuzzle, Chameneos, CheckpointCoordination, CigaretteSmokers, CoffeeCan, DataPort, DieHard
- ✗ wiki `Category:Consensus (computer science)`: no such category in the local index

## Synchronous and round-based · ~7 in bank · 5 verified missing

Missing: Berman-Garay-Perry, Turpin-Coan, Feldman-Micali, Garay-Moses, Dolev-Reischuk

- ~ wiki `Category:Distributed algorithms`: 145 entries, 2 already in the bank, 143 new (shares almost nothing with the bank: probably not a list of this category). New: AT Protocol, Ace Stream, ActivityPub, Agent mining, Amnesiac flooding, Apple Qmaster, Array Based Queuing Locks, Availability zone, Banker's algorithm, Berkeley algorithm
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Leaderless and rotating-leader · ~9 in bank · 4 verified missing

Missing: Rabia, Accord, Janus, Chained HotStuff

- ✗ url `https://en.wikipedia.org/wiki/List_of_consensus_algorithms`: HTTPError: HTTP Error 404: Not Found
- ✗ wiki `Category:Consensus (computer science)`: no such category in the local index

## Asynchronous and randomized · ~8 in bank · 4 verified missing

Missing: Bracha's broadcast, Rabin's randomized agreement, Cachin-Kursawe-Shoup, Mostefaoui-Moumen-Raynal

- ~ wiki `Category:Distributed algorithms`: 145 entries, 2 already in the bank, 143 new (shares almost nothing with the bank: probably not a list of this category). New: AT Protocol, Ace Stream, ActivityPub, Agent mining, Amnesiac flooding, Apple Qmaster, Array Based Queuing Locks, Availability zone, Banker's algorithm, Berkeley algorithm
- ✓ url `https://en.wikipedia.org/wiki/Byzantine_fault`: HTTP 200, 264860 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Crash-fault (leader-based) · ~4 in bank · 2 verified missing

Missing: KRaft, Multi-Raft

- ✓ github `tlaplus/Examples specifications`: 113 entries, 13 already in the bank, 100 new. New: Bakery Boulangerie, BlockingQueue, CCF, CarTalkPuzzle, Chameneos, CheckpointCoordination, CigaretteSmokers, CoffeeCan, DataPort, DieHard
- ✗ wiki `Category:Consensus (computer science)`: no such category in the local index

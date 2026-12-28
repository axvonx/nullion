# Scope: Name a consensus protocol
id: consensus-protocol · by: claude (draft: the owner may veto any line)
subtitle: A named protocol, not any proof-of-anything (like proof of work) or two-phase commit

A named algorithm or protocol by which a set of processes or nodes agree on a value or an ordered log despite crashes, lost messages or malicious nodes, as the algorithm is named in a paper, a codebase or its docs. Covers crash-fault, Byzantine, blockchain and synchronous designs, and the named variants of each. Players name the protocol, not the product built on it or the mechanism it uses.

## Sub-kinds
- Crash-fault (Paxos family): Paxos, Multi-Paxos, Fast Paxos, Synod (the single-decree core of Paxos), Viewstamped Replication
- Crash-fault (leader-based): Raft, Zab (ZooKeeper Atomic Broadcast)
- Leaderless and rotating-leader: EPaxos, Mencius
- Byzantine fault tolerant: PBFT, HotStuff, DiemBFT (LibraBFT), HoneyBadgerBFT, Tendermint, Oral Messages (Lamport's Byzantine generals algorithm)
- Blockchain and finality: Nakamoto consensus, Ouroboros, Algorand, Avalanche (Snowball family), Casper FFG
- Asynchronous and randomized: Ben-Or, Chandra-Toueg (failure-detector based)
- Synchronous and round-based: Dolev-Strong, Phase King
- Graph-based: Hashgraph (Swirlds)

## In
- Named consensus algorithms from papers, specifications, or project docs, at any level of obscurity: Paxos and Phase King both count.
- Named variants and families that have their own name: Multi-Paxos, Fast Paxos, EPaxos, Sync HotStuff.
- Blockchain consensus protocols by their name: Ouroboros, Algorand, Casper FFG.
- A protocol by its project name when that is how people say it and the project is the protocol: Tendermint, Zab, Hashgraph.
- Proof of work and proof of stake, as the families most players name first. (owner, 2026-12-27)

## Out
- Products and systems that implement a protocol: etcd, ZooKeeper, Consul, Chubby, CockroachDB, Bitcoin, Ethereum, Hyperledger Fabric.
- Atomic commit: two-phase commit and three-phase commit (they agree on commit or abort, not on a shared value; judges will argue this one).
- Broadcast and replication without agreement: reliable broadcast (Bracha), gossip and epidemic dissemination, chain replication, primary-backup.
- Leader election on its own: the bully algorithm, ring election, Raft's leader-election step.
- Properties rather than protocols: Byzantine fault tolerance, quorums, the FLP impossibility result, the CAP theorem.
- Messages, RPCs and phases inside a protocol: prepare, accept, AppendEntries, PreAccept, a view change.
- Clocks: Lamport clocks, vector clocks, hybrid logical clocks.

## Examples
- off-by-one: Paxos, Raft, PBFT, Nakamoto consensus, Tendermint
- npe: Viewstamped Replication, Zab, HotStuff, Ouroboros, Casper FFG
- leak: Multi-Paxos, Fast Paxos, EPaxos, Algorand, Hashgraph
- race: Mencius, Chandra-Toueg, Snowball, Oral Messages, DiemBFT
- heisenbug: Ben-Or, Dolev-Strong, Phase King, Synod, HoneyBadgerBFT

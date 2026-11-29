# Scoring: consensus-protocol (Name a consensus protocol)

67 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (10%) | 8 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 56 (84%) | 55 | 0 |

Same tier as today: 66/67 (99%).

## Off-by-one (2)

Raft 3.4 [3317c 0q 0f 0s], Paxos 3.3 [0c 137q 0f 0s]

## Null pointer exception (7)

Nakamoto consensus 2.6 [0c 0q 0f 0s], Tendermint 2.6 [0c 75q 4f 5867s], PBFT 2.4 [0c 0q 0f 0s], Algorand 2.3 [827c 58q 1f 0s], Multi-Paxos 2.2 [0c 0q 0f 0s], Avalanche 2.2 [0c 0q 1f 0s], Gasper 2.1 [0c 0q 0f 0s]

## Memory leak (2)

Hashgraph 1.7 [0c 44q 0f 0s], Oral Messages 1.1 [6194c 0q 0f 0s]

## Race condition (0)



## Heisenbug (56)

Viewstamped Replication 1.9 [0c 0q 0f 0s], Byzantine Paxos 1.9 [0c 0q 0f 0s], Zab 1.8 [677c 0q 0f 0s], Casper FFG 1.8 [0c 0q 2f 0s], HotStuff 1.8 [0c 0q 0f 0s], Fast Paxos 1.8 [0c 0q 0f 0s], CASPaxos 1.6 [0c 0q 0f 0s], Ripple Protocol Consensus Algorithm 1.6 [0c 0q 0f 0s], Ouroboros 1.5 [338c 0q 2f 0s], Stellar Consensus Protocol 1.5 [0c 0q 0f 0s], dBFT 1.5 [0c 0q 0f 0s], ABA 1.5 [0c 0q 0f 0s], Istanbul BFT 1.4 [0c 0q 0f 0s], Tenderbake 1.4 [0c 0q 0f 0s], Disk Paxos 1.4 [0c 0q 0f 0s], Snowflake 1.4 [0c 0q 10f 0s], Generalized Paxos 1.3 [0c 0q 0f 0s], SBFT 1.3 [0c 0q 0f 0s], Snowball 1.3 [0c 0q 0f 0s], Flexible Paxos 1.3 [0c 0q 0f 0s], Synod 1.2 [0c 0q 0f 0s], Chandra-Toueg 1.2 [0c 0q 0f 0s], M2Paxos 1.2 [0c 0q 0f 0s], Dolev-Strong 1.1 [0c 0q 0f 0s], EPaxos 1.1 [0c 0q 0f 0s], Simplex 1.1 [0c 0q 2f 0s], Ben-Or 1.0 [0c 0q 0f 0s], Caesar 1.0 [0c 0q 0f 0s], Snowman 1.0 [0c 0q 4f 0s], Sync HotStuff 1.0 [0c 0q 0f 0s], DiemBFT 0.9 [0c 0q 0f 0s], Bitcoin-NG 0.9 [0c 0q 0f 0s], Ouroboros Genesis 0.9 [0c 0q 0f 0s], Vertical Paxos 0.9 [0c 0q 0f 0s], AlephBFT 0.9 [0c 0q 0f 0s], Cheap Paxos 0.8 [0c 0q 0f 0s], DumBo 0.8 [0c 0q 0f 0s], Jolteon 0.8 [0c 0q 0f 0s], Mir-BFT 0.8 [0c 0q 0f 0s], Cordial Miners 0.8 [0c 0q 0f 0s], HoneyBadgerBFT 0.8 [0c 0q 0f 0s], Streamlet 0.8 [0c 0q 0f 0s], Slush 0.8 [0c 0q 0f 0s], Bullshark 0.8 [0c 0q 0f 0s], XFT 0.7 [0c 0q 0f 0s], Tusk 0.7 [0c 0q 4f 0s], Phase King 0.7 [0c 0q 0f 0s], Aardvark 0.7 [0c 0q 0f 0s], Zyzzyva 0.7 [0c 0q 1f 0s], Mencius 0.6 [0c 0q 0f 0s], Phase Queen 0.6 [0c 0q 0f 0s], ParallelRaft 0.6 [0c 0q 0f 0s], Kauri 0.5 [0c 0q 0f 0s], Ouroboros Crypsinous 0.5 [0c 0q 0f 0s], Mysticeti 0.4 [0c 0q 0f 0s], Tangaroa 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

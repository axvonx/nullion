# Scoring: consensus-protocol (Name a consensus protocol)

67 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (10%) | 7 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 57 (85%) | 57 | 0 |

Same tier as today: 67/67 (100%).

## Off-by-one (2)

Raft 3.4 [3317c 0q 0f 0s 0p], Paxos 3.3 [0c 137q 0f 0s 171p]

## Null pointer exception (7)

Nakamoto consensus 2.6 [0c 0q 0f 0s 5p], Tendermint 2.6 [0c 75q 4f 5867s 4p], PBFT 2.4 [0c 0q 0f 0s 10p], Algorand 2.3 [827c 58q 1f 0s 19p], Multi-Paxos 2.2 [0c 0q 0f 0s 13p], Avalanche 2.2 [0c 0q 1f 0s 0p], Gasper 2.1 [0c 0q 0f 0s 0p]

## Memory leak (1)

Hashgraph 1.7 [0c 44q 0f 0s 5p]

## Race condition (0)



## Heisenbug (57)

Viewstamped Replication 1.9 [0c 0q 0f 0s 5p], Byzantine Paxos 1.9 [0c 0q 0f 0s 2p], Zab 1.8 [677c 0q 0f 0s 0p], Casper FFG 1.8 [0c 0q 2f 0s 0p], HotStuff 1.8 [0c 0q 0f 0s 2p], Fast Paxos 1.8 [0c 0q 0f 0s 1p], CASPaxos 1.6 [0c 0q 0f 0s 1p], Ripple Protocol Consensus Algorithm 1.6 [0c 0q 0f 0s 0p], Ouroboros 1.5 [338c 0q 2f 0s 0p], Stellar Consensus Protocol 1.5 [0c 0q 0f 0s 0p], dBFT 1.5 [0c 0q 0f 0s 0p], ABA 1.5 [0c 0q 0f 0s 0p], Istanbul BFT 1.4 [0c 0q 0f 0s 0p], Tenderbake 1.4 [0c 0q 0f 0s 0p], Disk Paxos 1.4 [0c 0q 0f 0s 0p], Snowflake 1.4 [0c 0q 10f 0s 0p], Generalized Paxos 1.3 [0c 0q 0f 0s 1p], SBFT 1.3 [0c 0q 0f 0s 0p], Snowball 1.3 [0c 0q 0f 0s 0p], Flexible Paxos 1.3 [0c 0q 0f 0s 4p], Chandra-Toueg 1.2 [0c 0q 0f 0s 0p], M2Paxos 1.2 [0c 0q 0f 0s 0p], Dolev-Strong 1.1 [0c 0q 0f 0s 1p], EPaxos 1.1 [0c 0q 0f 0s 4p], Oral Messages 1.1 [0c 0q 0f 0s 0p], Simplex 1.1 [0c 0q 2f 0s 0p], Ben-Or 1.0 [0c 0q 0f 0s 0p], Caesar 1.0 [0c 0q 0f 0s 0p], Snowman 1.0 [0c 0q 4f 0s 0p], Sync HotStuff 1.0 [0c 0q 0f 0s 0p], DiemBFT 0.9 [0c 0q 0f 0s 0p], Bitcoin-NG 0.9 [0c 0q 0f 0s 0p], Ouroboros Genesis 0.9 [0c 0q 0f 0s 0p], Vertical Paxos 0.9 [0c 0q 0f 0s 1p], AlephBFT 0.9 [0c 0q 0f 0s 0p], Cheap Paxos 0.8 [0c 0q 0f 0s 0p], DumBo 0.8 [0c 0q 0f 0s 0p], Bosco 0.8 [0c 0q 0f 0s 0p], Jolteon 0.8 [0c 0q 0f 0s 0p], Mir-BFT 0.8 [0c 0q 0f 0s 0p], Cordial Miners 0.8 [0c 0q 0f 0s 0p], HoneyBadgerBFT 0.8 [0c 0q 0f 0s 1p], Streamlet 0.8 [0c 0q 0f 0s 0p], Slush 0.8 [0c 0q 0f 0s 0p], Bullshark 0.8 [0c 0q 0f 0s 0p], XFT 0.7 [0c 0q 0f 0s 1p], Tusk 0.7 [0c 0q 4f 0s 0p], Phase King 0.7 [0c 0q 0f 0s 0p], Aardvark 0.7 [0c 0q 0f 0s 0p], Zyzzyva 0.7 [0c 0q 1f 0s 0p], Mencius 0.6 [0c 0q 0f 0s 0p], Phase Queen 0.6 [0c 0q 0f 0s 0p], ParallelRaft 0.6 [0c 0q 0f 0s 0p], Kauri 0.5 [0c 0q 0f 0s 0p], Ouroboros Crypsinous 0.5 [0c 0q 0f 0s 0p], Mysticeti 0.4 [0c 0q 0f 0s 0p], Tangaroa 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

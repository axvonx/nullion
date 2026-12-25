# Scoring: consensus-protocol (Name a consensus protocol)

146 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 8 (5%) | 8 | 0 |
| leak | 2 (1%) | 2 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 133 (91%) | 133 | 0 |

Same tier as today: 146/146 (100%).

## Off-by-one (2)

Raft 3.4 [3317c 0q 13f 0s 0p], Paxos 3.3 [0c 137q 0f 0s 171p]

## Null pointer exception (8)

CRaft 3.0 [0c 0q 0f 0s 0p], Nakamoto consensus 2.6 [0c 0q 0f 0s 5p], Tendermint 2.6 [0c 75q 4f 5867s 4p], PBFT 2.4 [0c 0q 0f 0s 10p], Algorand 2.3 [827c 58q 1f 0s 19p], Avalanche 2.2 [891c 0q 1f 0s 0p], Multi-Paxos 2.2 [0c 0q 0f 0s 13p], Gasper 2.1 [0c 0q 0f 0s 0p]

## Memory leak (2)

SPECTRE 1.7 [0c 79q 1f 0s 0p], Hashgraph 1.7 [0c 44q 0f 0s 5p]

## Race condition (1)

Totem 0.7 [0c 0q 28f 0s 0p]

## Heisenbug (133)

Viewstamped Replication 1.9 [0c 0q 0f 0s 5p], Byzantine Paxos 1.9 [0c 0q 0f 0s 2p], Zab 1.8 [677c 0q 0f 0s 0p], Casper FFG 1.8 [0c 0q 2f 0s 0p], HotStuff 1.8 [0c 0q 0f 0s 2p], Fast Paxos 1.8 [0c 0q 0f 0s 1p], CASPaxos 1.6 [0c 0q 0f 0s 1p], Ripple Protocol Consensus Algorithm 1.6 [0c 0q 0f 0s 0p], RBFT 1.5 [0c 0q 0f 0s 0p], Ouroboros 1.5 [338c 0q 2f 0s 0p], WPaxos 1.5 [0c 0q 0f 0s 1p], Stellar Consensus Protocol 1.5 [0c 0q 0f 0s 0p], dBFT 1.5 [0c 0q 0f 0s 0p], ABA 1.5 [0c 0q 0f 0s 0p], Prime 1.5 [0c 0q 1f 0s 0p], Istanbul BFT 1.4 [0c 0q 0f 0s 0p], Tenderbake 1.4 [0c 0q 0f 0s 0p], Disk Paxos 1.4 [0c 0q 0f 0s 0p], Clique 1.4 [0c 0q 0f 0s 0p], Snowflake 1.4 [0c 0q 10f 0s 0p], Generalized Paxos 1.3 [0c 0q 0f 0s 1p], SBFT 1.3 [0c 0q 0f 0s 0p], Snowball 1.3 [0c 0q 0f 0s 0p], Flexible Paxos 1.3 [0c 0q 0f 0s 4p], PHANTOM 1.2 [0c 0q 2f 0s 0p], QBFT 1.2 [0c 0q 0f 0s 0p], Chandra-Toueg 1.2 [0c 0q 0f 0s 0p], M2Paxos 1.2 [0c 0q 0f 0s 0p], Dolev-Strong 1.1 [0c 0q 0f 0s 1p], EPaxos 1.1 [0c 0q 0f 0s 4p], Oral Messages 1.1 [0c 0q 0f 0s 0p], Simplex 1.1 [0c 0q 2f 0s 0p], Ben-Or Randomized Consensus 1.1 [0c 0q 0f 0s 0p], BFT-SMaRt 1.1 [0c 0q 0f 0s 0p], GHOST 1.1 [0c 0q 3f 0s 0p], Ben-Or 1.0 [0c 0q 0f 0s 0p], Lachesis 1.0 [0c 0q 0f 0s 0p], HQ 1.0 [0c 0q 0f 0s 0p], ABCAST 1.0* [0c 0q 0f 0s 0p], Caesar 1.0 [0c 0q 0f 0s 0p], Snowman 1.0 [0c 0q 4f 0s 0p], Ring Paxos 1.0 [0c 0q 0f 0s 0p], Sync HotStuff 1.0 [0c 0q 0f 0s 0p], GBCAST 1.0 [0c 0q 0f 0s 0p], Canetti-Rabin 1.0 [0c 0q 0f 0s 0p], Snow White 0.9 [0c 0q 0f 0s 0p], Speculative Paxos 0.9 [0c 0q 0f 0s 0p], DiemBFT 0.9 [0c 0q 0f 0s 0p], BEAT1 0.9 [0c 0q 0f 0s 0p], Rabia 0.9 [0c 0q 0f 0s 0p], Bitcoin-NG 0.9 [0c 0q 0f 0s 0p], NOPaxos 0.9 [0c 0q 0f 0s 0p], GRANDPA 0.9 [0c 0q 0f 0s 0p], Rabin's randomized consensus 0.9 [0c 0q 0f 0s 0p], Mahi-Mahi 0.9 [0c 0q 1f 0s 2p], Casper CBC 0.9 [0c 0q 0f 0s 0p], Ouroboros Genesis 0.9 [0c 0q 0f 0s 0p], Q/U 0.9 [0c 0q 0f 0s 0p], Vertical Paxos 0.9 [0c 0q 0f 0s 1p], AlephBFT 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

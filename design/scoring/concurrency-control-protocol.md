# Scoring: concurrency-control-protocol (Name a concurrency control protocol)

61 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 13 (21%) | 13 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 46 (75%) | 46 | 0 |

Same tier as today: 61/61 (100%).

## Off-by-one (2)

two-phase locking 3.8 [0c 0q 0f 0s], multiversion concurrency control 3.4 [1944c 93q 0f 0s]

## Null pointer exception (13)

optimistic concurrency control 3.3 [2406c 225q 0f 0s], strict two-phase locking 3.2 [0c 0q 0f 0s], timestamp ordering 3.2 [0c 0q 0f 0s], snapshot isolation 3.0 [0c 55q 0f 0s], Calvin 2.9 [0c 0q 0f 0s], Rigorous two-phase locking 2.8 [0c 0q 0f 0s], TLRW 2.6 [0c 0q 0f 0s], Basic timestamp ordering 2.2 [0c 0q 0f 0s], Wait-die 2.1 [0c 0q 0f 0s], strong snapshot isolation 2.1 [0c 0q 0f 0s], key-range locking 2.1 [0c 0q 0f 0s], Multiversion timestamp ordering 2.0 [0c 0q 0f 0s], strict timestamp ordering 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (46)

Conservative two-phase locking 1.9 [0c 0q 0f 0s], Kung–Robinson optimistic concurrency control 1.9 [0c 0q 0f 0s], Next-key locking 1.8 [0c 0q 0f 0s], Wound-wait 1.8 [0c 0q 0f 0s], Multiversion two-phase locking 1.8 [0c 0q 0f 0s], serializable snapshot isolation 1.8 [0c 0q 0f 0s], Silo 1.8 [0c 0q 0f 0s], multiple granularity locking 1.7 [68c 0q 0f 0s], Thomas write rule 1.7 [0c 0q 0f 0s], parallel snapshot isolation 1.6 [0c 0q 0f 0s], TicToc 1.5 [0c 0q 0f 0s], Lock coupling 1.5 [0c 0q 0f 0s], Strong strict two-phase locking 1.4 [0c 0q 0f 0s], Two-version two-phase locking 1.4 [0c 0q 0f 0s], ARIES/KVL 1.3 [326c 0q 0f 0s], Mostly-optimistic concurrency control 1.3 [0c 0q 0f 0s], DSTM 1.3 [0c 0q 0f 0s], conservative timestamp ordering 1.2 [0c 0q 0f 0s], Optimistic lock coupling 1.1 [0c 0q 0f 0s], LogTM 1.1 [0c 0q 0f 0s], SwissTM 1.1 [0c 0q 0f 0s], transactional mutex lock 1.1 [0c 0q 0f 0s], BOHM 1.0 [0c 0q 0f 0s], TCC 1.0 [0c 0q 0f 0s], Write snapshot isolation 1.0 [0c 0q 0f 0s], predicate locking 1.0 [0c 0q 0f 0s], McRT-STM 1.0 [0c 0q 0f 0s], generalized snapshot isolation 0.9 [0c 0q 0f 0s], TL2 0.9 [0c 0q 0f 0s], Hekaton 0.8 [0c 0q 0f 0s], transactional boosting 0.8 [0c 0q 0f 0s], TinySTM 0.8 [0c 0q 0f 0s], Aria 0.7 [0c 0q 1f 0s], Sundial 0.7 [0c 0q 1f 0s], QueCC 0.7 [0c 0q 0f 0s], Serial Safety Net 0.6 [0c 0q 0f 0s], Bartok-STM 0.6 [0c 0q 0f 0s], RingSTM 0.5 [0c 0q 0f 0s], Bayer-Schkolnick B-tree locking 0.4 [0c 0q 0f 0s], Silberschatz-Kedem tree locking 0.4 [0c 0q 0f 0s], Hybrid NOrec 0.4 [0c 0q 0f 0s], NOrec 0.4 [0c 0q 0f 0s], Lehman-Yao B-link protocol 0.4 [0c 0q 0f 0s], Cicada 0.3 [0c 0q 5f 0s], locks with ordered sharing 0.0* [0c 0q 0f 0s], ERMIA 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

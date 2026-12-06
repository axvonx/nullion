# Scoring: concurrency-control-protocol (Name a concurrency control protocol)

61 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 13 (21%) | 13 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 46 (75%) | 46 | 0 |

Same tier as today: 61/61 (100%).

## Off-by-one (2)

two-phase locking 3.8 [0c 0q 0f 0s 0p], multiversion concurrency control 3.4 [1944c 93q 0f 0s 158p]

## Null pointer exception (13)

optimistic concurrency control 3.3 [2406c 225q 0f 0s 0p], strict two-phase locking 3.2 [0c 0q 0f 0s 0p], timestamp ordering 3.2 [0c 0q 0f 0s 4p], snapshot isolation 3.0 [0c 55q 0f 0s 0p], Calvin 2.9 [0c 0q 0f 0s 0p], rigorous two-phase locking 2.8 [0c 0q 0f 0s 0p], TLRW 2.6 [0c 0q 0f 0s 0p], basic timestamp ordering 2.2 [0c 0q 0f 0s 0p], wait-die 2.1 [0c 0q 0f 0s 0p], strong snapshot isolation 2.1 [0c 0q 0f 0s 0p], key-range locking 2.1 [0c 0q 0f 0s 0p], multiversion timestamp ordering 2.0 [0c 0q 0f 0s 0p], strict timestamp ordering 2.0 [0c 0q 0f 0s 1p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (46)

conservative two-phase locking 1.9 [0c 0q 0f 0s 0p], Kung–Robinson optimistic concurrency control 1.9 [0c 0q 0f 0s 0p], next-key locking 1.8 [0c 0q 0f 0s 0p], wound-wait 1.8 [0c 0q 0f 0s 0p], multiversion two-phase locking 1.8 [0c 0q 0f 0s 0p], serializable snapshot isolation 1.8 [0c 0q 0f 0s 2p], Silo 1.8 [0c 0q 0f 0s 0p], multiple granularity locking 1.7 [68c 0q 0f 0s 0p], Thomas write rule 1.7 [0c 0q 0f 0s 0p], parallel snapshot isolation 1.6 [0c 0q 0f 0s 0p], TicToc 1.5 [0c 0q 0f 0s 0p], commitment ordering 1.5 [110c 0q 0f 0s 0p], lock coupling 1.5 [0c 0q 0f 0s 0p], strong strict two-phase locking 1.4 [0c 0q 0f 0s 0p], two-version two-phase locking 1.4 [0c 0q 0f 0s 0p], ARIES/KVL 1.3 [326c 0q 0f 0s 0p], mostly-optimistic concurrency control 1.3 [0c 0q 0f 0s 0p], DSTM 1.3 [0c 0q 0f 0s 0p], conservative timestamp ordering 1.2 [0c 0q 0f 0s 0p], optimistic lock coupling 1.1 [0c 0q 0f 0s 0p], LogTM 1.1 [0c 0q 0f 0s 0p], SwissTM 1.1 [0c 0q 0f 0s 0p], transactional mutex lock 1.1 [0c 0q 0f 0s 0p], BOHM 1.0 [0c 0q 0f 0s 0p], TCC 1.0 [0c 0q 0f 0s 0p], write snapshot isolation 1.0 [0c 0q 0f 0s 0p], predicate locking 1.0 [0c 0q 0f 0s 1p], McRT-STM 1.0 [0c 0q 0f 0s 0p], generalized snapshot isolation 0.9 [0c 0q 0f 0s 0p], TL2 0.9 [0c 0q 0f 0s 0p], Hekaton 0.8 [0c 0q 0f 0s 0p], transactional boosting 0.8 [0c 0q 0f 0s 0p], TinySTM 0.8 [0c 0q 0f 0s 0p], Aria 0.7 [0c 0q 1f 0s 0p], Sundial 0.7 [0c 0q 1f 0s 0p], QueCC 0.7 [0c 0q 0f 0s 0p], Serial Safety Net 0.6 [0c 0q 0f 0s 0p], Bartok-STM 0.6 [0c 0q 0f 0s 0p], RingSTM 0.5 [0c 0q 0f 0s 1p], Bayer-Schkolnick B-tree locking 0.4 [0c 0q 0f 0s 0p], Silberschatz-Kedem tree locking 0.4 [0c 0q 0f 0s 0p], Hybrid NOrec 0.4 [0c 0q 0f 0s 0p], NOrec 0.4 [0c 0q 0f 0s 1p], Cicada 0.3 [0c 0q 5f 0s 0p], locks with ordered sharing 0.0* [0c 0q 0f 0s 0p], ERMIA 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: concurrency-control-protocol (Name a concurrency control protocol)

104 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 14 (13%) | 14 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 87 (84%) | 87 | 0 |

Same tier as today: 104/104 (100%).

## Off-by-one (2)

two-phase locking 3.8 [0c 0q 0f 0s 0p], multiversion concurrency control 3.4 [1944c 93q 0f 0s 158p]

## Null pointer exception (14)

optimistic concurrency control 3.3 [2406c 225q 0f 0s 0p], strict two-phase locking 3.2 [0c 0q 0f 0s 0p], timestamp ordering 3.2 [0c 0q 0f 0s 4p], snapshot isolation 3.0 [0c 55q 0f 0s 0p], Calvin 2.9 [0c 0q 0f 0s 0p], rigorous two-phase locking 2.8 [0c 0q 0f 0s 0p], TLRW 2.6 [0c 0q 0f 0s 0p], basic timestamp ordering 2.2 [0c 0q 0f 0s 0p], wait-die 2.1 [0c 0q 0f 0s 0p], strong snapshot isolation 2.1 [0c 0q 0f 0s 0p], key-range locking 2.1 [0c 0q 0f 0s 0p], multiversion timestamp ordering 2.0 [0c 0q 0f 0s 0p], strict timestamp ordering 2.0 [0c 0q 0f 0s 1p], No-wait 2.0 [0c 0q 0f 0s 0p]

## Memory leak (1)

Janus 0.5 [15c 210q 6f 0s 0p]

## Race condition (0)



## Heisenbug (87)

RSTM 2.0 [0c 0q 4f 0s 0p], conservative two-phase locking 1.9 [0c 0q 0f 0s 0p], Multiversion optimistic concurrency control 1.9 [0c 0q 0f 0s 0p], Kung–Robinson optimistic concurrency control 1.9 [0c 0q 0f 0s 0p], next-key locking 1.8 [0c 0q 0f 0s 0p], wound-wait 1.8 [0c 0q 0f 0s 0p], multiversion two-phase locking 1.8 [0c 0q 0f 0s 0p], serializable snapshot isolation 1.8 [0c 0q 0f 0s 2p], Silo 1.8 [0c 0q 0f 0s 0p], multiple granularity locking 1.7 [68c 0q 0f 0s 0p], Serialization graph testing 1.7 [0c 0q 0f 0s 0p], Thomas write rule 1.7 [0c 0q 0f 0s 0p], Speculative concurrency control 1.7 [0c 0q 0f 0s 0p], parallel snapshot isolation 1.6 [0c 0q 0f 0s 0p], HyPer MVCC 1.6 [0c 0q 0f 0s 0p], TicToc 1.5 [0c 0q 0f 0s 0p], commitment ordering 1.5 [110c 0q 0f 0s 0p], lock coupling 1.5 [0c 0q 0f 0s 0p], strong strict two-phase locking 1.4 [0c 0q 0f 0s 0p], Primary copy locking 1.4 [0c 0q 0f 0s 0p], Index locking 1.4 [36c 0q 0f 0s 0p], two-version two-phase locking 1.4 [0c 0q 0f 0s 0p], 2PL-HP 1.4 [0c 0q 0f 0s 0p], ARIES/KVL 1.3 [326c 0q 0f 0s 0p], mostly-optimistic concurrency control 1.3 [0c 0q 0f 0s 0p], DSTM 1.3 [0c 0q 0f 0s 0p], Cautious waiting 1.3 [0c 0q 0f 0s 0p], conservative timestamp ordering 1.2 [0c 0q 0f 0s 0p], OPT-WAIT 1.2 [0c 0q 0f 0s 0p], Precisely Serializable Snapshot Isolation 1.2 [0c 0q 0f 0s 0p], Precision locking 1.2 [0c 0q 0f 0s 0p], InvalSTM 1.1 [0c 0q 0f 0s 0p], optimistic lock coupling 1.1 [0c 0q 0f 0s 0p], LogTM 1.1 [0c 0q 0f 0s 0p], JVSTM 1.1 [0c 0q 0f 0s 0p], SwissTM 1.1 [0c 0q 0f 0s 0p], transactional mutex lock 1.1 [0c 0q 0f 0s 0p], Clock-SI 1.1 [0c 0q 0f 0s 0p], Detock 1.1 [0c 0q 0f 0s 0p], BOHM 1.0 [0c 0q 0f 0s 0p], MDCC 1.0 [0c 0q 0f 0s 0p], TCC 1.0 [0c 0q 0f 0s 0p], Percolator 1.0* [0c 0q 5f 0s 0p], write snapshot isolation 1.0 [0c 0q 0f 0s 0p], predicate locking 1.0 [0c 0q 0f 0s 1p], McRT-STM 1.0 [0c 0q 0f 0s 0p], generalized snapshot isolation 0.9 [0c 0q 0f 0s 0p], TL2 0.9 [0c 0q 0f 0s 0p], DrTM 0.9 [0c 0q 0f 0s 0p], Hekaton 0.8 [0c 0q 0f 0s 0p], ARIES/IM 0.8 [0c 0q 0f 0s 0p], Read/write priority ceiling protocol 0.8 [0c 0q 0f 0s 0p], Very Lightweight Locking 0.8 [0c 0q 0f 0s 0p], transactional boosting 0.8 [0c 0q 0f 0s 0p], TinySTM 0.8 [0c 0q 0f 0s 0p], MaaT 0.8 [0c 0q 0f 0s 0p], SLOG 0.7 [0c 0q 1f 0s 0p], Aria 0.7 [0c 0q 1f 0s 0p], Sundial 0.7 [0c 0q 1f 0s 0p], QueCC 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

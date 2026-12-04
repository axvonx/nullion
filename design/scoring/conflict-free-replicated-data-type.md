# Scoring: conflict-free-replicated-data-type (Name a conflict-free replicated data type)

31 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (6%) | 2 | 0 |
| npe | 8 (26%) | 8 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 21 (68%) | 21 | 0 |

Same tier as today: 31/31 (100%).

## Off-by-one (2)

LWW-Register 3.2 [0c 0q 0f 0s], set 3.0 [946c 0q 0f 0s]

## Null pointer exception (8)

counter 3.0 [0c 0q 0f 0s], LWW-Element-Set 2.5 [0c 0q 0f 0s], OR-Set 2.5 [0c 0q 0f 0s], G-Counter 2.4 [0c 0q 0f 0s], RW-Set 2.4 [0c 0q 0f 0s], G-Set 2.3 [0c 0q 2f 0s], PN-Counter 2.2 [0c 0q 0f 0s], 2P-Set 2.1 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (21)

MV-Register 2.0 [0c 0q 0f 0s], CvRDT 1.9 [0c 0q 0f 0s], CmRDT 1.8 [0c 0q 0f 0s], Bounded counter 1.8 [0c 0q 0f 0s], RGA 1.7 [0c 0q 0f 0s], PN-Set 1.6 [0c 0q 0f 0s], Causal Tree 1.5 [0c 0q 0f 0s], Riak DT map 1.4 [0c 0q 0f 0s], LSEQ 1.3 [0c 0q 0f 0s], Treedoc 1.3 [0c 0q 0f 0s], Logoot 1.1 [0c 0q 0f 0s], WOOT 1.1 [0c 0q 0f 0s], ORSWOT 0.9 [0c 0q 0f 0s], Logoot-Undo 0.8 [0c 0q 0f 0s], LogootSplit 0.7 [0c 0q 0f 0s], JSON CRDT 0.7 [0c 0q 0f 0s], 2P2P-Graph 0.5 [0c 0q 0f 0s], YATA 0.5 [0c 0q 0f 0s], Fugue 0.5 [0c 0q 0f 0s], Peritext 0.4 [0c 0q 0f 0s], Chronofold 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

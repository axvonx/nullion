# Scoring: conflict-free-replicated-data-type (Name a conflict-free replicated data type)

72 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 14 (19%) | 14 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 55 (76%) | 55 | 0 |

Same tier as today: 72/72 (100%).

## Off-by-one (2)

LWW-Register 3.2 [0c 0q 0f 0s 3p], set 3.0 [946c 0q 0f 0s 0p]

## Null pointer exception (14)

counter 3.0 [0c 0q 0f 0s 0p], Add-wins map 2.6 [0c 0q 0f 0s 0p], LWW-Element-Set 2.5 [0c 0q 0f 0s 0p], LWW-Map 2.5 [0c 0q 0f 0s 0p], OR-Set 2.5 [0c 0q 0f 0s 0p], G-Counter 2.4 [0c 0q 0f 0s 0p], RW-Set 2.4 [0c 0q 0f 0s 0p], G-Set 2.3 [0c 0q 2f 0s 0p], Op-based counter 2.2 [0c 0q 0f 0s 0p], Enable-wins flag 2.2 [0c 0q 0f 0s 0p], U-Set 2.2 [0c 0q 0f 0s 0p], PN-Counter 2.2 [0c 0q 0f 0s 2p], 2P-Set 2.1 [0c 0q 0f 0s 0p], Flag 2.0 [0c 0q 1f 0s 0p]

## Memory leak (1)

IVar 1.0 [0c 140q 4f 0s 0p]

## Race condition (0)



## Heisenbug (55)

C-Set 2.0 [0c 2q 0f 0s 0p], MV-Register 2.0 [0c 0q 0f 0s 2p], OR-Map 2.0 [0c 0q 0f 0s 0p], CvRDT 1.9 [0c 0q 0f 0s 3p], Optimized OR-Set 1.9 [0c 0q 0f 0s 0p], G-Map 1.8 [0c 0q 0f 0s 0p], CmRDT 1.8 [0c 0q 0f 0s 3p], Bounded counter 1.8 [0c 0q 0f 0s 0p], RGA 1.7 [0c 0q 0f 0s 0p], Max-register 1.7 [0c 0q 0f 0s 0p], PN-Set 1.6 [0c 0q 0f 0s 0p], Causal counter 1.6 [0c 0q 0f 0s 0p], Causal Tree 1.5 [0c 0q 0f 0s 0p], Resettable counter 1.5 [0c 0q 0f 0s 0p], Riak flag 1.5 [0c 0q 0f 0s 0p], Riak EMCNTR 1.4 [0c 0q 0f 0s 0p], G-Flag 1.4 [0c 0q 0f 0s 0p], Riak DT map 1.4 [0c 0q 0f 0s 0p], Remove-wins map 1.4 [0c 0q 0f 0s 0p], LSEQ 1.3 [0c 0q 0f 0s 0p], Treedoc 1.3 [0c 0q 0f 0s 0p], Disable-wins flag 1.2 [0c 0q 0f 0s 0p], Add-Remove Partial Order 1.2 [0c 0q 0f 0s 0p], Logoot 1.1 [0c 0q 0f 0s 0p], Causal CRDT 1.1 [0c 0q 0f 0s 0p], WOOT 1.1 [0c 0q 0f 0s 0p], Lexicographic counter 1.1 [0c 0q 0f 0s 0p], Pure op-based CRDT 1.0 [0c 0q 0f 0s 0p], Handoff counter 1.0 [0c 0q 0f 0s 0p], Causal length set 1.0 [0c 0q 0f 0s 0p], WOOTO 1.0 [0c 0q 0f 0s 0p], OE-Flag 0.9 [0c 0q 0f 0s 0p], ORSWOT 0.9 [0c 0q 0f 0s 1p], Merkle-CRDT 0.9 [0c 0q 0f 0s 1p], RGATreeSplit 0.9 [0c 0q 0f 0s 0p], Add-only monotonic DAG 0.9 [0c 0q 0f 0s 0p], AWLWWMap 0.9 [0c 0q 0f 0s 0p], Logoot-Undo 0.8 [0c 0q 0f 0s 0p], Computational CRDT 0.8 [0c 0q 0f 0s 0p], OD-Flag 0.7 [0c 0q 0f 0s 0p], LogootSplit 0.7 [0c 0q 0f 0s 0p], JSON CRDT 0.7 [0c 0q 0f 0s 0p], WOOTH 0.6 [0c 0q 0f 0s 0p], Replicated Fixed-Size Array 0.5 [0c 0q 0f 0s 0p], RGASplit 0.5 [0c 0q 0f 0s 1p], Recursive resets map 0.5 [0c 0q 0f 0s 0p], 2P2P-Graph 0.5 [0c 0q 0f 0s 0p], YATA 0.5 [0c 0q 0f 0s 0p], Fugue 0.5 [0c 0q 0f 0s 0p], Peritext 0.4 [0c 0q 0f 0s 5p], Chronofold 0.3 [0c 0q 0f 0s 1p], Replayable Event Graph 0.3 [0c 0q 0f 0s 0p], Sync9 0.3 [0c 0q 0f 0s 0p], Eg-walker 0.3 [0c 0q 0f 0s 9p], FugueMax 0.2 [0c 0q 0f 0s 2p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

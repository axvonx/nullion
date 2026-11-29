# Scoring: interconnect-topology (Name an interconnect topology)

24 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (12%) | 5 | 0 |
| npe | 11 (46%) | 5 | 0 |
| leak | 0 (0%) | 5 | 0 |
| race | 1 (4%) | 6 | 0 |
| heisenbug | 9 (38%) | 3 | 0 |

Same tier as today: 10/24 (42%).

## Off-by-one (3)

star 4.8 [1492c 0q 0f 0s], ring 4.6 [790c 0q 3f 0s], bus 4.6 [708c 0q 0f 0s]

## Null pointer exception (11)

mesh 4.1 [5319c 164q 2f 0s], tree 3.8 [354c 0q 0f 0s], grid 3.2 [0c 0q 2f 0s], point-to-point 3.1 [1004c 18q 0f 0s], fat tree 2.7 [606c 0q 0f 0s], switched fabric 2.7 [579c 0q 0f 0s], crossbar 2.7 [1239c 0q 1f 0s], Switched mesh 2.6 [0c 0q 0f 0s], hypercube 2.5 [591c 0q 4f 0s], point-to-multipoint 2.2 [551c 0q 0f 0s], butterfly 2.1 [248c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

arbitrated loop 1.7 [2116c 0q 0f 0s]

## Heisenbug (9)

k-ary n-cube 1.3 [0c 0q 0f 0s], shuffle-exchange network 1.2 [0c 0q 0f 0s], concentrated mesh 1.1 [0c 0q 0f 0s], Cambridge Ring 1.0 [0c 0q 0f 0s], Dragonfly+ 1.0 [0c 0q 0f 0s], qtree 1.0* [0c 0q 0f 0s], flattened butterfly 0.8 [0c 0q 0f 0s], cube-connected cycles 0.8 [53c 0q 0f 0s], Fibonacci cube 0.6 [253c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

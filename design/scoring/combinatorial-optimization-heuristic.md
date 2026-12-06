# Scoring: combinatorial-optimization-heuristic (Name a combinatorial optimization heuristic)

82 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 15 (18%) | 15 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 65 (79%) | 65 | 0 |

Same tier as today: 82/82 (100%).

## Off-by-one (1)

greedy algorithm 5.6 [5092c 0q 0f 0s]

## Null pointer exception (15)

hill climbing 4.3 [0c 73q 0f 0s], simulated annealing 3.9 [6713c 192q 1f 34s], genetic algorithm 3.9 [5556c 2095q 0f 0s], nearest neighbour algorithm 3.5 [830c 0q 0f 0s], local search 3.3 [793c 0q 27f 0s], random search 2.8 [349c 0q 0f 0s], random-restart hill climbing 2.6 [0c 0q 0f 0s], beam search 2.6 [2978c 41q 0f 0s], stochastic hill climbing 2.6 [0c 0q 0f 0s], steepest descent 2.5 [0c 0q 0f 0s], ant colony optimization 2.4 [0c 61q 0f 0s], tabu search 2.4 [872c 35q 0f 0s], particle swarm optimization 2.3 [2951c 171q 0f 0s], 2-opt 2.2 [841c 0q 0f 0s], ant system 2.1 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

quantum annealing 1.3 [1730c 0q 0f 0s]

## Heisenbug (65)

cheapest insertion 1.9 [0c 0q 0f 0s], farthest insertion 1.8 [0c 0q 0f 0s], 3-opt 1.8 [150c 0q 0f 0s], large neighbourhood search 1.8 [0c 0q 0f 0s], Clarke-Wright savings algorithm 1.8 [0c 0q 0f 0s], Kernighan–Lin algorithm 1.6 [548c 0q 0f 0s], WalkSAT 1.6 [389c 0q 0f 0s], iterated local search 1.6 [192c 0q 0f 0s], cross-entropy method 1.5 [619c 0q 0f 0s], Lin-Kernighan heuristic 1.4 [677c 0q 0f 0s], artificial bee colony 1.4 [424c 0q 0f 0s], GSAT 1.3 [0c 0q 0f 0s], memetic algorithm 1.3 [554c 0q 0f 0s], iterated greedy 1.3 [0c 0q 0f 0s], variable neighborhood search 1.2 [224c 0q 0f 0s], noising method 1.2 [0c 0q 0f 0s], NSGA-II 1.2 [0c 0q 0f 0s], ruin and recreate 1.2 [0c 0q 0f 0s], greedy randomized adaptive search procedure 1.2 [235c 0q 1f 0s], adaptive large neighbourhood search 1.2 [0c 0q 0f 0s], scatter search 1.2 [0c 0q 0f 0s], variable depth search 1.2 [0c 0q 0f 0s], guided local search 1.1 [133c 0q 0f 0s], multi-fragment algorithm 1.1 [43c 0q 0f 0s], threshold accepting 1.1 [0c 0q 0f 0s], MAX-MIN Ant System 1.1 [0c 0q 0f 0s], rider optimization algorithm 1.1 [12c 0q 0f 0s], rollout algorithm 1.1 [0c 0q 0f 0s], estimation of distribution algorithm 1.0 [177c 0q 0f 0s], Fiduccia-Mattheyses 1.0 [0c 0q 0f 0s], Bees algorithm 1.0 [407c 0q 0f 0s], LKH 0.9 [0c 0q 0f 0s], modified due-date scheduling heuristic 0.9 [0c 0q 0f 0s], late acceptance hill climbing 0.9 [13c 0q 0f 0s], multi-swarm optimization 0.9 [34c 0q 0f 0s], Or-opt 0.8 [0c 0q 0f 0s], path relinking 0.8 [0c 0q 0f 0s], reactive tabu search 0.8 [0c 0q 0f 0s], largest differencing method 0.8 [172c 0q 0f 0s], ejection chain 0.8 [0c 0q 0f 0s], chemical reaction optimization 0.8 [0c 0q 0f 0s], extremal optimization 0.7 [21c 0q 0f 0s], population-based incremental learning 0.7 [0c 0q 0f 0s], hyper-heuristic 0.7 [154c 0q 0f 0s], record-to-record travel 0.7 [0c 0q 0f 0s], brain storm optimization algorithm 0.7 [0c 0q 0f 0s], SPEA2 0.7 [0c 0q 0f 0s], pilot method 0.7 [0c 0q 0f 0s], minimum population search 0.6 [0c 0q 0f 0s], NSGA-III 0.6 [0c 0q 0f 0s], great deluge algorithm 0.6 [0c 0q 0f 0s], breakout method 0.6 [0c 0q 0f 0s], shuffled frog leaping algorithm 0.6 [313c 0q 0f 0s], imperialist competitive algorithm 0.6 [29c 0q 0f 0s], MOEA/D 0.6 [0c 0q 0f 0s], squeaky wheel optimization 0.6 [0c 0q 0f 0s], SMPSO 0.5 [0c 0q 0f 0s], PAES 0.5 [0c 0q 0f 0s], consensus based optimization 0.5 [98c 0q 0f 0s], IBEA 0.5 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

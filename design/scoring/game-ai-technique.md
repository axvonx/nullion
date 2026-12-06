# Scoring: game-ai-technique (Name a game AI technique)

93 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (4%) | 4 | 0 |
| npe | 27 (29%) | 27 | 0 |
| leak | 5 (5%) | 5 | 0 |
| race | 6 (6%) | 6 | 0 |
| heisenbug | 51 (55%) | 51 | 0 |

Same tier as today: 93/93 (100%).

## Off-by-one (4)

decision tree 5.0* [6206c 2520q 0f 0s], finite state machine 4.9 [14856c 1735q 0f 0s], A* 4.7 [16997c 1194q 0f 0s], neural network 4.5 [4255c 20123q 0f 0s]

## Null pointer exception (27)

minimax 4.3 [0c 929q 0f 0s], Dijkstra's algorithm 4.1 [27292c 1921q 0f 0s], reinforcement learning 4.0 [16442c 2689q 0f 0s], behaviour tree 3.6 [2041c 41q 0f 0s], genetic algorithm 3.4 [5556c 2095q 0f 0s], alpha-beta pruning 3.2 [4607c 307q 0f 0s], self-play 3.2 [346c 0q 0f 0s], dynamic difficulty adjustment 3.1 [1255c 0q 0f 0s], navmesh 3.1 [696c 234q 0f 0s], scripted sequences 3.0* [0c 0q 0f 0s], flocking 3.0 [0c 55q 0f 0s], Monte Carlo tree search 2.9 [0c 82q 0f 0s], AlphaZero 2.8 [4948c 0q 0f 0s], Q-learning 2.8 [5428c 460q 0f 0s], sense-think-act loop 2.8 [0c 0q 0f 0s], fuzzy logic 2.7 [7242c 420q 0f 0s], wander behaviour 2.7 [0c 0q 0f 0s], deep Q-network 2.6 [0c 0q 0f 0s], steering behaviours 2.6 [0c 0q 0f 0s], hierarchical state machine 2.5 [0c 0q 0f 0s], utility AI 2.5 [585c 0q 0f 0s], Floyd-Warshall algorithm 2.3 [3806c 206q 0f 0s], IDA* 2.3 [717c 0q 0f 0s], AlphaZero-style training 2.3 [0c 0q 0f 0s], influence maps 2.2 [0c 0q 0f 0s], AI Director 2.1 [0c 0q 0f 0s], hierarchical pathfinding A* 2.1 [0c 0q 0f 0s]

## Memory leak (5)

negamax 1.9 [943c 67q 0f 0s], Recast/Detour 1.8 [0c 0q 20f 8273s], Rete 1.0 [933c 42q 0f 0s], pushdown automaton 1.0 [0c 187q 0f 0s], bitboard 0.9 [1005c 91q 0f 0s]

## Race condition (6)

temporal difference learning 1.8 [1791c 0q 0f 0s], endgame tablebase 1.6 [3141c 0q 0f 0s], Proximal Policy Optimization 1.6 [4985c 0q 0f 0s], Deep Deterministic Policy Gradient 1.0 [0c 11q 0f 0s], PettingZoo 0.7 [0c 20q 0f 0s], CMA-ES 0.3 [2416c 0q 1f 0s]

## Heisenbug (51)

imitation learning 2.0 [694c 0q 0f 0s], expectiminimax 1.9 [0c 7q 0f 0s], potential fields 1.8 [0c 0q 0f 0s], any-angle path planning 1.8 [429c 0q 0f 0s], behavior selection algorithm 1.8 [87c 0q 0f 0s], neuroevolution 1.7 [626c 0q 0f 0s], Unity ML-Agents 1.7 [0c 0q 0f 0s], behaviour cloning 1.7 [0c 0q 0f 0s], upper confidence bounds for trees 1.6 [0c 0q 0f 0s], utility curves 1.6 [0c 0q 0f 0s], evolution strategies 1.6 [405c 0q 0f 0s], move ordering 1.6 [0c 0q 0f 0s], transposition table 1.6 [384c 0q 0f 0s], B* 1.5 [246c 0q 0f 0s], OpenAI Gym-style environments 1.5 [0c 0q 0f 0s], subsumption architecture 1.5 [508c 0q 0f 0s], wavefront expansion 1.5 [0c 0q 0f 0s], flow fields 1.5 [0c 0q 0f 0s], Environment Query System 1.5 [0c 0q 0f 0s], rapidly exploring random tree 1.4 [0c 0q 0f 0s], MuZero 1.4 [1163c 0q 0f 0s], Behavior Designer 1.4 [0c 0q 0f 0s], jump point search 1.4 [581c 0q 0f 0s], hierarchical reinforcement learning 1.3 [0c 0q 0f 0s], HTN planning 1.3 [752c 0q 0f 0s], Nash equilibrium solver 1.2 [0c 0q 0f 0s], blackboard architecture 1.1 [927c 0q 0f 0s], Zobrist hashing 1.1 [887c 0q 0f 0s], SARSA 1.1 [722c 0q 0f 0s], SMA* 1.1 [110c 0q 0f 0s], principal variation search 1.0 [296c 0q 0f 0s], Radiant AI 1.0 [659c 0q 0f 0s], Theta* 1.0 [355c 0q 0f 0s], Bayesian opponent modelling 1.0 [0c 0q 0f 0s], killer heuristic 1.0 [234c 0q 0f 0s], counterfactual regret minimisation 1.0 [0c 0q 0f 0s], probabilistic roadmap 0.9 [332c 0q 0f 0s], aspiration window 0.9 [19c 0q 0f 0s], Soft Actor-Critic 0.9 [0c 0q 0f 0s], quiescence search 0.9 [303c 0q 0f 0s], drama manager 0.9 [0c 0q 0f 0s], contraction hierarchies 0.9 [691c 0q 0f 0s], CFR+ 0.8 [0c 0q 0f 0s], 0x88 board representation 0.8 [0c 0q 0f 0s], null-move heuristic 0.7 [0c 0q 0f 0s], Monte Carlo counterfactual regret minimisation 0.6 [0c 0q 0f 0s], Lazy Theta* 0.6 [0c 0q 0f 0s], late move reductions 0.5 [37c 0q 0f 0s], GADDAG 0.5 [107c 0q 0f 0s], NNUE 0.4 [0c 0q 0f 0s], Benson's algorithm 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

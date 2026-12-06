# Scoring: game-ai-technique (Name a game AI technique)

93 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (4%) | 4 | 0 |
| npe | 27 (29%) | 27 | 0 |
| leak | 5 (5%) | 5 | 0 |
| race | 11 (12%) | 6 | 0 |
| heisenbug | 46 (49%) | 51 | 0 |

Same tier as today: 88/93 (95%).

## Off-by-one (4)

decision tree 5.0* [6206c 2520q 0f 0s 0p], finite state machine 4.9 [14856c 1735q 0f 0s 0p], A* 4.7 [16997c 1194q 0f 0s 0p], neural network 4.5 [4255c 20123q 0f 0s 0p]

## Null pointer exception (27)

minimax 4.3 [0c 929q 0f 0s 750p], Dijkstra's algorithm 4.1 [27292c 1921q 0f 0s 50p], reinforcement learning 4.0 [16442c 2689q 0f 0s 0p], behaviour tree 3.6 [2041c 41q 0f 0s 23p], genetic algorithm 3.4 [5556c 2095q 0f 0s 0p], alpha-beta pruning 3.2 [4607c 307q 0f 0s 0p], self-play 3.2 [346c 0q 0f 0s 0p], dynamic difficulty adjustment 3.1 [1255c 0q 0f 0s 0p], navmesh 3.1 [696c 234q 0f 0s 6p], scripted sequences 3.0* [0c 0q 0f 0s 0p], flocking 3.0 [0c 55q 0f 0s 57p], Monte Carlo tree search 2.9 [0c 82q 0f 0s 107p], AlphaZero 2.8 [4948c 0q 0f 0s 230p], Q-learning 2.8 [5428c 460q 0f 0s 0p], sense-think-act loop 2.8 [0c 0q 0f 0s 0p], fuzzy logic 2.7 [7242c 420q 0f 0s 0p], wander behaviour 2.7 [0c 0q 0f 0s 0p], deep Q-network 2.6 [0c 0q 0f 0s 0p], steering behaviours 2.6 [0c 0q 0f 0s 2p], hierarchical state machine 2.5 [0c 0q 0f 0s 0p], utility AI 2.5 [585c 0q 0f 0s 0p], Floyd-Warshall algorithm 2.3 [3806c 206q 0f 0s 5p], IDA* 2.3 [717c 0q 0f 0s 0p], AlphaZero-style training 2.3 [0c 0q 0f 0s 230p], influence maps 2.2 [0c 0q 0f 0s 1p], AI Director 2.1 [0c 0q 0f 0s 0p], hierarchical pathfinding A* 2.1 [0c 0q 0f 0s 0p]

## Memory leak (5)

negamax 1.9 [943c 67q 0f 0s 5p], Recast/Detour 1.8 [0c 0q 20f 8273s 1p], Rete 1.0 [933c 42q 0f 0s 7p], pushdown automaton 1.0 [0c 187q 0f 0s 0p], bitboard 0.9 [1005c 91q 0f 0s 8p]

## Race condition (11)

imitation learning 2.0 [694c 0q 0f 0s 47p], temporal difference learning 1.8 [1791c 0q 0f 0s 0p], neuroevolution 1.7 [626c 0q 0f 0s 20p], evolution strategies 1.6 [405c 0q 0f 0s 18p], endgame tablebase 1.6 [3141c 0q 0f 0s 19p], Proximal Policy Optimization 1.6 [4985c 0q 0f 0s 0p], MuZero 1.4 [1163c 0q 0f 0s 31p], Deep Deterministic Policy Gradient 1.0 [0c 11q 0f 0s 2p], PettingZoo 0.7 [0c 20q 0f 0s 3p], NNUE 0.4 [0c 0q 0f 0s 42p], CMA-ES 0.3 [2416c 0q 1f 0s 12p]

## Heisenbug (46)

expectiminimax 1.9 [0c 7q 0f 0s 0p], potential fields 1.8 [0c 0q 0f 0s 0p], any-angle path planning 1.8 [429c 0q 0f 0s 0p], behavior selection algorithm 1.8 [87c 0q 0f 0s 0p], Unity ML-Agents 1.7 [0c 0q 0f 0s 15p], behaviour cloning 1.7 [0c 0q 0f 0s 11p], upper confidence bounds for trees 1.6 [0c 0q 0f 0s 0p], utility curves 1.6 [0c 0q 0f 0s 0p], move ordering 1.6 [0c 0q 0f 0s 2p], transposition table 1.6 [384c 0q 0f 0s 0p], B* 1.5 [246c 0q 0f 0s 0p], OpenAI Gym-style environments 1.5 [0c 0q 0f 0s 0p], subsumption architecture 1.5 [508c 0q 0f 0s 0p], wavefront expansion 1.5 [0c 0q 0f 0s 0p], flow fields 1.5 [0c 0q 0f 0s 0p], Environment Query System 1.5 [0c 0q 0f 0s 0p], rapidly exploring random tree 1.4 [0c 0q 0f 0s 0p], Behavior Designer 1.4 [0c 0q 0f 0s 0p], jump point search 1.4 [581c 0q 0f 0s 0p], hierarchical reinforcement learning 1.3 [0c 0q 0f 0s 0p], HTN planning 1.3 [752c 0q 0f 0s 0p], Nash equilibrium solver 1.2 [0c 0q 0f 0s 0p], blackboard architecture 1.1 [927c 0q 0f 0s 0p], Zobrist hashing 1.1 [887c 0q 0f 0s 4p], SARSA 1.1 [722c 0q 0f 0s 0p], SMA* 1.1 [110c 0q 0f 0s 0p], principal variation search 1.0 [296c 0q 0f 0s 1p], Radiant AI 1.0 [659c 0q 0f 0s 0p], Theta* 1.0 [355c 0q 0f 0s 0p], Bayesian opponent modelling 1.0 [0c 0q 0f 0s 0p], killer heuristic 1.0 [234c 0q 0f 0s 0p], counterfactual regret minimisation 1.0 [0c 0q 0f 0s 2p], probabilistic roadmap 0.9 [332c 0q 0f 0s 0p], aspiration window 0.9 [19c 0q 0f 0s 0p], Soft Actor-Critic 0.9 [0c 0q 0f 0s 0p], quiescence search 0.9 [303c 0q 0f 0s 0p], drama manager 0.9 [0c 0q 0f 0s 0p], contraction hierarchies 0.9 [691c 0q 0f 0s 10p], CFR+ 0.8 [0c 0q 0f 0s 0p], 0x88 board representation 0.8 [0c 0q 0f 0s 0p], null-move heuristic 0.7 [0c 0q 0f 0s 0p], Monte Carlo counterfactual regret minimisation 0.6 [0c 0q 0f 0s 1p], Lazy Theta* 0.6 [0c 0q 0f 0s 0p], late move reductions 0.5 [37c 0q 0f 0s 0p], GADDAG 0.5 [107c 0q 0f 0s 2p], Benson's algorithm 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

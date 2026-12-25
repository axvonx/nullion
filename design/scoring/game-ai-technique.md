# Scoring: game-ai-technique (Name a game AI technique)

201 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (2%) | 4 | 0 |
| npe | 45 (22%) | 46 | 0 |
| leak | 7 (3%) | 7 | 0 |
| race | 13 (6%) | 13 | 0 |
| heisenbug | 132 (66%) | 131 | 0 |

Same tier as today: 200/201 (100%).

## Off-by-one (4)

decision tree 5.0* [6206c 2520q 0f 0s 0p], finite state machine 4.9 [14856c 1735q 0f 0s 0p], A* 4.7 [16997c 1194q 0f 0s 0p], neural network 4.5 [4255c 20123q 0f 0s 0p]

## Null pointer exception (45)

minimax 4.3 [0c 929q 0f 0s 750p], Dijkstra's algorithm 4.1 [27292c 1921q 0f 0s 50p], Obstacle avoidance 4.0* [0c 0q 0f 0s 0p], reinforcement learning 4.0 [16442c 2689q 0f 0s 0p], behaviour tree 3.6 [2041c 41q 0f 0s 23p], Rule-based system 3.6 [0c 0q 0f 0s 0p], genetic algorithm 3.4 [5556c 2095q 0f 0s 0p], alpha-beta pruning 3.2 [4607c 307q 0f 0s 0p], deep reinforcement learning 3.2 [1149c 0q 0f 0s 0p], self-play 3.2 [346c 0q 0f 0s 0p], dynamic difficulty adjustment 3.1 [1255c 0q 0f 0s 0p], navmesh 3.1 [696c 234q 0f 0s 6p], Evaluation function 3.0 [753c 19q 0f 0s 0p], scripted sequences 3.0* [0c 0q 0f 0s 0p], Seek 3.0* [0c 0q 2f 0s 0p], Path following 3.0* [0c 0q 0f 0s 0p], flocking 3.0 [0c 55q 0f 0s 57p], Monte Carlo tree search 2.9 [0c 82q 0f 0s 107p], AlphaZero 2.8 [4948c 0q 0f 0s 230p], Q-learning 2.8 [5428c 460q 0f 0s 0p], sense-think-act loop 2.8 [0c 0q 0f 0s 0p], Waypoint graph 2.8 [0c 0q 0f 0s 0p], fuzzy logic 2.7 [7242c 420q 0f 0s 0p], Hierarchical finite-state machine 2.7 [0c 0q 0f 0s 1p], wander behaviour 2.7 [0c 0q 0f 0s 0p], deep Q-network 2.6 [0c 0q 0f 0s 0p], steering behaviours 2.6 [0c 0q 0f 0s 2p], Iterative deepening 2.6 [0c 82q 0f 0s 0p], hierarchical state machine 2.5 [0c 0q 0f 0s 0p], utility AI 2.5 [585c 0q 0f 0s 0p], Rubber banding 2.4 [0c 0q 0f 0s 0p], Local avoidance 2.4 [0c 0q 0f 0s 0p], Floyd-Warshall algorithm 2.3 [3806c 206q 0f 0s 5p], IDA* 2.3 [717c 0q 0f 0s 0p], AlphaZero-style training 2.3 [0c 0q 0f 0s 230p], Tactical waypoints 2.3 [0c 0q 0f 0s 0p], influence maps 2.2 [0c 0q 0f 0s 1p], Hierarchical pathfinding 2.2 [0c 0q 0f 0s 0p], D* Lite 2.2 [0c 0q 0f 0s 0p], AI Director 2.1 [0c 0q 0f 0s 0p], hierarchical pathfinding A* 2.1 [0c 0q 0f 0s 0p], Leader following 2.1 [0c 0q 0f 0s 0p], occupancy map 2.1 [0c 8q 0f 0s 0p], Expectimax 2.1 [0c 0q 0f 0s 0p], Opponent modeling 2.1 [0c 0q 0f 0s 0p]

## Memory leak (7)

negamax 1.9 [943c 67q 0f 0s 5p], Recast/Detour 1.8 [0c 0q 20f 8273s 1p], OpenAI Gym 1.3 [0c 1070q 0f 0s 20p], Rete 1.0 [933c 42q 0f 0s 7p], pushdown automaton 1.0 [0c 187q 0f 0s 0p], bitboard 0.9 [1005c 91q 0f 0s 8p], Safe interval path planning 0.6 [0c 33q 16f 0s 0p]

## Race condition (13)

imitation learning 2.0 [694c 0q 0f 0s 47p], temporal difference learning 1.8 [1791c 0q 0f 0s 0p], neuroevolution 1.7 [626c 0q 0f 0s 20p], evolution strategies 1.6 [405c 0q 0f 0s 18p], endgame tablebase 1.6 [3141c 0q 0f 0s 19p], Proximal Policy Optimization 1.6 [4985c 0q 0f 0s 0p], Actor-critic algorithm 1.5 [1233c 0q 0f 0s 18p], MuZero 1.4 [1163c 0q 0f 0s 31p], Deep Deterministic Policy Gradient 1.0 [0c 11q 0f 0s 2p], PettingZoo 0.7 [0c 20q 0f 0s 3p], Go-Explore 0.7 [0c 0q 0f 0s 28p], NNUE 0.4 [0c 0q 0f 0s 42p], CMA-ES 0.3 [2416c 0q 1f 0s 12p]

## Heisenbug (132)

Arrive 2.0 [0c 0q 0f 0s 0p], Evade 1.9 [0c 0q 0f 0s 0p], expectiminimax 1.9 [0c 7q 0f 0s 0p], potential fields 1.8 [0c 0q 0f 0s 0p], any-angle path planning 1.8 [429c 0q 0f 0s 0p], Smart objects 1.8 [0c 0q 0f 0s 0p], behavior selection algorithm 1.8 [87c 0q 0f 0s 0p], Endgame solving 1.8 [0c 0q 0f 0s 0p], Belief-Desire-Intention 1.7 [0c 0q 0f 0s 0p], Unity ML-Agents 1.7 [0c 0q 0f 0s 15p], Visibility graph 1.7 [0c 0q 0f 0s 0p], behaviour cloning 1.7 [0c 0q 0f 0s 11p], Determinization 1.7 [0c 0q 0f 0s 0p], upper confidence bounds for trees 1.6 [0c 0q 0f 0s 0p], utility curves 1.6 [0c 0q 0f 0s 0p], NEAT 1.6 [0c 0q 4f 0s 2p], StateTree 1.6 [0c 0q 0f 0s 0p], goal-oriented action planning 1.6 [0c 0q 0f 0s 0p], move ordering 1.6 [0c 0q 0f 0s 2p], Generative agents 1.6 [0c 0q 0f 0s 0p], transposition table 1.6 [384c 0q 0f 0s 0p], B* 1.5 [246c 0q 0f 0s 0p], OpenAI Gym-style environments 1.5 [0c 0q 0f 0s 0p], subsumption architecture 1.5 [508c 0q 0f 0s 0p], Fuzzy state machine 1.5 [0c 0q 0f 0s 0p], wavefront expansion 1.5 [0c 0q 0f 0s 0p], Production systems 1.5 [0c 0q 0f 0s 0p], flow fields 1.5 [0c 0q 0f 0s 0p], Environment Query System 1.5 [0c 0q 0f 0s 0p], Velocity obstacles 1.5 [0c 0q 0f 0s 0p], rapidly exploring random tree 1.4 [0c 0q 0f 0s 0p], Behavior Designer 1.4 [0c 0q 0f 0s 0p], jump point search 1.4 [581c 0q 0f 0s 0p], AI level of detail 1.4 [0c 0q 0f 0s 0p], Narrative planning 1.3 [0c 0q 0f 0s 0p], hierarchical reinforcement learning 1.3 [0c 0q 0f 0s 0p], HTN planning 1.3 [752c 0q 0f 0s 0p], Player-experience modeling 1.3 [0c 0q 0f 0s 0p], Detour Crowd 1.2 [0c 0q 0f 0s 0p], Nash equilibrium solver 1.2 [0c 0q 0f 0s 0p], Modular Tactical Influence Maps 1.2 [0c 0q 0f 0s 0p], General game playing 1.2 [392c 0q 0f 0s 1p], blackboard architecture 1.1 [927c 0q 1f 0s 0p], Tactical Point System 1.1 [0c 0q 0f 0s 0p], Flow Field Tiles 1.1 [0c 0q 0f 0s 0p], ORCA (RVO) 1.1 [0c 0q 0f 0s 0p], Reciprocal velocity obstacles 1.1 [0c 0q 0f 0s 0p], AlphaStar league training 1.1 [0c 0q 0f 0s 0p], Zobrist hashing 1.1 [887c 0q 0f 0s 4p], SARSA 1.1 [722c 0q 0f 0s 0p], SMA* 1.1 [110c 0q 0f 0s 0p], Interest Search 1.1 [0c 0q 0f 0s 0p], principal variation search 1.0 [296c 0q 0f 0s 1p], STRIPS planning 1.0 [0c 0q 0f 0s 0p], Anticipatory Collision Avoidance 1.0 [0c 0q 0f 0s 0p], ReBeL 1.0 [0c 0q 1f 0s 0p], Radiant AI 1.0 [659c 0q 0f 0s 0p], Theta* 1.0 [355c 0q 0f 0s 0p], Futility pruning 1.0 [0c 0q 0f 0s 0p], Bayesian opponent modelling 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

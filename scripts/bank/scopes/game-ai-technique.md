# Scope: Name a game AI technique
id: game-ai-technique · by: claude (draft: the owner may veto any line)
subtitle: A named agent-behaviour technique; not generic pathfinding, state machines or families

A named technique, algorithm, architecture or framework for making a non-player agent in a video or board game decide, plan, learn or act, as game developers, researchers and their papers name it. Covers classical search and planning, behaviour and decision structures, learning-based agents, and the pipeline and tooling used to build them. Only the technique's own name counts, not a particular game's AI or a single function inside one.

## Sub-kinds
- search and planning: minimax, alpha-beta pruning, Monte Carlo tree search, A* pathfinding, Dijkstra's algorithm, GOAP (goal-oriented action planning), HTN (hierarchical task network) planning
- decision structures: behaviour trees, finite state machine (FSM), hierarchical state machine, utility AI, decision trees, Rete-style rule systems
- steering and movement: flocking (boids), steering behaviours, potential fields, navigation mesh (navmesh), flow fields
- learning-based: reinforcement learning, Q-learning, neuroevolution, imitation learning, behaviour cloning, self-play, AlphaZero-style training
- perception and memory: influence maps, occupancy maps, blackboard architecture, sense-think-act loop
- procedural and scripted: director AI (AI Director), utility curves, dynamic difficulty adjustment, scripted sequences
- game-theory and opponent modelling: Nash equilibrium solvers, counterfactual regret minimisation (CFR), opponent modelling with Bayesian updates
- tooling and architecture: Unreal's Environment Query System (EQS), Unity ML-Agents, Behavior Designer, Recast/Detour, OpenAI Gym-style environments

## In
- Named algorithms, data structures and architectures from the research or game-dev literature (MCTS, GOAP, behaviour trees, flocking, CFR).
- Named engine or middleware features when they are the technique's name (EQS, Recast/Detour navmesh generation).
- Variants and hybrids a paper or engine docs name as their own technique (Hierarchical Task Network, Rete, neuroevolution).
- Pathfinding, as the family players name first; "state machine" is another name for finite state machine. (owner, 2026-12-27)

## Out
- A specific game's AI or boss, such as "Pac-Man ghost AI" or "Halo's Flood behaviour".
- Individual functions, parameters or API calls: `pathfind()`, `NavMeshAgent`, `ai.setState`.
- Generic words that are not a technique: "AI", "bot", "NPC", "enemy".
- Game engines and tools as products (Unity, Godot, Unreal): only their named features count.
- Chess engines and Go programs as products (Stockfish, AlphaGo): the technique counts, not the program.
- General machine-learning and search algorithms that the game-AI literature does not name as its own (Kalman filter, policy gradient, breadth-first search, hidden Markov model): a general method counts only when it is listed under Sub-kinds or a game-AI source names it as a game technique (owner, 2026-12-03).

## Examples
- off-by-one: A*, minimax, flocking, Q-learning, finite state machine
- npe: behaviour tree, GOAP, navmesh, alpha-beta pruning, Monte Carlo tree search
- leak: influence map, blackboard architecture, utility AI, Dijkstra's algorithm, neuroevolution
- race: director AI, counterfactual regret minimisation, hierarchical task network, Rete, potential fields
- heisenbug: flow field, Nash equilibrium solver, dynamic difficulty adjustment, opponent modelling, sense-think-act loop

## Rulings
- 2026-12-09 · Heuristic search is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- Heuristic search: family → redirect (not built yet; no guess spent)

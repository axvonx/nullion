# Scope: Name a combinatorial optimization heuristic
id: combinatorial-optimization-heuristic · by: claude (draft: the owner may veto any line)

A named method that finds good, but not provably optimal, solutions to a combinatorial problem (choosing, ordering or assigning discrete things under constraints), as taught and used in operations research, computer science and engineering. Covers the general procedures and their named variants, from simple construction rules to metaheuristic frameworks. Not the problems themselves, not exact solvers, and not the software that implements a method.

## Sub-kinds
- construction heuristics: greedy algorithm, nearest neighbour for the travelling salesman problem, cheapest insertion, Clarke-Wright savings algorithm
- local search: hill climbing, steepest descent, 2-opt and Or-opt moves for routing
- Lin-Kernighan family: Lin-Kernighan heuristic, Lin-Kernighan-Helsgaun (LKH)'s move scheme, Kernighan-Lin for graph partitioning
- simulated annealing family: simulated annealing, threshold accepting, record-to-record travel, late acceptance hill climbing
- tabu search: tabu search, reactive tabu search, guided local search with penalty memory
- evolutionary: genetic algorithm, memetic algorithm, scatter search, cross-entropy method
- swarm and colony: ant colony optimization, particle swarm optimization, artificial bee colony, firefly algorithm
- multistart and perturbation: GRASP, iterated local search, variable neighbourhood search, ruin and recreate (large neighbourhood search)

## In
- Named methods any real codebase, textbook or paper calls a heuristic or metaheuristic, including variants with their own name (Lin-Kernighan-Helsgaun, reactive tabu search).
- Heuristics whose names come from the problem they solve, such as the nearest neighbour heuristic for routing.
- Named schemes that are themselves the method (ruin and recreate, late acceptance hill climbing), even when a paper calls them a variant.

## Out
- Exact methods: branch and bound, branch and cut, dynamic programming, simplex, the Hungarian algorithm, integer programming.
- Problems, not methods: travelling salesman problem, knapsack problem, bin packing, graph colouring, vehicle routing problem.
- Approximation algorithms with a proven ratio (Christofides, Goemans-Williamson). They are named algorithms with guarantees, not heuristics.
- Solver programs and libraries: Gurobi, CPLEX, OR-Tools, Concorde, and LKH as a program (the method it implements is In).
- Individual operators with no name of their own: swap, insertion, crossover, mutation, restart.
- Parameters and schedules: cooling schedule, tabu tenure, population size, temperature.

## Examples
- off-by-one: greedy algorithm, hill climbing, simulated annealing, 2-opt, nearest neighbour
- npe: tabu search, genetic algorithm, ant colony optimization, Lin-Kernighan heuristic, GRASP
- leak: variable neighbourhood search, iterated local search, Clarke-Wright savings algorithm, cheapest insertion, particle swarm optimization
- race: ruin and recreate, late acceptance hill climbing, record-to-record travel, Or-opt, beam search
- heisenbug: guided local search, memetic algorithm, cross-entropy method, artificial bee colony, Kernighan-Lin

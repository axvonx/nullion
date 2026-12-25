# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: optimization, heuristic.

## combinatorial-optimization-heuristic

38 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| simulated annealing | 0 | 888 | 697 | 0.80 | npe | counts | off-by-one | — |
| local search | 0 | 883 | 1116 | 0.80 | npe | counts | off-by-one | — |
| NSGA-II ⚠ counts said npe | 0 | 322 | 329 | 0.69 | race | judge (override) | race | — |
| greedy algorithm | 0 | 136 | 1229 | 0.69 | npe | counts | off-by-one | — |
| random search | 0 | 174 | 465 | 0.68 | npe | counts | off-by-one | — |
| tabu search | 0 | 384 | 151 | 0.66 | npe | counts | npe | — |
| hyper-heuristic ⚠ counts said npe | 0 | 971 | 61 | 0.65 | race | judge (override) | race | — |
| hill climbing | 0 | 85 | 156 | 0.57 | npe | counts | off-by-one | — |
| MOEA/D ⚠ counts said leak | 0 | 127 | 78 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| variable neighborhood search | 0 | 125 | 56 | 0.53 | womm | pin | leak | — |
| NSGA-III ⚠ counts said leak | 0 | 66 | 59 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| cross-entropy method ⚠ counts said leak | 0 | 40 | 88 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| extremal optimization | 0 | 137 | 23 | 0.48 | leak | counts | race | — |
| consensus based optimization ⚠ counts said leak | 0 | 47 | 45 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| 2-opt ⚠ counts said leak | 0 | 32 | 51 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| nearest neighbour algorithm ⚠ counts said leak | 0 | 19 | 42 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Lin-Kernighan heuristic | 0 | 19 | 27 | 0.38 | womm | pin | npe | — |
| SPEA2 ⚠ counts said leak | 0 | 14 | 22 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| guided local search ⚠ counts said leak | 0 | 10 | 20 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| PAES ⚠ counts said leak | 0 | 9 | 22 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| brain storm optimization algorithm ⚠ counts said leak | 0 | 117 | 1 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| 3-opt | 0 | 7 | 13 | 0.28 | race | counts | leak | — |
| Kernighan–Lin algorithm | 0 | 8 | 9 | 0.27 | heisenbug | judge | heisenbug | — |
| greedy randomized adaptive search procedure ⚠ counts said race | 0 | 4 | 15 | 0.26 | npe | judge (override) | npe | — |
| multi-swarm optimization | 0 | 34 | 1 | 0.25 | race | counts | heisenbug | — |
| IBEA | 0 | 4 | 7 | 0.22 | heisenbug | judge | heisenbug | — |
| late acceptance hill climbing | 0 | 6 | 2 | 0.18 | womm | pin | race | — |
| rider optimization algorithm | 0 | 19 | 0 | 0.18 | bitflip | pin | heisenbug | — |
| SMPSO | 0 | 4 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| social cognitive optimization | 0 | 7 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| minimum population search | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| MOCell | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Luus-Jaakola | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| OMOPSO | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| largest differencing method | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| multi-fragment algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| modified due-date scheduling heuristic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PESA-II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 2-opt (counts said leak, now off-by-one), greedy randomized adaptive search procedure (counts said race, now npe), nearest neighbour algorithm (counts said leak, now off-by-one), guided local search (counts said leak, now heisenbug), cross-entropy method (counts said leak, now heisenbug), brain storm optimization algorithm (counts said leak, now heisenbug), hyper-heuristic (counts said npe, now race), consensus based optimization (counts said leak, now heisenbug), NSGA-II (counts said npe, now race), NSGA-III (counts said leak, now heisenbug), SPEA2 (counts said leak, now heisenbug), MOEA/D (counts said leak, now heisenbug), PAES (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## combinatorial-optimization-heuristic
_Name a combinatorial optimization heuristic_

Works on my machine:
- [ ] Lin–Kernighan heuristic
- [ ] tabu search
- [ ] variable neighborhood search
- [ ] extremal optimization
- [ ] late acceptance hill climbing
- [ ] brain storm optimization algorithm
- [ ] other: 

Bit Flip:
- [ ] Luus–Jaakola
- [ ] minimum population search
- [ ] rider optimization algorithm
- [ ] largest differencing method
- [ ] Luus-Jaakola
- [ ] social cognitive optimization
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 52 |
| harvest | done | 0 |
| filter | done | 81 |
| compare | done | 0 |
| escalate | done | 50 |
| merge | done | 18 |
| obvious | done | 24 |
| recall | failed | 78 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: consensus based optimization (Real named method (Pinnau et al.), but its sources are continuous global optimisation; no combinatorial use established, so it fails the scope's combinatorial requirement.).

## Pipeline report

Generated 2026-11-29 02:43 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/combinatorial-optimization-heuristic.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (rider optimization algorithm; Lin-Kernighan heuristic, variable neighborhood search, late acceptance hill climbing): the owner vets them
- scripts/bank/obvious-draft/combinatorial-optimization-heuristic.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 38, pass B kept 27 of 915 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/combinatorial-optimization-heuristic-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 30/82 answers have a verified link (37%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 82 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 3 | 3 |
| Race condition | 18 | 18 |
| Heisenbug | 41 | 41 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## combinatorial-optimization-heuristic
_Name a combinatorial optimization heuristic_

Works on my machine:
- [ ] Lin–Kernighan heuristic
- [ ] tabu search
- [ ] variable neighborhood search
- [ ] extremal optimization
- [ ] late acceptance hill climbing
- [ ] brain storm optimization algorithm
- [ ] other: 

Bit Flip:
- [ ] Luus–Jaakola
- [ ] minimum population search
- [ ] rider optimization algorithm
- [ ] largest differencing method
- [ ] Luus-Jaakola
- [ ] social cognitive optimization
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 52 |
| harvest | done | 0 |
| filter | done | 81 |
| compare | done | 0 |
| escalate | done | 50 |
| merge | done | 18 |
| obvious | done | 24 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 31 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:42 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): random-restart hill climbing.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:08 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (96): African Buffalo Optimization, Animal Migration Optimization, Ant Lion Optimizer, Artificial Algae Algorithm, Artificial Fish Swarm Algorithm, Bacterial Colony Optimization, Bat Algorithm, Biogeography-Based Optimization, Black Hole Algorithm, Bumblebees Mating Optimization, Central Force Optimization, Charged System Search, Chicken Swarm Optimization, Clonal Selection Algorithm, Colliding Bodies Optimization, Color Harmony Algorithm, Coral Reefs Optimization Algorithm, Coyote Optimization Algorithm, Crow Search Algorithm, Cuckoo Optimization Algorithm, Cuckoo Search, Cultural Algorithm, Dhole Optimization Algorithm, Differential Evolution, Divine Religions Algorithm, Dolphin Echolocation Algorithm, Eagle Strategy, Electromagnetic Field Optimization, Elephant Search Algorithm, Emperor Penguin Optimizer, Emperor Penguins Colony, Energy Valley Optimizer, Fire Hawk Optimizer, Fireworks Algorithm, Flower Pollination Algorithm, Flying Fox Optimization Algorithm, Fruit Fly Optimization Algorithm, Future Search Algorithm, Giza Pyramids Construction Algorithm, Glowworm Swarm Optimization, Great Wall Construction Algorithm, Grey Wolf Optimizer, Group Search Optimizer, Harmony Search, Harris Hawks Optimization, Heap-Based Optimizer, Hunting Search, Imperialistic Competitive Algorithm, Intelligent Water Drops, Invasive Weed Optimization, Jaguar Algorithm, Keshtel Algorithm, Krill Herd Algorithm, Lightning Search Algorithm, Lion Optimization Algorithm, Mayfly Optimization Algorithm, Migrating Birds Optimization, Monkey Algorithm, Moth-Flame Optimization, Owl Search Algorithm, Political Optimizer, Puma Optimizer, Radial Movement Optimization, Red Deer Algorithm, Seeker Optimization Algorithm, Sine Cosine Algorithm, Snow Ablation Optimizer, Soccer League Competition, Social Engineering Optimizer, Socio Evolution and Learning Optimization, Spider Monkey Optimization, Spider Wasp Optimizer, Spiral Optimization Algorithm, Squid Game Optimizer, Squirrel Search Algorithm, Stochastic Diffusion Search, Stochastic Fractal Search, Stochastic Paint Optimizer, Teaching-Learning-Based Optimization, Thermal Exchange Optimization, Tianji's Horse Racing Optimization, Virus Colony Search, Vortex Search Algorithm, Walrus Optimizer, Water Cycle Algorithm, Water Wave Optimization, Waterwheel Plant Algorithm, Whale Optimization Algorithm, Evolution strategies, River Formation Dynamics, Cricket Algorithm, Hannibal Barca Optimizer, Joint Operations Algorithm, Key Cutting Algorithm, Special Forces Algorithm, Stellar Oscillation Optimizer.
- Folded into an existing answer as an alias (2): Artificial Bee Colony Algorithm -> artificial bee colony, Iterative Local Search -> iterated local search.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:50 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Backtracking Search Algorithm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 8/10, second sample 1/1; flagged (stayed in the Inbox): Espresso heuristic (Espresso is a heuristic logic minimizer, a program for two-level logic minimization; it is a tool/domain-specific, not a general combinatorial optimization metaheuristic, and the entry is a program description.); Best-fit bin packing (Online bin packing algorithm with approximation guarantees, and bin packing is a problem; best-fit is a simple greedy rule but listed as online algorithm, not a named metaheuristic/local-search heuristic.))

- Accepted into their suggested tiers as (auto), no source names them (9): Adaptive simulated annealing, Cellular evolutionary algorithm, Fiduccia–Mattheyses algorithm, Greedy number partitioning, Mean field annealing, Min-conflicts algorithm, Recursive largest first algorithm, Shifting bottleneck heuristic, Very large-scale neighborhood search.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:24 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 3/6; flagged (stayed in the Inbox): Dujiangyan Irrigation System (Listed on Table of metaheuristics, but the Wikipedia article is about the ancient Chinese irrigation project. A metaheuristic named after it (Dujiangyan irrigation system optimization) is obscure, and the evidence shows only a namesake article and no standard named method. It is unclear that it is a real, established named heuristic, so reject.); Iterated conditional modes (Iterated conditional modes is a greedy local optimization for MAP estimation in Markov random fields (image processing/statistics), not a named combinatorial optimization heuristic in the OR sense. It is a neighbouring-domain method, so reject.); Espresso heuristic (Espresso is a heuristic logic minimizer for two-level Boolean functions (a real heuristic), but it is also a program for digital logic minimization, which is a neighbouring domain, not a general combinatorial optimization metaheuristic. The Out rule excludes the software that implements a method, and the evidence line describes it as a computer program.))

- Accepted into their suggested tiers as (auto), no source names them (3): Best-fit bin packing, Secretary bird optimization algorithm, Stochastic tunneling.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): Dujiangyan Irrigation System, BRKGA, Chained Lin-Kernighan, First Fit Decreasing, k-opt, Multi-start local search, Nearest insertion, Parallel tempering, Robust tabu search, Space-filling curve heuristic, Sweep algorithm, Variable neighbourhood descent.
- Folded into an existing answer as an alias (1): 2.5-opt -> 2-opt.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:58 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): Relaxation enforced neighborhood search (RENS is a MIP solver primal heuristic (Berthold) built into solvers like SCIP; it relies on LP relaxation, which is a solver-internal method rather than a combinatorial metaheuristic in scope.); Critical ratio rule (Critical ratio is a job-scheduling dispatching priority rule, not a search heuristic for a combinatorial optimization problem in the sense of the scope; borderline, but it is a simple dispatch rule.); Feasibility pump (Feasibility pump is a primal heuristic for finding feasible solutions to MIP problems; it is a solver-internal heuristic for mixed-integer programming, not a combinatorial optimization metaheuristic or local search per the scope. Borderline, but it targets MIP feasibility rather than a combinatorial problem.); Louvain method (Community detection modularity-greedy algorithm on networks, not a heuristic for a combinatorial optimization problem in the OR sense; out of scope, though it greedily optimizes modularity.))

- Accepted into their suggested tiers as (auto), no source names them (64): 2-opt*, Adaptive Novelty+, Apparent tardiness cost, Bayesian optimization algorithm, Best-fit decreasing, Bottom-left heuristic, Bottom-left-fill, Campbell-Dudek-Smith heuristic, Coefficient diving, Compact genetic algorithm, Critical ratio, DSatur, Distance induced neighborhood search, Extended compact genetic algorithm, Feasibility jump, Fisher-Jaikumar algorithm, Guided diving, Guillotine algorithm, Hierarchical Bayesian optimization algorithm, Leiden algorithm, Linkage tree genetic algorithm, Local branching, Maximal rectangles, Most work remaining, MIMIC, NEH heuristic, Next-fit decreasing height, Novelty, Novelty+, POPMUSIC, Palmer's heuristic, PartialCol, Petal algorithm, Proximity search, PAWS, Relaxation induced neighborhood search, Route-first cluster-second, Scaling and probabilistic smoothing, Shift-and-propagate, Shortest processing time (SPT), Skyline algorithm, Smallest-last ordering, TabuCol, Univariate marginal distribution algorithm (UMDA), Welsh–Powell algorithm, Worst-fit, Apparent tardiness cost rule, Bacterial foraging optimization, Convex hull insertion, Cross-exchange, Earliest due date (EDD), Gravitational search algorithm, Longest processing time (LPT), Multilevel graph partitioning, probSAT, Spectral bisection, Steady-state genetic algorithm, Step counting hill climbing, Survey propagation, CMA-ES, Hill climbing with learning, Probabilistic Incremental Program Evolution, Probability Collectives, Selfish Gene Algorithm.
- Folded into an existing answer as an alias (1): Compact Particle Swarm Optimization -> particle swarm optimization.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 1.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Fisher-Jaikumar heuristic -> Fisher-Jaikumar algorithm, Compact Bacterial Foraging Optimization -> Bacterial foraging optimization.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/combinatorial-optimization-heuristic.md: 6.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

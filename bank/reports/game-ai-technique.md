# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## game-ai-technique

5 candidates; 2 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| behavior selection algorithm | 0 | 3 | 0 | 0.40 | race | judge | race | — |
| any-angle path planning | 0 | 26 | 6 | 0.40 | leak | counts | race | — |
| move ordering | 0 | 13 | 4 | 0.40 | leak | counts | leak | — |
| 0x88 board representation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Recast/Detour ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: a*, alpha-beta pruning, aspiration window, b*, behaviour tree, benson's algorithm, bitboard, contraction hierarchies, dijkstra's algorithm, endgame tablebase, expectiminimax, finite state machine, flocking, floyd-warshall algorithm, gaddag, goal-oriented action planning, ida*, jump point search, killer heuristic, late move reductions, minimax, monte carlo tree search, navmesh, negamax, nnue, null-move heuristic, principal variation search, probabilistic roadmap, proof-number search, q-learning, quiescence search, rapidly exploring random tree, reinforcement learning, sma*, theta*, transposition table, utility ai, wavefront expansion, zobrist hashing

## game-ai-technique
_Name a game AI technique_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 1 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 4 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## game-ai-technique
_Name a game AI technique_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 1 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 15:51 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/game-ai-technique.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 5, pass B kept 5 of 239 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/game-ai-technique-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 49/87 answers have a verified link (56%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 87 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 18 | 18 |
| Race condition | 28 | 28 |
| Heisenbug | 20 | 20 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## game-ai-technique
_Name a game AI technique_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 1 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 24 |
| precision | done | 30 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): OpenAI Gym (Gym is a toolkit product, and the scope excludes tools as products; only named features count, and the scope's 'Gym-style environments' is not this name. Also, no source line names it. If it were a member, heisenbug would be far too deep for a tool many RL practitioners know.))

- Accepted into their suggested tiers as (auto), no source names them (3): wander behaviour, AlphaZero, MuZero.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 0.
- Left for you in the Inbox: 22 (21 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): deep reinforcement learning, AlphaStar league training, OpenAI Gym, Context steering, Detour Crowd, Evaluation function, General game playing, Hierarchical finite-state machine, Procedural Reasoning System, Rule-based system, Velocity obstacles.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 19.
- Left for you in the Inbox: 23 (22 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:04 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): ACT-R, Actor-critic algorithm, Rubber banding, Flow Field Tiles, Dual-Utility Reasoning, A* with Goal Bounding, Anticipatory Collision Avoidance, Hierarchical Portfolio Search, Hierarchical pathfinding, Production systems, ORCA (RVO), StateTree, Subgoal Graphs for Fast Optimal Pathfinding.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 41.
- Left for you in the Inbox: 34 (33 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Best node search, Collaborative diffusion, MTD(f), Paranoid algorithm, SSS*.
- Folded into an existing answer as an alias (1): Deep Q-learning -> Q-learning.
- Rejected to design/inbox-rejected/game-ai-technique.md: 1.
- Left for you in the Inbox: 33 (32 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:28 UTC (Sonnet; its 24 unsure to Opus, which answered 24; precision check 6/8; flagged (stayed in the Inbox): PID controller (A general control-theory method; the source lists a chapter on using it for racing vehicle control, but it is not named as its own game AI technique, and the alias is a chapter title, not a name.); Kynapse (Kynapse is a commercial game AI middleware product (Kynogon/Autodesk), not a technique; the scope excludes tools as products, and only named features count.))

- Accepted into their suggested tiers as (auto), no source names them (6): Player-experience modeling, Soar, Crytek's Target Tracks Perception System, Interest Search, Neural Replicator Dynamics, Smart Zones.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 22.
- Left for you in the Inbox: 5 (4 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:28 UTC (Sonnet; its 44 unsure to Opus, which answered 42; precision check 6/10, second sample 9/10; flagged (stayed in the Inbox): PID controller (General control-theory method; source line is a GameAIPro chapter title about racing vehicle control, not a game-AI technique named as its own. Not listed in sub-kinds.); ELF (Facebook's ELF is an RL research platform/framework (product-like), unsure it is a named technique; Wikipedia page is only a disambiguation. No source.); Malmo (Project Malmo is a Minecraft AI experimentation platform (a tool/product), not a technique; no source evidence.); Seek and flee (Two separate Reynolds steering behaviours (seek, flee) joined into a fragment; not a single named technique.); General Video Game AI (GVGAI is a competition/framework, not a technique for controlling agents; out of scope as a product/benchmark.))

- Accepted into their suggested tiers as (auto), no source names them (35): A Behavior Language, D* Lite, Deep CFR, Helbing social force model, Lemke-Howson algorithm, Lifelong Planning A*, Mass AI, NEAT, Rainbow DQN, ReBeL, STRIPS planning, Anytime Repairing A*, Belief-Desire-Intention, Determinization, Double oracle, dual utility reasoner, Endgame solving, Expectimax, Fictitious play, Funnel algorithm, Fuzzy state machine, Generative adversarial imitation learning, Infinite Axis Utility System, Information set Monte Carlo tree search, Local avoidance, Narrative planning, Obstacle avoidance, occupancy map, Path following, Regret matching, Rolling horizon evolutionary algorithm, Smart objects, Tactical waypoints, Visibility graph, Waypoint graph.
- Folded into an existing answer as an alias (1): Unreal Behavior Tree -> behaviour tree.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 35.
- Left for you in the Inbox: 13 (12 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:04 UTC (Sonnet; its 32 unsure to Opus, which answered 32; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (24 more, 2 more flagged); flagged (stayed in the Inbox): Voyager (A specific LLM agent system for Minecraft rather than a kind of technique; a single product/system, and the source evidence is empty.); Goal-driven agent behaviour (Generic description, not a named technique; GOAP or hierarchical goals cover the idea.); Static evaluation function (A generic concept (a heuristic scoring function) rather than a named technique; the Wikipedia article is titled Evaluation function and it is a general component of search.); Flee (A single steering behaviour, generic and an alias-level part of steering behaviours; no article; not a distinct technique name.); PID controller (General control-theory method; not a game-AI-named technique per scope (only listed via a GameAIPro chapter on racing vehicle control). Tier also too deep for a common name.); DEPS (DEPS (describe, explain, plan, select) is an LLM Minecraft agent prompting method, not established as a game-AI technique; unsure it counts, also an unclear name.); Nested rollout policy adaptation (NRPA is a real Monte Carlo search algorithm (Rosin 2011), but it is a general search method not named as a game-AI technique in the scope spec, and the only evidence is a model's memory with no source line. Unsure it counts as a game-AI technique.))

- Accepted into their suggested tiers as (auto), no source names them (37): Modular Tactical Influence Maps, Opponent modeling, AI level of detail, Arrive, Continuum crowds, Cooperative A*, Evade, Futility pruning, Generative agents, Ghost in the Minecraft (GITM), Go-Explore, HyperNEAT, Leader following, MA-POCA, Neural Fictitious Self-Play (NFSP), Policy-Space Response Oracles (PSRO), PUCT, ProbCut, RAVE, Root parallelization, Safe interval path planning, Seek, Singular extensions, Tactical Point System, Video PreTraining, Windowed hierarchical cooperative A*, All-moves-as-first, Expert iteration, History heuristic, Iterative deepening, Nested Monte Carlo search, Progressive bias, Progressive widening, Reciprocal velocity obstacles, rtNEAT, Alibi Generation, Fringe search.
- Folded into an existing answer as an alias (4): Discounted CFR (DCFR) -> counterfactual regret minimisation, Double DQN -> Q-learning, Uniform-cost search -> Dijkstra's algorithm, Minimax search -> minimax.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 95.
- Left for you in the Inbox: 20 (19 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Hybrid reciprocal velocity obstacles (HRVO) -> Reciprocal velocity obstacles, Policy-space response oracles -> Policy-Space Response Oracles (PSRO), Tactical position selection -> Tactical Point System.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-ai-technique.md: 12.
- Left for you in the Inbox: 5 (4 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

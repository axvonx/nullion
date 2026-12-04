# Scoring: architectural-pattern (Name an architectural pattern)

68 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (12%) | 8 | 0 |
| npe | 33 (49%) | 33 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 24 (35%) | 24 | 0 |

Same tier as today: 68/68 (100%).

## Off-by-one (8)

Client-server 5.8 [5492c 6638q 0f 0s], MVC 5.5 [9703c 33623q 0f 0s], Microservices 5.2 [3798c 9278q 0f 0s], Layered architecture 5.0 [2752c 987q 0f 0s], REST 4.9 [25723c 0q 38f 0s], Monolith 4.8 [0c 0q 15f 0s], Event-driven architecture 4.5 [2645c 430q 0f 0s], Service-oriented architecture 4.4 [3330c 0q 0f 0s]

## Null pointer exception (33)

Publish–subscribe 4.4 [4411c 2985q 0f 0s], Peer-to-peer 4.4 [9034c 2025q 1f 0s], Model–view–presenter 4.0* [1266c 1963q 0f 0s], Model–view–viewmodel 4.0 [4221c 30192q 0f 0s], Serverless computing 3.9 [2072c 180q 0f 0s], Message bus 3.6 [0c 71q 0f 0s], Two-tier architecture 3.6 [0c 0q 0f 0s], Clean architecture 3.6 [0c 1199q 0f 0s], Service-based architecture 3.6 [0c 0q 0f 0s], Actor model 3.2 [4826c 68q 0f 0s], Pipe and filter 3.0 [692c 0q 0f 0s], Enterprise service bus 2.9 [0c 0q 0f 0s], Master-worker 2.9 [0c 915q 0f 0s], CQRS 2.8 [1573c 1972q 0f 0s], Onion architecture 2.8 [0c 293q 0f 0s], Event sourcing 2.8 [0c 1242q 0f 0s], Modular monolith 2.7 [0c 10q 0f 0s], Presentation-Domain-Data Layering 2.6 [0c 0q 0f 0s], Lambda architecture 2.6 [1235c 34q 0f 0s], Microkernel architecture 2.6 [0c 60q 0f 0s], Shared-nothing architecture 2.6 [620c 0q 0f 0s], Flux 2.6 [0c 0q 3f 0s], Entity component system 2.5 [7405c 155q 0f 0s], Model-view-update 2.5 [0c 4q 0f 0s], Micro frontend 2.5 [487c 645q 0f 0s], Hexagonal architecture 2.4 [7046c 183q 0f 0s], Shared-disk architecture 2.4 [43c 0q 0f 0s], Reactor pattern 2.3 [743c 0q 0f 0s], Sidecar pattern 2.3 [0c 0q 0f 0s], Entity–control–boundary 2.3 [624c 18q 0f 0s], Scatter-gather 2.3 [0c 0q 0f 0s], Leader-follower 2.2 [0c 0q 0f 0s], Data mesh 2.1 [911c 8q 0f 0s]

## Memory leak (2)

Passive view 1.7 [0c 46q 0f 0s], Hierarchical model-view-controller 1.0* [135c 426q 0f 0s]

## Race condition (1)

Model-View-Intent 1.1 [0c 11q 0f 0s]

## Heisenbug (24)

Anti-corruption layer 1.9 [0c 0q 0f 0s], Presentation-abstraction-control 1.9 [0c 0q 0f 0s], Document-view architecture 1.9 [0c 0q 0f 0s], Self-contained system 1.8 [99c 0q 0f 0s], Event-carried state transfer 1.8 [0c 0q 0f 0s], Erlang process model 1.8 [0c 0q 0f 0s], Vertical slice architecture 1.8 [0c 0q 0f 0s], Implicit invocation 1.7 [0c 0q 0f 0s], Broker topology 1.7 [0c 0q 0f 0s], Proactor 1.7 [231c 0q 0f 0s], Model–view–adapter 1.6 [150c 4q 0f 0s], Supervisor tree 1.5 [0c 0q 0f 0s], Forwarder-receiver 1.5 [0c 0q 0f 0s], Blackboard 1.5 [927c 0q 1f 0s], Cell-based architecture 1.4 [0c 0q 0f 0s], Half-Sync/Half-Async 1.4 [0c 0q 0f 0s], Reflection architecture 1.4 [0c 0q 0f 0s], Kappa architecture 1.3 [0c 0q 0f 0s], Tuple space 1.2 [442c 0q 0f 0s], Batch sequential 1.2 [0c 0q 0f 0s], Space-based architecture 1.2 [265c 0q 0f 0s], Staged event-driven architecture 1.0 [322c 5q 0f 0s], LCHH architecture 1.0 [0c 0q 0f 0s], Client-dispatcher-server 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

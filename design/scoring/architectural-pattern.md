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

client-server 5.8 [5492c 6638q 0f 0s], MVC 5.5 [9703c 33623q 0f 0s], microservices 5.2 [3798c 9278q 0f 0s], layered architecture 5.0 [2752c 987q 0f 0s], REST 4.9 [25723c 0q 38f 0s], monolith 4.8 [0c 0q 15f 0s], event-driven architecture 4.5 [2645c 430q 0f 0s], service-oriented architecture 4.4 [3330c 0q 0f 0s]

## Null pointer exception (33)

publish–subscribe 4.4 [4411c 2985q 0f 0s], peer-to-peer 4.4 [9034c 2025q 1f 0s], model–view–presenter 4.0* [1266c 1963q 0f 0s], model–view–viewmodel 4.0 [4221c 30192q 0f 0s], serverless computing 3.9 [2072c 180q 0f 0s], message bus 3.6 [0c 71q 0f 0s], two-tier architecture 3.6 [0c 0q 0f 0s], Clean architecture 3.6 [0c 1199q 0f 0s], service-based architecture 3.6 [0c 0q 0f 0s], actor model 3.2 [4826c 68q 0f 0s], pipe and filter 3.0 [692c 0q 0f 0s], enterprise service bus 2.9 [0c 0q 0f 0s], master-worker 2.9 [0c 915q 0f 0s], CQRS 2.8 [1573c 1972q 0f 0s], onion architecture 2.8 [0c 293q 0f 0s], event sourcing 2.8 [0c 1242q 0f 0s], modular monolith 2.7 [0c 10q 0f 0s], presentation-domain-data layering 2.6 [0c 0q 0f 0s], lambda architecture 2.6 [1235c 34q 0f 0s], microkernel architecture 2.6 [0c 60q 0f 0s], shared-nothing architecture 2.6 [620c 0q 0f 0s], Flux 2.6 [0c 0q 3f 0s], entity component system 2.5 [7405c 155q 0f 0s], model-view-update 2.5 [0c 4q 0f 0s], micro frontend 2.5 [487c 645q 0f 0s], hexagonal architecture 2.4 [7046c 183q 0f 0s], shared-disk architecture 2.4 [43c 0q 0f 0s], reactor pattern 2.3 [743c 0q 0f 0s], sidecar pattern 2.3 [0c 0q 0f 0s], entity–control–boundary 2.3 [624c 18q 0f 0s], scatter-gather 2.3 [0c 0q 0f 0s], leader-follower 2.2 [0c 0q 0f 0s], data mesh 2.1 [911c 8q 0f 0s]

## Memory leak (2)

passive view 1.7 [0c 46q 0f 0s], Hierarchical model-view-controller 1.0* [135c 426q 0f 0s]

## Race condition (1)

model-view-intent 1.1 [0c 11q 0f 0s]

## Heisenbug (24)

anti-corruption layer 1.9 [0c 0q 0f 0s], presentation-abstraction-control 1.9 [0c 0q 0f 0s], document-view architecture 1.9 [0c 0q 0f 0s], self-contained system 1.8 [99c 0q 0f 0s], event-carried state transfer 1.8 [0c 0q 0f 0s], Erlang process model 1.8 [0c 0q 0f 0s], vertical slice architecture 1.8 [0c 0q 0f 0s], implicit invocation 1.7 [0c 0q 0f 0s], broker topology 1.7 [0c 0q 0f 0s], proactor 1.7 [231c 0q 0f 0s], model–view–adapter 1.6 [150c 4q 0f 0s], supervisor tree 1.5 [0c 0q 0f 0s], forwarder-receiver 1.5 [0c 0q 0f 0s], blackboard 1.5 [927c 0q 1f 0s], cell-based architecture 1.4 [0c 0q 0f 0s], half-sync/half-async 1.4 [0c 0q 0f 0s], reflection architecture 1.4 [0c 0q 0f 0s], action–domain–responder 1.3 [158c 0q 0f 0s], kappa architecture 1.3 [0c 0q 0f 0s], batch sequential 1.2 [0c 0q 0f 0s], space-based architecture 1.2 [265c 0q 0f 0s], staged event-driven architecture 1.0 [322c 5q 0f 0s], LCHH architecture 1.0 [0c 0q 0f 0s], client-dispatcher-server 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

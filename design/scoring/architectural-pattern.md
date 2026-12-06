# Scoring: architectural-pattern (Name an architectural pattern)

68 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (12%) | 8 | 0 |
| npe | 33 (49%) | 33 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 3 (4%) | 1 | 0 |
| heisenbug | 22 (32%) | 24 | 0 |

Same tier as today: 66/68 (97%).

## Off-by-one (8)

client-server 5.8 [5492c 6638q 0f 0s 0p], MVC 5.5 [9703c 33623q 0f 0s 0p], microservices 5.2 [3798c 9278q 0f 0s 2022p], layered architecture 5.0 [2752c 987q 0f 0s 0p], REST 4.9 [25723c 0q 38f 0s 0p], monolith 4.8 [0c 0q 15f 0s 0p], event-driven architecture 4.5 [2645c 430q 0f 0s 0p], service-oriented architecture 4.4 [3330c 0q 0f 0s 40p]

## Null pointer exception (33)

publish–subscribe 4.4 [4411c 2985q 0f 0s 0p], peer-to-peer 4.4 [9034c 2025q 1f 0s 0p], model–view–presenter 4.0* [1266c 1963q 0f 0s 0p], model–view–viewmodel 4.0 [4221c 30192q 0f 0s 105p], serverless computing 3.9 [2072c 180q 0f 0s 45p], message bus 3.6 [0c 71q 0f 0s 0p], two-tier architecture 3.6 [0c 0q 0f 0s 1p], Clean architecture 3.6 [0c 1199q 0f 0s 0p], service-based architecture 3.6 [0c 0q 0f 0s 0p], actor model 3.2 [4826c 68q 0f 0s 0p], pipe and filter 3.0 [692c 0q 0f 0s 5p], enterprise service bus 2.9 [0c 0q 0f 0s 0p], master-worker 2.9 [0c 915q 0f 0s 0p], CQRS 2.8 [1573c 1972q 0f 0s 148p], onion architecture 2.8 [0c 293q 0f 0s 0p], event sourcing 2.8 [0c 1242q 0f 0s 267p], modular monolith 2.7 [0c 10q 0f 0s 0p], presentation-domain-data layering 2.6 [0c 0q 0f 0s 1p], lambda architecture 2.6 [1235c 34q 0f 0s 0p], microkernel architecture 2.6 [0c 60q 0f 0s 117p], shared-nothing architecture 2.6 [620c 0q 0f 0s 22p], Flux 2.6 [0c 0q 3f 0s 0p], entity component system 2.5 [7405c 155q 0f 0s 0p], model-view-update 2.5 [0c 4q 0f 0s 0p], micro frontend 2.5 [487c 645q 0f 0s 31p], hexagonal architecture 2.4 [7046c 183q 0f 0s 0p], shared-disk architecture 2.4 [43c 0q 0f 0s 0p], reactor pattern 2.3 [743c 0q 0f 0s 0p], sidecar pattern 2.3 [0c 0q 0f 0s 0p], entity–control–boundary 2.3 [624c 18q 0f 0s 0p], scatter-gather 2.3 [0c 0q 0f 0s 0p], leader-follower 2.2 [0c 0q 0f 0s 0p], data mesh 2.1 [911c 8q 0f 0s 0p]

## Memory leak (2)

passive view 1.7 [0c 46q 0f 0s 0p], Hierarchical model-view-controller 1.0* [135c 426q 0f 0s 0p]

## Race condition (3)

supervisor tree 1.5 [0c 0q 0f 0s 27p], cell-based architecture 1.4 [0c 0q 0f 0s 19p], model-view-intent 1.1 [0c 11q 0f 0s 0p]

## Heisenbug (22)

anti-corruption layer 1.9 [0c 0q 0f 0s 0p], presentation-abstraction-control 1.9 [0c 0q 0f 0s 0p], document-view architecture 1.9 [0c 0q 0f 0s 0p], self-contained system 1.8 [99c 0q 0f 0s 0p], event-carried state transfer 1.8 [0c 0q 0f 0s 0p], Erlang process model 1.8 [0c 0q 0f 0s 0p], vertical slice architecture 1.8 [0c 0q 0f 0s 0p], implicit invocation 1.7 [0c 0q 0f 0s 0p], broker topology 1.7 [0c 0q 0f 0s 0p], proactor 1.7 [231c 0q 0f 0s 0p], model–view–adapter 1.6 [150c 4q 0f 0s 0p], forwarder-receiver 1.5 [0c 0q 0f 0s 0p], blackboard 1.5 [927c 0q 1f 0s 0p], half-sync/half-async 1.4 [0c 0q 0f 0s 0p], reflection architecture 1.4 [0c 0q 0f 0s 0p], action–domain–responder 1.3 [158c 0q 0f 0s 0p], kappa architecture 1.3 [0c 0q 0f 0s 0p], batch sequential 1.2 [0c 0q 0f 0s 0p], space-based architecture 1.2 [265c 0q 0f 0s 0p], staged event-driven architecture 1.0 [322c 5q 0f 0s 0p], LCHH architecture 1.0 [0c 0q 0f 0s 0p], client-dispatcher-server 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

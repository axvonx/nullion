# Scoring: design-pattern (Name a design pattern)

142 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (7%) | 10 | 0 |
| npe | 62 (44%) | 62 | 0 |
| leak | 7 (5%) | 7 | 0 |
| race | 7 (5%) | 7 | 0 |
| heisenbug | 56 (39%) | 56 | 0 |

Same tier as today: 142/142 (100%).

## Off-by-one (10)

singleton 5.7 [4392c 0q 0f 0s], factory 5.4 [685c 1476q 2f 0s], model-view-controller 5.4 [9703c 33623q 0f 0s], command 5.0* [2037c 322q 0f 0s], state 5.0* [1300c 216q 0f 0s], observer 4.9 [3164c 1831q 1f 0s], iterator 4.8 [392c 14604q 0f 0s], adapter 4.6 [1637c 0q 2f 0s], dependency injection 4.5 [5765c 26726q 0f 0s], factory method 4.4 [2724c 254q 0f 0s]

## Null pointer exception (62)

publish-subscribe 4.3 [4411c 2985q 0f 0s], decorator 4.2 [2003c 4986q 0f 0s], strategy 4.2 [3399c 725q 0f 0s], builder 4.1 [1505c 241q 0f 0s], model-view-viewmodel 4.0* [4221c 30192q 0f 0s], composite 4.0* [1046c 0q 1f 0s], abstract factory 4.0* [956c 254q 0f 0s], facade 4.0 [2208c 390q 0f 0s], repository 3.9 [0c 3193q 0f 0s], data transfer object 3.6 [2113c 0q 0f 0s], proxy 3.6 [0c 229q 3f 0s], data access object 3.5 [937c 32q 0f 0s], mediator 3.5 [837c 0q 1f 0s], Active Record 3.5 [858c 28660q 0f 0s], producer-consumer 3.4 [1443c 1583q 0f 0s], service layer 3.2 [0c 395q 0f 0s], circuit breaker 3.2 [2088c 392q 0f 0s], bridge 3.1 [662c 0q 4f 0s], visitor 3.0* [3107c 785q 0f 0s], model-view-presenter 3.0* [1266c 1963q 0f 0s], template method 3.0* [894c 119q 0f 0s], lazy loading 3.0* [694c 5977q 0f 0s], prototype 3.0* [349c 58q 0f 0s], memento 3.0 [694c 0q 4f 0s], API gateway 2.9 [0c 1319q 0f 0s], thread pool 2.9 [937c 4709q 2f 0s], interpreter 2.8 [491c 10q 0f 0s], pipeline 2.8 [0c 0q 4f 5s], chain of responsibility 2.8 [877c 158q 0f 0s], domain model 2.8 [1898c 358q 0f 0s], pipes and filters 2.7 [0c 0q 0f 0s], master-worker 2.7 [0c 915q 0f 0s], object pool 2.6 [678c 31q 0f 0s], unit of work 2.6 [0c 1061q 0f 0s], event queue 2.6 [0c 77q 0f 0s], value object 2.6 [361c 0q 0f 0s], fork-join 2.5 [443c 470q 0f 0s], double buffer 2.5 [0c 0q 0f 0s], data mapper 2.5 [232c 1136q 0f 0s], reactor 2.5 [743c 0q 0f 0s], service locator 2.5 [740c 424q 0f 0s], registry 2.4 [0c 0q 0f 0s], monitor 2.4 [1120c 0q 2f 0s], game loop 2.4 [0c 483q 0f 0s], event sourcing 2.4 [0c 1242q 0f 0s], fluent interface 2.2 [1437c 654q 0f 0s], Single Table Inheritance 2.2 [0c 618q 0f 0s], Command Query Responsibility Segregation 2.2 [0c 1972q 0f 0s], event aggregator 2.1 [0c 238q 0f 0s], flyweight 2.1 [934c 90q 0f 0s], null object 2.1 [791c 87q 0f 0s], bulkhead 2.1 [0c 0q 0f 0s], saga 2.1 [0c 0q 0f 0s], poison pill 2.1 [0c 0q 0f 0s], marker interface 2.0 [170c 0q 0f 0s], session facade 2.0 [0c 0q 0f 0s], resource acquisition is initialization 2.0 [2713c 602q 0f 0s], leader election 2.0 [443c 59q 0f 0s], backends for frontends 2.0 [0c 0q 0f 0s], specification 2.0 [616c 0q 0f 0s] ...

## Memory leak (7)

hexagonal architecture 1.9 [7046c 183q 0f 0s], front controller 1.9 [194c 146q 0f 0s], presentation model 1.9 [0c 40q 0f 0s], double-checked locking 1.8 [897c 144q 0f 0s], double dispatch 1.6 [511c 98q 0f 0s], thread-specific storage 1.2 [0c 317q 0f 0s], multiton 1.1 [181c 31q 0f 0s]

## Race condition (7)

write-ahead log 1.9 [2644c 0q 0f 0s], identity map 1.7 [63c 27q 0f 0s], parameter object 1.5 [0c 14q 0f 0s], model-view-intent 1.4 [0c 11q 0f 0s], monostate 1.1 [0c 13q 0f 0s], extension object 0.9 [0c 11q 0f 0s], Naked Objects 0.7 [211c 12q 0f 0s]

## Heisenbug (56)

intercepting filter 2.0 [11c 0q 0f 0s], Flux 1.9 [0c 0q 3f 0s], Event-Based Asynchronous Pattern 1.9 [0c 0q 0f 0s], idempotent consumer 1.9 [0c 0q 0f 0s], BLoC 1.8 [0c 0q 0f 0s], service to worker 1.8 [0c 0q 0f 0s], transactional outbox 1.8 [0c 6q 0f 0s], transaction script 1.8 [0c 0q 0f 0s], virtual proxy 1.8 [0c 0q 0f 0s], spatial partition 1.7 [0c 0q 0f 0s], server session 1.7 [0c 0q 0f 0s], template view 1.7 [0c 0q 0f 0s], async method invocation 1.7 [0c 0q 0f 0s], business delegate 1.7 [40c 0q 0f 0s], leader/followers 1.6 [0c 0q 0f 0s], view helper 1.6 [0c 0q 0f 0s], queue-based load leveling 1.6 [0c 0q 0f 0s], data locality 1.6 [0c 0q 0f 0s], dirty flag 1.6 [0c 0q 0f 0s], page controller 1.6 [0c 0q 0f 0s], anti-corruption layer 1.6 [0c 0q 0f 0s], load shedding 1.6 [0c 0q 0f 0s], special case 1.6 [0c 0q 0f 0s], service stub 1.5 [0c 0q 0f 0s], context object 1.5 [0c 0q 0f 0s], active object 1.5 [270c 0q 0f 0s], self registration 1.5 [0c 0q 0f 0s], table module 1.4 [0c 0q 0f 0s], trampoline 1.4 [722c 0q 0f 0s], composite view 1.4 [0c 6q 0f 0s], execute around 1.4 [0c 0q 0f 0s], twin 1.3 [0c 0q 0f 0s], composite entity 1.2 [0c 0q 0f 0s], separated interface 1.2 [0c 0q 0f 0s], private class data 1.2 [0c 0q 0f 0s], optimistic offline lock 1.2 [0c 0q 0f 0s], client session 1.2 [0c 0q 0f 0s], guarded suspension 1.2 [18c 0q 0f 0s], factory kit 1.1 [0c 0q 0f 0s], half-sync/half-async 1.1 [0c 0q 0f 0s], type object 1.1 [0c 0q 0f 0s], role object 1.0 [0c 0q 0f 0s], collection pipeline 1.0 [0c 0q 0f 0s], step builder 1.0* [0c 0q 0f 0s], update method 1.0* [0c 0q 0f 0s], abstract document 1.0 [0c 0q 0f 0s], balking 1.0 [42c 0q 0f 0s], servant 1.0 [27c 0q 0f 0s], object mother 1.0 [0c 0q 0f 0s], ambassador 1.0 [0c 0q 0f 0s], collecting parameter 0.9 [0c 0q 0f 0s], tolerant reader 0.9 [0c 0q 0f 0s], acyclic visitor 0.8 [0c 0q 0f 0s], metadata mapping 0.8 [0c 0q 0f 0s], subclass sandbox 0.8 [0c 0q 0f 0s], serialized LOB 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Scoring: design-pattern (Name a design pattern)

142 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (7%) | 10 | 0 |
| npe | 62 (44%) | 62 | 0 |
| leak | 8 (6%) | 7 | 0 |
| race | 8 (6%) | 7 | 0 |
| heisenbug | 54 (38%) | 56 | 0 |

Same tier as today: 140/142 (99%).

## Off-by-one (10)

singleton 5.7 [4392c 0q 0f 0s 0p], factory 5.4 [685c 1476q 2f 0s 0p], model-view-controller 5.4 [9703c 33623q 0f 0s 0p], command 5.0* [2037c 322q 0f 0s 0p], state 5.0* [1300c 216q 0f 0s 0p], observer 4.9 [3164c 1831q 1f 0s 0p], iterator 4.8 [392c 14604q 0f 0s 1p], adapter 4.6 [1637c 0q 2f 0s 0p], dependency injection 4.5 [5765c 26726q 0f 0s 0p], factory method 4.4 [2724c 254q 0f 0s 0p]

## Null pointer exception (62)

publish-subscribe 4.3 [4411c 2985q 0f 0s 0p], decorator 4.2 [2003c 4986q 0f 0s 0p], strategy 4.2 [3399c 725q 0f 0s 0p], builder 4.1 [1505c 241q 0f 0s 0p], model-view-viewmodel 4.0* [4221c 30192q 0f 0s 105p], composite 4.0* [1046c 0q 1f 0s 0p], abstract factory 4.0* [956c 254q 0f 0s 0p], facade 4.0 [2208c 390q 0f 0s 0p], repository 3.9 [0c 3193q 0f 0s 0p], data transfer object 3.6 [2113c 0q 0f 0s 0p], proxy 3.6 [0c 229q 3f 0s 0p], data access object 3.5 [937c 32q 0f 0s 0p], mediator 3.5 [837c 0q 1f 0s 0p], Active Record 3.5 [858c 28660q 0f 0s 0p], producer-consumer 3.4 [1443c 1583q 0f 0s 0p], service layer 3.2 [0c 395q 0f 0s 0p], circuit breaker 3.2 [2088c 392q 0f 0s 0p], bridge 3.1 [662c 0q 4f 0s 0p], visitor 3.0* [3107c 785q 0f 0s 0p], model-view-presenter 3.0* [1266c 1963q 0f 0s 0p], template method 3.0* [894c 119q 0f 0s 0p], lazy loading 3.0* [694c 5977q 0f 0s 0p], prototype 3.0* [349c 58q 0f 0s 0p], memento 3.0 [694c 0q 4f 0s 0p], API gateway 2.9 [0c 1319q 0f 0s 360p], thread pool 2.9 [937c 4709q 2f 0s 0p], interpreter 2.8 [491c 10q 0f 0s 0p], pipeline 2.8 [0c 0q 4f 5s 0p], chain of responsibility 2.8 [877c 158q 0f 0s 0p], domain model 2.8 [1898c 358q 0f 0s 0p], pipes and filters 2.7 [0c 0q 0f 0s 5p], master-worker 2.7 [0c 915q 0f 0s 0p], object pool 2.6 [678c 31q 0f 0s 19p], unit of work 2.6 [0c 1061q 0f 0s 0p], event queue 2.6 [0c 77q 0f 0s 0p], value object 2.6 [361c 0q 0f 0s 0p], fork-join 2.5 [443c 470q 0f 0s 0p], double buffer 2.5 [0c 0q 0f 0s 72p], data mapper 2.5 [232c 1136q 0f 0s 0p], reactor 2.5 [743c 0q 0f 0s 0p], service locator 2.5 [740c 424q 0f 0s 0p], registry 2.4 [0c 0q 0f 0s 0p], monitor 2.4 [1120c 0q 2f 0s 0p], game loop 2.4 [0c 483q 0f 0s 0p], event sourcing 2.4 [0c 1242q 0f 0s 267p], fluent interface 2.2 [1437c 654q 0f 0s 78p], Single Table Inheritance 2.2 [0c 618q 0f 0s 0p], Command Query Responsibility Segregation 2.2 [0c 1972q 0f 0s 148p], event aggregator 2.1 [0c 238q 0f 0s 0p], flyweight 2.1 [934c 90q 0f 0s 0p], null object 2.1 [791c 87q 0f 0s 0p], bulkhead 2.1 [0c 0q 0f 0s 0p], saga 2.1 [0c 0q 0f 0s 0p], poison pill 2.1 [0c 0q 0f 0s 0p], marker interface 2.0 [170c 0q 0f 0s 0p], session facade 2.0 [0c 0q 0f 0s 0p], resource acquisition is initialization 2.0 [2713c 602q 0f 0s 511p], leader election 2.0 [443c 59q 0f 0s 0p], backends for frontends 2.0 [0c 0q 0f 0s 37p], specification 2.0 [616c 0q 0f 0s 0p] ...

## Memory leak (8)

hexagonal architecture 1.9 [7046c 183q 0f 0s 0p], front controller 1.9 [194c 146q 0f 0s 0p], presentation model 1.9 [0c 40q 0f 0s 0p], double-checked locking 1.8 [897c 144q 0f 0s 0p], double dispatch 1.6 [511c 98q 0f 0s 0p], load shedding 1.6 [0c 0q 0f 0s 138p], thread-specific storage 1.2 [0c 317q 0f 0s 0p], multiton 1.1 [181c 31q 0f 0s 5p]

## Race condition (8)

write-ahead log 1.9 [2644c 0q 0f 0s 0p], transactional outbox 1.8 [0c 6q 0f 0s 41p], identity map 1.7 [63c 27q 0f 0s 0p], parameter object 1.5 [0c 14q 0f 0s 0p], model-view-intent 1.4 [0c 11q 0f 0s 0p], monostate 1.1 [0c 13q 0f 0s 3p], extension object 0.9 [0c 11q 0f 0s 0p], Naked Objects 0.7 [211c 12q 0f 0s 2p]

## Heisenbug (54)

intercepting filter 2.0 [11c 0q 0f 0s 0p], Flux 1.9 [0c 0q 3f 0s 0p], Event-Based Asynchronous Pattern 1.9 [0c 0q 0f 0s 0p], idempotent consumer 1.9 [0c 0q 0f 0s 0p], BLoC 1.8 [0c 0q 0f 0s 0p], service to worker 1.8 [0c 0q 0f 0s 0p], transaction script 1.8 [0c 0q 0f 0s 0p], virtual proxy 1.8 [0c 0q 0f 0s 0p], spatial partition 1.7 [0c 0q 0f 0s 0p], server session 1.7 [0c 0q 0f 0s 0p], template view 1.7 [0c 0q 0f 0s 0p], async method invocation 1.7 [0c 0q 0f 0s 0p], business delegate 1.7 [40c 0q 0f 0s 0p], leader/followers 1.6 [0c 0q 0f 0s 0p], view helper 1.6 [0c 0q 0f 0s 0p], queue-based load leveling 1.6 [0c 0q 0f 0s 0p], data locality 1.6 [0c 0q 0f 0s 0p], dirty flag 1.6 [0c 0q 0f 0s 0p], page controller 1.6 [0c 0q 0f 0s 0p], anti-corruption layer 1.6 [0c 0q 0f 0s 0p], special case 1.6 [0c 0q 0f 0s 0p], service stub 1.5 [0c 0q 0f 0s 0p], context object 1.5 [0c 0q 0f 0s 0p], active object 1.5 [270c 0q 0f 0s 0p], self registration 1.5 [0c 0q 0f 0s 0p], table module 1.4 [0c 0q 0f 0s 0p], trampoline 1.4 [722c 0q 0f 0s 0p], composite view 1.4 [0c 6q 0f 0s 0p], execute around 1.4 [0c 0q 0f 0s 0p], twin 1.3 [0c 0q 0f 0s 0p], composite entity 1.2 [0c 0q 0f 0s 0p], separated interface 1.2 [0c 0q 0f 0s 1p], private class data 1.2 [0c 0q 0f 0s 0p], optimistic offline lock 1.2 [0c 0q 0f 0s 0p], client session 1.2 [0c 0q 0f 0s 0p], guarded suspension 1.2 [18c 0q 0f 0s 0p], factory kit 1.1 [0c 0q 0f 0s 0p], half-sync/half-async 1.1 [0c 0q 0f 0s 0p], type object 1.1 [0c 0q 0f 0s 0p], role object 1.0 [0c 0q 0f 0s 0p], collection pipeline 1.0 [0c 0q 0f 0s 0p], step builder 1.0* [0c 0q 0f 0s 0p], update method 1.0* [0c 0q 0f 0s 0p], abstract document 1.0 [0c 0q 0f 0s 0p], balking 1.0 [42c 0q 0f 0s 0p], servant 1.0 [27c 0q 0f 0s 0p], object mother 1.0 [0c 0q 0f 0s 0p], ambassador 1.0 [0c 0q 0f 0s 0p], collecting parameter 0.9 [0c 0q 0f 0s 0p], tolerant reader 0.9 [0c 0q 0f 0s 0p], acyclic visitor 0.8 [0c 0q 0f 0s 0p], metadata mapping 0.8 [0c 0q 0f 0s 1p], subclass sandbox 0.8 [0c 0q 0f 0s 0p], serialized LOB 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

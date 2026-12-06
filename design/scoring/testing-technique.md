# Scoring: testing-technique (Name a software testing technique)

112 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 13 (12%) | 13 | 0 |
| npe | 56 (50%) | 56 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 8 (7%) | 4 | 0 |
| heisenbug | 33 (29%) | 37 | 0 |

Same tier as today: 108/112 (96%).

## Off-by-one (13)

unit testing 5.8 [5329c 85406q 1f 0s 2241p], regression testing 5.5 [3898c 223q 0f 0s 207p], beta testing 5.4 [0c 210q 0f 0s 0p], manual testing 5.2 [192c 133q 0f 0s 0p], integration testing 5.1 [1850c 7009q 0f 0s 748p], black-box testing 5.1 [1822c 110q 0f 0s 36p], alpha testing 5.0* [0c 0q 0f 0s 0p], end-to-end testing 5.0 [0c 3051q 0f 0s 165p], functional testing 4.8 [627c 1496q 0f 0s 0p], system testing 4.8 [600c 142q 0f 0s 0p], white-box testing 4.5 [1519c 52q 0f 0s 7p], stress testing 4.5 [221c 922q 0f 0s 0p], acceptance testing 4.5 [2220c 592q 0f 0s 0p]

## Null pointer exception (56)

smoke testing 4.2 [6171c 67q 0f 0s 119p], performance testing 4.1 [413c 5442q 0f 0s 0p], boundary value analysis 4.1 [396c 0q 0f 0s 0p], security testing 4.0 [205c 71q 0f 0s 0p], usability testing 4.0* [801c 19q 0f 0s 0p], load testing 4.0* [350c 3608q 0f 0s 0p], test-driven development 3.9 [6621c 6138q 0f 0s 0p], branch coverage 3.6 [0c 0q 0f 0s 0p], statement coverage 3.5 [0c 0q 0f 0s 0p], penetration testing 3.4 [5139c 412q 0f 0s 218p], negative testing 3.4 [236c 0q 0f 0s 0p], gray-box testing 3.4 [560c 0q 0f 0s 2p], data-driven testing 3.4 [214c 0q 0f 0s 0p], sanity testing 3.3 [2306c 0q 0f 0s 0p], exploratory testing 3.3 [369c 0q 0f 0s 0p], equivalence partitioning 3.3 [499c 0q 0f 0s 0p], fuzzing 3.0 [5275c 269q 0f 0s 766p], scenario testing 3.0 [175c 0q 0f 0s 0p], A/B testing 3.0* [8991c 442q 0f 0s 0p], graphical user interface testing 3.0* [100c 274q 0f 0s 11p], compatibility testing 3.0* [88c 0q 0f 0s 0p], function coverage 3.0 [0c 17q 0f 0s 0p], monkey testing 2.9 [823c 23q 0f 0s 0p], scalability testing 2.9 [45c 0q 0f 0s 5p], use case testing 2.9 [0c 0q 0f 0s 0p], behaviour-driven development 2.8 [4994c 0q 0f 0s 0p], dynamic testing 2.8 [76c 0q 0f 0s 0p], robustness testing 2.8 [142c 0q 0f 0s 0p], accessibility testing 2.7 [0c 8038q 0f 0s 0p], random testing 2.7 [176c 13q 0f 0s 0p], path coverage 2.6 [0c 0q 0f 0s 0p], software reliability testing 2.5 [85c 0q 0f 0s 0p], shift-left testing 2.5 [2189c 0q 0f 0s 0p], error guessing 2.5 [37c 0q 0f 0s 0p], property-based testing 2.4 [615c 146q 0f 0s 0p], risk-based testing 2.4 [202c 0q 0f 0s 0p], domain testing 2.4 [26c 0q 0f 0s 0p], state transition testing 2.4 [0c 0q 0f 0s 0p], volume testing 2.3 [67c 0q 0f 0s 0p], condition coverage 2.3 [0c 0q 0f 0s 0p], all-pairs testing 2.3 [396c 0q 0f 0s 0p], installation testing 2.2 [38c 0q 0f 0s 0p], interoperability testing 2.2 [0c 0q 0f 0s 6p], decision table testing 2.2 [556c 0q 0f 0s 0p], keyword-driven testing 2.1 [127c 0q 0f 0s 0p], Edge coverage 2.1 [0c 0q 0f 0s 0p], snapshot testing 2.1 [0c 58q 0f 0s 0p], fault injection 2.1 [675c 0q 0f 0s 0p], portability testing 2.1 [14c 0q 0f 0s 0p], playtest 2.1 [0c 0q 0f 0s 0p], chaos engineering 2.1 [2564c 0q 0f 0s 0p], crowdsourced testing 2.0 [15c 0q 0f 0s 0p], pair testing 2.0 [26c 0q 0f 0s 0p], acceptance test-driven development 2.0 [746c 58q 0f 0s 0p], non-functional testing 2.0* [287c 0q 0f 0s 0p], ad hoc testing 2.0* [136c 0q 0f 0s 7p]

## Memory leak (2)

model checking 1.7 [1473c 243q 0f 0s 121p], symbolic execution 1.4 [631c 35q 0f 0s 0p]

## Race condition (8)

contract testing 2.0 [0c 0q 0f 0s 22p], conformance testing 1.9 [413c 0q 0f 0s 26p], differential testing 1.7 [600c 0q 0f 0s 28p], model-based testing 1.6 [419c 24q 0f 0s 0p], modified condition/decision coverage 1.3 [1338c 11q 0f 0s 22p], documentation testing 1.2 [65c 0q 0f 0s 30p], fault tree analysis 1.1 [3102c 0q 0f 0s 0p], pseudolocalization 0.9 [727c 13q 0f 0s 0p]

## Heisenbug (33)

soak testing 2.0 [732c 0q 0f 0s 0p], change impact analysis 2.0 [163c 0q 0f 0s 0p], spike testing 2.0 [0c 0q 0f 0s 0p], recovery testing 1.9 [37c 1q 0f 0s 0p], canary testing 1.9 [0c 0q 0f 0s 0p], basis path testing 1.8 [86c 0q 0f 0s 0p], combinatorial testing 1.8 [0c 0q 0f 0s 0p], continuous test-driven development 1.7 [12c 0q 0f 0s 0p], hierarchical integration testing 1.6 [0c 0q 0f 0s 0p], data-flow testing 1.6 [0c 0q 0f 0s 0p], loopback testing 1.5 [0c 0q 0f 0s 0p], bebugging 1.4 [115c 0q 0f 0s 1p], approval testing 1.4 [0c 0q 0f 0s 0p], operational acceptance testing 1.4 [270c 0q 0f 0s 0p], specification by example 1.4 [532c 0q 0f 0s 0p], cause-effect graphing 1.4 [0c 0q 0f 0s 0p], torture testing 1.4 [220c 0q 0f 0s 0p], characterization test 1.3 [1442c 0q 0f 0s 6p], modularity-driven testing 1.2 [0c 0q 0f 0s 0p], orthogonal array testing 1.1 [493c 0q 0f 0s 0p], concolic testing 1.1 [455c 0q 0f 0s 9p], session-based testing 1.1 [107c 0q 0f 0s 0p], decision-to-decision path testing 1.0 [0c 0q 0f 0s 0p], self-testing code 1.0* [0c 0q 0f 0s 0p], metamorphic testing 1.0 [594c 0q 0f 0s 0p], lazy systematic unit testing 0.9 [0c 0q 0f 0s 0p], adaptive random testing 0.8 [0c 0q 0f 0s 0p], shadow testing 0.8 [0c 0q 0f 0s 0p], classification tree method 0.8 [0c 0q 0f 0s 0p], elementary comparison testing 0.7 [63c 0q 0f 0s 0p], think aloud protocol 0.6 [0c 0q 0f 0s 0p], augmented reality-based testing 0.3 [0c 0q 0f 0s 0p], ioco testing 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

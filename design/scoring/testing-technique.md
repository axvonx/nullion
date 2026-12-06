# Scoring: testing-technique (Name a software testing technique)

112 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 13 (12%) | 13 | 0 |
| npe | 56 (50%) | 56 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 4 (4%) | 4 | 0 |
| heisenbug | 37 (33%) | 37 | 0 |

Same tier as today: 112/112 (100%).

## Off-by-one (13)

unit testing 5.8 [5329c 85406q 1f 0s], regression testing 5.5 [3898c 223q 0f 0s], beta testing 5.4 [0c 210q 0f 0s], manual testing 5.2 [192c 133q 0f 0s], integration testing 5.1 [1850c 7009q 0f 0s], black-box testing 5.1 [1822c 110q 0f 0s], alpha testing 5.0* [0c 0q 0f 0s], end-to-end testing 5.0 [0c 3051q 0f 0s], functional testing 4.8 [627c 1496q 0f 0s], system testing 4.8 [600c 142q 0f 0s], white-box testing 4.5 [1519c 52q 0f 0s], stress testing 4.5 [221c 922q 0f 0s], acceptance testing 4.5 [2220c 592q 0f 0s]

## Null pointer exception (56)

smoke testing 4.2 [6171c 67q 0f 0s], performance testing 4.1 [413c 5442q 0f 0s], boundary value analysis 4.1 [396c 0q 0f 0s], security testing 4.0 [205c 71q 0f 0s], usability testing 4.0* [801c 19q 0f 0s], load testing 4.0* [350c 3608q 0f 0s], test-driven development 3.9 [6621c 6138q 0f 0s], branch coverage 3.6 [0c 0q 0f 0s], statement coverage 3.5 [0c 0q 0f 0s], penetration testing 3.4 [5139c 412q 0f 0s], negative testing 3.4 [236c 0q 0f 0s], gray-box testing 3.4 [560c 0q 0f 0s], data-driven testing 3.4 [214c 0q 0f 0s], sanity testing 3.3 [2306c 0q 0f 0s], exploratory testing 3.3 [369c 0q 0f 0s], equivalence partitioning 3.3 [499c 0q 0f 0s], fuzzing 3.0 [5275c 269q 0f 0s], scenario testing 3.0 [175c 0q 0f 0s], A/B testing 3.0* [8991c 442q 0f 0s], graphical user interface testing 3.0* [100c 274q 0f 0s], compatibility testing 3.0* [88c 0q 0f 0s], function coverage 3.0 [0c 17q 0f 0s], monkey testing 2.9 [823c 23q 0f 0s], scalability testing 2.9 [45c 0q 0f 0s], use case testing 2.9 [0c 0q 0f 0s], behaviour-driven development 2.8 [4994c 0q 0f 0s], dynamic testing 2.8 [76c 0q 0f 0s], robustness testing 2.8 [142c 0q 0f 0s], accessibility testing 2.7 [0c 8038q 0f 0s], random testing 2.7 [176c 13q 0f 0s], path coverage 2.6 [0c 0q 0f 0s], software reliability testing 2.5 [85c 0q 0f 0s], shift-left testing 2.5 [2189c 0q 0f 0s], error guessing 2.5 [37c 0q 0f 0s], property-based testing 2.4 [615c 146q 0f 0s], risk-based testing 2.4 [202c 0q 0f 0s], domain testing 2.4 [26c 0q 0f 0s], state transition testing 2.4 [0c 0q 0f 0s], volume testing 2.3 [67c 0q 0f 0s], condition coverage 2.3 [0c 0q 0f 0s], all-pairs testing 2.3 [396c 0q 0f 0s], installation testing 2.2 [38c 0q 0f 0s], interoperability testing 2.2 [0c 0q 0f 0s], decision table testing 2.2 [556c 0q 0f 0s], keyword-driven testing 2.1 [127c 0q 0f 0s], Edge coverage 2.1 [0c 0q 0f 0s], snapshot testing 2.1 [0c 58q 0f 0s], fault injection 2.1 [675c 0q 0f 0s], portability testing 2.1 [14c 0q 0f 0s], playtest 2.1 [0c 0q 0f 0s], chaos engineering 2.1 [2564c 0q 0f 0s], crowdsourced testing 2.0 [15c 0q 0f 0s], pair testing 2.0 [26c 0q 0f 0s], acceptance test-driven development 2.0 [746c 58q 0f 0s], non-functional testing 2.0* [287c 0q 0f 0s], ad hoc testing 2.0* [136c 0q 0f 0s]

## Memory leak (2)

model checking 1.7 [1473c 243q 0f 0s], symbolic execution 1.4 [631c 35q 0f 0s]

## Race condition (4)

model-based testing 1.6 [419c 24q 0f 0s], modified condition/decision coverage 1.3 [1338c 11q 0f 0s], fault tree analysis 1.1 [3102c 0q 0f 0s], pseudolocalization 0.9 [727c 13q 0f 0s]

## Heisenbug (37)

soak testing 2.0 [732c 0q 0f 0s], change impact analysis 2.0 [163c 0q 0f 0s], contract testing 2.0 [0c 0q 0f 0s], spike testing 2.0 [0c 0q 0f 0s], recovery testing 1.9 [37c 1q 0f 0s], canary testing 1.9 [0c 0q 0f 0s], conformance testing 1.9 [413c 0q 0f 0s], basis path testing 1.8 [86c 0q 0f 0s], combinatorial testing 1.8 [0c 0q 0f 0s], continuous test-driven development 1.7 [12c 0q 0f 0s], differential testing 1.7 [600c 0q 0f 0s], hierarchical integration testing 1.6 [0c 0q 0f 0s], data-flow testing 1.6 [0c 0q 0f 0s], loopback testing 1.5 [0c 0q 0f 0s], bebugging 1.4 [115c 0q 0f 0s], approval testing 1.4 [0c 0q 0f 0s], operational acceptance testing 1.4 [270c 0q 0f 0s], specification by example 1.4 [532c 0q 0f 0s], cause-effect graphing 1.4 [0c 0q 0f 0s], torture testing 1.4 [220c 0q 0f 0s], characterization test 1.3 [1442c 0q 0f 0s], documentation testing 1.2 [65c 0q 0f 0s], modularity-driven testing 1.2 [0c 0q 0f 0s], orthogonal array testing 1.1 [493c 0q 0f 0s], concolic testing 1.1 [455c 0q 0f 0s], session-based testing 1.1 [107c 0q 0f 0s], decision-to-decision path testing 1.0 [0c 0q 0f 0s], self-testing code 1.0* [0c 0q 0f 0s], metamorphic testing 1.0 [594c 0q 0f 0s], lazy systematic unit testing 0.9 [0c 0q 0f 0s], adaptive random testing 0.8 [0c 0q 0f 0s], shadow testing 0.8 [0c 0q 0f 0s], classification tree method 0.8 [0c 0q 0f 0s], elementary comparison testing 0.7 [63c 0q 0f 0s], think aloud protocol 0.6 [0c 0q 0f 0s], augmented reality-based testing 0.3 [0c 0q 0f 0s], ioco testing 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Scoring: refactoring (Name a refactoring)

75 answers (Bit Flip and Works on my machine left out); 20 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (11%) | 8 | 0 |
| npe | 42 (56%) | 42 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 25 (33%) | 25 | 0 |

Same tier as today: 75/75 (100%).

## Off-by-one (8)

rename variable 5.9 [0c 0q 0f 0s], remove dead code 5.5 [288c 0q 0f 0s], extract method 5.1 [0c 9q 0f 0s], rename method 5.1 [0c 0q 0f 0s], extract variable 4.9 [0c 0q 0f 0s], rename field 4.9 [0c 0q 0f 0s], replace magic literal 4.5 [9715c 0q 0f 0s], inline method 4.5 [0c 183q 0f 0s]

## Null pointer exception (42)

move method 4.2 [0c 0q 0f 0s], inline variable 4.2 [0c 37q 0f 0s], replace nested conditional with guard clauses 4.2 [0c 64q 0f 0s], drop column 4.0* [0c 0q 0f 0s], extract class 3.9 [0c 0q 0f 0s], replace conditional with polymorphism 3.0* [0c 0q 0f 0s], encapsulate field 3.0* [0c 0q 0f 0s], extract superclass 3.0* [0c 0q 0f 0s], extract interface 3.0* [0c 0q 0f 0s], decompose conditional 3.0* [0c 0q 0f 0s], replace primitive with object 2.9 [0c 0q 0f 0s], rename column 2.8 [0c 0q 0f 0s], collapse hierarchy 2.8 [0c 0q 0f 0s], remove setting method 2.8 [0c 0q 0f 0s], consolidate conditional expression 2.7 [0c 0q 0f 0s], introduce parameter object 2.7 [0c 14q 0f 0s], encapsulate collection 2.7 [0c 0q 0f 0s], pull up field 2.6 [0c 0q 0f 0s], replace constructor with factory function 2.6 [0c 0q 0f 0s], replace inheritance with delegation 2.6 [0c 0q 0f 0s], push down field 2.5 [0c 0q 0f 0s], inline class 2.5 [0c 0q 0f 0s], replace control flag with break 2.4 [0c 0q 0f 0s], replace parameter with query 2.4 [0c 0q 0f 0s], replace temp with query 2.3 [0c 0q 0f 0s], split table 2.3 [0c 0q 0f 0s], strangler fig 2.3 [2996c 0q 0f 0s], introduce assertion 2.2 [0c 0q 0f 0s], encapsulate record 2.2 [0c 0q 0f 0s], introduce surrogate key 2.2 [0c 0q 0f 0s], replace command with function 2.2 [0c 0q 0f 0s], separate query from modifier 2.1 [0c 0q 0f 0s], introduce null object 2.1 [791c 87q 0f 0s], split loop 2.1 [0c 0q 0f 0s], combine functions into class 2.1 [0c 0q 0f 0s], pull up method 2.0* [0c 0q 0f 0s], move field 2.0* [0c 0q 0f 0s], replace error code with exception 2.0* [0c 0q 0f 0s], substitute algorithm 2.0* [0c 0q 0f 0s], remove flag argument 2.0* [0c 0q 0f 0s], parameterize function 2.0* [0c 0q 0f 0s], form template method 2.0* [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (25)

replace derived variable with query 1.9 [0c 0q 0f 0s], remove subclass 1.9 [0c 0q 0f 0s], move statements to callers 1.9 [0c 0q 0f 0s], hide delegate 1.8 [0c 0q 0f 0s], change reference to value 1.8 [0c 0q 0f 0s], replace subclass with delegate 1.8 [0c 0q 0f 0s], replace column with table 1.8 [0c 0q 0f 0s], replace query with parameter 1.7 [0c 0q 0f 0s], parallel change 1.6 [0c 0q 0f 0s], replace exception with precheck 1.6 [0c 0q 0f 0s], pull up constructor body 1.5 [0c 0q 0f 0s], branch by abstraction 1.5 [0c 0q 0f 0s], combine functions into transform 1.4 [0c 0q 0f 0s], preserve whole object 1.4 [0c 0q 0f 0s], replace loop with pipeline 1.4 [0c 0q 0f 0s], slide statements 1.3 [0c 0q 0f 0s], split phase 1.2 [0c 0q 0f 0s], push down method 1.0* [0c 0q 0f 0s], remove middle man 1.0* [0c 0q 0f 0s], split variable 1.0* [0c 0q 0f 0s], replace inline code with function call 1.0* [0c 0q 0f 0s], replace type code with subclasses 1.0* [0c 0q 0f 0s], move statements into function 1.0* [0c 0q 0f 0s], return modified value 1.0 [0c 0q 0f 0s], change value to reference 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Scoring: refactoring (Name a refactoring)

109 answers (Bit Flip and Works on my machine left out); 25 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (7%) | 8 | 0 |
| npe | 57 (52%) | 42 | 0 |
| leak | 0 (0%) | 13 | 0 |
| race | 0 (0%) | 9 | 0 |
| heisenbug | 44 (40%) | 37 | 0 |

Same tier as today: 84/109 (77%).

## Off-by-one (8)

rename variable 5.9 [0c 0q 0f 0s 0p], remove dead code 5.5 [288c 0q 0f 0s 0p], extract method 5.1 [0c 9q 0f 0s 0p], rename method 5.1 [0c 0q 0f 0s 0p], extract variable 4.9 [0c 0q 0f 0s 0p], rename field 4.9 [0c 0q 0f 0s 0p], replace magic literal 4.5 [9715c 0q 0f 0s 0p], inline method 4.5 [0c 183q 0f 0s 2p]

## Null pointer exception (57)

move method 4.2 [0c 0q 0f 0s 0p], inline variable 4.2 [0c 37q 0f 0s 4p], replace nested conditional with guard clauses 4.2 [0c 64q 0f 0s 0p], drop column 4.0* [0c 0q 0f 0s 0p], extract class 3.9 [3254c 0q 0f 0s 0p], Replace Array with Object 3.0 [0c 0q 0f 0s 0p], replace conditional with polymorphism 3.0* [0c 0q 0f 0s 0p], encapsulate field 3.0* [0c 0q 0f 0s 0p], extract superclass 3.0* [0c 0q 0f 0s 0p], extract interface 3.0* [0c 0q 0f 0s 0p], decompose conditional 3.0* [0c 0q 0f 0s 0p], Hide Method 3.0* [0c 0q 0f 0s 0p], replace primitive with object 2.9 [0c 0q 0f 0s 0p], rename column 2.8 [0c 0q 0f 0s 0p], collapse hierarchy 2.8 [0c 0q 0f 0s 0p], Change Bidirectional Association to Unidirectional 2.8 [0c 0q 0f 0s 0p], remove setting method 2.8 [0c 0q 0f 0s 0p], Replace Conditional Logic with Strategy 2.8 [0c 0q 0f 0s 0p], consolidate conditional expression 2.7 [0c 0q 0f 0s 0p], introduce parameter object 2.7 [0c 14q 0f 0s 0p], encapsulate collection 2.7 [0c 0q 0f 0s 0p], pull up field 2.6 [0c 0q 0f 0s 0p], replace constructor with factory function 2.6 [0c 0q 0f 0s 0p], replace inheritance with delegation 2.6 [0c 0q 0f 0s 0p], Extract Adapter 2.5 [0c 0q 0f 0s 0p], push down field 2.5 [0c 0q 0f 0s 0p], inline class 2.5 [0c 0q 0f 0s 0p], Compose Method 2.5 [0c 0q 0f 0s 0p], Replace Delegation with Inheritance 2.4 [0c 0q 0f 0s 0p], Replace Parameter with Method 2.4 [0c 0q 0f 0s 0p], replace control flag with break 2.4 [0c 0q 0f 0s 0p], replace parameter with query 2.4 [0c 0q 0f 0s 0p], Replace Parameter with Method Call 2.4 [0c 0q 0f 0s 0p], Change Unidirectional Association to Bidirectional 2.3 [0c 0q 0f 0s 0p], replace temp with query 2.3 [0c 0q 0f 0s 0p], Unify Interfaces with Adapter 2.3 [0c 0q 0f 0s 0p], split table 2.3 [0c 0q 0f 0s 0p], strangler fig 2.3 [2996c 0q 0f 0s 0p], introduce assertion 2.2 [0c 0q 0f 0s 0p], encapsulate record 2.2 [0c 0q 0f 0s 0p], introduce surrogate key 2.2 [0c 0q 0f 0s 0p], replace command with function 2.2 [0c 0q 0f 0s 0p], separate query from modifier 2.1 [0c 0q 0f 0s 0p], introduce null object 2.1 [791c 87q 0f 0s 0p], split loop 2.1 [0c 0q 0f 0s 0p], combine functions into class 2.1 [0c 0q 0f 0s 0p], pull up method 2.0* [0c 0q 0f 0s 0p], move field 2.0* [0c 0q 0f 0s 0p], replace error code with exception 2.0* [0c 0q 0f 0s 0p], substitute algorithm 2.0* [0c 0q 0f 0s 0p], remove flag argument 2.0* [0c 0q 0f 0s 0p], parameterize function 2.0* [0c 0q 0f 0s 0p], form template method 2.0* [0c 0q 0f 0s 0p], Replace Hard-Coded Notification with Observer 2.0 [0c 0q 0f 0s 0p], Split Temporary Variable 2.0* [0c 0q 0f 0s 0p], Duplicate Observed Data 2.0* [0c 0q 0f 0s 0p], Inline Singleton 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (44)

replace derived variable with query 1.9 [0c 0q 0f 0s 0p], Introduce Polymorphic Creation with Factory Method 1.9 [0c 0q 0f 0s 0p], Introduce Foreign Key 1.9 [0c 0q 0f 0s 0p], remove subclass 1.9 [0c 0q 0f 0s 0p], move statements to callers 1.9 [0c 0q 0f 0s 0p], Replace Constructors with Creation Methods 1.8 [0c 0q 0f 0s 0p], hide delegate 1.8 [0c 0q 0f 0s 0p], change reference to value 1.8 [0c 0q 0f 0s 0p], replace subclass with delegate 1.8 [0c 0q 0f 0s 0p], replace column with table 1.8 [0c 0q 0f 0s 0p], Encapsulate Classes with Factory 1.8 [0c 0q 0f 0s 0p], replace query with parameter 1.7 [0c 0q 0f 0s 0p], Replace Conditional Dispatcher with Command 1.7 [0c 0q 0f 0s 0p], parallel change 1.6 [0c 0q 0f 0s 0p], Replace One/Many Distinctions with Composite 1.6 [0c 0q 0f 0s 0p], replace exception with precheck 1.6 [0c 0q 0f 0s 0p], Move Column 1.6 [0c 0q 0f 0s 0p], pull up constructor body 1.5 [0c 0q 0f 0s 0p], branch by abstraction 1.5 [0c 0q 0f 0s 0p], Introduce Foreign Method 1.5 [0c 0q 0f 0s 0p], combine functions into transform 1.4 [0c 0q 0f 0s 1p], preserve whole object 1.4 [0c 0q 0f 0s 0p], replace loop with pipeline 1.4 [0c 0q 0f 0s 0p], Encapsulate Table with View 1.4 [0c 0q 0f 0s 0p], Replace Implicit Language with Interpreter 1.3 [0c 0q 0f 0s 0p], slide statements 1.3 [0c 0q 0f 0s 0p], Replace Implicit Tree with Composite 1.3 [0c 0q 0f 0s 0p], Encapsulate Downcast 1.2 [0c 0q 0f 0s 0p], Replace State-Altering Conditionals with State 1.2 [0c 0q 0f 0s 0p], Introduce Local Extension 1.2 [0c 0q 0f 0s 0p], split phase 1.2 [0c 0q 0f 0s 0p], Move Accumulation to Visitor 1.2 [0c 0q 0f 0s 0p], Move Accumulation to Collecting Parameter 1.1 [0c 0q 0f 0s 0p], push down method 1.0* [0c 0q 0f 0s 0p], remove middle man 1.0* [0c 0q 0f 0s 0p], split variable 1.0* [0c 0q 0f 0s 0p], replace inline code with function call 1.0* [0c 0q 0f 0s 0p], replace type code with subclasses 1.0* [0c 0q 0f 0s 0p], move statements into function 1.0* [0c 0q 0f 0s 0p], Move Creation Knowledge to Factory 1.0* [0c 0q 0f 0s 0p], Move Embellishment to Decorator 1.0* [0c 0q 0f 0s 0p], return modified value 1.0 [0c 0q 0f 0s 0p], Encapsulate Composite with Builder 0.8 [0c 0q 0f 0s 0p], change value to reference 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

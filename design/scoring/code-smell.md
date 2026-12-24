# Scoring: code-smell (Name a code smell)

256 answers (Bit Flip and Works on my machine left out); 69 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 14 (5%) | 12 | 0 |
| npe | 58 (23%) | 45 | 0 |
| leak | 6 (2%) | 34 | 0 |
| race | 3 (1%) | 62 | 0 |
| heisenbug | 175 (68%) | 103 | 0 |

Same tier as today: 158/256 (62%).

## Off-by-one (14)

duplicated code 6.0 [0c 716q 0f 0s 0p], spaghetti code 5.8 [3650c 7787q 2f 0s 0p], dead code 5.4 [288c 243q 0f 0s 0p], magic number 5.4 [9715c 194q 0f 0s 0p], long method 5.1 [0c 0q 0f 0s 0p], switch statements 5.0* [0c 11784q 0f 0s 0p], Deep Nesting 4.9 [0c 0q 0f 0s 0p], copy-paste programming 4.8 [0c 4763q 0f 0s 6p], large class 4.6 [1441c 27q 1f 0s 0p], callback hell 4.6 [0c 0q 0f 0s 61p], Premature Optimization 4.5 [0c 74q 0f 0s 0p], long parameter list 4.5 [0c 9q 0f 0s 0p], Circular Dependency 4.5 [0c 1735q 0f 0s 106p], global data 4.4 [402c 0q 0f 0s 0p]

## Null pointer exception (58)

Magic Strings 4.2 [0c 0q 0f 0s 38p], Unnecessary Abstraction 4.2 [0c 0q 0f 0s 0p], hard code 4.0* [1236c 155q 0f 0s 263p], big ball of mud 4.0* [0c 0q 0f 0s 0p], Hard-coded Secret 4.0* [0c 0q 0f 0s 33p], Busy waiting 3.0* [581c 102q 0f 0s 0p], magic string 3.0* [579c 37q 0f 0s 0p], interface bloat 3.0 [36c 0q 0f 0s 0p], uncommunicative name 3.0* [0c 0q 0f 0s 0p], data class 3.0* [0c 391q 0f 0s 0p], N+1 Query Problem 3.0* [0c 0q 0f 0s 65p], Ignored Test 3.0* [0c 0q 0f 0s 0p], inappropriate intimacy 3.0 [0c 0q 0f 0s 0p], feature envy 3.0 [0c 4q 2f 0s 0p], Wide Hierarchy 3.0 [0c 0q 0f 0s 0p], anemic domain model 2.9 [660c 67q 0f 0s 0p], shotgun surgery 2.9 [594c 0q 4f 0s 0p], data clumps 2.9 [0c 0q 0f 0s 0p], base class depends on subclass 2.9 [0c 0q 0f 0s 0p], primitive obsession 2.8 [0c 0q 0f 0s 0p], divergent change 2.8 [0c 0q 0f 0s 0p], status variable 2.8 [0c 0q 0f 0s 0p], Distributed Monolith 2.7 [0c 0q 0f 0s 0p], test code duplication 2.7 [0c 0q 0f 0s 0p], Stringly typed 2.6 [0c 0q 0f 0s 105p], Prop Drilling 2.6 [0c 6q 0f 0s 0p], Excessive Setup 2.5 [0c 0q 0f 0s 0p], Empty Test 2.5 [0c 0q 0f 0s 0p], Tag soup 2.5 [0c 38q 8f 0s 0p], Unstable dependency 2.5 [0c 0q 0f 0s 0p], cargo cult programming 2.5 [2592c 0q 0f 0s 42p], God Component 2.5 [0c 0q 0f 0s 0p], poltergeist 2.4 [268c 0q 0f 0s 0p], obscured intent 2.4 [0c 0q 0f 0s 2p], temporary field 2.3 [0c 0q 0f 0s 0p], No API Versioning 2.3 [0c 0q 0f 0s 0p], action at a distance 2.3 [474c 0q 0f 0s 0p], refused bequest 2.3 [0c 0q 0f 0s 0p], Redundant Assertion 2.2 [0c 0q 0f 0s 0p], lazy class 2.2 [0c 0q 0f 0s 0p], parallel inheritance hierarchies 2.2 [0c 0q 0f 0s 0p], Ambiguous Interface 2.2 [0c 0q 0f 0s 0p], constant interface 2.1 [70c 0q 0f 0s 0p], Cyclic Hierarchy 2.1 [0c 0q 0f 0s 0p], Multipath Hierarchy 2.1 [0c 0q 0f 0s 0p], golden hammer 2.0 [0c 0q 0f 0s 0p], Verbose Test 2.0 [0c 0q 0f 0s 0p], spaghetti query 2.0 [0c 0q 0f 0s 0p], reinvent the wheel 2.0* [1185c 0q 0f 0s 664p], message chains 2.0* [0c 0q 0f 0s 5p], middle man 2.0* [0c 551q 1f 0s 0p], mutable data 2.0* [0c 0q 0f 0s 0p], flag argument 2.0* [0c 0q 0f 0s 0p], inconsistent names 2.0* [0c 0q 0f 0s 3p], Gold Plating 2.0* [0c 0q 0f 0s 0p], Suspicious comment 2.0* [0c 0q 0f 0s 0p], Glue Code 2.0* [0c 0q 0f 0s 0p], Reinventing the square wheel 2.0* [0c 0q 0f 0s 0p]

## Memory leak (6)

Entity-Attribute-Value 2.0 [0c 873q 0f 0s 0p], analysis paralysis 1.5 [6691c 0q 0f 0s 0p], erratic test 1.0* [0c 0q 0f 0s 109p], Exception Handling 1.0* [0c 53690q 0f 0s 0p], Polymorphic Associations 0.9 [0c 1316q 0f 0s 0p], comments as deodorant 0.0* [0c 6430q 0f 0s 0p]

## Race condition (3)

Div Soup 1.0* [0c 0q 0f 0s 58p], slow tests 1.0* [0c 0q 0f 0s 21p], Retry Storm 0.8 [0c 0q 0f 0s 18p]

## Heisenbug (175)

No Caching 2.0 [0c 0q 0f 0s 0p], Unnecessary Macros 2.0 [0c 0q 0f 0s 0p], speculative generality 2.0 [0c 0q 0f 0s 0p], Shared Persistence 1.9 [0c 0q 0f 0s 0p], alternative classes with different interfaces 1.9 [0c 0q 0f 0s 0p], fragile fixture 1.9 [0c 0q 0f 0s 0p], stovepipe system 1.9 [148c 0q 0f 0s 0p], sequential coupling 1.9 [77c 0q 0f 0s 0p], Hub-like Dependency 1.8 [0c 0q 0f 0s 0p], database-as-IPC 1.8 [86c 0q 0f 0s 0p], Member Ignoring Method 1.8 [0c 0q 0f 0s 0p], Classitis 1.8 [0c 0q 0f 0s 1p], Coding by Exception 1.8 [0c 0q 0f 0s 0p], high test maintenance cost 1.8 [0c 0q 0f 0s 0p], Dead Experimental Codepaths 1.8 [0c 0q 0f 0s 0p], Unnecessary Iteration 1.7 [0c 0q 0f 0s 0p], Dependent Test 1.7 [0c 0q 0f 0s 0p], Duplicate Assert 1.7 [0c 0q 0f 0s 0p], Multicolumn Attributes 1.7 [0c 0q 0f 0s 0p], Megaservice 1.7 [0c 0q 0f 0s 1p], Monolithic Persistence 1.7 [0c 0q 0f 0s 0p], incomplete library class 1.7 [0c 0q 0f 0s 0p], combinatorial explosion 1.6 [0c 0q 0f 0s 0p], implicit columns 1.6 [0c 0q 0f 0s 0p], assertion roulette 1.6 [0c 0q 0f 0s 0p], Constructor Initialization 1.6 [0c 0q 0f 0s 0p], abstraction inversion 1.6 [231c 0q 0f 0s 0p], tramp data 1.6 [0c 0q 0f 0s 0p], ravioli code 1.6 [0c 0q 0f 0s 0p], Get Method Does Not Return 1.5 [0c 0q 0f 0s 0p], Inappropriate Service Intimacy 1.5 [0c 0q 0f 0s 0p], Hub-like Modularization 1.5 [0c 0q 0f 0s 0p], frequent debugging 1.5 [0c 0q 0f 0s 0p], Greedy Microservice 1.4 [0c 0q 0f 0s 0p], index shotgun 1.4 [0c 0q 0f 0s 0p], Empty Password 1.4 [0c 0q 0f 0s 0p], input kludge 1.4 [0c 0q 0f 0s 0p], Functional Decomposition 1.4 [0c 0q 0f 0s 0p], Columns and DataType Not Explicitly Set 1.4 [0c 0q 0f 0s 0p], Stovepipe Enterprise 1.4 [0c 0q 0f 0s 0p], Admin by Default 1.4 [0c 0q 0f 0s 0p], Unexploited Encapsulation 1.4 [0c 0q 0f 0s 0p], Sleepy Test 1.3 [0c 0q 0f 0s 0p], manual intervention 1.3 [0c 0q 0f 0s 0p], Extraneous Connector 1.3 [0c 0q 0f 0s 0p], Feature Concentration 1.3 [0c 0q 0f 0s 0p], Leaking Inner Class 1.3 [0c 0q 0f 0s 0p], Input Kluge 1.3 [0c 0q 0f 0s 0p], No API Gateway 1.3 [0c 0q 0f 0s 1p], inner-platform effect 1.3 [748c 0q 0f 0s 0p], Multifaceted Abstraction 1.3 [0c 0q 0f 0s 0p], object orgy 1.3 [32c 0q 0f 0s 0p], Object Cesspool 1.3 [0c 0q 0f 0s 0p], sensitive equality 1.3 [0c 0q 0f 0s 0p], Improper Instantiation 1.2 [0c 0q 0f 0s 0p], Busy Database 1.2 [0c 0q 0f 0s 0p], HashMap Usage 1.2 [0c 0q 0f 0s 0p], Overqualified Selectors 1.2 [0c 0q 0f 0s 0p], fallacious comment 1.2 [0c 0q 0f 0s 0p], Nanoservice 1.2 [0c 0q 0f 0s 11p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

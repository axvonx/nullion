# Scoring: language-feature (Name a programming language feature)

57 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 24 (42%) | 24 | 0 |
| npe | 25 (44%) | 25 | 0 |
| leak | 4 (7%) | 3 | 0 |
| race | 1 (2%) | 0 | 0 |
| heisenbug | 3 (5%) | 5 | 0 |

Same tier as today: 55/57 (96%).

## Off-by-one (24)

exception handling 5.5 [1172c 53722q 0f 0s 0p], switch statement 5.3 [1286c 11784q 3f 0s 0p], const 5.3 [0c 10343q 0f 0s 0p], inheritance 5.2 [2041c 836q 0f 0s 62p], modules 5.0 [1748c 22727q 0f 0s 0p], garbage collection 5.0 [6452c 12167q 0f 0s 0p], static typing 4.9 [0c 914q 0f 0s 771p], generics 4.9 [1750c 49718q 0f 0s 90p], interface 4.8 [884c 20067q 1f 0s 0p], lambda 4.8 [2064c 30037q 2f 0s 0p], ternary operator 4.8 [3262c 1982q 0f 0s 0p], enum 4.7 [1803c 22549q 5f 0s 5p], pointers 4.7 [3575c 56664q 0f 0s 206p], iterator 4.7 [668c 14604q 0f 0s 0p], polymorphism 4.7 [0c 0q 0f 0s 0p], default arguments 4.6 [84c 372q 0f 0s 44p], multithreading 4.6 [4893c 140654q 0f 0s 518p], function overloading 4.6 [709c 6925q 0f 0s 49p], dynamic typing 4.6 [0c 251q 0f 0s 490p], string interpolation 4.5 [1451c 1111q 0f 0s 165p], closure 4.5 [3957c 8977q 0f 0s 0p], namespace 4.5 [2856c 12824q 0f 0s 0p], struct 4.5 [1912c 30555q 2f 0s 0p], abstract class 4.4 [529c 5321q 0f 0s 0p]

## Null pointer exception (25)

async await 4.3 [1314c 51715q 3f 0s 698p], type inference 4.3 [1551c 2701q 0f 0s 0p], destructor 4.2 [240c 3198q 0f 0s 292p], tuple 4.1 [6536c 12048q 2f 0s 0p], list comprehension 4.1 [0c 7117q 0f 0s 110p], operator overloading 4.0 [1206c 8524q 0f 0s 249p], goto 4.0* [2010c 1068q 6f 0s 21p], multiple inheritance 4.0* [1804c 2733q 0f 0s 0p], first-class functions 4.0* [1502c 1606q 0f 0s 139p], generator 4.0* [376c 6462q 2f 0s 0p], decorators 4.0* [0c 4986q 0f 0s 3p], preprocessor macro 3.3 [3106c 15516q 1f 0s 69p], reflection 3.3 [2814c 0q 4f 0s 66p], pattern matching 3.0* [1367c 9152q 0f 0s 0p], assertion 3.0* [887c 1475q 0f 0s 0p], implicit coercion 3.0* [780c 2447q 0f 0s 0p], destructuring 3.0* [0c 1361q 0f 0s 146p], set comprehension 2.8 [0c 60q 0f 0s 4p], coroutine 2.7 [0c 2340q 1f 0s 531p], dictionary comprehension 2.7 [0c 871q 0f 0s 8p], dynamic dispatch 2.6 [1816c 176q 0f 0s 0p], tail call optimization 2.5 [3417c 1360q 0f 0s 0p], function-like macro 2.1 [0c 0q 0f 0s 10p], lazy evaluation 2.0* [1697c 2590q 0f 0s 0p], variadic functions 2.0* [1465c 2686q 0f 0s 35p]

## Memory leak (4)

static polymorphism 1.7 [0c 97q 0f 0s 0p], multiple dispatch 1.6 [943c 107q 0f 0s 0p], algebraic effects 0.8 [0c 0q 0f 0s 109p], delimited continuations 0.5 [0c 45q 0f 0s 46p]

## Race condition (1)

derive macro 1.6 [0c 0q 0f 0s 31p]

## Heisenbug (3)

attribute macro 1.6 [0c 0q 0f 0s 2p], generator-based coroutine 1.4 [0c 0q 0f 0s 1p], concept-based polymorphism 0.8 [1145c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

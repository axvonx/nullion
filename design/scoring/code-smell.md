# Scoring: code-smell (Name a code smell)

111 answers (Bit Flip and Works on my machine left out); 36 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (10%) | 11 | 0 |
| npe | 33 (30%) | 33 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 66 (59%) | 66 | 0 |

Same tier as today: 111/111 (100%).

## Off-by-one (11)

duplicated code 6.0 [0c 716q 0f 0s], spaghetti code 5.8 [3650c 7787q 2f 0s], dead code 5.4 [288c 243q 0f 0s], magic number 5.4 [9715c 194q 0f 0s], long method 5.1 [0c 0q 0f 0s], switch statements 5.0* [0c 11784q 0f 0s], copy-paste programming 4.8 [0c 4763q 0f 0s], large class 4.6 [1441c 27q 1f 0s], callback hell 4.6 [0c 0q 0f 0s], long parameter list 4.5 [0c 9q 0f 0s], global data 4.4 [402c 0q 0f 0s]

## Null pointer exception (33)

hard code 4.0* [1236c 155q 0f 0s], big ball of mud 4.0* [0c 0q 0f 0s], magic string 3.0* [579c 37q 0f 0s], interface bloat 3.0 [36c 0q 0f 0s], uncommunicative name 3.0* [0c 0q 0f 0s], data class 3.0* [0c 391q 0f 0s], inappropriate intimacy 3.0 [0c 0q 0f 0s], feature envy 3.0 [0c 4q 2f 0s], anemic domain model 2.9 [660c 67q 0f 0s], shotgun surgery 2.9 [594c 0q 4f 0s], data clumps 2.9 [0c 0q 0f 0s], base class depends on subclass 2.9 [0c 0q 0f 0s], primitive obsession 2.8 [0c 0q 0f 0s], divergent change 2.8 [0c 0q 0f 0s], status variable 2.8 [0c 0q 0f 0s], test code duplication 2.7 [0c 0q 0f 0s], cargo cult programming 2.5 [2592c 0q 0f 0s], poltergeist 2.4 [268c 0q 0f 0s], obscured intent 2.4 [0c 0q 0f 0s], temporary field 2.3 [0c 0q 0f 0s], action at a distance 2.3 [474c 0q 0f 0s], refused bequest 2.3 [0c 0q 0f 0s], lazy class 2.2 [0c 0q 0f 0s], parallel inheritance hierarchies 2.2 [0c 0q 0f 0s], constant interface 2.1 [70c 0q 0f 0s], golden hammer 2.0 [0c 0q 0f 0s], spaghetti query 2.0 [0c 0q 0f 0s], reinvent the wheel 2.0* [1185c 0q 0f 0s], message chains 2.0* [0c 0q 0f 0s], middle man 2.0* [0c 551q 1f 0s], mutable data 2.0* [0c 0q 0f 0s], flag argument 2.0* [0c 0q 0f 0s], inconsistent names 2.0* [0c 0q 0f 0s]

## Memory leak (1)

analysis paralysis 1.5 [6691c 0q 0f 0s]

## Race condition (0)



## Heisenbug (66)

speculative generality 2.0 [0c 0q 0f 0s], alternative classes with different interfaces 1.9 [0c 0q 0f 0s], fragile fixture 1.9 [0c 0q 0f 0s], stovepipe system 1.9 [148c 0q 0f 0s], sequential coupling 1.9 [77c 0q 0f 0s], database-as-IPC 1.8 [86c 0q 0f 0s], high test maintenance cost 1.8 [0c 0q 0f 0s], incomplete library class 1.7 [0c 0q 0f 0s], combinatorial explosion 1.6 [0c 0q 0f 0s], implicit columns 1.6 [0c 0q 0f 0s], assertion roulette 1.6 [0c 0q 0f 0s], abstraction inversion 1.6 [231c 0q 0f 0s], tramp data 1.6 [0c 0q 0f 0s], ravioli code 1.6 [0c 0q 0f 0s], frequent debugging 1.5 [0c 0q 0f 0s], index shotgun 1.4 [0c 0q 0f 0s], input kludge 1.4 [0c 0q 0f 0s], manual intervention 1.3 [0c 0q 0f 0s], inner-platform effect 1.3 [748c 0q 0f 0s], object orgy 1.3 [32c 0q 0f 0s], sensitive equality 1.3 [0c 0q 0f 0s], fallacious comment 1.2 [0c 0q 0f 0s], eager test 1.2 [0c 0q 0f 0s], indecent exposure 1.2 [0c 0q 0f 0s], Boolean blindness 1.1 [0c 0q 0f 0s], general fixture 1.1 [0c 0q 0f 0s], boat anchor 1.1 [105c 0q 0f 0s], lava flow 1.1 [205c 0q 0f 0s], magic pushbutton 1.0 [104c 0q 0f 0s], binary operator in name 1.0 [0c 0q 0f 0s], error hiding 1.0* [134c 0q 0f 0s], conditional test logic 1.0* [0c 0q 0f 0s], obscure test 1.0* [0c 0q 0f 0s], erratic test 1.0* [0c 0q 0f 0s], buggy tests 1.0* [0c 0q 0f 0s], developers not writing tests 1.0* [0c 0q 0f 0s], hard-to-test code 1.0* [0c 0q 0f 0s], slow tests 1.0* [0c 0q 0f 0s], test logic in production 1.0* [0c 0q 0f 0s], dubious abstraction 1.0* [0c 0q 0f 0s], fallacious method name 1.0* [0c 0q 0f 0s], inappropriate static 1.0* [0c 0q 0f 0s], conditional complexity 1.0* [0c 0q 0f 0s], complicated Boolean expression 1.0* [0c 0q 0f 0s], complicated regex expression 1.0* [0c 0q 0f 0s], what comment 1.0* [0c 0q 0f 0s], fragile test 1.0* [0c 0q 0f 0s], hidden dependencies 1.0* [0c 0q 0f 0s], type embedded in name 1.0* [0c 0q 0f 0s], lasagna code 1.0* [0c 0q 0f 0s], Swiss Army knife 1.0* [0c 0q 1f 0s], ambiguous groups 1.0 [0c 0q 0f 0s], imperative loops 0.9 [0c 0q 0f 0s], vertical separation 0.8 [0c 0q 0f 0s], mystery guest 0.8 [0c 0q 0f 0s], oddball solution 0.8 [0c 0q 0f 0s], continuous obsolescence 0.7 [0c 0q 0f 0s], fate over action 0.7 [0c 0q 0f 0s], yo-yo problem 0.6 [107c 0q 0f 0s], mock trainwreck 0.6 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

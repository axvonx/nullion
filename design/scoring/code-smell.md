# Scoring: code-smell (Name a code smell)

111 answers (Bit Flip and Works on my machine left out); 36 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (10%) | 11 | 0 |
| npe | 33 (30%) | 33 | 0 |
| leak | 2 (2%) | 1 | 0 |
| race | 1 (1%) | 0 | 0 |
| heisenbug | 64 (58%) | 66 | 0 |

Same tier as today: 109/111 (98%).

## Off-by-one (11)

duplicated code 6.0 [0c 716q 0f 0s 0p], spaghetti code 5.8 [3650c 7787q 2f 0s 0p], dead code 5.4 [288c 243q 0f 0s 0p], magic number 5.4 [9715c 194q 0f 0s 0p], long method 5.1 [0c 0q 0f 0s 0p], switch statements 5.0* [0c 11784q 0f 0s 0p], copy-paste programming 4.8 [0c 4763q 0f 0s 6p], large class 4.6 [1441c 27q 1f 0s 0p], callback hell 4.6 [0c 0q 0f 0s 61p], long parameter list 4.5 [0c 9q 0f 0s 0p], global data 4.4 [402c 0q 0f 0s 0p]

## Null pointer exception (33)

hard code 4.0* [1236c 155q 0f 0s 263p], big ball of mud 4.0* [0c 0q 0f 0s 0p], magic string 3.0* [579c 37q 0f 0s 0p], interface bloat 3.0 [36c 0q 0f 0s 0p], uncommunicative name 3.0* [0c 0q 0f 0s 0p], data class 3.0* [0c 391q 0f 0s 0p], inappropriate intimacy 3.0 [0c 0q 0f 0s 0p], feature envy 3.0 [0c 4q 2f 0s 0p], anemic domain model 2.9 [660c 67q 0f 0s 0p], shotgun surgery 2.9 [594c 0q 4f 0s 0p], data clumps 2.9 [0c 0q 0f 0s 0p], base class depends on subclass 2.9 [0c 0q 0f 0s 0p], primitive obsession 2.8 [0c 0q 0f 0s 0p], divergent change 2.8 [0c 0q 0f 0s 0p], status variable 2.8 [0c 0q 0f 0s 0p], test code duplication 2.7 [0c 0q 0f 0s 0p], cargo cult programming 2.5 [2592c 0q 0f 0s 42p], poltergeist 2.4 [268c 0q 0f 0s 0p], obscured intent 2.4 [0c 0q 0f 0s 2p], temporary field 2.3 [0c 0q 0f 0s 0p], action at a distance 2.3 [474c 0q 0f 0s 0p], refused bequest 2.3 [0c 0q 0f 0s 0p], lazy class 2.2 [0c 0q 0f 0s 0p], parallel inheritance hierarchies 2.2 [0c 0q 0f 0s 0p], constant interface 2.1 [70c 0q 0f 0s 0p], golden hammer 2.0 [0c 0q 0f 0s 0p], spaghetti query 2.0 [0c 0q 0f 0s 0p], reinvent the wheel 2.0* [1185c 0q 0f 0s 664p], message chains 2.0* [0c 0q 0f 0s 5p], middle man 2.0* [0c 551q 1f 0s 0p], mutable data 2.0* [0c 0q 0f 0s 0p], flag argument 2.0* [0c 0q 0f 0s 0p], inconsistent names 2.0* [0c 0q 0f 0s 3p]

## Memory leak (2)

analysis paralysis 1.5 [6691c 0q 0f 0s 0p], erratic test 1.0* [0c 0q 0f 0s 109p]

## Race condition (1)

slow tests 1.0* [0c 0q 0f 0s 21p]

## Heisenbug (64)

speculative generality 2.0 [0c 0q 0f 0s 0p], alternative classes with different interfaces 1.9 [0c 0q 0f 0s 0p], fragile fixture 1.9 [0c 0q 0f 0s 0p], stovepipe system 1.9 [148c 0q 0f 0s 0p], sequential coupling 1.9 [77c 0q 0f 0s 0p], database-as-IPC 1.8 [86c 0q 0f 0s 0p], high test maintenance cost 1.8 [0c 0q 0f 0s 0p], incomplete library class 1.7 [0c 0q 0f 0s 0p], combinatorial explosion 1.6 [0c 0q 0f 0s 0p], implicit columns 1.6 [0c 0q 0f 0s 0p], assertion roulette 1.6 [0c 0q 0f 0s 0p], abstraction inversion 1.6 [231c 0q 0f 0s 0p], tramp data 1.6 [0c 0q 0f 0s 0p], ravioli code 1.6 [0c 0q 0f 0s 0p], frequent debugging 1.5 [0c 0q 0f 0s 0p], index shotgun 1.4 [0c 0q 0f 0s 0p], input kludge 1.4 [0c 0q 0f 0s 0p], manual intervention 1.3 [0c 0q 0f 0s 0p], inner-platform effect 1.3 [748c 0q 0f 0s 0p], object orgy 1.3 [32c 0q 0f 0s 0p], sensitive equality 1.3 [0c 0q 0f 0s 0p], fallacious comment 1.2 [0c 0q 0f 0s 0p], eager test 1.2 [0c 0q 0f 0s 0p], indecent exposure 1.2 [0c 0q 0f 0s 0p], Boolean blindness 1.1 [0c 0q 0f 0s 4p], general fixture 1.1 [0c 0q 0f 0s 0p], boat anchor 1.1 [105c 0q 0f 0s 0p], lava flow 1.1 [205c 0q 0f 0s 0p], magic pushbutton 1.0 [104c 0q 0f 0s 0p], binary operator in name 1.0 [0c 0q 0f 0s 0p], error hiding 1.0* [134c 0q 0f 0s 1p], conditional test logic 1.0* [0c 0q 0f 0s 0p], obscure test 1.0* [0c 0q 0f 0s 0p], buggy tests 1.0* [0c 0q 0f 0s 2p], developers not writing tests 1.0* [0c 0q 0f 0s 0p], hard-to-test code 1.0* [0c 0q 0f 0s 0p], test logic in production 1.0* [0c 0q 0f 0s 0p], dubious abstraction 1.0* [0c 0q 0f 0s 0p], fallacious method name 1.0* [0c 0q 0f 0s 0p], inappropriate static 1.0* [0c 0q 0f 0s 0p], conditional complexity 1.0* [0c 0q 0f 0s 0p], complicated Boolean expression 1.0* [0c 0q 0f 0s 0p], complicated regex expression 1.0* [0c 0q 0f 0s 0p], what comment 1.0* [0c 0q 0f 0s 0p], fragile test 1.0* [0c 0q 0f 0s 0p], hidden dependencies 1.0* [0c 0q 0f 0s 0p], type embedded in name 1.0* [0c 0q 0f 0s 0p], lasagna code 1.0* [0c 0q 0f 0s 8p], Swiss Army knife 1.0* [0c 0q 1f 0s 0p], ambiguous groups 1.0 [0c 0q 0f 0s 0p], imperative loops 0.9 [0c 0q 0f 0s 8p], vertical separation 0.8 [0c 0q 0f 0s 0p], mystery guest 0.8 [0c 0q 0f 0s 0p], oddball solution 0.8 [0c 0q 0f 0s 1p], continuous obsolescence 0.7 [0c 0q 0f 0s 0p], fate over action 0.7 [0c 0q 0f 0s 0p], yo-yo problem 0.6 [107c 0q 0f 0s 0p], mock trainwreck 0.6 [0c 0q 0f 0s 0p], insider trading 0.5 [0c 0q 0f 0s 0p], Metadata Tribbles 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

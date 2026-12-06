# Scoring: parsing-algorithm (Name a parsing algorithm)

38 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (5%) | 2 | 0 |
| npe | 12 (32%) | 12 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (5%) | 2 | 0 |
| heisenbug | 22 (58%) | 22 | 0 |

Same tier as today: 38/38 (100%).

## Off-by-one (2)

recursive descent parser 3.6 [2380c 215q 0f 0s 0p], LL parser 3.3 [0c 0q 0f 0s 13p]

## Null pointer exception (12)

LR parser 3.2 [0c 0q 0f 0s 18p], LL(k) parsing 2.9 [0c 0q 0f 0s 3p], LALR parser 2.9 [992c 175q 0f 0s 34p], predictive parsing 2.7 [0c 0q 0f 0s 0p], LR(k) parsing 2.5 [0c 0q 0f 0s 2p], operator-precedence parser 2.4 [0c 0q 0f 0s 7p], shunting yard algorithm 2.4 [4070c 129q 0f 0s 0p], simple LR parser 2.4 [0c 0q 0f 0s 1p], CYK algorithm 2.3 [0c 0q 0f 0s 1p], LR(0) parsing 2.2 [0c 0q 0f 0s 7p], LL(*) parsing 2.1 [0c 0q 0f 0s 0p], PEG parsing 2.0 [2807c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (2)

Earley parser 1.9 [615c 27q 0f 0s 10p], Marpa 0.8 [0c 24q 0f 0s 1p]

## Heisenbug (22)

chart parser 1.9 [82c 0q 0f 0s 0p], canonical LR parser 1.9 [0c 0q 0f 0s 2p], precedence climbing 1.6 [0c 0q 0f 0s 0p], LR-regular parsing 1.6 [0c 0q 0f 0s 0p], packrat parser 1.6 [281c 5q 0f 0s 5p], GLR parser 1.5 [383c 0q 0f 0s 6p], canonical LR(1) parsing 1.5 [0c 0q 0f 0s 2p], tail recursive parser 1.4 [16c 0q 0f 0s 0p], recursive ascent parser 1.4 [96c 0q 0f 0s 0p], Pager's LR(1) algorithm 1.4 [0c 0q 0f 0s 0p], GLL parser 1.4 [0c 0q 0f 0s 0p], IELR(1) parsing 1.3 [0c 0q 0f 0s 2p], simple precedence parsing 1.2 [0c 0q 0f 0s 0p], Valiant's algorithm 1.2 [0c 0q 0f 0s 0p], augmented transition network parsing 1.2 [69c 0q 0f 0s 0p], ALL(*) parsing 1.2 [0c 0q 0f 0s 17p], left corner parser 1.1 [0c 0q 0f 0s 0p], bounded-context parsing 0.7 [0c 0q 0f 0s 0p], Unger's parsing method 0.7 [0c 0q 0f 0s 0p], Kasami's algorithm 0.5 [0c 0q 0f 0s 0p], Pika parsing 0.5 [0c 0q 0f 0s 0p], Frost-Hafiz-Callaghan parsing 0.5 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: parsing-algorithm (Name a parsing algorithm)

38 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (5%) | 2 | 0 |
| npe | 12 (32%) | 12 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (5%) | 2 | 0 |
| heisenbug | 22 (58%) | 22 | 0 |

Same tier as today: 38/38 (100%).

## Off-by-one (2)

recursive descent parser 3.6 [2380c 215q 0f 0s], LL parser 3.3 [0c 0q 0f 0s]

## Null pointer exception (12)

LR parser 3.2 [0c 0q 0f 0s], LL(k) parsing 2.9 [0c 0q 0f 0s], LALR parser 2.9 [992c 175q 0f 0s], predictive parsing 2.7 [0c 0q 0f 0s], LR(k) parsing 2.5 [0c 0q 0f 0s], operator-precedence parser 2.4 [0c 0q 0f 0s], shunting yard algorithm 2.4 [4070c 129q 0f 0s], simple LR parser 2.4 [0c 0q 0f 0s], CYK algorithm 2.3 [0c 0q 0f 0s], LR(0) parsing 2.2 [0c 0q 0f 0s], LL(*) parsing 2.1 [0c 0q 0f 0s], PEG parsing 2.0 [2807c 0q 0f 0s]

## Memory leak (0)



## Race condition (2)

Earley parser 1.9 [615c 27q 0f 0s], Marpa 0.8 [0c 24q 0f 0s]

## Heisenbug (22)

chart parser 1.9 [82c 0q 0f 0s], canonical LR parser 1.9 [0c 0q 0f 0s], precedence climbing 1.6 [0c 0q 0f 0s], LR-regular parsing 1.6 [0c 0q 0f 0s], packrat parser 1.6 [281c 5q 0f 0s], GLR parser 1.5 [383c 0q 0f 0s], canonical LR(1) parsing 1.5 [0c 0q 0f 0s], tail recursive parser 1.4 [16c 0q 0f 0s], recursive ascent parser 1.4 [96c 0q 0f 0s], Pager's LR(1) algorithm 1.4 [0c 0q 0f 0s], GLL parser 1.4 [0c 0q 0f 0s], IELR(1) parsing 1.3 [0c 0q 0f 0s], simple precedence parsing 1.2 [0c 0q 0f 0s], Valiant's algorithm 1.2 [0c 0q 0f 0s], augmented transition network parsing 1.2 [69c 0q 0f 0s], ALL(*) parsing 1.2 [0c 0q 0f 0s], left corner parser 1.1 [0c 0q 0f 0s], bounded-context parsing 0.7 [0c 0q 0f 0s], Unger's parsing method 0.7 [0c 0q 0f 0s], Kasami's algorithm 0.5 [0c 0q 0f 0s], Pika parsing 0.5 [0c 0q 0f 0s], Frost-Hafiz-Callaghan parsing 0.5 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

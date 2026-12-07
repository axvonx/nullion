# Scoring: game-of-life-pattern (Name a Game of Life pattern)

13 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (15%) | 3 | 0 |
| npe | 5 (38%) | 8 | 0 |
| leak | 0 (0%) | 2 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 6 (46%) | 0 | 0 |

Same tier as today: 4/13 (31%).

## Off-by-one (2)

glider 7.0* [0c 0q 6f 0s 0p], blinker 5.0* [0c 0q 2f 0s 0p]

## Null pointer exception (5)

block 4.0* [0c 0q 1f 0s 0p], pulsar 2.7 [0c 68q 0f 0s 0p], beacon 2.5 [0c 0q 5f 0s 0p], toad 2.4 [0c 0q 3f 0s 0p], beehive 2.1 [0c 0q 3f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (6)

loaf 1.9 [0c 0q 2f 0s 0p], lightweight spaceship 1.8 [0c 0q 0f 0s 0p], boat 1.7 [0c 0q 0f 0s 0p], tub 1.7 [0c 0q 0f 0s 0p], middleweight spaceship 1.4 [0c 0q 0f 0s 0p], heavyweight spaceship 1.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

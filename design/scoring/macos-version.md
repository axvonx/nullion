# Scoring: macos-version (Name a macOS or classic Mac OS version)

42 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 5 | 0 |
| npe | 28 (67%) | 7 | 0 |
| leak | 0 (0%) | 9 | 0 |
| race | 0 (0%) | 11 | 0 |
| heisenbug | 13 (31%) | 10 | 0 |

Same tier as today: 13/42 (31%).

## Off-by-one (1)

Big Sur 4.6 [0c 1090q 0f 0s 0p]

## Null pointer exception (28)

Snow Leopard 4.2 [0c 3232q 0f 0s 0p], Monterey 4.2 [0c 534q 0f 0s 0p], Mojave 4.1 [0c 1157q 0f 0s 0p], Catalina 4.1 [0c 1765q 0f 0s 0p], Yosemite 4.1 [0c 2562q 0f 0s 0p], Mavericks 4.0* [0c 2395q 0f 0s 0p], Sonoma 4.0 [0c 195q 0f 0s 0p], Lion 4.0 [0c 3456q 0f 0s 0p], Mountain Lion 3.9 [0c 2121q 0f 0s 0p], System 7 3.7 [0c 0q 0f 0s 0p], Tiger 3.7 [0c 74q 3f 0s 0p], Ventura 3.6 [0c 373q 0f 0s 0p], Leopard 3.5 [0c 605q 2f 0s 0p], Sequoia 3.4 [0c 0q 2f 0s 0p], Mac OS 8 3.1 [0c 0q 0f 0s 0p], Panther 3.1 [0c 0q 0f 0s 0p], Mac OS 9 3.0* [0c 0q 0f 0s 0p], Sierra 3.0* [0c 1711q 0f 0s 0p], High Sierra 3.0* [0c 955q 0f 0s 0p], Jaguar 2.8 [0c 0q 2f 0s 0p], System 7.5 2.5 [0c 0q 0f 0s 0p], System 7.1 2.5 [0c 0q 0f 0s 0p], System 6 2.4 [0c 0q 0f 0s 0p], Mac OS 9.1 2.3 [0c 0q 0f 0s 0p], Mac OS 9.2 2.1 [0c 0q 0f 0s 0p], Mac OS 8.1 2.0 [0c 0q 0f 0s 0p], El Capitan 2.0* [0c 1449q 0f 0s 0p], System 7.5.3 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (13)

Mac OS 8.5 2.0 [0c 0q 0f 0s 0p], Cheetah 1.9 [0c 0q 0f 0s 0p], System 7.5.5 1.9 [0c 0q 0f 0s 0p], Mac OS 8.6 1.7 [0c 0q 0f 0s 0p], Mac OS 7.6 1.6 [0c 0q 0f 0s 0p], Mac OS 9.2.2 1.6 [0c 0q 0f 0s 0p], System 1 1.6 [0c 0q 0f 0s 0p], Mac OS X Public Beta 1.6 [0c 0q 0f 0s 0p], Puma 1.6 [0c 0q 0f 0s 0p], Rhapsody 1.4 [0c 0q 5f 0s 0p], Tahoe 0.7 [0c 5q 0f 0s 0p], Gershwin 0.6 [0c 0q 0f 0s 0p], Golden Gate 0.4 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

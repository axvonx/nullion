# Scoring: system-sound (Name a built-in Mac or Windows alert sound)

45 answers (Bit Flip and Works on my machine left out); 37 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (7%) | 6 | 0 |
| npe | 29 (64%) | 10 | 0 |
| leak | 0 (0%) | 8 | 0 |
| race | 2 (4%) | 14 | 0 |
| heisenbug | 11 (24%) | 7 | 0 |

Same tier as today: 17/45 (38%).

## Off-by-one (3)

ding 6.0* [0c 0q 18f 0s 0p], Windows Error 5.0* [0c 79q 0f 0s 0p], Windows XP Startup 5.0* [0c 11q 0f 0s 0p]

## Null pointer exception (29)

Ping 4.0* [9787c 0q 3f 0s 0p], tada 4.0* [0c 0q 0f 0s 0p], Mac startup chime 4.0* [0c 0q 0f 0s 0p], chimes 4.0* [0c 0q 1f 0s 0p], Windows XP Shutdown 4.0* [0c 0q 0f 0s 0p], Critical Stop 4.0* [0c 0q 0f 0s 0p], Exclamation 4.0* [0c 0q 0f 0s 0p], Default Beep 4.0* [0c 0q 0f 0s 0p], Purr 3.0* [13071c 0q 2f 0s 0p], Basso 3.0* [0c 0q 0f 0s 0p], Glass 3.0* [0c 0q 2f 0s 0p], Funk 3.0* [0c 0q 2f 0s 0p], chord 3.0* [0c 0q 2f 0s 0p], Pop 3.0* [0c 0q 0f 0s 0p], notify 3.0* [0c 0q 4f 0s 0p], Hero 3.0* [0c 0q 1f 0s 0p], Frog 3.0* [0c 0q 8f 0s 0p], Asterisk 3.0* [0c 0q 19f 0s 0p], Windows Hardware Insert 3.0* [0c 0q 0f 0s 0p], Windows Hardware Remove 3.0* [0c 0q 0f 0s 0p], Quack 2.0* [34041c 0q 1f 0s 0p], The Microsoft Sound 2.0* [1375c 0q 0f 0s 0p], Bottle 2.0* [0c 0q 2f 0s 0p], Morse 2.0* [0c 0q 8f 181s 0p], Tink 2.0* [0c 0q 3f 0s 0p], recycle 2.0* [0c 0q 5f 0s 0p], Simple Beep 2.0* [0c 0q 0f 0s 0p], Wild Eep 2.0* [0c 0q 0f 0s 0p], Windows User Account Control 2.0* [0c 796q 0f 0s 0p]

## Memory leak (0)



## Race condition (2)

Blow 1.8 [0c 0q 36f 0s 0p], ringout 1.8 [0c 14q 0f 0s 0p]

## Heisenbug (11)

Submarine 1.8 [0c 0q 2f 0s 0p], Windows Hardware Fail 1.7 [0c 0q 0f 0s 0p], Windows Battery Critical 1.5 [0c 0q 0f 0s 0p], Windows Navigation Start 1.4 [0c 0q 0f 0s 0p], Indigo 1.1 [0c 0q 1f 0s 0p], ringin 1.0* [0c 0q 0f 0s 0p], Droplet 1.0* [0c 0q 2f 0s 0p], Clink-Klank 1.0* [0c 0q 0f 0s 0p], Monkey 1.0* [0c 0q 7f 0s 0p], ChuToy 1.0* [0c 0q 0f 0s 0p], Logjam 0.8 [0c 9q 6f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

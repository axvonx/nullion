# Scoring: video-game-console-1990s (Name a video game console from the 1990s)

33 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (9%) | 3 | 0 |
| npe | 4 (12%) | 4 | 0 |
| leak | 4 (12%) | 6 | 0 |
| race | 8 (24%) | 8 | 0 |
| heisenbug | 14 (42%) | 12 | 2 |

Same tier as today: 31/33 (94%).

## Off-by-one (3)

PlayStation 5.5 [43827c 96q 0f 0s 41p], Nintendo 64 5.0 [33659c 0q 0f 0s 105p], Super Nintendo Entertainment System 4.7 [35973c 0q 0f 0s 506p]

## Null pointer exception (4)

Sega Saturn 3.0 [25617c 0q 2f 0s 48p], Game Boy Color 2.9 [19116c 0q 0f 0s 0p], Dreamcast 2.6 [28917c 0q 0f 0s 243p], Game Gear 2.4 [10634c 0q 0f 0s 0p]

## Memory leak (4)

Atari Jaguar 1.7 [11017c 0q 2f 0s 20p], Virtual Boy 1.6 [10270c 0q 0f 0s 0p], WonderSwan 1.1 [6951c 0q 0f 0s 9p], Bandai Pippin 0.5 [7078c 0q 0f 0s 0p]

## Race condition (8)

Amiga CD32 1.2 [3466c 0q 0f 0s 15p], Neo Geo Pocket 1.1 [4849c 0q 0f 0s 0p], TurboDuo 1.1 [2012c 0q 0f 0s 0p], TurboExpress 0.7 [2526c 0q 0f 0s 4p], Tiger Game.com 0.7 [3717c 0q 0f 0s 1p], Sega Pico 0.5 [4620c 0q 0f 0s 2p], PC-FX 0.5 [3503c 0q 0f 0s 3p], FM Towns Marty 0.4 [2610c 0q 0f 0s 5p]

## Heisenbug (14)

3DO 1.4 [0c 0q 0f 0s 3p], Neo Geo AES 1.1 [0c 0q 0f 0s 0p], Neo Geo CD 1.1 [0c 0q 0f 0s 2p], Sega Nomad 0.9 [0c 0q 0f 0s 2p], Commodore 64 Games System 0.7 [1253c 0q 0f 0s 0p], Mega Duck 0.7 [769c 0q 0f 0s 1p], Commodore CDTV 0.5 [0c 0q 0f 0s 2p], Super A'Can 0.5 [930c 0q 0f 0s 0p], Amstrad GX4000 0.5 [0c 0q 0f 0s 1p], Tiger R-Zone 0.5 [1196c 0q 0f 0s 0p], Pioneer LaserActive 0.4 [0c 0q 0f 0s 10p], Watara Supervision 0.4 [1201c 0q 0f 0s 0p], Gamate 0.3 [569c 0q 0f 0s 0p], Bandai Playdia 0.3 [1235c 0q 0f 0s 0p]

## Confirmed lines the scores disagree with (never moved)

- 3DO: leak in the bank, scores say heisenbug (3DO 1.4 [0c 0q 0f 0s 3p])
- Neo Geo AES: leak in the bank, scores say heisenbug (Neo Geo AES 1.1 [0c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

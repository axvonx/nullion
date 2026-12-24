# Scoring: video-game-console-1990s (Name a video game console from the 1990s)

46 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (11%) | 5 | 0 |
| npe | 4 (9%) | 4 | 0 |
| leak | 4 (9%) | 6 | 0 |
| race | 10 (22%) | 15 | 0 |
| heisenbug | 23 (50%) | 16 | 2 |

Same tier as today: 39/46 (85%).

## Off-by-one (5)

PlayStation 5.5 [43827c 96q 0f 0s 41p], Nintendo 64 5.0 [33659c 0q 0f 0s 105p], Super Nintendo Entertainment System 4.7 [35973c 0q 0f 0s 506p], Sega Genesis 4.6 [34121c 0q 4f 0s 83p], Game Boy 4.4 [34699c 105q 1f 1430s 457p]

## Null pointer exception (4)

Sega Saturn 3.0 [25617c 0q 2f 0s 48p], Game Boy Color 2.9 [19116c 0q 0f 0s 0p], Dreamcast 2.6 [28917c 424q 0f 0s 243p], Game Gear 2.4 [10634c 0q 0f 0s 0p]

## Memory leak (4)

Atari Jaguar 1.7 [11017c 0q 2f 0s 20p], Virtual Boy 1.6 [10270c 0q 0f 0s 0p], WonderSwan 1.1 [6951c 0q 0f 0s 9p], Bandai Pippin 0.5 [7078c 0q 0f 0s 0p]

## Race condition (10)

Dendy 1.6 [3707c 0q 1f 0s 0p], Amiga CD32 1.2 [3466c 0q 0f 0s 15p], Neo Geo Pocket 1.1 [4849c 0q 0f 0s 0p], TurboDuo 1.1 [2012c 0q 0f 0s 0p], TurboExpress 0.7 [2526c 0q 0f 0s 4p], Tiger Game.com 0.7 [3717c 0q 0f 0s 1p], Sega Pico 0.5 [4620c 0q 0f 0s 2p], PC-FX 0.5 [3503c 0q 0f 0s 3p], Pegasus 0.4 [1643c 0q 3f 0s 0p], FM Towns Marty 0.4 [2610c 0q 0f 0s 5p]

## Heisenbug (23)

3DO 1.4 [0c 0q 0f 0s 3p], Neo Geo AES 1.1 [0c 0q 0f 0s 0p], Neo Geo CD 1.1 [0c 0q 0f 0s 2p], Sega Nomad 0.9 [0c 0q 0f 0s 2p], R-Zone 0.8 [0c 0q 0f 0s 0p], Game Master 0.7 [561c 0q 0f 0s 0p], Commodore 64 Games System 0.7 [1253c 0q 0f 0s 0p], Mega Duck 0.7 [769c 0q 0f 0s 1p], PC Engine GT 0.6 [0c 0q 0f 0s 4p], Commodore CDTV 0.5 [0c 0q 0f 0s 2p], Super A'Can 0.5 [930c 0q 0f 0s 0p], Amstrad GX4000 0.5 [0c 0q 0f 0s 1p], Tiger R-Zone 0.5 [1196c 0q 0f 0s 0p], Pioneer LaserActive 0.4 [0c 0q 0f 0s 10p], Tandy Video Information System 0.4 [0c 0q 0f 0s 0p], Watara Supervision 0.4 [1201c 0q 0f 0s 0p], CPS Changer 0.3 [0c 0q 0f 0s 0p], Gamate 0.3 [569c 0q 0f 0s 0p], Bandai Playdia 0.3 [1235c 0q 0f 0s 0p], Barcode Battler 0.3 [1037c 0q 0f 0s 0p], Design Master Denshi Mangajuku 0.2 [307c 0q 0f 0s 0p], Game Axe 0.0* [135c 0q 0f 0s 0p], Koei PasoGo 0.0* [0c 0q 0f 0s 0p]

## Confirmed lines the scores disagree with (never moved)

- 3DO: leak in the bank, scores say heisenbug (3DO 1.4 [0c 0q 0f 0s 3p])
- Neo Geo AES: leak in the bank, scores say heisenbug (Neo Geo AES 1.1 [0c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

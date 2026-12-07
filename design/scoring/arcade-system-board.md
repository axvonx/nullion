# Scoring: arcade-system-board (Name an arcade system board)

21 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (10%) | 3 | 0 |
| npe | 6 (29%) | 4 | 0 |
| leak | 0 (0%) | 4 | 0 |
| race | 2 (10%) | 3 | 0 |
| heisenbug | 11 (52%) | 7 | 0 |

Same tier as today: 10/21 (48%).

## Off-by-one (2)

Neo Geo MVS 3.4 [12629c 0q 0f 0s 0p], System 16 2.9 [0c 0q 0f 0s 0p]

## Null pointer exception (6)

Sega Model 2 2.6 [0c 0q 0f 0s 0p], CPS-1 2.5 [0c 0q 0f 0s 0p], CPS-2 2.5 [2952c 0q 0f 0s 0p], NAOMI 2.4 [0c 0q 0f 0s 0p], Taito Type X 2.1 [1344c 0q 0f 0s 0p], Nintendo VS. System 2.1 [1818c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (2)

CPS-3 1.8 [2267c 0q 0f 0s 0p], Hyper Neo Geo 64 1.1 [1557c 0q 0f 0s 0p]

## Heisenbug (11)

Taito Type X2 1.7 [0c 0q 0f 0s 0p], Atomiswave 1.5 [1286c 0q 0f 0s 0p], CPS Changer 1.5 [0c 0q 0f 0s 0p], PolyGame Master 1.4 [802c 0q 0f 0s 0p], System 573 1.2 [339c 0q 0f 0s 0p], NESiCAxLive 1.1 [519c 0q 0f 0s 0p], NESYS 1.0 [111c 0q 0f 0s 0p], ExA-Arcadia 1.0 [1055c 0q 0f 0s 0p], Bubble System 1.0 [204c 0q 0f 0s 0p], Data Carddass 0.9 [372c 0q 0f 0s 0p], TIA-MC-1 0.3 [70c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

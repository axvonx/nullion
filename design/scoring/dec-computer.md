# Scoring: dec-computer (Name a Digital Equipment Corporation computer)

59 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 23 (39%) | 23 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 34 (58%) | 34 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (2)

VAX 4.2 [0c 0q 0f 0s], PDP-11 3.9 [0c 35q 0f 0s]

## Null pointer exception (23)

PDP-8 3.7 [0c 0q 0f 0s], PDP-10 3.4 [2398c 2q 0f 0s], PDP-11/70 3.0* [0c 0q 0f 0s], VAX-11/750 3.0* [0c 0q 0f 0s], PDP-1 2.9 [2999c 0q 0f 0s], MicroVAX 2.8 [0c 0q 0f 0s], PDP-11/20 2.6 [0c 0q 0f 0s], VAXstation 2.5 [0c 0q 0f 0s], PDP-8/I 2.4 [0c 0q 0f 0s], MicroVAX II 2.4 [0c 0q 0f 0s], PDP-8/A 2.4 [0c 0q 0f 0s], PDP-8/E 2.3 [0c 0q 0f 0s], PDP-11/40 2.3 [0c 0q 0f 0s], AlphaServer 2.3 [0c 0q 0f 0s], VAX 8200 2.3 [0c 0q 0f 0s], VAX 4000 2.3 [0c 0q 0f 0s], PDP-11/34 2.2 [0c 0q 0f 0s], DECSYSTEM-20 2.2 [324c 0q 0f 0s], DECstation 2.2 [0c 0q 0f 0s], VAX 8800 2.1 [0c 0q 0f 0s], VAX-11/785 2.1 [0c 0q 0f 0s], PDP-7 2.1 [1477c 0q 0f 0s], PDP-11/44 2.1 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (34)

PDP-11/23 1.9 [0c 0q 0f 0s], PDP-9 1.9 [339c 0q 0f 0s], VAX-11/730 1.9 [0c 0q 0f 0s], PDP-8/L 1.9 [0c 0q 0f 0s], VAX 8600 1.9 [0c 0q 0f 0s], VAX 9000 1.9 [0c 0q 0f 0s], PDP-11/03 1.8 [0c 0q 0f 0s], PDP-4 1.8 [464c 0q 0f 0s], PDP-11/60 1.8 [0c 0q 0f 0s], PDP-11/45 1.8 [0c 0q 0f 0s], LSI-11 1.7 [0c 0q 0f 0s], AlphaStation 1.7 [0c 0q 0f 0s], VAXstation 4000 1.6 [0c 0q 0f 0s], PDP-6 1.6 [399c 0q 1f 68s], PDP-15 1.6 [396c 0q 0f 0s], PDP-5 1.6 [341c 0q 0f 0s], DEC 2000 AXP 1.6 [0c 0q 0f 0s], DEC 3000 AXP 1.5 [0c 0q 0f 0s], DECstation 2100 1.5 [0c 0q 0f 0s], DECmate 1.4 [247c 0q 0f 0s], MicroVAX 3100 1.4 [0c 0q 0f 0s], VAX 8650 1.4 [0c 0q 0f 0s], AlphaStation 600 1.3 [0c 0q 0f 0s], PDP-11/83 1.3 [0c 0q 0f 0s], Rainbow 100 1.2 [0c 0q 0f 0s], Professional 300 1.1 [0c 0q 0f 0s], DEC 4000 AXP 1.1 [0c 0q 0f 0s], DECstation 5000/200 1.1 [0c 0q 0f 0s], AlphaServer 8400 1.1 [0c 0q 0f 0s], DEC 7000 AXP 1.0 [0c 0q 0f 0s], Multia 1.0 [0c 0q 0f 0s], Professional 350 0.8 [0c 0q 0f 0s], PDP-12 0.7 [275c 0q 0f 0s], PDP-8/S 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

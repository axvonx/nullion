# Scoring: procedural-noise-function (Name a procedural noise function)

15 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (7%) | 3 | 0 |
| npe | 4 (27%) | 4 | 0 |
| leak | 0 (0%) | 4 | 0 |
| race | 0 (0%) | 2 | 0 |
| heisenbug | 10 (67%) | 2 | 0 |

Same tier as today: 4/15 (27%).

## Off-by-one (1)

Perlin noise 4.7 [0c 429q 4f 807s]

## Null pointer exception (4)

Gradient noise 2.8 [0c 0q 0f 0s], fBm 2.5 [1321c 0q 0f 0s], OpenSimplex 2.3 [0c 0q 0f 0s], cellular noise 2.2 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (10)

Diamond-square algorithm 1.9 [633c 0q 0f 0s], OpenSimplex2 1.5 [0c 0q 0f 0s], turbulence 1.4 [0c 0q 1f 0s], ridged multifractal 1.2 [0c 0q 0f 0s], Wavelet noise 1.2 [156c 0q 0f 0s], value cubic noise 1.1 [0c 0q 0f 0s], billow noise 1.0 [0c 0q 0f 0s], OpenSimplex2S 0.9 [0c 0q 0f 0s], ping-pong noise 0.6 [0c 0q 1f 0s], Weierstrass–Mandelbrot function 0.4 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

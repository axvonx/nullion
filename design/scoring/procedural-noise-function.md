# Scoring: procedural-noise-function (Name a procedural noise function)

36 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (3%) | 1 | 0 |
| npe | 8 (22%) | 8 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 27 (75%) | 27 | 0 |

Same tier as today: 36/36 (100%).

## Off-by-one (1)

Perlin noise 4.7 [0c 429q 4f 807s]

## Null pointer exception (8)

Simplex noise 3.7 [2605c 83q 2f 0s], Gradient noise 2.8 [0c 0q 0f 0s], fBm 2.5 [1321c 0q 0f 0s], Value noise 2.3 [652c 0q 0f 0s], Worley noise 2.3 [0c 550q 0f 0s], cellular noise 2.2 [0c 0q 0f 0s], Perlin-Worley noise 2.1 [0c 0q 0f 0s], Inigo Quilez gradient noise 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (27)

Diamond-square algorithm 1.9 [633c 0q 0f 0s], Voronoise 1.6 [0c 0q 0f 0s], OpenSimplex2 1.5 [0c 0q 0f 0s], turbulence 1.4 [0c 0q 1f 0s], domain warping 1.3 [0c 0q 0f 0s], ridged multifractal 1.2 [0c 0q 0f 0s], Wavelet noise 1.2 [156c 0q 0f 0s], Flow noise 1.2 [0c 0q 0f 0s], value cubic noise 1.1 [0c 0q 0f 0s], Fourier-synthesis noise 1.1 [0c 0q 0f 0s], Blender Original 1.0 [0c 0q 0f 0s], billow noise 1.0 [0c 0q 0f 0s], OpenSimplex2S 0.9 [0c 0q 0f 0s], Gaussian random field 0.9 [432c 0q 0f 0s], Gabor noise 0.9 [0c 0q 0f 0s], Multifractal 0.9 [0c 0q 0f 0s], curl noise 0.9 [0c 0q 0f 0s], Spot noise 0.8 [0c 0q 0f 0s], Lévy noise 0.7 [0c 0q 0f 0s], Spectral noise synthesis 0.6 [0c 0q 0f 0s], ping-pong noise 0.6 [0c 0q 1f 0s], Phasor noise 0.6 [0c 0q 0f 0s], Sparse convolution noise 0.5 [0c 0q 0f 0s], Jenkins hash noise 0.5 [0c 0q 0f 0s], Hybrid multifractal 0.4 [0c 0q 0f 0s], Weierstrass–Mandelbrot function 0.4 [273c 0q 0f 0s], Heterogeneous multifractal 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

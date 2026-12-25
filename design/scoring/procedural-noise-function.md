# Scoring: procedural-noise-function (Name a procedural noise function)

50 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 9 (18%) | 9 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 40 (80%) | 40 | 0 |

Same tier as today: 50/50 (100%).

## Off-by-one (1)

Perlin noise 4.7 [0c 429q 4f 807s 76p]

## Null pointer exception (9)

simplex noise 3.7 [2605c 83q 2f 0s 0p], gradient noise 2.8 [0c 0q 0f 0s 0p], fBm 2.5 [1321c 0q 0f 0s 2p], value noise 2.3 [652c 0q 0f 0s 0p], OpenSimplex 2.3 [0c 0q 0f 0s 0p], Worley noise 2.3 [0c 550q 0f 0s 3p], cellular noise 2.2 [0c 0q 0f 0s 0p], Perlin-Worley noise 2.1 [0c 0q 0f 0s 0p], Inigo Quilez gradient noise 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (40)

diamond-square algorithm 1.9 [633c 0q 0f 0s 0p], Voronoise 1.6 [0c 0q 0f 0s 0p], OpenSimplex2 1.5 [0c 0q 0f 0s 0p], turbulence 1.4 [0c 0q 1f 0s 0p], Better gradient noise 1.3 [0c 0q 0f 0s 0p], domain warping 1.3 [0c 0q 0f 0s 0p], ridged multifractal 1.2 [0c 0q 0f 0s 0p], wavelet noise 1.2 [156c 0q 0f 0s 0p], flow noise 1.2 [0c 0q 0f 0s 0p], value cubic noise 1.1 [0c 0q 0f 0s 0p], Fourier-synthesis noise 1.1 [0c 0q 0f 0s 0p], Blender Original 1.0 [0c 0q 0f 0s 0p], billow noise 1.0 [0c 0q 0f 0s 0p], Anisotropic noise 1.0 [0c 0q 0f 0s 0p], OpenSimplex2S 0.9 [0c 0q 0f 0s 0p], Gaussian random field 0.9 [432c 0q 0f 0s 0p], Gabor noise 0.9 [0c 0q 0f 0s 0p], multifractal 0.9 [0c 0q 0f 0s 0p], Lattice convolution noise 0.9 [0c 0q 0f 0s 0p], psrdnoise 0.8 [0c 0q 0f 0s 0p], spot noise 0.8 [0c 0q 0f 0s 0p], Local random-phase noise 0.8 [0c 0q 0f 0s 0p], Squirrel noise 0.7 [0c 0q 0f 0s 0p], Lévy noise 0.7 [0c 0q 0f 0s 0p], Wavelet turbulence 0.7 [0c 0q 0f 0s 0p], Uber noise 0.6 [0c 0q 0f 0s 0p], spectral noise synthesis 0.6 [0c 0q 0f 0s 0p], ping-pong noise 0.6 [0c 0q 1f 0s 0p], phasor noise 0.6 [0c 0q 0f 0s 0p], sparse convolution noise 0.5 [0c 0q 0f 0s 0p], Jenkins hash noise 0.5 [0c 0q 0f 0s 0p], Jordan turbulence 0.5 [0c 0q 0f 0s 0p], hybrid multifractal 0.4 [0c 0q 0f 0s 0p], Swiss turbulence 0.4 [0c 0q 0f 0s 0p], Weierstrass–Mandelbrot function 0.4 [273c 0q 0f 0s 0p], Texton noise 0.4 [0c 0q 0f 0s 0p], Bitangent noise 0.3 [0c 0q 0f 0s 0p], Alligator noise 0.3 [0c 0q 0f 0s 0p], heterogeneous multifractal 0.2 [0c 0q 0f 0s 0p], Cyclostationary Gabor noise 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

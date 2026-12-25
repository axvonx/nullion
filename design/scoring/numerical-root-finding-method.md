# Scoring: numerical-root-finding-method (Name a numerical root-finding method)

97 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 3 (3%) | 3 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 92 (95%) | 92 | 0 |

Same tier as today: 97/97 (100%).

## Off-by-one (1)

Newton's method 4.6 [0c 425q 0f 0s 26p]

## Null pointer exception (3)

bisection method 4.0 [3663c 0q 1f 0s 0p], secant method 2.9 [2310c 0q 0f 0s 0p], fixed-point iteration 2.4 [2071c 49q 0f 0s 0p]

## Memory leak (0)



## Race condition (1)

Brent's method 1.4 [2316c 0q 0f 0s 1p]

## Heisenbug (92)

Newton's method for systems 1.9 [0c 0q 0f 0s 1p], quasi-Newton method 1.8 [1245c 0q 0f 0s 0p], Nourein's method 1.7 [0c 0q 0f 0s 0p], false position method 1.7 [0c 0q 0f 0s 0p], Newton–Fourier method 1.7 [0c 0q 0f 0s 0p], Quasi-Newton methods 1.5 [0c 0q 0f 0s 5p], Muller's method 1.4 [454c 0q 0f 0s 0p], Inexact Newton method 1.3 [0c 0q 0f 0s 0p], Chord method 1.3 [0c 0q 0f 0s 0p], Halley's method 1.2 [0c 0q 0f 0s 0p], Broyden's method 1.1 [871c 0q 0f 0s 0p], Ridders' method 1.0 [291c 0q 0f 0s 0p], Illinois algorithm 1.0 [0c 0q 0f 0s 0p], inverse quadratic interpolation 0.9 [225c 0q 0f 0s 0p], Steffensen's method 0.9 [339c 0q 0f 0s 0p], Laguerre's method 0.9 [161c 0q 0f 0s 0p], Pegasus method 0.8 [0c 0q 0f 0s 0p], Aitken's delta-squared process 0.8 [685c 0q 0f 0s 1p], Dekker's method 0.8 [0c 0q 0f 0s 0p], Householder's method 0.8 [781c 0q 0f 0s 0p], Householder's methods 0.8 [0c 0q 0f 0s 0p], Newton–Krylov method 0.8 [311c 0q 0f 0s 1p], Durand–Kerner method 0.7 [293c 0q 0f 0s 1p], Bernoulli's method 0.7 [163c 0q 0f 0s 0p], ITP method 0.7 [230c 0q 0f 0s 0p], rtsafe 0.7 [0c 0q 0f 0s 0p], Bairstow's method 0.7 [151c 0q 0f 0s 0p], Chebyshev's method 0.6 [0c 0q 0f 0s 0p], Powell's dogleg method 0.6 [335c 0q 0f 0s 0p], Newton homotopy 0.6 [0c 0q 0f 0s 0p], Schröder's method 0.6 [0c 0q 0f 0s 0p], Homotopy continuation 0.6 [0c 0q 0f 0s 0p], interval Newton method 0.6 [0c 0q 0f 0s 0p], Bus–Dekker method 0.5 [0c 0q 0f 0s 0p], Jenkins–Traub algorithm 0.5 [110c 0q 0f 0s 0p], Lin's method 0.5 [0c 0q 0f 0s 0p], Chebyshev–Halley methods 0.5 [0c 0q 0f 0s 0p], Wegstein's method 0.5 [0c 0q 0f 0s 0p], Halley's method for systems 0.5 [0c 0q 0f 0s 0p], Pseudo-transient continuation 0.5 [0c 0q 0f 0s 0p], Ostrowski's method 0.5 [0c 0q 0f 0s 0p], Chow–Yorke algorithm 0.5 [0c 0q 0f 0s 0p], Chun's method 0.5 [0c 0q 0f 0s 0p], Lehmer's method 0.4 [0c 0q 0f 0s 0p], Bailey's method 0.4 [0c 0q 0f 0s 0p], Anderson acceleration 0.4 [723c 0q 0f 0s 0p], Graeffe's method 0.4 [0c 0q 0f 0s 0p], Super-Halley method 0.4 [0c 0q 0f 0s 0p], Fixed-point homotopy 0.4 [0c 0q 0f 0s 0p], Jarratt's method 0.4 [0c 0q 0f 0s 0p], Halley's irrational formula 0.4 [0c 0q 0f 0s 0p], MPSolve 0.3 [35c 0q 6f 0s 0p], King's method 0.3 [0c 0q 0f 0s 0p], TOMS 748 0.3 [0c 0q 0f 0s 0p], Samanskii's method 0.3 [0c 0q 0f 0s 0p], Lambert's method 0.3 [0c 0q 0f 0s 0p], Aberth method 0.3 [188c 0q 0f 0s 0p], Wilf's global bisection algorithm 0.3 [0c 0q 0f 0s 0p], Parameter homotopy 0.3 [0c 0q 0f 0s 0p], Krawczyk method 0.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

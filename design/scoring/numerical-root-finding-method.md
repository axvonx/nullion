# Scoring: numerical-root-finding-method (Name a numerical root-finding method)

56 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 3 (5%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (4%) | 2 | 0 |
| heisenbug | 50 (89%) | 49 | 0 |

Same tier as today: 55/56 (98%).

## Off-by-one (1)

Newton's method 4.6 [0c 425q 0f 0s]

## Null pointer exception (3)

Bisection method 4.0 [3663c 0q 1f 0s], Secant method 2.9 [2310c 0q 0f 0s], Fixed-point iteration 2.4 [2071c 49q 0f 0s]

## Memory leak (0)



## Race condition (2)

Brent's method 1.4 [2316c 0q 0f 0s], Pegasus method 0.8 [1528c 0q 0f 0s]

## Heisenbug (50)

Newton's method for systems 1.9 [0c 0q 0f 0s], Quasi-Newton method 1.8 [1245c 0q 0f 0s], False position method 1.7 [0c 0q 0f 0s], Muller's method 1.4 [454c 0q 0f 0s], Halley's method 1.2 [0c 0q 0f 0s], Broyden's method 1.1 [871c 0q 0f 0s], Ridders' method 1.0 [291c 0q 0f 0s], Illinois algorithm 1.0 [0c 0q 0f 0s], Inverse quadratic interpolation 0.9 [225c 0q 0f 0s], Steffensen's method 0.9 [339c 0q 0f 0s], Laguerre's method 0.9 [161c 0q 0f 0s], Aitken's delta-squared process 0.8 [685c 0q 0f 0s], Dekker's method 0.8 [0c 0q 0f 0s], Householder's method 0.8 [781c 0q 0f 0s], Newton–Krylov method 0.8 [311c 0q 0f 0s], Durand–Kerner method 0.7 [293c 0q 0f 0s], Bernoulli's method 0.7 [163c 0q 0f 0s], ITP method 0.7 [230c 0q 0f 0s], rtsafe 0.7 [0c 0q 0f 0s], Bairstow's method 0.7 [151c 0q 0f 0s], Chebyshev's method 0.6 [0c 0q 0f 0s], Powell's dogleg method 0.6 [335c 0q 0f 0s], Schröder's method 0.6 [0c 0q 0f 0s], Interval Newton method 0.6 [0c 0q 0f 0s], Bus–Dekker method 0.5 [0c 0q 0f 0s], Jenkins–Traub algorithm 0.5 [110c 0q 0f 0s], Chebyshev–Halley methods 0.5 [0c 0q 0f 0s], Wegstein's method 0.5 [0c 0q 0f 0s], Halley's method for systems 0.5 [0c 0q 0f 0s], Ostrowski's method 0.5 [0c 0q 0f 0s], Lehmer's method 0.4 [0c 0q 0f 0s], Anderson acceleration 0.4 [723c 0q 0f 0s], Graeffe's method 0.4 [0c 0q 0f 0s], Super-Halley method 0.4 [0c 0q 0f 0s], Jarratt's method 0.4 [0c 0q 0f 0s], King's method 0.3 [0c 0q 0f 0s], TOMS 748 0.3 [0c 0q 0f 0s], Samanskii's method 0.3 [0c 0q 0f 0s], Aberth method 0.3 [188c 0q 0f 0s], Wilf's global bisection algorithm 0.3 [0c 0q 0f 0s], Krawczyk method 0.3 [0c 0q 0f 0s], Chandrupatla's method 0.3 [0c 0q 0f 0s], Kung–Traub method 0.3 [0c 0q 0f 0s], Maehly's method 0.2 [0c 0q 0f 0s], Potra–Pták method 0.2 [0c 0q 0f 0s], Lehmer–Schur algorithm 0.2 [148c 0q 0f 0s], Hansen–Sengupta method 0.2 [0c 0q 0f 0s], Alefeld–Potra–Shi method 0.2 [0c 0q 0f 0s], Anderson–Björck method 0.1 [0c 0q 0f 0s], Sidi's generalized secant method 0.1 [42c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Scoring: numerical-quadrature-rule (Name a numerical quadrature rule)

100 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 3 | 0 |
| npe | 8 (8%) | 5 | 0 |
| leak | 0 (0%) | 5 | 0 |
| race | 1 (1%) | 16 | 0 |
| heisenbug | 90 (90%) | 71 | 0 |

Same tier as today: 78/100 (78%).

## Off-by-one (1)

trapezoidal rule 5.0* [6439c 0q 0f 0s 0p]

## Null pointer exception (8)

Simpson's rule 3.8 [0c 61q 0f 0s 5p], Riemann sum 3.0* [6521c 0q 0f 0s 4p], midpoint rule 3.0* [0c 0q 0f 0s 1p], Gaussian quadrature 2.6 [0c 0q 0f 0s 1p], Adaptive Simpson's method 2.5 [152c 0q 0f 0s 0p], Gauss–Legendre quadrature 2.2 [0c 0q 0f 0s 1p], Romberg integration 2.1 [689c 0q 0f 0s 0p], Rectangle rule 2.0* [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (1)

Sobol' sequence 0.8 [2473c 0q 0f 0s 3p]

## Heisenbug (90)

Newton–Cotes formulas 1.9 [0c 0q 0f 0s 1p], Romberg's method 1.9 [0c 0q 0f 0s 0p], Simpson's 3/8 rule 1.9 [0c 0q 0f 0s 0p], Gauss–Kronrod 1.6 [602c 0q 0f 0s 1p], Corrected trapezoidal rule 1.4 [0c 0q 0f 0s 0p], tensor-product Gauss rule 1.3 [0c 0q 0f 0s 0p], Richardson-extrapolated trapezoid rule 1.2 [0c 0q 0f 0s 0p], Gauss–Hermite quadrature 1.2 [1123c 0q 0f 0s 1p], Richardson-extrapolated Simpson rule 1.0 [0c 0q 0f 0s 0p], Gauss–Laguerre quadrature 1.0 [0c 0q 0f 0s 0p], Boole's rule 0.9 [0c 0q 0f 0s 1p], Gauss–Chebyshev quadrature 0.9 [0c 0q 0f 0s 0p], Clenshaw-Curtis 0.9 [0c 0q 0f 0s 2p], Gauss–Lobatto quadrature 0.9 [0c 0q 0f 0s 0p], Chebyshev quadrature 0.8 [0c 0q 0f 0s 0p], Gauss–Jacobi quadrature 0.8 [0c 0q 0f 0s 0p], Sparse grids 0.8 [0c 0q 0f 0s 0p], Milne's rule 0.7 [0c 0q 0f 0s 0p], sparse-grid quadrature 0.7 [0c 0q 0f 0s 0p], adaptive Gauss–Hermite quadrature 0.7 [0c 0q 0f 0s 0p], Gauss–Radau quadrature 0.7 [0c 0q 0f 0s 0p], Bayesian quadrature 0.7 [94c 0q 0f 0s 0p], Halton sequence 0.7 [685c 0q 0f 0s 0p], Gregory's formula 0.6 [0c 0q 0f 0s 0p], Weddle's rule 0.6 [0c 0q 0f 0s 0p], Gregory's rule 0.6 [0c 0q 0f 0s 0p], Fejér quadrature 0.6 [0c 0q 0f 0s 0p], Lebedev quadrature 0.5 [0c 0q 0f 0s 0p], Patterson quadrature 0.5 [0c 0q 0f 0s 0p], Smolyak sparse grid 0.5 [0c 0q 0f 0s 0p], rank-1 lattice rule 0.5 [0c 0q 0f 0s 0p], Gauss–Patterson rules 0.5 [0c 0q 0f 0s 0p], kernel quadrature 0.5 [0c 0q 0f 0s 0p], exp–sinh quadrature 0.4 [0c 0q 0f 0s 0p], WSABI 0.4 [0c 0q 0f 0s 0p], Telles quadrature 0.4 [0c 0q 0f 0s 0p], Hammersley point set 0.4 [0c 0q 0f 0s 0p], Chebyshev–Radau quadrature 0.4 [0c 0q 0f 0s 0p], Keast rules 0.4 [0c 0q 0f 0s 0p], McLaren's rule 0.4 [0c 0q 0f 0s 0p], Faure sequence 0.4 [0c 0q 0f 0s 0p], tensor-product Clenshaw–Curtis rule 0.4 [0c 0q 0f 0s 0p], polynomial lattice rule 0.4 [0c 0q 0f 0s 0p], sinc quadrature 0.4 [0c 0q 0f 0s 0p], Levin method 0.4 [0c 0q 0f 0s 0p], Hammer–Stroud rules 0.4 [0c 0q 0f 0s 0p], Gauss–Gegenbauer quadrature 0.4 [0c 0q 0f 0s 0p], Hardy's rule 0.3 [0c 0q 0f 0s 0p], Duffy transformation quadrature 0.3 [0c 0q 0f 0s 0p], Gauss–Chebyshev quadrature of the second kind 0.3 [0c 0q 0f 0s 0p], Genz–Keister rule 0.3 [0c 0q 0f 0s 0p], Filon quadrature 0.3 [0c 0q 0f 0s 0p], Kronecker sequence 0.3 [0c 0q 0f 0s 0p], sinh–sinh quadrature 0.3 [0c 0q 0f 0s 0p], Dunavant triangle rules 0.3 [0c 0q 0f 0s 0p], Fibonacci lattice rule 0.3 [0c 0q 0f 0s 3p], Genz–Malik rule 0.3 [0c 0q 0f 0s 0p], Ooura–Mori quadrature 0.3 [0c 0q 0f 0s 0p], Korobov rule 0.3 [0c 0q 0f 0s 0p], Niederreiter sequence 0.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

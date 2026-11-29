# Scoring: numerical-quadrature-rule (Name a numerical quadrature rule)

63 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 5 (8%) | 6 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 56 (89%) | 55 | 0 |

Same tier as today: 62/63 (98%).

## Off-by-one (1)

trapezoidal rule 5.0* [6439c 0q 0f 0s]

## Null pointer exception (5)

Simpson's rule 3.8 [0c 61q 0f 0s], Midpoint rule 3.0* [6521c 0q 0f 0s], Gaussian quadrature 2.6 [0c 0q 0f 0s], Gauss–Legendre quadrature 2.2 [0c 0q 0f 0s], Romberg integration 2.1 [689c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

Sobol' sequence 0.8 [2473c 0q 0f 0s]

## Heisenbug (56)

Newton–Cotes formulas 1.9 [0c 0q 0f 0s], Simpson's 3/8 rule 1.9 [0c 0q 0f 0s], Gauss–Kronrod 1.6 [602c 0q 0f 0s], Tensor-product Gauss rule 1.3 [0c 0q 0f 0s], Richardson-extrapolated trapezoid rule 1.2 [0c 0q 0f 0s], Gauss–Hermite quadrature 1.2 [1123c 0q 0f 0s], Bode's rule 1.2 [0c 0q 0f 0s], Richardson-extrapolated Simpson rule 1.0 [0c 0q 0f 0s], Gauss–Laguerre quadrature 1.0 [0c 0q 0f 0s], Boole's rule 0.9 [0c 0q 0f 0s], Gauss–Chebyshev quadrature 0.9 [0c 0q 0f 0s], Clenshaw-Curtis 0.9 [0c 0q 0f 0s], Gauss–Lobatto quadrature 0.9 [0c 0q 0f 0s], Gauss–Jacobi quadrature 0.8 [0c 0q 0f 0s], tanh–sinh quadrature 0.8 [0c 0q 0f 0s], sparse-grid quadrature 0.7 [0c 0q 0f 0s], Gauss–Radau quadrature 0.7 [0c 0q 0f 0s], Halton sequence 0.7 [685c 0q 0f 0s], Weddle's rule 0.6 [0c 0q 0f 0s], Gregory's rule 0.6 [0c 0q 0f 0s], Fejér quadrature 0.6 [0c 0q 0f 0s], Smolyak sparse grid 0.5 [0c 0q 0f 0s], Rank-1 lattice rule 0.5 [0c 0q 0f 0s], Gauss–Patterson rules 0.5 [0c 0q 0f 0s], Hammersley point set 0.4 [0c 0q 0f 0s], Keast rules 0.4 [0c 0q 0f 0s], Faure sequence 0.4 [0c 0q 0f 0s], Tensor-product Clenshaw–Curtis rule 0.4 [0c 0q 0f 0s], Sinc quadrature 0.4 [0c 0q 0f 0s], Hammer–Stroud rules 0.4 [0c 0q 0f 0s], Gauss–Gegenbauer quadrature 0.4 [0c 0q 0f 0s], Gauss–Chebyshev quadrature of the second kind 0.3 [0c 0q 0f 0s], Genz–Keister rule 0.3 [0c 0q 0f 0s], Filon quadrature 0.3 [0c 0q 0f 0s], Kronecker sequence 0.3 [0c 0q 0f 0s], sinh–sinh quadrature 0.3 [0c 0q 0f 0s], Dunavant triangle rules 0.3 [0c 0q 0f 0s], Fibonacci lattice rule 0.3 [0c 0q 0f 0s], Genz–Malik rule 0.3 [0c 0q 0f 0s], Korobov rule 0.3 [0c 0q 0f 0s], Niederreiter sequence 0.3 [0c 0q 0f 0s], Hammer–Marlowe rules 0.2 [0c 0q 0f 0s], Filon–Clenshaw–Curtis quadrature 0.2 [0c 0q 0f 0s], Stroud cube rules 0.2 [0c 0q 0f 0s], Fejér's second rule 0.2 [0c 0q 0f 0s], Witherden–Vincent rules 0.2 [0c 0q 0f 0s], Niederreiter–Xing sequence 0.2 [0c 0q 0f 0s], Radon's rules 0.2 [0c 0q 0f 0s], Strang–Fix rules 0.2 [0c 0q 0f 0s], Lyness–Jespersen rules 0.1 [0c 0q 0f 0s], Xiao–Gimbutas rules 0.1 [0c 0q 0f 0s], Wandzura–Xiao rules 0.1 [0c 0q 0f 0s], van den Bos quadrature 0.1 [0c 0q 0f 0s], Ooura Fourier integral quadrature 0.1 [0c 0q 0f 0s], Grundmann–Möller rules 0.1 [0c 0q 0f 0s], Stroud conical product rule 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

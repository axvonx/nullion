# Scope: Name a numerical quadrature rule
id: numerical-quadrature-rule · by: claude (draft: the owner may veto any line)

A named rule for approximating a definite integral numerically as a weighted sum of function values at chosen nodes, as used in numerical analysis texts, library docs or papers. Covers one-dimensional rules and their multidimensional analogues (product rules, sparse grids, cubature on simplices and cubes), whether named after a person, a method family or a published table.

## Sub-kinds
- interpolatory Newton–Cotes rules: equally spaced nodes, e.g. trapezoidal rule, midpoint rule, Simpson's rule, Simpson's 3/8 rule, Boole's rule
- Gaussian rules: optimal nodes and weights for a weight function, e.g. Gauss–Legendre, Gauss–Hermite, Gauss–Laguerre, Gauss–Chebyshev, Gauss–Jacobi, Gauss–Radau, Gauss–Lobatto
- nested error-estimating rules: Gauss–Kronrod (G7–K15 as used in QUADPACK), Clenshaw–Curtis, Fejér, Genz–Keister
- extrapolation schemes: Romberg integration, Richardson-extrapolated trapezoid and Simpson sequences
- product and sparse-grid rules: tensor-product Gauss rules, Smolyak sparse grids, Stroud's cube rules
- simplex and triangle cubature: Dunavant triangle rules, Strang–Fix rules, Hammer–Stroud rules, Radon's rules
- quasi-Monte Carlo rules: rank-1 lattice rules, Korobov rules, and point sets such as Halton, Sobol' and Niederreiter sequences used as quadrature nodes
- adaptive and domain-specific named schemes: tanh–sinh (double exponential) quadrature, Gauss–Kronrod adaptive schemes, Filon-type quadrature for oscillatory integrands

## In
- Any named rule that gives nodes and weights, or a fixed procedure for them, for numerically estimating an integral.
- Rules named after a person, a method family, or a published table (Dunavant, Genz–Keister).
- Multidimensional rules that are products or extensions of a one-dimensional rule.
- Rules recognised under their own name in a paper, textbook or library's docs, even if the name is also used for a related method.

## Out
- Monte Carlo integration as a general method, and unnamed variance-reduction tricks (importance sampling, stratified sampling, antithetic variates).
- Numerical differentiation (finite differences, Richardson differentiation).
- ODE and time-stepping methods: Euler's method, Runge–Kutta methods, Adams–Bashforth. These are not integration rules even though they integrate in time.
- Symbolic integration (Risch algorithm, Hermite reduction, integration by parts).
- Library routines and API names (QUADPACK's dqags or qags as routine names, scipy.integrate.quad). The rule is Gauss–Kronrod, not the routine.
- Quadrature mirror filters (QMF) and other signal-processing filters that share the word "quadrature".
- Gauss–Seidel, Gauss–Newton, Gauss's law and other Gauss-named results that are not quadrature rules.

## Examples
- off-by-one: trapezoidal rule
- npe: Simpson's rule
- leak: Gauss–Legendre quadrature
- race: Gauss–Kronrod
- heisenbug: Dunavant triangle rules

# Scope: Name a numerical root-finding method
id: numerical-root-finding-method · by: claude (draft: the owner may veto any line)

A named algorithm that finds x where f(x) = 0 (or where a system of equations, or a polynomial, has its roots) by numerical iteration, on any numerical library, textbook, or paper: bracketing, open, derivative-free, polynomial and multi-dimensional methods, and hybrids of them. Named as a method by its author, a textbook, or a source library's docs. Not limited to one library's implementation.

## Sub-kinds
- bracketing methods: bisection, false position (regula falsi), Illinois algorithm, Anderson–Björck, Dekker's method, Ridders' method, Brent's method, Chandrupatla's method, TOMS 748
- Newton-type methods: Newton's method (Newton–Raphson), Halley's method, Householder's methods, Chebyshev's method
- derivative-free secant types: secant method, Steffensen's method, Muller's method, Sidi's generalized secant method
- fixed-point methods: fixed-point iteration, Aitken's delta-squared process
- multipoint and high-order methods: Kung–Traub methods, Ostrowski's method, Jarratt's method
- polynomial root-finders: Jenkins–Traub, Laguerre's method, Durand–Kerner (Weierstrass) method, Aberth (Ehrlich–Aberth) method, Bairstow's method, Lehmer–Schur algorithm
- systems of equations: Newton's method for systems, Broyden's method, Powell's dogleg (the hybrd routine in MINPACK)
- safeguarded hybrids: rtsafe (Newton with a bisection fallback, Numerical Recipes), and any hybrid a source names as a method

## In
- Any named method from a textbook, paper, or library documentation, whatever the language or platform: Numerical Recipes, GSL, SciPy, MINPACK, and MATLAB docs count as sources, and so does a method's own name in a paper.
- Methods named for their authors (Brent, Halley, Jenkins–Traub) or for their structure (bracketing, secant).
- Common shorthand for a named method ("Newton's method" for Newton–Raphson, "regula falsi" for false position) counts as an alias of that method, not a separate entry.

## Out
- API calls and library functions: scipy.optimize.brentq, numpy.roots, gsl_root_fsolver, MATLAB fzero, and any other function name.
- Optimisation (finding minima or maxima): golden-section search, Nelder–Mead, gradient descent, and Brent's minimisation. Brent's root method is In; his minimisation is Out.
- Plain instances of a general method: the Babylonian method for square roots is Newton's method on x² − a; Newton's iteration for a reciprocal is the same.
- Companion-matrix or eigenvalue root finding (numpy.roots, MATLAB roots): a technique, not a named method.
- Sturm sequences and Descartes' rule of signs: they count real roots and do not find them.
- Closed-form solutions (Cardano's formula, the quadratic formula): not numerical.
- Linear solvers (Gauss–Seidel, conjugate gradient) and binary search: a search for a sign change or a solution, not a root-finding method.
- Numerical integration and ODE solvers.

## Examples
- off-by-one: bisection, Newton's method, secant method, false position, Brent's method
- npe: Halley's method, Illinois algorithm, Ridders' method, Muller's method, Steffensen's method
- leak: Laguerre's method, Aberth method, Durand–Kerner method, Bairstow's method, Chandrupatla's method
- race: Dekker's method, Anderson–Björck method, Broyden's method, Ostrowski's method, Powell's dogleg
- heisenbug: Kung–Traub method, Householder's method, Lehmer–Schur algorithm, Sidi's generalized secant method, Jarratt's method

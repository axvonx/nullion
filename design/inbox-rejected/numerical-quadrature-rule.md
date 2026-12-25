# Rejected from the numerical-quadrature-rule Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Golub–Welsch algorithm (suggested: heisenbug) — Golub–Welsch is an algorithm for computing Gauss nodes, not a rule itself.
- Monte Carlo integration (suggested: npe) — Monte Carlo integration as a general method is out of scope.
- Monte Carlo method | Monte Carlo methods (suggested: leak) — Monte Carlo method in general is out of scope.
- dblquad (suggested: leak) — A library routine name, excluded by scope.
- fixed_quad (suggested: race) — A library routine name, excluded by scope.
- quad (suggested: leak) — A library routine name, excluded by scope.
- quad_vec (suggested: heisenbug) — A library routine name, excluded by scope.

## 2026-12-07

- Boyer (suggested: heisenbug) — Surname of a historian, not a quadrature rule
- Cauchy (suggested: heisenbug) — Bare surname, not a rule
- Euler (suggested: leak) — Bare surname; Euler's method is an ODE method, out of scope
- Exponential (suggested: race) — Generic word, not a named rule
- Fractional (suggested: race) — Generic word, not a named rule
- GND (suggested: heisenbug) — Acronym fragment, not a rule name
- Gauss (suggested: off-by-one) — Bare surname; the rules are Gauss–Legendre etc.
- Golub–Welsch algorithm | Golub (suggested: race) — Algorithm computing Gauss nodes, not itself a quadrature rule
- Kutta's 3/8 rule | Kutta (suggested: race) — Kutta's 3/8 rule is a Runge–Kutta ODE rule, out of scope
- QUADPACK (suggested: race) — Library name, out of scope
- Cumulative trapezoidal rule | cumulative_trapezoid (suggested: leak) — SciPy routine name, out of scope; rule is trapezoidal
- scipy.integrate.quad (suggested: race) — Library API name, explicitly out of scope

## 2026-12-07

- Quasi-Monte Carlo integration (suggested: leak) — General QMC method; specific point sets are the answers.
- Quasi-Monte Carlo methods (suggested: leak) — General method family, not a specific named rule.
- Cubature (suggested: leak) — Generic term for multidimensional quadrature, not a specific named rule.
- Radau (suggested: leak) — SciPy Radau is an ODE solver; Gauss–Radau is the quadrature.
- Quasi-Monte Carlo method (suggested: race) — General QMC method, not a specific rule; page title only.
- Tai's model (suggested: heisenbug) — Tai's model is a rediscovered trapezoidal rule for glucose curves, not a rule name.

## 2026-12-18

- Adaptive quadrature (suggested: npe) — General strategy, not a specific rule with fixed nodes and weights.

## 2026-12-22

- Euler–Maclaurin formula (suggested: leak) — Summation and error-expansion formula needing derivatives, not a function-sample quadrature rule.

## 2026-12-22

- Kahaner's rules (suggested: heisenbug) — No established quadrature rule by this name; Kahaner is known for QUADPACK codes
- quadrature by expansion (suggested: heisenbug) — QBX is for layer potential evaluation, not a quadrature rule.
- Numerical integration (suggested: off-by-one) — General topic name, not a specific rule.

## 2026-12-25

- unscented transform (suggested: heisenbug) — the precision check: A method for propagating mean and covariance through nonlinear maps (Kalman filtering). Related to Gaussian quadrature but not named as an integral rule for definite integrals; the scope is quadrature rules, so it's a neighbouring concept.

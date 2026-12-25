# Rejected from the ode-solver Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- LHLFactorization (suggested: heisenbug) — Linear algebra factorization, not an ODE solver.
- LightweightStats (suggested: heisenbug) — Statistics option, not a solver.
- NeuralLinearSolve (suggested: heisenbug) — Linear solver option, not an ODE solver.
- Qerr (suggested: heisenbug) — deSolve rkMethod parameter, not a solver.
- SteadyStateDiffEq (suggested: heisenbug) — SteadyStateDiffEq solves steady-state nonlinear problems, not an ODE integrator.

## 2026-12-07

- Taylor series (suggested: npe) — Generic mathematical concept, not a named solver.

## 2026-12-18

- CASH_5_2_4 (suggested: heisenbug) — ARKODE Butcher-table constant passed as parameter, not a typed solver name.
- CASH_5_3_4 (suggested: heisenbug) — ARKODE Butcher-table constant passed as parameter, not a typed solver name.
- FEHLBERG_13_7_8 (suggested: heisenbug) — ARKODE Butcher-table constant; parameter name, not how the method is called.
- Parallel Diagonally Implicit Runge-Kutta Methods (suggested: race) — Section heading describing a class, not a named solver.
- Parallel Explicit Runge-Kutta Methods (suggested: race) — Section heading describing a class, not a named solver.
- Parallelized DIRK Methods (suggested: race) — Section heading describing a class, not a named solver.
- Parallelized Explicit Extrapolation Methods (suggested: leak) — Section heading describing a class, not a named solver.
- Parallelized Implicit Extrapolation Methods (suggested: leak) — Section heading describing a class, not a named solver.
- RK44 (suggested: leak) — Generic stages/order label in Khashin's table, a description not a name.
- RK44a (suggested: heisenbug) — Variant label in Khashin's table, not a recognized solver name.
- RK44b (suggested: heisenbug) — Variant label in Khashin's table, not a recognized solver name.
- RK56 (suggested: race) — Generic stages/order label in Khashin's table, a description not a name.
- RK56a (suggested: heisenbug) — Variant label in Khashin's table, not a recognized solver name.
- RK56b (suggested: heisenbug) — Variant label in Khashin's table, not a recognized solver name.
- RK67 (suggested: race) — Generic stages/order label in Khashin's table, a description not a name.
- SDIRK_2_1_2 (suggested: heisenbug) — ARKODE Butcher-table constant passed as parameter, not a typed solver name.
- Verner / AutoVern (suggested: race) — Combined doc heading, not one name; Verner methods belong on their own line.

## 2026-12-22

- PureGebal (suggested: heisenbug) — Pure-Julia LAPACK gebal matrix balancing routine, not an ODE solver
- adaptive_krylov (suggested: heisenbug) — An option/keyword for exponential integrators, not a solver.

## 2026-12-25

- Kutta method | GIKutta (suggested: leak) — the precision check: Evidence is GIKutta, a DiffEq.jl solver for general-interface Kutta, and 'Kutta method' is not a distinct named kind; it is an alias of Runge-Kutta methods (Kutta's third-order method is a specific instance).
- Runge-Kutta 3/8 method | GIRK438 (suggested: leak) — the precision check: The listed evidence is GIRK438, a different SciML method (generalized implicit RK). The 3/8 rule is a distinct classical method, so the name and alias do not match. GIRK438 is not an alias of it.
- Runge's method | GIRunge (suggested: race) — the precision check: GIRunge is a DiffEq.jl binding of Runge's method, which is the midpoint method, an instance of Runge-Kutta; an alias and not a separate entry.
- Strong stability preserving Runge-Kutta 3 (SSP-RK3) | GISSPRK3 (suggested: race) — the precision check: The evidence is GISSPRK3, which is a different method (generalized implicit SSPRK3). SSPRK3 itself is real, but the listed name is a mismatch with the alias, and the title is a prose-style label.
- Chebyshev pseudospectral method (suggested: heisenbug) — the precision check: It is a spectral discretization approach, mainly for PDEs and optimal control, and is not a named ODE solver in this sense. It sits outside the scope.
- impAdams_d | deSolveDiffEq.impAdams_d (suggested: heisenbug) — the precision check: This is a SciML wrapper name for the deSolve R package's implicit Adams option. It is a binding of a generic Adams-Moulton method, so it is an alias and not a separate kind.

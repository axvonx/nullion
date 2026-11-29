# Source audit: ode-solver (Name an ODE solver)

Status draft, 73 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Library and toolbox routines · ~25 in bank · 10 verified missing

Missing: ode113, ode23t, ode23tb, scipy.integrate.ode, RK23, RK45, Tsit5, Vern7, runge_kutta_dopri5, Sundials.jl

- ✓ github `gnu-octave/octave scripts/ode`: 12 entries, 5 already in the bank, 7 new. New: .oct config, decic, module, odeget, odeplot, odeset, private
- ✓ github `scipy/scipy scipy/integrate/_ivp`: 11 entries, 3 already in the bank, 8 new. New: init, base, common, dop853 coefficients, ivp, meson, rk, tests
- ✓ github `headmyshoulder/odeint-v2 include/boost/numeric/odeint/stepper`: 34 entries, 12 already in the bank, 22 new; lists 1 of the missing (runge_kutta_dopri5). New: adaptive adams bashforth moulton, base, bulirsch stoer dense out, controlled adams bashforth moulton, controlled runge kutta, controlled step result, dense output runge kutta, detail, explicit error generic rk, explicit generic rk

## Stiff integrators · ~13 in bank · 7 verified missing

Missing: TR-BDF2, Trapezoidal rule, Crank–Nicolson method, Kaps–Rentrop method, Radau IA, Lobatto IIIC, MEBDF

- ~ github `LLNL/sundials src/arkode`: 61 entries, 1 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, NOTICE, adapt, adapt impl, arkstep, arkstep impl, arkstep io, arkstep nls, bandpre, bandpre impl
- ✓ wiki `Category:Numerical differential equations`: 413 entries, 5 already in the bank, 408 new; lists 2 of the missing (Trapezoidal rule, Crank–Nicolson method). New: ADCIRC, ADINA, Absorbing boundary condition, Abstract additive Schwarz method, Adaptive mesh refinement, Adaptive step size, Additive Schwarz method, Advanced Simulation Library, Advection upstream splitting method, Aeroacoustic analogy
- ✓ url `https://netlib.org/ode/`: HTTP 200, 12142 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Classical one-step methods · ~11 in bank · 6 verified missing

Missing: Kutta's method, Merson's method, Ralston's method, Ralston's second-order method, Butcher tableau, Ralston's third-order method

- ✓ wiki `Category:Runge–Kutta methods`: 11 entries, 3 already in the bank, 8 new. New: Backward Euler method, Bogacki–Shampine method, Cash–Karp method, Dormand–Prince method, Gauss–Legendre method, Runge–Kutta methods, Runge–Kutta–Fehlberg method, Trapezoidal rule
- ✓ github `headmyshoulder/odeint-v2 include/boost/numeric/odeint/stepper`: 34 entries, 12 already in the bank, 22 new. New: adaptive adams bashforth moulton, base, bulirsch stoer dense out, controlled adams bashforth moulton, controlled runge kutta, controlled step result, dense output runge kutta, detail, explicit error generic rk, explicit generic rk
- ✓ url `https://netlib.org/ode/`: HTTP 200, 12142 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Multistep methods · ~7 in bank · 6 verified missing

Missing: Hamming's method, Nyström method, Milne–Simpson method, Numerov's method, Predictor-corrector method, Nordsieck method

- ✓ wiki `Category:Numerical differential equations`: 413 entries, 5 already in the bank, 408 new; lists 1 of the missing (Numerov's method). New: ADCIRC, ADINA, Absorbing boundary condition, Abstract additive Schwarz method, Adaptive mesh refinement, Adaptive step size, Additive Schwarz method, Advanced Simulation Library, Advection upstream splitting method, Aeroacoustic analogy
- ~ github `LLNL/sundials src/cvode`: 22 entries, 1 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, NOTICE, bandpre, bandpre impl, bbdpre, bbdpre impl, cli, diag, diag impl, fused gpu
- ✓ url `https://netlib.org/ode/`: HTTP 200, 12142 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Boundary-value and collocation solvers · ~5 in bank · 6 verified missing

Missing: MIRKDC, BVPSOL, TWPBVP, Multiple shooting method, Gauss–Legendre collocation method, Hermite–Simpson method

- ~ wiki `Category:Boundary value problems`: 37 entries, 1 already in the bank, 36 new (shares almost nothing with the bank: probably not a list of this category). New: Absorbing boundary condition, Born–von Karman boundary condition, Boundary conditions in computational fluid dynamics, Boundary conditions in fluid dynamics, Boundary value problem, Cauchy boundary condition, Cauchy problem, Direct multiple shooting method, Dirichlet boundary condition, Dirichlet problem
- ~ github `scipy/scipy scipy/integrate`: 20 entries, 0 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: init, quadpack, quadpack, bvp, cubature, dopmodule, dzvodemodule, ivp, lebedev, ode
- ✓ url `https://netlib.org/ode/`: HTTP 200, 12142 bytes, naming 2 of the missing (MIRKDC, TWPBVP): needs fetching (fetch-references.py) and an extract

## Extrapolation and symplectic methods · ~10 in bank · 5 verified missing

Missing: Leapfrog method, Verlet integration, Implicit midpoint method, Candy–Rozmus method, Richardson extrapolation

- ✓ github `headmyshoulder/odeint-v2 include/boost/numeric/odeint/stepper`: 34 entries, 12 already in the bank, 22 new. New: adaptive adams bashforth moulton, base, bulirsch stoer dense out, controlled adams bashforth moulton, controlled runge kutta, controlled step result, dense output runge kutta, detail, explicit error generic rk, explicit generic rk
- ✓ wiki `Category:Numerical differential equations`: 413 entries, 5 already in the bank, 408 new; lists 1 of the missing (Verlet integration). New: ADCIRC, ADINA, Absorbing boundary condition, Abstract additive Schwarz method, Adaptive mesh refinement, Adaptive step size, Additive Schwarz method, Advanced Simulation Library, Advection upstream splitting method, Aeroacoustic analogy

## Historical and early codes · ~9 in bank · 5 verified missing

Missing: Kutta's method, Merson's method, Hamming's method, Numerov's method, Nordsieck method

- ✓ wiki `Category:Numerical analysis`: 1568 entries, 5 already in the bank, 1563 new; lists 1 of the missing (Numerov's method). New: 2Sum, ABS methods, AFGROW, APOPT, ARPACK, ATILA, Abel polynomials, Abel–Goncharov interpolation, Abess, Abramowitz and Stegun
- ✓ url `https://netlib.org/ode/`: HTTP 200, 12142 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Delay and differential-algebraic solvers · ~6 in bank · 4 verified missing

Missing: MEBDF, LSODI, DASKR, RETARD

- ~ github `LLNL/sundials src/ida`: 14 entries, 1 already in the bank, 13 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, NOTICE, fmod int32, fmod int64, bbdpre, bbdpre impl, cli, ic, impl, io
- ✓ url `https://netlib.org/ode/`: HTTP 200, 12142 bytes, naming 1 of the missing (DASKR): needs fetching (fetch-references.py) and an extract

## Symbolic and computer-algebra solvers · ~5 in bank · 3 verified missing

Missing: Maxima desolve, SageMath desolve, Giac desolve

- ~ github `sympy/sympy sympy/solvers/ode`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: init, hypergeometric, lie group, nonhomogeneous, ode, riccati, single, subscheck, systems, tests
- ~ github `sagemath/sage src/sage/calculus`: 22 entries, 0 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: all, calculus, desolvers, expr, functional, functions, integration, interpolation, interpolation, interpolators

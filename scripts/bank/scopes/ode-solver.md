# Scope: Name an ODE solver
id: ode-solver · by: claude (draft: the owner may veto any line)

A numerical or symbolic method, algorithm family, library routine or named software package that computes solutions of ordinary differential equations (initial-value or boundary-value problems) on any computing platform, historical or current. Covers general-purpose solvers and specialised ones for stiff, delay, or implicit systems. Named after its method or its project when that is how practitioners refer to it.

## Sub-kinds
- Classical one-step methods: Euler, Heun, Runge-Kutta (RK4, RKF45, Dormand-Prince RK5(4) as used in ode45)
- Multistep methods: Adams-Bashforth, Adams-Moulton, Gear / BDF families, as in LSODE and VODE
- Stiff integrators: Rosenbrock methods, RADAU5, LSODA, CVODE/SUNDIALS, DASSL, DASPK
- Extrapolation and symplectic methods: Bulirsch-Stoer, Gragg-Bulirsch-Stoer, Störmer-Verlet, leapfrog, symplectic Euler
- Boundary-value and collocation solvers: shooting methods, COLNEW, bvp4c, SOLVE_BVP, collocation codes
- Delay and differential-algebraic solvers: dde23, RADAR5, IDA, DASSL-based DAE codes
- Library and toolbox routines: scipy.integrate.solve_ivp, odeint, MATLAB ode45/ode15s, GSL odeiv2, Boost.Odeint, Julia DifferentialEquations.jl
- Symbolic and computer-algebra solvers: Maple dsolve, Mathematica DSolve and NDSolve, SymPy dsolve, Maxima ode2
- Historical and early codes: GEAR, LSODE, EPISODE, DIFSUB, RKF45, Fehlberg's and Gill's methods

## In
- Methods, algorithm families and named integrators, whether implemented or only published.
- Library routines and packages named by their project or routine name when that is how people say it (ode45, LSODA, CVODE).
- Codes from the Fortran and early-computing era (GEAR, DIFSUB, EPISODE) and modern ones alike.
- Solvers that handle a subclass of problems (stiff, delay, DAE, boundary-value) when named as solvers.

## Out
- Individual function calls or parameters: solve_ivp(), ode45(method='RK45'), odeint's rtol and atol.
- Option or step-size controls, error estimators and interpolants on their own (dense output, PI step control).
- Generic numerical concepts that are not solvers: stability regions, Lipschitz conditions, the Picard iteration as a theorem.
- Algebraic root-finders and quadrature rules (Newton-Raphson, Simpson's rule, Gauss-Legendre) unless used as ODE solvers by name.
- Partial differential equation solvers (finite element packages such as FEniCS, finite-difference PDE codes) unless they are an ODE method.
- Specific problem instances or textbook exercises, and symbols or file names such as ode45.m or lsoda.f.

## Examples
- off-by-one: Euler, Heun, Runge-Kutta, Adams-Bashforth, Dormand-Prince
- npe: RKF45, LSODE, bvp4c, DASSL, Störmer-Verlet
- leak: LSODA, CVODE, Gragg-Bulirsch-Stoer, Rosenbrock, BDF
- race: Gear, COLNEW, dde23, RADAU5, symplectic Euler
- heisenbug: DIFSUB, EPISODE, Gill's method, RADAR5, DASPK

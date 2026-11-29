# Name an ODE solver
id: ode-solver · domain: data-graphics-algorithms · status: draft
> Any named numerical method for integrating ordinary differential equations, one-step, multistep or extrapolation.

## Off-by-one
- Euler's method | Euler | forward Euler | explicit Euler | Euler method (auto)
- Runge-Kutta 4 | RK4 | Runge-Kutta | classical Runge-Kutta (auto)

## Works on my machine
- Cash-Karp
- Bulirsch-Stoer
- Störmer-Verlet | Velocity Verlet | Verlet | leapfrog

## Null pointer exception
- ode45 | MATLAB ode45 | ode45 MATLAB (auto)
- solve_ivp | scipy.integrate.solve_ivp | scipy solve_ivp (auto)
- Heun's method | Heun | improved Euler | explicit trapezoidal (auto)
- RKF45 | Runge-Kutta-Fehlberg | Fehlberg (auto)
- Midpoint method (auto)
- odeint (auto)
- Dormand-Prince | DOPRI5 | DP45 | RK5(4) (auto)
- NDSolve (auto)
- DSolve (auto)
- Implicit Euler (auto)
- ode23 (auto)
- ode15s (auto)

## Memory leak
- DifferentialEquations.jl (auto)

## Heisenbug
- Runge-Kutta-Fehlberg 7(8) | RKF78 (auto)
- ode15i (auto)
- GLEE (auto)
- Rosenbrock-W | ROSW (auto)
- MIMEX (auto)
- Modified midpoint method | Modified midpoint (auto)
- Symplectic RKN SB3A (auto)
- ode23s (auto)
- ZVODE (auto)
- Symplectic Runge-Kutta-Nyström (auto)
- Maxima ode2 (auto)
- EPISODE (auto)
- DIFSUB (auto)
- Gill's method (auto)
- Milne's method (auto)
- RODAS (auto)
- SEULEX (auto)
- Forest-Ruth (auto)
- RADAR5 (auto)
- DASPK (auto)
- DDASSL (auto)
- Adams-Bashforth | AB method | Adams-Bashforth method (auto)
- BDF | backward differentiation formula | BDF method | Backward Differentiation Formulas (auto)
- bvp4c (auto)
- DASSL (auto)
- LSODE (auto)
- Rosenbrock method | Rosenbrock4 (auto)
- Adams-Bashforth-Moulton | ABM (auto)
- LSODA (auto)
- CVODE | SUNDIALS CVODE (auto)
- Maple dsolve (auto)
- Shooting method (auto)
- Gragg-Bulirsch-Stoer (auto)
- scipy.integrate.solve_bvp (auto)
- Adams-Moulton | Adams-Moulton method (auto)
- Symplectic Euler (auto)
- RADAU | RADAU5 (auto)
- DOP853 (auto)
- ODEPACK (auto)
- IDA (auto)
- ARKIMEX (auto)
- VODE (auto)
- SymPy dsolve (auto)
- Gear (auto)
- dde23 (auto)
- GSL odeiv2 (auto)
- Boost.Odeint (auto)
- Bogacki-Shampine (auto)
- Radau IIA (auto)
- Yoshida method (auto)
- COLNEW (auto)
- Lobatto IIIA (auto)
- OrdinaryDiffEq.jl (auto)
- SUNDIALS ARKODE (auto)

## Bit Flip
- EIMEX

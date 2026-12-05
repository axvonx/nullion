# Name an ODE solver
id: ode-solver · domain: data-graphics-algorithms · status: approved
> Any named numerical method for integrating ordinary differential equations, one-step, multistep or extrapolation.

## Off-by-one
- Euler's method | Euler | forward Euler | explicit Euler | Euler method (auto)
- Runge-Kutta 4 | RK4 | Runge-Kutta | classical Runge-Kutta (auto)

## Works on my machine

## Null pointer exception
- ode45 | MATLAB ode45 | ode45 MATLAB (auto)
- solve_ivp | scipy.integrate.solve_ivp | scipy solve_ivp (auto)
- Heun's method | Heun | improved Euler | explicit trapezoidal (auto)
- RKF45 | Runge-Kutta-Fehlberg | Fehlberg (auto)
- midpoint method | Explicit midpoint method (auto)
- odeint | scipy.integrate.odeint | scipy odeint (auto)
- Dormand-Prince | DOPRI5 | DP45 | RK5(4) | DOPRI (auto)
- NDSolve | Mathematica NDSolve (auto)
- DSolve | Mathematica DSolve (auto)
- implicit Euler (auto)
- ode23 | MATLAB ode23 | ode23 MATLAB (auto)
- ode15s | MATLAB ode15s | ode15s MATLAB (auto)

## Memory leak
- DifferentialEquations.jl | DiffEq.jl (auto)

## Race condition
- Störmer-Verlet | Velocity Verlet | Verlet | leapfrog (auto)

## Heisenbug
- Runge-Kutta-Fehlberg 7(8) | RKF78 (auto)
- ode15i | MATLAB ode15i | ode15i MATLAB (auto)
- GLEE (auto)
- Rosenbrock-W | ROSW (auto)
- MIMEX (auto)
- modified midpoint method | Modified midpoint (auto)
- symplectic RKN SB3A (auto)
- ode23s | MATLAB ode23s | ode23s MATLAB (auto)
- ZVODE (auto)
- symplectic Runge-Kutta-Nyström | SRKN (auto)
- Maxima ode2 (auto)
- EPISODE (auto)
- DIFSUB (auto)
- Milne's method (auto)
- RODAS (auto)
- SEULEX (auto)
- Forest-Ruth (auto)
- RADAR5 (auto)
- DASPK (auto)
- DDASSL (auto)
- Adams-Bashforth | AB method | Adams-Bashforth method (auto)
- BDF | backward differentiation formula | BDF method | Backward Differentiation Formulas (auto)
- bvp4c | MATLAB bvp4c | bvp4c MATLAB (auto)
- DASSL (auto)
- LSODE (auto)
- Rosenbrock method | Rosenbrock4 (auto)
- Adams-Bashforth-Moulton | ABM | Adams-Bashforth-Moulton method (auto)
- LSODA (auto)
- CVODE | SUNDIALS CVODE (auto)
- Maple dsolve (auto)
- shooting method (auto)
- Gragg-Bulirsch-Stoer | GBS (auto)
- scipy.integrate.solve_bvp | solve_bvp | scipy solve_bvp (auto)
- Adams-Moulton | Adams-Moulton method (auto)
- symplectic Euler | Euler-Cromer (auto)
- RADAU | RADAU5 (auto)
- DOP853 (auto)
- ODEPACK (auto)
- IDA | SUNDIALS IDA (auto)
- ARKIMEX (auto)
- VODE (auto)
- SymPy dsolve (auto)
- Gear | Gear's method (auto)
- dde23 | MATLAB dde23 | dde23 MATLAB (auto)
- GSL odeiv2 | GNU Scientific Library odeiv2 (auto)
- Boost.Odeint (auto)
- Bogacki-Shampine | BS23 (auto)
- Radau IIA (auto)
- Yoshida method (auto)
- COLNEW (auto)
- Lobatto IIIA (auto)
- OrdinaryDiffEq.jl | OrdinaryDiffEq (auto)
- SUNDIALS ARKODE | ARKODE (auto)
- Cash-Karp (auto)
- Bulirsch-Stoer (auto)
- EIMEX (auto)

## Bit Flip
- Gill's method
  note: Stanley Gill published a Runge-Kutta variant in 1951 for automatic digital computers. It was devised to save storage registers and reduce rounding error on the EDSAC, one of the first stored-program computers.

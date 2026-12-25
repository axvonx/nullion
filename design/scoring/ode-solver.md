# Scoring: ode-solver (Name an ODE solver)

424 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 19 (4%) | 19 | 0 |
| leak | 3 (1%) | 3 | 0 |
| race | 2 (0%) | 2 | 0 |
| heisenbug | 398 (94%) | 398 | 0 |

Same tier as today: 424/424 (100%).

## Off-by-one (2)

Euler's method 4.2 [9177c 0q 9f 0s 6p], Runge-Kutta 4 3.8 [0c 398q 0f 0s 26p]

## Null pointer exception (19)

Runge–Kutta methods 3.5 [15054c 0q 0f 0s 26p], ode45 3.1 [0c 147q 0f 0s 3p], Verlet integration 2.5 [4428c 50q 0f 0s 11p], Backward Euler method 2.4 [0c 0q 0f 0s 9p], ode23 2.4 [0c 0q 0f 0s 0p], solve_ivp 2.3 [0c 0q 0f 0s 1p], ode4s 2.3 [0c 0q 0f 0s 0p], midpoint method 2.2 [1176c 0q 1f 0s 0p], ode15s 2.2 [0c 0q 0f 0s 0p], Runge–Kutta–Fehlberg method 2.2 [0c 0q 0f 0s 0p], Crank–Nicolson 2.2 [0c 0q 0f 0s 2p], NDSolve 2.2 [0c 0q 0f 0s 1p], Dormand-Prince 2.1 [1012c 0q 0f 0s 1p], trapezoidal method 2.1 [0c 0q 0f 0s 0p], odeint 2.1 [0c 511q 0f 0s 0p], implicit Euler 2.1 [1726c 0q 0f 0s 9p], ode78 2.1 [0c 0q 0f 0s 0p], DSolve 2.0 [0c 68q 0f 0s 0p], Heun's method 2.0 [1458c 0q 0f 0s 0p]

## Memory leak (3)

deSolve 1.8 [0c 73q 0f 0s 2p], DifferentialEquations.jl 1.2 [0c 115q 0f 0s 7p], ROS2 0.1 [0c 516q 1f 0s 0p]

## Race condition (2)

Crank–Nicolson method 1.8 [2671c 0q 0f 0s 0p], SUNDIALS 1.0 [0c 28q 25f 716s 29p]

## Heisenbug (398)

predictor–corrector method 1.9 [496c 0q 0f 0s 0p], Semi-implicit Euler method 1.9 [1333c 0q 0f 0s 4p], Cash–Karp method 1.8 [90c 0q 0f 0s 0p], ode4ms 1.8 [0c 0q 0f 0s 0p], ode89 1.7 [0c 0q 0f 0s 0p], ode113 1.7 [0c 0q 0f 0s 0p], SymPy dsolve 1.6 [0c 0q 0f 0s 0p], ODESolve 1.6 [0c 0q 0f 0s 0p], Adams-Bashforth 1.6 [0c 0q 0f 0s 1p], Taylor series method 1.6 [0c 0q 0f 0s 0p], BDF 1.5 [1072c 0q 0f 0s 0p], Bogacki–Shampine method 1.5 [231c 0q 0f 0s 0p], Linear multistep method 1.5 [0c 0q 0f 0s 0p], AutoTsit5 1.5 [0c 0q 0f 0s 0p], Maple dsolve 1.5 [0c 0q 0f 0s 0p], SimpleEuler 1.5 [0c 0q 0f 0s 0p], Adams-Moulton 1.5 [0c 0q 0f 0s 0p], LSODA 1.4 [0c 0q 0f 0s 1p], Gear 1.4 [0c 0q 3f 0s 0p], ode23s 1.4 [0c 0q 0f 0s 0p], ODEPACK 1.4 [0c 0q 1f 0s 1p], Berkeley Madonna 1.4 [0c 0q 0f 0s 0p], dde23 1.4 [0c 0q 0f 0s 0p], Kutta's 3/8 rule 1.4 [0c 0q 0f 0s 0p], Symplectic integrator 1.4 [0c 0q 0f 0s 0p], MIMEX 1.4 [0c 0q 0f 0s 0p], AutoVern7 1.4 [0c 0q 0f 0s 0p], symplectic Euler 1.3 [0c 0q 0f 0s 1p], DDRIV 1.3 [0c 0q 0f 0s 0p], Adams method 1.3 [0c 0q 0f 0s 1p], bvp4c 1.3 [0c 0q 0f 0s 1p], DOP853 1.3 [0c 0q 1f 57s 0p], ode23t 1.3 [0c 0q 0f 0s 0p], Veldd4 1.3 [0c 0q 0f 0s 0p], Kvaerno5 1.3 [0c 0q 0f 0s 0p], CVODE 1.3 [0c 0q 1f 0s 2p], DEABM 1.3 [0c 0q 0f 0s 0p], Adams-Bashforth-Moulton 1.3 [0c 0q 0f 0s 0p], Rosenbrock 1.2 [0c 0q 0f 0s 1p], shooting method 1.2 [768c 0q 0f 0s 0p], IDA 1.2 [0c 0q 0f 0s 0p], Explicit multistep methods 1.2 [0c 0q 0f 0s 0p], ode23tb 1.2 [0c 0q 0f 0s 0p], Cash4 1.2 [0c 0q 0f 0s 0p], Vern9 1.2 [0c 0q 0f 0s 2p], PSIDE 1.2 [0c 0q 0f 0s 0p], Radau IIA 1.2 [0c 0q 0f 0s 1p], Bulirsch–Stoer method 1.2 [0c 0q 0f 0s 1p], Newmark-beta 1.2 [0c 0q 0f 0s 0p], DEBDF 1.2 [0c 0q 0f 0s 0p], ACDC 1.2 [0c 0q 0f 0s 0p], LSODE 1.1 [0c 0q 0f 0s 0p], scipy.integrate.solve_bvp 1.1 [0c 0q 0f 0s 0p], ODE.jl 1.1 [0c 0q 0f 0s 0p], VODE 1.1 [0c 0q 0f 0s 0p], SimpleRK4 1.1 [0c 0q 0f 0s 0p], FBDF 1.1 [0c 0q 0f 0s 0p], Rosenbrock23 1.1 [0c 0q 0f 0s 0p], modified midpoint method 1.1 [0c 0q 0f 0s 0p], EPISODE 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

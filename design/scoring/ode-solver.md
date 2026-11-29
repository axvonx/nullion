# Scoring: ode-solver (Name an ODE solver)

72 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 12 (17%) | 13 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 1 (1%) | 0 | 0 |
| heisenbug | 56 (78%) | 56 | 0 |

Same tier as today: 71/72 (99%).

## Off-by-one (2)

Euler's method 4.2 [9177c 0q 9f 0s], Runge-Kutta 4 3.8 [15054c 398q 0f 0s]

## Null pointer exception (12)

ode45 3.1 [0c 147q 0f 0s], ode23 2.4 [0c 0q 0f 0s], solve_ivp 2.3 [0c 0q 0f 0s], Midpoint method 2.2 [1176c 0q 0f 0s], ode15s 2.2 [0c 0q 0f 0s], RKF45 2.2 [0c 0q 0f 0s], NDSolve 2.2 [0c 0q 0f 0s], Dormand-Prince 2.1 [1012c 0q 0f 0s], odeint 2.1 [0c 511q 0f 0s], Implicit Euler 2.1 [1726c 0q 0f 0s], DSolve 2.0 [0c 68q 0f 0s], Heun's method 2.0 [1458c 0q 0f 0s]

## Memory leak (1)

DifferentialEquations.jl 1.2 [0c 115q 0f 0s]

## Race condition (1)

Störmer-Verlet 1.9 [4428c 0q 0f 0s]

## Heisenbug (56)

Cash-Karp 1.8 [0c 0q 0f 0s], SymPy dsolve 1.6 [0c 0q 0f 0s], Adams-Bashforth 1.6 [0c 0q 0f 0s], BDF 1.5 [1072c 0q 0f 0s], Bogacki-Shampine 1.5 [231c 0q 0f 0s], Maple dsolve 1.5 [0c 0q 0f 0s], Adams-Moulton 1.5 [0c 0q 0f 0s], LSODA 1.4 [0c 0q 0f 0s], Gear 1.4 [0c 0q 3f 0s], ode23s 1.4 [0c 0q 0f 0s], ODEPACK 1.4 [0c 0q 1f 0s], dde23 1.4 [0c 0q 0f 0s], MIMEX 1.4 [0c 0q 0f 0s], Symplectic Euler 1.3 [0c 0q 0f 0s], bvp4c 1.3 [0c 0q 0f 0s], DOP853 1.3 [0c 0q 1f 57s], CVODE 1.3 [0c 0q 1f 0s], Adams-Bashforth-Moulton 1.3 [0c 0q 0f 0s], Rosenbrock method 1.2 [122c 0q 0f 0s], Shooting method 1.2 [768c 0q 0f 0s], IDA 1.2 [0c 0q 0f 0s], RADAU 1.2 [0c 0q 0f 0s], LSODE 1.1 [0c 0q 0f 0s], scipy.integrate.solve_bvp 1.1 [0c 0q 0f 0s], VODE 1.1 [0c 0q 0f 0s], Bulirsch-Stoer 1.1 [0c 0q 0f 0s], Modified midpoint method 1.1 [0c 0q 0f 0s], EPISODE 1.1 [0c 0q 0f 0s], ode15i 1.1 [0c 0q 0f 0s], OrdinaryDiffEq.jl 1.1 [0c 0q 0f 0s], ZVODE 1.0 [0c 0q 0f 0s], Rosenbrock-W 1.0 [0c 0q 0f 0s], Runge-Kutta-Fehlberg 7(8) 1.0 [0c 0q 0f 0s], Boost.Odeint 1.0 [0c 0q 0f 0s], SEULEX 0.9 [0c 0q 0f 0s], Milne's method 0.9 [0c 0q 0f 0s], Gragg-Bulirsch-Stoer 0.9 [0c 0q 0f 0s], RODAS 0.8 [0c 0q 0f 0s], ARKIMEX 0.8 [0c 0q 0f 0s], DIFSUB 0.8 [0c 0q 0f 0s], GSL odeiv2 0.8 [0c 0q 0f 0s], Maxima ode2 0.8 [0c 0q 0f 0s], RADAR5 0.8 [0c 0q 0f 0s], DASSL 0.8 [0c 0q 0f 0s], Radau IIA 0.7 [0c 0q 0f 0s], SUNDIALS ARKODE 0.7 [0c 0q 0f 0s], Forest-Ruth 0.7 [0c 0q 0f 0s], GLEE 0.7 [0c 0q 11f 0s], COLNEW 0.7 [0c 0q 0f 0s], Gill's method 0.7 [0c 0q 0f 0s], Yoshida method 0.6 [0c 0q 0f 0s], DASPK 0.6 [0c 0q 0f 0s], DDASSL 0.6 [0c 0q 0f 0s], Lobatto IIIA 0.6 [0c 0q 0f 0s], Symplectic Runge-Kutta-Nyström 0.4 [0c 0q 0f 0s], Symplectic RKN SB3A 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

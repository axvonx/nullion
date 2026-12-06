# Scoring: ode-solver (Name an ODE solver)

72 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 12 (17%) | 12 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 56 (78%) | 56 | 0 |

Same tier as today: 72/72 (100%).

## Off-by-one (2)

Euler's method 4.2 [9177c 0q 9f 0s 6p], Runge-Kutta 4 3.8 [0c 398q 0f 0s 26p]

## Null pointer exception (12)

ode45 3.1 [0c 147q 0f 0s 3p], ode23 2.4 [0c 0q 0f 0s 0p], solve_ivp 2.3 [0c 0q 0f 0s 1p], midpoint method 2.2 [1176c 0q 0f 0s 0p], ode15s 2.2 [0c 0q 0f 0s 0p], RKF45 2.2 [0c 0q 0f 0s 0p], NDSolve 2.2 [0c 0q 0f 0s 1p], Dormand-Prince 2.1 [1012c 0q 0f 0s 1p], odeint 2.1 [0c 511q 0f 0s 0p], implicit Euler 2.1 [1726c 0q 0f 0s 9p], DSolve 2.0 [0c 68q 0f 0s 0p], Heun's method 2.0 [1458c 0q 0f 0s 0p]

## Memory leak (1)

DifferentialEquations.jl 1.2 [0c 115q 0f 0s 7p]

## Race condition (1)

Störmer-Verlet 1.9 [4428c 0q 0f 0s 4p]

## Heisenbug (56)

Cash-Karp 1.8 [0c 0q 0f 0s 0p], SymPy dsolve 1.6 [0c 0q 0f 0s 0p], Adams-Bashforth 1.6 [0c 0q 0f 0s 1p], BDF 1.5 [1072c 0q 0f 0s 0p], Bogacki-Shampine 1.5 [231c 0q 0f 0s 0p], Maple dsolve 1.5 [0c 0q 0f 0s 0p], Adams-Moulton 1.5 [0c 0q 0f 0s 0p], LSODA 1.4 [0c 0q 0f 0s 1p], Gear 1.4 [0c 0q 3f 0s 0p], ode23s 1.4 [0c 0q 0f 0s 0p], ODEPACK 1.4 [0c 0q 1f 0s 1p], dde23 1.4 [0c 0q 0f 0s 0p], MIMEX 1.4 [0c 0q 0f 0s 0p], symplectic Euler 1.3 [0c 0q 0f 0s 1p], bvp4c 1.3 [0c 0q 0f 0s 1p], DOP853 1.3 [0c 0q 1f 57s 0p], CVODE 1.3 [0c 0q 1f 0s 2p], Adams-Bashforth-Moulton 1.3 [0c 0q 0f 0s 0p], Rosenbrock method 1.2 [122c 0q 0f 0s 0p], shooting method 1.2 [768c 0q 0f 0s 0p], IDA 1.2 [0c 0q 0f 0s 0p], RADAU 1.2 [0c 0q 0f 0s 1p], LSODE 1.1 [0c 0q 0f 0s 0p], scipy.integrate.solve_bvp 1.1 [0c 0q 0f 0s 0p], VODE 1.1 [0c 0q 0f 0s 0p], Bulirsch-Stoer 1.1 [0c 0q 0f 0s 1p], modified midpoint method 1.1 [0c 0q 0f 0s 0p], EPISODE 1.1 [0c 0q 0f 0s 0p], ode15i 1.1 [0c 0q 0f 0s 0p], OrdinaryDiffEq.jl 1.1 [0c 0q 0f 0s 1p], ZVODE 1.0 [0c 0q 0f 0s 0p], Rosenbrock-W 1.0 [0c 0q 0f 0s 0p], Runge-Kutta-Fehlberg 7(8) 1.0 [0c 0q 0f 0s 0p], EIMEX 1.0 [0c 0q 0f 0s 0p], Boost.Odeint 1.0 [0c 0q 0f 0s 0p], SEULEX 0.9 [0c 0q 0f 0s 0p], Milne's method 0.9 [0c 0q 0f 0s 0p], Gragg-Bulirsch-Stoer 0.9 [0c 0q 0f 0s 0p], RODAS 0.8 [0c 0q 0f 0s 0p], ARKIMEX 0.8 [0c 0q 0f 0s 0p], DIFSUB 0.8 [0c 0q 0f 0s 0p], GSL odeiv2 0.8 [0c 0q 0f 0s 0p], Maxima ode2 0.8 [0c 0q 0f 0s 0p], RADAR5 0.8 [0c 0q 0f 0s 0p], DASSL 0.8 [0c 0q 0f 0s 2p], Radau IIA 0.7 [0c 0q 0f 0s 0p], SUNDIALS ARKODE 0.7 [0c 0q 0f 0s 1p], Forest-Ruth 0.7 [0c 0q 0f 0s 0p], GLEE 0.7 [0c 0q 11f 0s 0p], COLNEW 0.7 [0c 0q 0f 0s 0p], Yoshida method 0.6 [0c 0q 0f 0s 0p], DASPK 0.6 [0c 0q 0f 0s 0p], DDASSL 0.6 [0c 0q 0f 0s 0p], Lobatto IIIA 0.6 [0c 0q 0f 0s 0p], symplectic Runge-Kutta-Nyström 0.4 [0c 0q 0f 0s 0p], symplectic RKN SB3A 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

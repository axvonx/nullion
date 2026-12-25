# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ordinary differential equation, ODE.

## ode-solver

35 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| BDF | 0 | 5 | 11 | 0.80 | npe | counts | leak | — |
| RADAU ⚠ counts said npe | 0 | 4 | 19 | 0.80 | race | judge (override) | race | — |
| Adams-Bashforth | 0 | 5 | 6 | 0.71 | off-by-one | judge | off-by-one | — |
| Implicit Euler ⚠ counts said npe | 0 | 2 | 28 | 0.67 | race | judge (override) | race | — |
| Dormand-Prince | 0 | 1 | 9 | 0.54 | off-by-one | judge | off-by-one | — |
| Rosenbrock method | 0 | 1 | 3 | 0.40 | leak | judge | leak | — |
| Adams-Bashforth-Moulton | 0 | 2 | 1 | 0.38 | leak | judge | leak | — |
| Euler's method | 0 | 0 | 7 | 0.33 | off-by-one | judge | off-by-one | — |
| IDA | 0 | 0 | 5 | 0.29 | race | judge | race | — |
| CVODE | 0 | 2 | 0 | 0.27 | leak | judge | leak | — |
| Adams-Moulton | 0 | 0 | 4 | 0.26 | race | judge | race | — |
| ode45 | 0 | 0 | 4 | 0.26 | npe | judge | npe | — |
| VODE | 0 | 0 | 4 | 0.26 | race | judge | race | — |
| ode23 | 0 | 0 | 3 | 0.22 | race | judge | race | — |
| ode15s | 0 | 0 | 3 | 0.22 | race | judge | race | — |
| Rosenbrock-W | 0 | 0 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| ode23s | 0 | 0 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| Cash-Karp | 0 | 0 | 2 | 0.18 | womm | pin | race | — |
| LSODA | 0 | 0 | 2 | 0.18 | leak | judge | leak | — |
| Störmer-Verlet | 0 | 0 | 2 | 0.18 | womm | pin | npe | — |
| Runge-Kutta 4 | 0 | 0 | 1 | 0.11 | off-by-one | judge | off-by-one | — |
| Bulirsch-Stoer | 0 | 0 | 1 | 0.11 | womm | pin | leak | — |
| Symplectic Euler | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Runge-Kutta-Fehlberg 7(8) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DOP853 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ODEPACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ode15i ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARKIMEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EIMEX | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| GLEE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIMEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Modified midpoint method ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symplectic RKN SB3A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZVODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symplectic Runge-Kutta-Nyström ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Implicit Euler (counts said npe, now race), RADAU (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ode-solver
_Name an ODE solver_

Works on my machine:
- [ ] Cash-Karp
- [ ] Velocity Verlet
- [ ] Symplectic Euler
- [ ] Störmer-Verlet
- [ ] Bulirsch-Stoer
- [ ] other: 

Bit Flip:
- [ ] EIMEX
- [ ] GLEE
- [ ] Symplectic RKN SB3A
- [ ] Symplectic Runge-Kutta-Nyström
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 3 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 6 |
| obvious | done | 10 |
| recall | failed | 64 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:48 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ode-solver.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (EIMEX; Cash-Karp, Störmer-Verlet, Bulirsch-Stoer): the owner vets them
- scripts/bank/obvious-draft/ode-solver.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 32 of 1741 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/ode-solver-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'ode23s' duplicates 'ode23' |
| link coverage | WARN | 22/73 answers have a verified link (30%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 73 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 11 | 11 |
| Race condition | 23 | 23 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ode-solver
_Name an ODE solver_

Works on my machine:
- [ ] Cash-Karp
- [ ] Velocity Verlet
- [ ] Symplectic Euler
- [ ] Störmer-Verlet
- [ ] Bulirsch-Stoer
- [ ] other: 

Bit Flip:
- [ ] EIMEX
- [ ] GLEE
- [ ] Symplectic RKN SB3A
- [ ] Symplectic Runge-Kutta-Nyström
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 3 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 6 |
| obvious | done | 10 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 19 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (62): Adams method, AutoTsit5, AutoVern6, AutoVern7, AutoVern8, AutoVern9, Backward Euler method, EPIRK4s3A, EPIRK4s3B, EXPRB53s3, Feagin10, Feagin12, Feagin14, Runge-Kutta-Fehlberg method, Crank–Nicolson, Crouzeix, Lobatto IIIB, Lobatto IIIC, Lobatto IIID, Lobatto IIIE, Lobatto IIIF, Implicit midpoint, Qin–Zhang, Radau IA, Ralston's second-order method, Ralston's third-order method, Heun's third-order method, Kraaijevanger-Spijker, Gauss-Legendre IRK, Lawson-Euler, ode113, ode23t, ode23tb, ode4, ode78, Exp4, BS3, Newmark-beta, Nordsieck, PDIRK, Runge-Kutta-Nyström (RKN), Rosenbrock, SDIRK, SSPRK, Symplectic Runge-Kutta, Taylor series method, Tsit5, Verner, ProbNumDiffEq, ROS34PW1a, ROS34PW1b, Ros4LStab, RosShamp4, RK23, RK45, SUNDIALS, TaylorIntegration.jl, TsitPap8, Adams, LSODAR, LSODES, trapezoidal method.
- Folded into an existing answer as an alias (3): CVODE_Adams -> CVODE, Implicit Adams -> Adams-Moulton, RK2 -> Runge-Kutta 4.
- Rejected to design/inbox-rejected/ode-solver.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:02 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (66): IRKGaussLegendre.jl, Low-storage Runge-Kutta, Stabilized implicit Runge-Kutta, Stabilized Runge-Kutta, ProbNumDiffEq.jl, Runge-Kutta-Nyström, Exponential Rosenbrock methods, AutoDP5, Beeman's algorithm, Bogacki–Shampine method, Cash–Karp method, Dormand–Prince method, EPIRK5P1, EPIRK5P2, ETDRK2, ETDRK3, ETDRK4, Explicit extrapolation methods, Explicit multistep methods, Exponential Euler, Exponential Runge-Kutta Methods, Exponential integrator, Exprb32, Exprb43, Fully Implicit Runge-Kutta methods, Gauss-Legendre Runge-Kutta method, Implicit midpoint method, Kraaijevanger-Spijker method, GRK4T, Gauss-Legendre methods, General linear methods, Heun-Euler, KVAERNO_4_2_3, KVAERNO_5_3_4, KVAERNO_7_4_5, Leapfrog integration, Linear multistep method, Low-Storage Methods, Newmark-beta method, ODE.jl, PDIRK44, Parallel DIRK, Parallel Explicit RK, QBDF, RK67a, RK67b, RK79, RK79d, RK79e, RK8(11), Rosenbrock methods, Rosenbrock-W methods, Runge–Kutta methods, SAYFY_ABURUB_6_3_4, SDIRK methods, SDIRK2, SDIRK_5_3_4, Semi-implicit Euler method, Symplectic integrator, TanYam7, Verner 8(5)6, Verlet integration, Yoshida integrator, Zonneveld 5(3)4, rk78dp, Trapezoidal rule.
- Folded into an existing answer as an alias (7): Explicit Runge–Kutta methods -> Runge-Kutta 4, Fehlberg 6(4)5 (RKF45) -> RKF45, Radau (RADAU5) -> RADAU, Bogacki–Shampine 3(2) (RK23BS) -> Bogacki-Shampine, Cash–Karp 4(5) -> Cash-Karp, rk45dp6 -> Dormand-Prince, rk45dp7 -> Dormand-Prince.
- Rejected to design/inbox-rejected/ode-solver.md: 5.
- Left for you in the Inbox: 46 (37 unsure, 9 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 7/10, second sample 3/4; flagged (stayed in the Inbox): Kutta method (Entry is derived from the SciML solver symbol GIKutta (a generic interval Kutta variant); 'Kutta method' as named is not what was found, and it is an alias/binding of Runge-Kutta family. Not a distinct named kind.); Runge's method (Derived from SciML symbol GIRunge; it is an alias of the Runge-Kutta family, not a separate named kind.); GIRK416 (GIRK416 is a SciML solver symbol (a specific implementation in a library list), effectively a function/config name rather than a named kind experts call by that name.); Reversible reference system propagation algorithm (RESPA) (RESPA is a multiple-time-step integrator for molecular dynamics. It is a time-stepping scheme for Hamiltonian ODEs, but the evidence describes it only as an MD algorithm and not as a general ODE solver. It is borderline, so rejecting it is the cautious call.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/ode-solver.md: 1.
- Left for you in the Inbox: 55 (46 unsure, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:33 UTC (Sonnet; its 33 unsure to Opus, which answered 31; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (3 more, 0 more flagged); flagged (stayed in the Inbox): Runge's method (GIRunge is a DiffEq.jl binding of Runge's method, which is the midpoint method, an instance of Runge-Kutta; an alias and not a separate entry.); Kutta method (Evidence is GIKutta, a DiffEq.jl solver for general-interface Kutta, and 'Kutta method' is not a distinct named kind; it is an alias of Runge-Kutta methods (Kutta's third-order method is a specific instance).); Runge-Kutta 3/8 method (The listed evidence is GIRK438, a different SciML method (generalized implicit RK). The 3/8 rule is a distinct classical method, so the name and alias do not match. GIRK438 is not an alias of it.); Chebyshev pseudospectral method (It is a spectral discretization approach, mainly for PDEs and optimal control, and is not a named ODE solver in this sense. It sits outside the scope.); Strong stability preserving Runge-Kutta 3 (SSP-RK3) (The evidence is GISSPRK3, which is a different method (generalized implicit SSPRK3). SSPRK3 itself is real, but the listed name is a mismatch with the alias, and the title is a prose-style label.))

- Accepted into their suggested tiers as (auto), no source names them (18): Operator splitting, PRK, predictor–corrector method, Cash4, Crank–Nicolson method, GISRK3, Hairer4, Veldd4, Velds4, Bulirsch–Stoer method, Lie group integrator, Local linearization method, Nonstandard finite difference scheme, Numerov method, Parareal, Reversible reference system propagation algorithm (RESPA), Strang splitting, Variational integrator.
- Folded into an existing answer as an alias (2): GeometricIntegratorsDiffEq.GIRK416 -> Runge-Kutta 4, GIRK416 -> Runge-Kutta 4.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ode-solver.md: 17.
- Left for you in the Inbox: 18 (9 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:45 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): ode23tb (TR-BDF2), ACDC, Blanes-Moan, DDRIV, DDVERK, DEABM, DEBDF, DKLAG6, DVERK, FATODE, Hamming's method, KenCarp4, LIMEX, MEBDFI, Mathcad odesolve, Merson's method, NDF, ODEX, Orthogonal collocation, PASVA3, PETSc TS, PSIDE, RKSUITE, Ralston's method, STRIDE, TR-BDF2, Wisdom-Holman, deSolve, diffrax, ode89, torchdiffeq.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ode-solver.md: 0.
- Left for you in the Inbox: 18 (9 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:15 UTC (Sonnet; its 56 unsure to Opus, which answered 55; precision check 9/10; flagged (stayed in the Inbox): impAdams_d (This is a SciML wrapper name for the deSolve R package's implicit Adams option. It is a binding of a generic Adams-Moulton method, so it is an alias and not a separate kind.))

- Accepted into their suggested tiers as (auto), no source names them (204): TRBDF2_3_3_2, Assimulo, Berkeley Madonna, Boris pusher, DPM-Solver, DPM-Solver++, FBDF, IAS15, JiTCODE, Kutta's 3/8 rule, Kvaerno5, LSODI, MERCURIUS, MUSN, ODESolve, PyDSTool, QNDF, ROCK4, Rodas5, Rodas5P, Rosenbrock23, Ruth's method, TIDES, VNODE-LP, VODPK, Vern9, WHFast, XPPAUT, heyoka, odespy, scikits.odes, torchode, BridgeDiffEq, DASKR, DiffEqGPU, GeometricIntegrators.jl, GeometricIntegratorsDiffEq, ode4ms, ode4s, DDEABM, DDEBDF, AB5, ABM32, ABM43, ABM54, VCAB3, VCAB4, VCAB5, VCABM, VCABM3, VCABM4, VCABM5, ABDF2, MEBDF2, NordsieckBDF, QBDF1, QBDF2, QNDF1, QNDF2, EPIRK5s3, ETD2, HochOst4, NorsettEuler, AitkenNeville, ExtrapolationMidpointDeuflhard, ImplicitDeuflhardExtrapolation, ImplicitEulerExtrapolation, RadauIIA3, DP8, PFRK87(w=0), Alshina2, Alshina3, Alshina6, Anas5(w), BS5, FRK65(w=0), MSRK5, MSRK6, Midpoint, Owren-Zen 3, Owren-Zen 4, Owren-Zen 5, RKO65, Ralston, SIR54, Stepanov 5, CFRLDDRK64, CKLLSRK43_2, CKLLSRK54_3C, CKLLSRK54_3C_3R, CKLLSRK54_3M_3R, CKLLSRK54_3M_4R, CKLLSRK54_3N_3R, CKLLSRK54_3N_4R, CKLLSRK65_4M_4R, CKLLSRK75_4M_5R, CKLLSRK85_4C_3R, CKLLSRK85_4FM_4R, CKLLSRK85_4M_3R, CKLLSRK85_4P_3R, CKLLSRK95_4C, CKLLSRK95_4M, CKLLSRK95_4S, CarpenterKennedy2N54, DGLDDRK73_C, DGLDDRK84_C, DGLDDRK84_F, NDBLSRK124, NDBLSRK134, NDBLSRK144, ORK256, ParsaniKetchesonDeconinck3S105, ParsaniKetchesonDeconinck3S173, ParsaniKetchesonDeconinck3S184, ParsaniKetchesonDeconinck3S205, ParsaniKetchesonDeconinck3S32, ParsaniKetchesonDeconinck3S53, ParsaniKetchesonDeconinck3S82, ParsaniKetchesonDeconinck3S94, RDPK3Sp35, RDPK3Sp49, RDPK3Sp510, RDPK3SpFSAL35, RDPK3SpFSAL49, RDPK3SpFSAL510, RK46NL, SHLDDRK64, TSLDDRK74, AN5, JVODE_Adams, KuttaPRK2p5, GRK4A, ROS2, ROS2PR, ROS2S, ROS3, ROS34PRw, ROS34PW2, ROS34PW3, ROS3P, ROS3PR, ROS3PRL, ROS3PRL2, Rodas23W, Rodas3, Rodas3P, Rodas4, Rodas42, Rodas4P, Rodas4P2, Rosenbrock32, RosenbrockW6S4OS, Scholz4_7, ESDIRK436L2SA2, ESDIRK437L2SA, ESDIRK547L2SA2, ESDIRK54I8L2SA, Hairer42, KenCarp3, KenCarp47, KenCarp5, KenCarp58, Kvaerno3, Kvaerno4, SSPSDIRK2, SSPRK104, SSPRK22, SSPRK33, SSPRK43, SSPRK432, SSPRK53, SSPRK53_2N1, SSPRK54, SSPRK63, SSPRK73, SSPRK83, SSPRK932, SSPRKMSVS32, SSPRKMSVS43, ESERK5, RKC, ROCK2, SERK2, Vern6, Vern7, Vern8, ProbNumDiffEq.EK0, ProbNumDiffEq.EK1, QuDiffEq, QuDiffEq.QuLDE(k), QuDiffEq.QuNLDE(k,ϵ), QuantumNLDiffEq, GPUEuler, GPURK4, GPUSimpleATsit5, GPUVern7, GPUVern9, LoopEuler, LoopRK4, SimpleATsit5, SimpleEuler, SimpleRK4, SimpleTsit5, Stabilized explicit methods.
- Folded into an existing answer as an alias (36): BridgeDiffEq.BridgeBS3 -> Bogacki–Shampine method, BridgeDiffEq.BridgeR3 -> Runge-Kutta 4, GeometricIntegratorsDiffEq.GIEuler -> Euler's method, GeometricIntegratorsDiffEq.GIHeun2 -> Heun's method, GeometricIntegratorsDiffEq.GIImplicitEuler -> Backward Euler method, GeometricIntegratorsDiffEq.GIImplicitMidpoint -> Implicit midpoint, GeometricIntegratorsDiffEq.GILobattoIIIA -> Lobatto IIIA, GeometricIntegratorsDiffEq.GILobattoIIIA(s) -> Lobatto IIIA, GeometricIntegratorsDiffEq.GILobattoIIIB -> Lobatto IIIB, GeometricIntegratorsDiffEq.GILobattoIIIB(s) -> Lobatto IIIB, GeometricIntegratorsDiffEq.GILobattoIIIC -> Lobatto IIIC, GeometricIntegratorsDiffEq.GILobattoIIIC(s) -> Lobatto IIIC, GeometricIntegratorsDiffEq.GILobattoIIID -> Lobatto IIID, GeometricIntegratorsDiffEq.GILobattoIIID(s) -> Lobatto IIID, GeometricIntegratorsDiffEq.GILobattoIIIE -> Lobatto IIIE, GeometricIntegratorsDiffEq.GILobattoIIIE(s) -> Lobatto IIIE, GeometricIntegratorsDiffEq.GILobattoIIIF -> Lobatto IIIF, GeometricIntegratorsDiffEq.GILobattoIIIF(s) -> Lobatto IIIF, GeometricIntegratorsDiffEq.GIMidpoint -> midpoint method, GeometricIntegratorsDiffEq.GIRK4 -> Runge-Kutta 4, GeometricIntegratorsDiffEq.GIRadauIA -> Radau IA, GeometricIntegratorsDiffEq.GIRadauIA(s) -> Radau IA, GeometricIntegratorsDiffEq.GIRadauIIA -> Radau IIA, GeometricIntegratorsDiffEq.GIRadauIIA(s) -> Radau IIA, GeometricIntegratorsDiffEq.GIRalston2 -> Ralston's method, GeometricIntegratorsDiffEq.GIRalston3 -> Ralston's method, OrdinaryDiffEqAMF -> OrdinaryDiffEq.jl, AB3 -> Adams-Bashforth, AB4 -> Adams-Bashforth, ExplicitRK -> Runge-Kutta 4, RadauIIA5 -> Radau IIA, DP5 -> Dormand-Prince, Trapezoid -> trapezoidal method, PETScDiffEq -> PETSc TS, Rosenbrock-Wanner -> Rosenbrock, CVODE (BDF) -> CVODE.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ode-solver.md: 2.
- Left for you in the Inbox: 28 (19 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (7): Heun's method (second order) -> Heun's method, ode23 (Bogacki–Shampine) -> ode23, ode45 (Dormand–Prince) -> ode45, ode23 (Bogacki–Shampine BS3) -> ode23, ode23t (trapezoidal rule) -> ode23t, BridgeDiffEq.jl -> BridgeDiffEq, QuDiffEq.jl -> QuDiffEq.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ode-solver.md: 6.
- Left for you in the Inbox: 15 (11 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

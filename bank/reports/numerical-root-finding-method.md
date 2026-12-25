# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: root, roots.

## numerical-root-finding-method

2 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Anderson acceleration | 0 | 0 | 7 | 0.40 | race | judge | race | — |
| Quasi-Newton method | 0 | 0 | 19 | 0.40 | leak | counts | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: aberth method, bairstow's method, bernoulli's method, bisection method, brent's method, broyden's method, durand–kerner method, false position method, fixed-point iteration, graeffe's method, halley's method, householder's method, illinois algorithm, inverse quadratic interpolation, itp method, jenkins–traub algorithm, laguerre's method, lehmer–schur algorithm, muller's method, newton's method, newton–krylov method, powell's dogleg method, ridders' method, secant method, sidi's generalized secant method, splitting circle method, steffensen's method, wilf's global bisection algorithm

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | failed | 0 |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | done | 0 |
| recall | failed | 37 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Inverse quadratic interpolation (Interpolation technique used inside methods such as Brent's; not a named root-finding method on its own (scope rules out techniques).).

## Pipeline report

Generated 2026-11-29 08:01 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 2, pass B kept 0 of 360 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 53/58 real probe answers playable (91%); 0 Inbox-only, 5 added to the Inbox; misses: Mann iteration, Ishikawa iteration, Krasnoselskii iteration, Noor iteration, Agarwal S-iteration (design/recall/numerical-root-finding-method-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 30/57 answers have a verified link (53%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 57 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 6 | 6 |
| Race condition | 14 | 14 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## numerical-root-finding-method
_Name a numerical root-finding method_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 11 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 4 |
| obvious | done | 0 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 18 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:17 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Dandelin–Gräffe method, Householder's methods.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 3.
- Left for you in the Inbox: 10 (9 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:19 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 4.
- Left for you in the Inbox: 11 (10 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Bailey's method, MPSolve, Lindsey–Fox algorithm.
- Folded into an existing answer as an alias (1): Lobachevsky method -> Graeffe's method.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 1.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 1/5; flagged (stayed in the Inbox): Agarwal S-iteration (Fixed-point iterative scheme from operator theory, not a root-finding method for scalar equations or polynomials; no source.); Mann iteration (Mann iteration is a fixed-point approximation scheme from fixed-point theory (nonexpansive maps), not a named root-finding method for f(x)=0; no source evidence.); Noor iteration (Fixed-point iteration scheme from approximation theory; not a recognized root-finding method; kept only from memory.); Ishikawa iteration (Fixed-point iteration scheme in operator theory for approximating fixed points, not a named root-finding method; no source evidence.))

- Accepted into their suggested tiers as (auto), no source names them (1): Quasi-Newton methods.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 1.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:44 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 5/9; flagged (stayed in the Inbox): Schubert's method (Schubert is known for the Schubert quasi-Newton update, and the name is not recognized as a distinct root-finding method. Unsure it exists, so reject.); Broyden's bad method (Broyden's 'bad' method is a variant of Broyden's method for systems, so it is an alias/variant of the Broyden's method entry, not a separate answer.); Homotopy continuation (A general technique for solving polynomial systems (numerical algebraic geometry), not a named scalar root-finding method as the scope defines it. The Wikipedia article is a namesake, not the method.); Lin's method (Lin's method is a real polynomial factor-finding method (Lin's method for quadratic factors, related to Bairstow), but the bare name is ambiguous and unverified. Unsure it is a distinct named entry, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (5): Chun's method, Cordero–Torregrosa method, Grant–Hitchins method, Maheshwari's method, Newton–Fourier method.
- Folded into an existing answer as an alias (4): Hybrid Newton–bisection method -> rtsafe, Steffensen's method for systems -> Steffensen's method, Traub's method -> Steffensen's method, Traub–Steffensen method -> Steffensen's method.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 4.
- Left for you in the Inbox: 10 (9 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:13 UTC (Sonnet; its 22 unsure to Opus, which answered 20; precision check 4/10, second sample 5/10; below 90%: every accepted line reviewed (15 more, 3 more flagged); flagged (stayed in the Inbox): Thukral's method (Thukral's methods are papers' variants of higher-order Newton-type iterations, not widely established named methods; no source line. Unsure it exists as a named method, so reject.); Mann iteration (Mann iteration is a fixed-point iteration scheme for nonexpansive maps in Banach spaces, not a named root-finding method for scalar or polynomial equations; no source evidence.); Predictor–corrector continuation (A continuation technique for tracing solution curves, not a named root-finding method in the scope; it also borrows its name from ODE solvers. No source line.); Natural parameter continuation (Natural parameter continuation is a numerical continuation technique for tracing solution branches, not a root-finding method per se. The Wikipedia article is Numerical continuation, a broader topic.); Klement's method (Klement's 2014 method is a Broyden-type quasi-Newton variant, but I'm not sure it is a recognized named method, and there is no source line. Better to reject.); Davidenko's method (Davidenko's method is a continuation/ODE-based homotopy approach; it is a technique rather than an established named root-finding method, and no source evidence supports it. Unsure it counts.); Polyhedral homotopy (Homotopy continuation technique for polynomial systems; is it an iterative method? Treated as a general approach, not a named root-finding method listed in sources; unsure.); Newton homotopy (Homotopy/continuation globalization technique, a general approach rather than a named root-finding algorithm in sources; no evidence. Unsure of it as a distinct named method.); Vincent–Collins–Akritas method (Real algorithm, but it isolates real roots of polynomials (root isolation) rather than iteratively approximating roots; similar to Sturm/Descartes counting exclusions. No source evidence.); ASPIN (Aspin is a nonlinear preconditioning method for PDE systems, a preconditioner/solver framework, not a scalar or polynomial root-finder. No source evidence.); Ishikawa iteration (Fixed-point iteration scheme for approximating fixed points of nonlinear operators in functional analysis; not a root-finding method for scalar equations or polynomials. No source evidence.); Zhang's method (Zhang's improvement of Brent's method (Zhang 2011) is a real bracketing method, but the source line reads 'None' and gives no support. It is a variant of Brent's method, and I am unsure it is established as a standalone named method. Tier would be heisenbug if kept.); Nonlinear GMRES (NGMRES is an acceleration method for nonlinear fixed-point iterations and optimization, not a named root-finding method in the scope spec. It is memory-only with no source.); Pseudo-arclength continuation (Keller's pseudo-arclength is a path-following continuation technique for tracing solution branches, not a root-finding method for f(x)=0. The source line reads 'None'. It is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (21): Homotopy continuation, Lin's method, Schubert's method, Börsch-Supan method, DF-SANE, Delves–Lyness method, Esser's method, Lambert's method, Lith–Boonkkamp–IJzerman method, Madsen's method, Nourein's method, Shamanskii method, Vincent–Akritas–Strzeboński method, Vincent–Alesina–Galuzzi method, Weerakoon–Fernando method, Whittaker's method, Chord method, Inexact Newton method, Quotient-difference algorithm, Halley's irrational formula, Maehly's procedure.
- Folded into an existing answer as an alias (3): Broyden's bad method -> Broyden's method, Broyden's second method -> Broyden's method, Picard iteration -> fixed-point iteration.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 7.
- Left for you in the Inbox: 21 (20 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:56 UTC (Sonnet; its 23 unsure to Opus, which answered 21; precision check 7/10, second sample 5/10; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Interval Gauss–Seidel Newton method (Interval Newton method is the named method; the Gauss–Seidel variant is a linear-solver step variant within it, not a separate named entry.); Mann iteration (Fixed-point iteration scheme for nonexpansive maps/fixed points, not a named root-finding method; a variant of fixed-point iteration, not in scope list.); Vincent–Collins–Akritas method (VCA isolates real roots of polynomials (root isolation via Descartes' rule), not itself an iterative root-finder; falls under the Descartes/Sturm-type exclusion.); Zhang's method (Source line is 'None'; the only support is a model's memory of an improvement of Brent's method, which is vague and unverifiable as a standard named method.); Ishikawa iteration (Ishikawa iteration is a fixed-point iteration scheme for approximating fixed points of nonexpansive/pseudocontractive maps in Banach spaces; not a named root-finding method for scalar equations or polynomials.); Irons–Tuck method (Irons–Tuck is a sequence/fixed-point acceleration (Aitken-like extrapolation) technique, not a distinct root-finding method; it is an accelerator of iterations.); Nonlinear GMRES (NGMRES is a nonlinear acceleration/solver technique (Washio-Oosterlee), mainly for nonlinear systems and optimisation preconditioning; not a classic named root-finder, and only memory supports it.); Klement's method (Klement's 2014 'On the Convergence of the Newton-like method of Klement' is not well established; I cannot confirm it as a named root-finding method, so unsure it exists.))

- Accepted into their suggested tiers as (auto), no source names them (12): ASPIN, Davidenko's method, Halley's irrational method, Newton homotopy, Thukral's method, Polyhedral homotopy, Chow–Yorke algorithm, Fixed-point homotopy, Gargantini–Henrici method, Parameter homotopy, Pseudo-transient continuation, Total degree homotopy.
- Folded into an existing answer as an alias (2): Damped Newton method -> Newton's method, Lin–Bairstow method -> Bairstow's method.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 4.
- Left for you in the Inbox: 14 (13 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/numerical-root-finding-method.md: 10.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

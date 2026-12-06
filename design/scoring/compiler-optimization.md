# Scoring: compiler-optimization (Name a compiler optimization)

107 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 28 (26%) | 28 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 3 (3%) | 1 | 0 |
| heisenbug | 73 (68%) | 75 | 0 |

Same tier as today: 105/107 (98%).

## Off-by-one (1)

inlining 4.6 [554c 152q 0f 0s 478p]

## Null pointer exception (28)

loop unrolling 3.8 [0c 171q 0f 0s 0p], tail call optimization 3.7 [3417c 176q 0f 0s 0p], dead code elimination 3.7 [452c 184q 0f 0s 0p], constant folding 3.4 [0c 45q 0f 0s 0p], loop vectorization 3.1 [0c 6716q 0f 0s 90p], register allocation 3.1 [1071c 73q 0f 0s 0p], constant propagation 3.1 [0c 0q 0f 0s 0p], tree shaking 3.0 [387c 250q 0f 0s 0p], loop-invariant code motion 2.9 [276c 0q 0f 0s 21p], link-time optimization 2.9 [0c 25q 0f 0s 0p], full unrolling 2.8 [0c 0q 0f 0s 0p], common subexpression elimination 2.8 [333c 0q 0f 0s 18p], code motion 2.6 [0c 0q 1f 0s 0p], profile-guided optimization 2.6 [937c 0q 0f 0s 49p], dead store elimination 2.4 [75c 0q 0f 0s 0p], aggressive dead code elimination 2.3 [0c 0q 0f 0s 0p], strength reduction 2.2 [346c 7q 0f 0s 0p], bounds check elimination 2.2 [60c 15q 0f 0s 2p], peephole optimization 2.2 [560c 7q 0f 0s 9p], partial unrolling 2.1 [0c 0q 0f 0s 0p], speculative execution 2.1 [1278c 46q 0f 0s 0p], instruction scheduling 2.1 [253c 0q 0f 0s 34p], automatic parallelization 2.1 [135c 0q 0f 0s 0p], constant hoisting 2.1 [0c 0q 0f 0s 0p], interprocedural optimization 2.1 [0c 0q 0f 0s 0p], induction variable elimination 2.0 [125c 0q 0f 0s 0p], loop tiling 2.0 [342c 0q 0f 0s 0p], bypass slow division 2.0* [0c 0q 0f 0s 0p]

## Memory leak (2)

copy elision 1.9 [847c 286q 0f 0s 0p], escape analysis 1.8 [249c 37q 0f 0s 0p]

## Race condition (3)

whole-program devirtualization 1.8 [0c 13q 0f 0s 44p], partial evaluation 1.3 [1109c 0q 0f 0s 54p], superoptimization 0.9 [626c 0q 0f 0s 22p]

## Heisenbug (73)

library call simplification 1.9 [0c 0q 0f 0s 0p], copy propagation 1.9 [57c 0q 0f 0s 0p], loop fusion 1.9 [0c 0q 0f 0s 0p], loop interchange 1.8 [73c 0q 0f 0s 0p], instruction simplification 1.8 [0c 0q 0f 0s 0p], global dead code elimination 1.8 [0c 0q 0f 0s 0p], loop nest optimization 1.8 [0c 0q 0f 0s 0p], function specialization 1.7 [0c 0q 0f 0s 0p], loop distribution 1.7 [0c 0q 0f 0s 0p], loop deletion 1.7 [0c 0q 0f 0s 0p], value numbering 1.6 [256c 0q 0f 0s 8p], compile-time function execution 1.6 [240c 0q 0f 0s 13p], global value numbering 1.6 [0c 0q 0f 0s 3p], loop flattening 1.5 [0c 0q 0f 0s 0p], loop peeling 1.5 [0c 0q 0f 0s 0p], memcpy optimization 1.5 [0c 0q 0f 0s 0p], software pipelining 1.5 [176c 0q 0f 0s 7p], partial inlining 1.5 [0c 0q 0f 0s 3p], instruction combining 1.4 [0c 0q 0f 0s 8p], induction variable simplification 1.4 [0c 0q 0f 0s 2p], dead argument elimination 1.4 [0c 0q 0f 0s 0p], loop data prefetching 1.4 [0c 0q 0f 0s 0p], loop predication 1.4 [0c 0q 0f 0s 0p], expression reassociation 1.4 [0c 0q 0f 0s 0p], scalarization 1.4 [0c 0q 0f 0s 0p], loop unswitching 1.4 [847c 0q 0f 0s 2p], lazy code motion 1.4 [0c 0q 0f 0s 0p], CFG simplification 1.4 [0c 0q 0f 0s 3p], local value numbering 1.3 [0c 0q 0f 0s 0p], loop load elimination 1.3 [0c 0q 0f 0s 0p], loop rotation 1.3 [89c 0q 0f 0s 0p], hot/cold splitting 1.3 [0c 0q 0f 0s 0p], sparse conditional constant propagation 1.2 [115c 0q 0f 0s 2p], constant merging 1.2 [0c 0q 0f 0s 1p], if-conversion 1.2 [0c 0q 0f 0s 0p], loop versioning 1.2 [0c 0q 0f 0s 1p], unroll-and-jam 1.2 [0c 0q 0f 0s 0p], argument promotion 1.2 [0c 0q 0f 0s 0p], CFG flattening 1.2 [0c 0q 0f 0s 1p], jump threading 1.1 [207c 0q 0f 0s 4p], function merging 1.1 [0c 0q 0f 0s 0p], code layout 1.1 [0c 0q 0f 0s 0p], partial redundancy elimination 1.1 [70c 0q 0f 0s 0p], loop sinking 1.1 [0c 0q 0f 0s 0p], loop idiom recognition 1.1 [0c 0q 0f 0s 2p], mem2reg 1.1 [0c 0q 0f 0s 6p], code sinking 1.1 [0c 0q 0f 0s 0p], scalar replacement of aggregates 1.0 [0c 0q 0f 0s 4p], constraint elimination 1.0 [0c 0q 0f 0s 0p], global variable optimization 0.9 [0c 0q 0f 0s 0p], shrink wrapping 0.9 [0c 0q 0f 0s 0p], loop bound splitting 0.8 [0c 0q 0f 0s 0p], inductive range check elimination 0.8 [0c 0q 0f 0s 0p], rematerialization 0.8 [104c 0q 0f 0s 2p], call-site splitting 0.8 [0c 0q 0f 0s 0p], load-store vectorization 0.8 [0c 0q 0f 0s 0p], straight-line strength reduction 0.8 [0c 0q 0f 0s 0p], correlated value propagation 0.8 [0c 0q 0f 0s 0p], critical edge splitting 0.7 [0c 0q 0f 0s 0p], deforestation 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

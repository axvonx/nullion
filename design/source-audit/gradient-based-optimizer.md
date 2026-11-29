# Source audit: gradient-based-optimizer (Name a gradient-based optimizer)

Status approved, 58 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Adam and exponential-moving-average family · ~14 in bank · 5 verified missing

Missing: AdamP, Padam, AMSBound, AdaShift, AggMo

- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ github `keras-team/keras keras/src/optimizers`: 38 entries, 14 already in the bank, 24 new. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test
- ~ github `google-deepmind/optax optax/_src`: 30 entries, 1 already in the bank, 29 new (shares almost nothing with the bank: probably not a list of this category). New: alias, alias test, base, base test, combine, combine test, constrain, deprecations, factorized, factorized test

## Newton, Gauss-Newton, conjugate gradient, and Hessian-free · ~6 in bank · 5 verified missing

Missing: Fletcher–Reeves, Polak–Ribière–Polyak, Hestenes–Stiefel, Dogleg method, Truncated Newton

- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new. New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration
- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Plain and momentum SGD · ~5 in bank · 4 verified missing

Missing: SVRG, SAG, SAGA, Heavy ball method

- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ github `keras-team/keras keras/src/optimizers`: 38 entries, 14 already in the bank, 24 new. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test
- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new. New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration

## Constrained, proximal, dual-averaging, and coordinate · ~6 in bank · 4 verified missing

Missing: Projected gradient descent, FISTA, Subgradient method, Regularized dual averaging

- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new; lists 1 of the missing (Subgradient method). New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Learning-rate-free and adaptive step-size · ~3 in bank · 3 verified missing

Missing: DoG, DoWG, Mechanic

- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new. New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration

## Memory-efficient, factored, and sparse-state · ~3 in bank · 3 verified missing

Missing: SM3, CAME, 8-bit Adam

- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ github `keras-team/keras keras/src/optimizers`: 38 entries, 14 already in the bank, 24 new. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Quasi-Newton and Hessian-diagonal · ~5 in bank · 3 verified missing

Missing: DFP, SR1, Broyden's method

- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new; lists 1 of the missing (Broyden's method). New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Matrix-preconditioned and Kronecker-factored · ~5 in bank · 3 verified missing

Missing: EKFAC, Distributed Shampoo, Eva

- ~ github `google-deepmind/optax optax/_src`: 30 entries, 1 already in the bank, 29 new (shares almost nothing with the bank: probably not a list of this category). New: alias, alias test, base, base test, combine, combine test, constrain, deprecations, factorized, factorized test
- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new. New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration

## Sign-based and layer-wise trust-ratio · ~7 in bank · 2 verified missing

Missing: Signum, LARC

- ~ github `google-deepmind/optax optax/_src`: 30 entries, 1 already in the bank, 29 new (shares almost nothing with the bank: probably not a list of this category). New: alias, alias test, base, base test, combine, combine test, constrain, deprecations, factorized, factorized test
- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ wiki `Category:Optimization algorithms and methods`: 393 entries, 7 already in the bank, 386 new. New: Ackley function, Active set method, Activity selection problem, Adaptive coordinate descent, Adaptive simulated annealing, Affine scaling, Algorithm IMED, AlphaEvolve, Alpha–beta pruning, Anderson acceleration

## Adagrad-style per-coordinate accumulators · ~4 in bank · 0 verified missing

- ✓ github `keras-team/keras keras/src/optimizers`: 38 entries, 14 already in the bank, 24 new. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test
- ~ github `google-deepmind/optax optax/_src`: 30 entries, 1 already in the bank, 29 new (shares almost nothing with the bank: probably not a list of this category). New: alias, alias test, base, base test, combine, combine test, constrain, deprecations, factorized, factorized test
- ✓ github `pytorch/pytorch torch/optim`: 25 entries, 15 already in the bank, 10 new. New: REVIEW, init, functional, multi tensor, stateless, utils, functional, lr scheduler, optimizer, swa utils

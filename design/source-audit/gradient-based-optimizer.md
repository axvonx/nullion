# Source audit: gradient-based-optimizer (Name a gradient-based optimizer)

Status approved, 57 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## preconditioned matrix or curvature methods · ~7 in bank · 7 verified missing

Missing: SM3, Distributed Shampoo, Kron, Eva, GGT, M-FAC, Full-matrix AdaGrad

- ✓ github `google-deepmind/optax optax/contrib`: 29 entries, 4 already in the bank, 25 new, 14% of it already in the tiers. New: init, acprop, ademamix, adopt, cocob, common test, complex valued, complex valued test, dadapt adamw, dog
- ✓ github `keras-team/keras keras/src/optimizers`: 37 entries, 14 already in the bank, 23 new, 38% of it already in the tiers. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test

## SGD family · ~7 in bank · 4 verified missing

Missing: YellowFin, Quasi-hyperbolic momentum, SVRG, SAGA

- ✓ wiki `Category:Gradient_methods`: 19 entries, 4 already in the bank, 15 new, 21% of it already in the tiers. New: Barzilai–Borwein method, Biconjugate gradient method, Biconjugate gradient stabilized method, Conjugate gradient method, Conjugate gradient squared method, Contour currents, Derivation of the conjugate gradient method, Frank–Wolfe algorithm, Gradient method, Landweber iteration
- ✓ github `pytorch/pytorch torch/optim`: 24 entries, 15 already in the bank, 9 new, 62% of it already in the tiers. New: REVIEW, init, functional, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ github `keras-team/keras keras/src/optimizers`: 37 entries, 14 already in the bank, 23 new, 38% of it already in the tiers. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test

## adaptive per-coordinate · ~20 in bank · 3 verified missing

Missing: Padam, AdaMod, AdaShift

- ✓ github `pytorch/pytorch torch/optim`: 24 entries, 15 already in the bank, 9 new, 62% of it already in the tiers. New: REVIEW, init, functional, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ github `keras-team/keras keras/src/optimizers`: 37 entries, 14 already in the bank, 23 new, 38% of it already in the tiers. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test
- ~ github `google-deepmind/optax optax/_src`: 30 entries, 1 already in the bank, 29 new, 3% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: alias, alias test, base, base test, combine, combine test, constrain, deprecations, factorized, factorized test

## sign and update-direction methods · ~3 in bank · 3 verified missing

Missing: Signum, iRprop+, iRprop-

- ✓ github `pytorch/pytorch torch/optim`: 24 entries, 15 already in the bank, 9 new, 62% of it already in the tiers. New: REVIEW, init, functional, stateless, utils, functional, lr scheduler, optimizer, swa utils
- ✓ github `keras-team/keras keras/src/optimizers`: 37 entries, 14 already in the bank, 23 new, 38% of it already in the tiers. New: init, adadelta test, adafactor test, adagrad test, adam test, adamax test, adamw test, base optimizer, ftrl test, lamb test

## layer-wise adaptive · ~3 in bank · 2 verified missing

Missing: LARC, NVLAMB

- ✓ github `NVIDIA/apex apex/optimizers`: 7 entries, 5 already in the bank, 2 new, 71% of it already in the tiers. New: init, mixed precision lamb
- ~ github `google-deepmind/optax optax/_src`: 30 entries, 1 already in the bank, 29 new, 3% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: alias, alias test, base, base test, combine, combine test, constrain, deprecations, factorized, factorized test

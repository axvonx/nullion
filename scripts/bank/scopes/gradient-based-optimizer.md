# Scope: Name a gradient-based optimizer
id: gradient-based-optimizer · by: claude (draft: the owner may veto any line)

A named algorithm that updates model parameters using gradients of a loss, whether first-order (using only gradients) or preconditioned (rescaling the gradient with a matrix or diagonal estimate). Counts whether it comes from a paper or a library implementation, and covers both the original method and its named variants. Excludes gradient-free search, learning-rate schedules, losses, and the API symbols that expose optimizers in frameworks.

## Sub-kinds
- SGD family: SGD, heavy-ball momentum (Polyak), Nesterov accelerated gradient, and named variants such as SGD with weight decay.
- adaptive per-coordinate: Adagrad, RMSprop, Adadelta, Adam, AdamW, Adamax, Nadam, AMSGrad, Adafactor.
- sign and update-direction methods: signSGD, Rprop, Lion.
- layer-wise adaptive: LARS, LAMB, NovoGrad.
- preconditioned matrix or curvature methods: Shampoo, SOAP, K-FAC, natural gradient (Amari), Muon, Sophia, AdaHessian.

## Main sources
- google-deepmind/optax/optax/contrib: contrib optimizers such as Sophia and Shampoo (25 names new to the bank)
- keras-team/keras/keras/src/optimizers: Keras SGD implementation (23 names new to the bank)
- Gradient methods: gradient-method articles (15 names new to the bank)
- pytorch/pytorch/torch/optim: SGD, ASGD and NAdam implementations (9 names new to the bank)

## In
- Named first-order and preconditioned optimizers from papers or library implementations, current or historical.
- Named variants and extensions of a base method when the variant has its own name (AdamW, NovoGrad, AMSGrad).
- Method names as people say them, without the framework prefix (Adam, not torch.optim.Adam).

## Out
- Gradient-free optimizers: Nelder–Mead, CMA-ES, evolution strategies, simulated annealing, particle swarm.
- Newton and quasi-Newton methods such as L-BFGS, Newton–CG, and trust-region Newton.
- Learning-rate schedules and warmup (cosine decay, one-cycle, linear warmup), gradient clipping, and loss functions.
- Framework API symbols and config names (torch.optim.Adam, optax.adamw, betas, eps, lr).
- Training loops and tools that run or tune optimizers (Optuna, Hyperopt).

## Examples
- off-by-one: SGD, Adam, RMSprop, Adagrad
- npe: AdamW, Adafactor, LARS, Rprop
- leak: LAMB, Adadelta, signSGD, NovoGrad
- race: Shampoo, K-FAC, SOAP, Muon
- heisenbug: Sophia, AdaHessian, natural gradient

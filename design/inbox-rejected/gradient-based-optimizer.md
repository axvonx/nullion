# Rejected from the gradient-based-optimizer Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- AdagradMomentum (suggested: heisenbug) — Not a known optimizer name; likely TF internal symbol or fragment.
- AdamParameters (suggested: heisenbug) — TPU embedding parameter class, not an optimizer algorithm name.

## 2026-12-07

- AdagradParameters (suggested: heisenbug) — TPU embedding parameter class, an API symbol, not an optimizer name.
- CrossShardOptimizer (suggested: race) — TPU wrapper that aggregates gradients across shards, not an optimizer algorithm.
- LossScaleOptimizer (suggested: race) — Wrapper for mixed-precision loss scaling, not a gradient optimizer algorithm.
- MethodNameUpdater (suggested: heisenbug) — SavedModel utility class, unrelated to optimizers.
- OptimizationOptions (suggested: heisenbug) — tf.data options class, not an optimizer.
- SyncReplicasOptimizer (suggested: heisenbug) — Distributed training wrapper for synchronous replicas, not an algorithm itself.
- optax.SnapshotState (suggested: heisenbug) — State class API symbol, not an optimizer.

## 2026-12-07

- SdcaOptimizer (suggested: race) — SDCA is dual coordinate ascent, not a gradient-based parameter optimizer; also an API symbol.
- Method of moving asymptotes (suggested: heisenbug) — MMA is a convex-approximation structural optimization method, not a gradient-update optimizer by scope.

## 2026-12-18

- Dark (suggested: heisenbug) — Likely the docs theme toggle (Light/Dark), not an optimizer
- Polyak step size | optax.scale_by_polyak (suggested: race) — Step-size rule, akin to learning-rate schedules, which are out of scope

## 2026-12-22

- Chambolle–Pock algorithm (suggested: heisenbug) — Chambolle–Pock is a primal-dual convex solver, not a parameter-gradient optimizer.
- SDCA (suggested: race) — Dual coordinate ascent, not a gradient-based parameter update.
- Affine scaling (suggested: heisenbug) — Interior-point style linear programming method, not a gradient optimizer.
- Berndt–Hall–Hall–Hausman (BHHH) | Berndt–Hall–Hall–Hausman (suggested: race) — Quasi-Newton-like Gauss-Newton method; quasi-Newton is out of scope.
- BFGS and L-BFGS | Broyden–Fletcher–Goldfarb–Shanno and L-BFGS (suggested: leak) — Quasi-Newton methods are explicitly out of scope.
- Davidon–Fletcher–Powell (DFP) | Davidon–Fletcher–Powell (suggested: race) — Quasi-Newton method, explicitly out of scope.
- Mirror (suggested: race) — Fragment of 'Mirror descent'.
- Powell's dog leg method (suggested: leak) — Trust-region method, out of scope.
- Quasi-Newton (suggested: npe) — Quasi-Newton category, explicitly out of scope.
- Sequential quadratic programming (suggested: leak) — SQP is a constrained optimization method, not a gradient optimizer here.
- Successive linear programming (suggested: race) — Linear programming based method, not a gradient optimizer.
- Symmetric rank-one (suggested: race) — Quasi-Newton Hessian update formula, out of scope (quasi-Newton excluded).
- Truncated Newton (suggested: leak) — Truncated Newton is a Newton method, excluded.
- AGC (suggested: leak) — Adaptive gradient clipping is clipping, excluded.
- flash_adamw (suggested: race) — Flash AdamW is an implementation of AdamW, not a separate method.
- Gossip SGD | gossip (suggested: leak) — Gossip SGD is a distributed training scheme, not clearly an optimizer.
- gradient_centralization (suggested: race) — Gradient centralization is a technique, not an optimizer.
- PCGrad (suggested: race) — PCGrad is multi-task gradient surgery, not an optimizer.
- RotoGrad (suggested: race) — RotoGrad is a multi-task gradient balancing method, not an optimizer.

## 2026-12-25

- Noisy SGD | optax.noisy_sgd (suggested: heisenbug) — the precision check: No source line; optax.noisy_sgd is a gradient-transformation API symbol (noise-adding wrapper), not a named optimizer from a paper. Likely alias/API symbol.
- Random coordinate descent (suggested: race) — the precision check: Wikipedia article exists under Gradient methods, but it is a coordinate descent method that does not use gradient-based parameter updates as a named ML optimizer; it is a general optimization algorithm rather than a named gradient optimizer. Out of scope.
- ASAM (suggested: heisenbug) — the precision check: Adaptive Sharpness-Aware Minimization is a SAM variant, a minimization procedure wrapping a base optimizer; source line is empty ('None') and the Wikipedia hit is only a disambiguation page, so not a clear gradient-based optimizer entry.
- DP-FTRL (suggested: heisenbug) — the precision check: Differentially private follow-the-regularized-leader is a private training algorithm built on FTRL, not clearly a gradient-based parameter-update optimizer in the library/paper sense; no source line found and unsure it counts here.
- Dai–Yuan conjugate gradient | Dai–Yuan (suggested: heisenbug) — the precision check: Nonlinear conjugate gradient is a gradient-based method, but Dai–Yuan is a beta-formula variant of CG, not a named optimizer in the ML sense; it sits close to the excluded Newton/quasi-Newton family and is not what players mean by optimizer. Wikipedia list entry shows it exists as a CG update formula, not a distinct optimizer.
- DiLoCo (suggested: heisenbug) — the precision check: Distributed Low-Communication training is a distributed training scheme (it uses inner AdamW and outer Nesterov momentum), not an optimizer in its own right.
- FedAvg (suggested: leak) — the precision check: Federated averaging is an aggregation/training scheme, not a gradient-based optimizer in the scope's sense (it averages client model weights after local SGD). Not in the listed sub-kinds.
- FedProx (suggested: race) — the precision check: A federated learning framework that adds a proximal term to the local objective; it is a training method/objective modification, not a named optimizer.
- Hogwild! (suggested: race) — the precision check: Hogwild! is a lock-free parallel SGD scheme, a parallelization strategy rather than a distinct optimizer; it runs SGD asynchronously.
- MISO (suggested: heisenbug) — the precision check: MISO (incremental majorization-minimization, Mairal) is a real method, but it is not a gradient-based optimizer in the usual sense, and no source names it. Unsure it fits, so reject.
- Noisy K-FAC (suggested: heisenbug) — the precision check: Noisy K-FAC is from the 'Noisy Natural Gradient as Variational Inference' paper, but it is a variational-inference application of K-FAC rather than a standalone optimizer name, and it is near-duplicate of K-FAC. Not confident it counts as its own entry.
- Polak–Ribière (suggested: heisenbug) — the precision check: Polak–Ribière is a conjugate-gradient beta formula, not a gradient-based parameter optimizer named in the scope; the Wikipedia article is about nonlinear conjugate gradient, a variant formula rather than an optimizer in the sub-kinds.
- SCAFFOLD (suggested: race) — the precision check: SCAFFOLD is a federated learning algorithm using control variates for client drift, not a general gradient optimizer in the bank's sense; it is a distributed training method.
- Scaled conjugate gradient (suggested: heisenbug) — the precision check: Møller's SCG is a conjugate-gradient method with a second-order scaling step, but conjugate gradient is not a first-order or preconditioned update in the scope spec, and it's closer to the excluded Newton/quasi-Newton family. No source line names it.
- TernGrad (suggested: heisenbug) — the precision check: TernGrad is a gradient ternarization/communication-compression scheme for distributed SGD, not an optimizer itself.
- Reduced gradient (suggested: race) — the precision check: The reduced gradient method is a constrained nonlinear programming technique (Wolfe), not a gradient-based ML parameter optimizer in this scope. It is listed on the nonlinear conjugate gradient page but is a different kind of method.
- SSO (suggested: heisenbug) — the precision check: SSO in pytorch_optimizer refers to Spectral Sphere Optimizer, but 'SSO' is a short abbreviation of a longer name and is ambiguous with the disambiguation page (single sign-on, etc.). Too generic as an answer.

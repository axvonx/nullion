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

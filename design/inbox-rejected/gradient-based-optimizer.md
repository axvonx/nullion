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

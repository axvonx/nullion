# Name a gradient-based optimizer
id: gradient-based-optimizer · domain: data-graphics-algorithms · status: approved
> Any named first-order or preconditioned optimizer that updates parameters from gradients, from papers or library implementations.

## Off-by-one
- SGD | Stochastic Gradient Descent | gradient descent | Polyak SGD | GradientDescentOptimizer | MomentumOptimizer (auto)
- Adam | Adaptive Moment Estimation (auto)

## Null pointer exception
- AdamW | Adam with decoupled weight decay (auto)
- Adagrad | Adaptive Gradient (auto)
- L-BFGS | Limited-memory BFGS (auto)
- Newton's method | Newton-Raphson (auto)
- RMSProp | Root Mean Square Propagation | Centered RMSProp | ApplyCenteredRMSProp (auto)
- momentum | SGD with momentum | heavy ball | momentum SGD (auto)
- Nesterov accelerated gradient | NAG | Nesterov momentum (auto)

## Memory leak
- Levenberg-Marquardt | LM | damped least-squares (auto)
- DP-SGD | optax.contrib.dpsgd (auto)

## Race condition
- BFGS | Broyden-Fletcher-Goldfarb-Shanno (auto)
- Gauss-Newton | Gauss-Newton algorithm (auto)
- Ranger (auto)
- conjugate gradient | CG (auto)
- Proximal Adagrad | ProximalAdagradOptimizer (auto)
- Optimistic Gradient Descent | Optimistic Gradient Descent in a Bilinear Min-Max Problem (auto)

## Heisenbug
- Schedule-Free AdamW | Schedule-Free (auto)
- AdaHessian (auto)
- Adan (auto)
- Prodigy (auto)
- D-Adaptation | D-Adaptation AdamW | DAdaptAdamW (auto)
- QHAdam (auto)
- MADGRAD (auto)
- NovoGrad (auto)
- Adam-mini (auto)
- Fromage (auto)
- AdaGrad-Norm (auto)
- diffGrad (auto)
- nonlinear conjugate gradient | Nonlinear conjugate gradient method (auto)
- proximal gradient descent | proximal gradient | ISTA | Proximal gradient method | ProximalGradientDescentOptimizer (auto)
- coordinate descent | stochastic coordinate descent (auto)
- mirror descent (auto)
- Frank-Wolfe | conditional gradient | Frank–Wolfe algorithm (auto)
- Adadelta (auto)
- LAMB | Layer-wise Adaptive Moments | Layer-wise Adaptive Moments optimizer for Batch training (auto)
- FTRL | Follow-The-Regularized-Leader | FTRL-Proximal | FtrlOptimizer (auto)
- ASGD | Averaged SGD | Averaged Stochastic Gradient Descent (auto)
- AMSGrad (auto)
- AdaBelief (auto)
- Sophia | Second-order Clipped Stochastic Optimization (auto)
- K-FAC (auto)
- Hessian-free optimization (auto)
- signSGD (auto)
- NAdam | Nesterov-accelerated Adam | NAdamW | optax.nadamw (auto)
- Adamax | AdamaxW | optax.adamaxw (auto)
- RAdam | Rectified Adam (auto)
- Adafactor (auto)
- Rprop | Resilient Backpropagation (auto)
- Muon (auto)
- SparseAdam (auto)
- AdaBound (auto)
- Yogi (auto)
- natural gradient | Natural gradient descent | NGD (auto)
- SOAP (auto)
- AdEMAMix | Simplified AdEMAMix | optax.contrib.ScaleBySimplifiedAdEMAMixState (auto)
- ADOPT (auto)
- Barzilai–Borwein method | Barzilai-Borwein (auto)
- COCOB (auto)
- DoG | Distance over Gradients (auto)
- GaLore (auto)
- MoMo (auto)
- ACProp (auto)
- Landweber iteration (auto)
- Sharpness-Aware Minimization | SAM (auto)
- SM3 | optax.sm3 (auto)
- Lion | Evolved Sign Momentum (auto)
  note: Google's EvoLved Sign Momentum optimizer — everyone's favorite recent drop-in after AdamW.
- Signum | optax.signum (auto)
- Lookahead (auto)
- Apollo (auto)
- LARS | Layer-wise Adaptive Rate Scaling (auto)
- AdagradDA | ApplyAdagradDA (auto)
- AddSign | ApplyAddSign (auto)
- PowerSign | ApplyPowerSign (auto)
- DoWG | optax.contrib.DoWGState (auto)
- Mechanic | optax.contrib.MechanicState (auto)
- MoMo-Adam | optax.contrib.MomoAdamState (auto)
- Schedule-Free SGD | optax.contrib.schedule_free_sgd (auto)

## Bit Flip
- Shampoo
  note: Second-order preconditioned optimizer using Kronecker-factored matrix roots of gradient statistics.

## Inbox
- Noisy SGD | optax.noisy_sgd (suggested: heisenbug)
- Dark (suggested: heisenbug)
- Kron (suggested: heisenbug)
- Optimistic Adam v2 | optax.optimistic_adam_v2 (suggested: race)
- Polyak step size | optax.scale_by_polyak (suggested: race)
- SdcaOptimizer (suggested: race)

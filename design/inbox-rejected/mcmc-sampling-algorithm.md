# Rejected from the mcmc-sampling-algorithm Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- GradientBasedTrajectoryLengthAdaptation (suggested: heisenbug) — Step-size/trajectory-length adaptation wrapper, not a sampler itself.
- Sequential Monte Carlo (suggested: leak) — Sequential Monte Carlo is not MCMC; scope excludes SMC without MCMC move.
- TransformedTransitionKernel (suggested: race) — Kernel wrapper applying bijectors, not a sampling algorithm.
- UncalibratedHamiltonianMonteCarlo (suggested: race) — Uncalibrated HMC is an API building block without the MH correction, a software class.
- UncalibratedRandomWalk (suggested: race) — TFP class for an uncalibrated random walk proposal, a generic proposal.
- blackjax.eca (suggested: heisenbug) — A software module name for ensemble chain adaptation, not a sampler name.

## 2026-12-07

- Tempered SMC (suggested: race) — Tempered SMC is sequential Monte Carlo without an MCMC move; out of scope.
- MultivariateNormalProposal (suggested: race) — A proposal distribution, not a sampling algorithm.
- Sequential Monte Carlo (suggested: npe) — SMC without an MCMC move is out of scope.
- Laplace Marginal | blackjax.mcmc.laplace_marginal (suggested: heisenbug) — Laplace marginal is a deterministic approximation, not a sampler.
- Adaptive Tempered SMC | blackjax.smc.adaptive_tempered (suggested: race) — Adaptive tempered SMC is SMC, out of scope.
- ChEES | chees_criterion (suggested: race) — ChEES is a trajectory-length criterion, not a sampler.
- chees_rate_criterion (suggested: heisenbug) — A criterion function, not a sampler.
- ThinningKernel | class ThinningKernel (suggested: heisenbug) — A thinning wrapper kernel, not a sampling algorithm.
- Transformed Transition Kernel | class TransformedTransitionKernel (suggested: heisenbug) — A bijector wrapper kernel, not a sampling algorithm.
- WithReductions | class WithReductions (suggested: heisenbug) — A reductions wrapper kernel, not a sampler.
- gen_make_transform_hmc_kernel_fn (suggested: heisenbug) — A helper function, not a sampling algorithm.
- Sequential Monte Carlo (SMC) | pymc.smc.sample_smc (suggested: race) — SMC without MCMC move is out of scope; general method, not MCMC
- Cauchy Proposal | pymc.step_methods.CauchyProposal (suggested: heisenbug) — Proposal distribution, not a sampling algorithm
- Laplace Proposal | pymc.step_methods.LaplaceProposal (suggested: heisenbug) — Proposal distribution, not a sampling algorithm
- Normal Proposal | pymc.step_methods.NormalProposal (suggested: heisenbug) — Generic proposal distribution, not a method
- Poisson Proposal | pymc.step_methods.PoissonProposal (suggested: heisenbug) — Proposal distribution, not a sampling algorithm
- Uniform Proposal | pymc.step_methods.UniformProposal (suggested: heisenbug) — Generic proposal distribution, not a method
- random_walk_normal_fn (suggested: heisenbug) — TFP proposal function, not an algorithm
- random_walk_uniform_fn (suggested: heisenbug) — TFP proposal function, not an algorithm
- snaper_criterion (suggested: heisenbug) — Adaptation criterion, not a sampler
- window_adaptation_low_rank (suggested: heisenbug) — Adaptation routine in a library, not a named algorithm

## 2026-12-07

- Adaptive persistent sampling SMC (suggested: race) — SMC method, no MCMC move named; out of scope
- Adaptive Persistent Sampling | blackjax.smc blackjax.smc.adaptive_persistent_sampling (suggested: heisenbug) — SMC method, not MCMC
- Persistent Sampling | blackjax.smc.persistent_sampling (suggested: heisenbug) — SMC method, not MCMC
- Uncalibrated Random Walk | class UncalibratedRandomWalk (suggested: race) — Generic random walk proposal kernel class; excluded
- msis (suggested: heisenbug) — msis is a multiple-try/importance function, not an MCMC sampler; unclear library function
- annealed importance sampling | sample_annealed_importance_chain (suggested: race) — Annealed importance sampling is importance sampling, not MCMC proper
- Dynamic Monte Carlo method (suggested: race) — Kinetic Monte Carlo for chemical dynamics; not a target-distribution sampler

## 2026-12-18

- UncalibratedLangevin (suggested: race) — TFP API class name; scope excludes API calls, like EnsembleSampler
- adjusted_mclmc_dynamic (suggested: heisenbug) — Blackjax file name, not a name a player would type

## 2026-12-22

- Forward filtering backward sampling (suggested: leak) — Exact block sampler, not itself a Markov chain; only a Gibbs step

## 2026-12-25

- Generalized Gibbs sampler (suggested: race) — the precision check: A generic descriptive name rather than a standard named method; unsure it is a distinct kind, and the closer fit is Gibbs variants like the generalized Gibbs of Liu & Sabatti, which is obscure.

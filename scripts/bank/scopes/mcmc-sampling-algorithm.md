# Scope: Name an MCMC sampling algorithm
id: mcmc-sampling-algorithm · by: claude (draft: the owner may veto any line)

A Markov chain Monte Carlo method that draws samples from a target distribution, usually a posterior or an unnormalised density, by simulating a Markov chain whose stationary distribution is that target. Any named algorithm, family, or variant that statisticians, machine-learning researchers, physicists, or software docs call an MCMC sampler counts, whatever the field.

## Sub-kinds
- Metropolis family: Metropolis, Metropolis-Hastings, random-walk Metropolis, independence sampler, delayed-rejection MH
- Gibbs family: Gibbs sampling, random-scan Gibbs, collapsed Gibbs, Metropolis-within-Gibbs, particle Gibbs
- Gradient-based: Hamiltonian Monte Carlo (HMC), NUTS, MALA, Riemannian HMC, unadjusted Langevin algorithm (ULA), SGLD
- Slice and auxiliary-variable: slice sampling, elliptical slice sampling, Swendsen-Wang, Wolff cluster algorithm
- Population and tempering: parallel tempering, replica exchange, emcee's stretch move, differential evolution MCMC, tempered transitions
- Adaptive: adaptive Metropolis (Haario et al.), DRAM, adaptive HMC schemes
- Physics and lattice: heat-bath, worm algorithm, multicanonical sampling, Wang-Landau
- Trans-dimensional: reversible-jump MCMC (RJMCMC), birth-death MCMC

## In
- Named algorithms, methods, and designs, including ones named after their authors.
- Named families and variants of a known MCMC method (e.g. NUTS as a variant of HMC).
- Named MCMC kernels or moves (e.g. the stretch move).
- Names used in statistics, ML, physics, or software documentation, as long as the name is a sampling method.

## Out
- Generic Monte Carlo methods that are not Markov chains: importance sampling, rejection sampling, inverse-CDF or Box-Muller sampling, plain Monte Carlo integration.
- Sequential Monte Carlo without an MCMC move (sequential importance resampling).
- Variational inference, Laplace approximation, and other deterministic approximations.
- Diagnostics and terms: R-hat, effective sample size, Geweke test, burn-in, thinning, "Monte Carlo", "Markov chain", "proposal distribution".
- Generic proposals such as a Gaussian random walk, unless the spec names it as a method.
- Software tools, libraries, and API calls: Stan, PyMC, emcee, and calls such as `sample()` or `EnsembleSampler`.
- Physics concepts that are not sampling methods: the Ising model, Gibbs free energy, the Hamiltonian as an operator.

## Examples
- off-by-one: Metropolis, Gibbs sampling, Metropolis-Hastings, Swendsen-Wang, Hamiltonian Monte Carlo
- npe: NUTS, slice sampling, parallel tempering, emcee's stretch move, elliptical slice sampling
- leak: random-walk Metropolis, MALA, DRAM, adaptive Metropolis, differential evolution MCMC
- race: replica exchange, particle Gibbs, PMMH, SGLD, Wolff cluster algorithm
- heisenbug: Wang-Landau, worm algorithm, multicanonical sampling, tempered transitions, reversible-jump MCMC

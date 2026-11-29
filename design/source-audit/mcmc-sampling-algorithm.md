# Source audit: mcmc-sampling-algorithm (Name an MCMC sampling algorithm)

Status draft, 66 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Metropolis family · ~9 in bank · 4 verified missing

Missing: Hit-and-run sampler, Generalized Metropolis-Hastings, Hastings-Metropolis, Self-adjusted mixture sampling

- ~ github `pymc-devs/pymc pymc/step_methods`: 8 entries, 2 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: init, arraystep, compound, slicer, state, step sizes
- ✓ github `tensorflow/probability tensorflow_probability/python/mcmc`: 35 entries, 6 already in the bank, 29 new. New: BUILD, init, diagnostic, diagnostic test, dual averaging step size adaptation, dual averaging step size adaptation test, eight schools hmc, eight schools hmc eager test, eight schools hmc graph test, hmc test
- ✓ wiki `Category:Markov chain Monte Carlo`: 14 entries, 11 already in the bank, 3 new. New: Construction of an irreducible Markov chain in the Ising model, Markov Chains and Mixing Times, Markov chain Monte Carlo

## Gibbs family · ~9 in bank · 4 verified missing

Missing: Griddy Gibbs sampler, Parameter-expanded data augmentation, Ancillary-sufficiency interweaving strategy, Adaptive rejection Metropolis sampling

- ~ wiki `Category:Gibbs family`: 21 entries, 0 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: Alban Gibbs, 2nd Baron Aldenham, Antony Gibbs & Sons, Antony Gibbs, 5th Baron Aldenham, Baron Aldenham, Baron Wraxall, Christopher Gibbs, Eustace Gibbs, 3rd Baron Wraxall, George Gibbs, 1st Baron Wraxall, Herbert Gibbs, 1st Baron Hunsdon of Hunsdon, Hucks Gibbs, 1st Baron Aldenham
- ~ github `pymc-devs/pymc pymc/step_methods`: 8 entries, 2 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: init, arraystep, compound, slicer, state, step sizes
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Gradient-based · ~15 in bank · 4 verified missing

Missing: Manifold Metropolis-adjusted Langevin algorithm, Stochastic gradient Riemannian Langevin dynamics, Kinetic Langevin Monte Carlo, Underdamped Langevin dynamics

- ✓ github `blackjax-devs/blackjax blackjax/mcmc`: 30 entries, 13 already in the bank, 17 new. New: init, adjusted mclmc dynamic, composed, diffusions, gist step size, gist trajectory length, integrators, laplace dynamic hmc, laplace hmc, laplace marginal
- ~ github `stan-dev/stan src/stan/mcmc`: 15 entries, 1 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: base adaptation, base adapter, base mcmc, chains, chainset, covar adaptation, fixed param sampler, sample, stepsize adaptation, stepsize adapter
- ✓ github `tensorflow/probability tensorflow_probability/python/mcmc`: 35 entries, 6 already in the bank, 29 new. New: BUILD, init, diagnostic, diagnostic test, dual averaging step size adaptation, dual averaging step size adaptation test, eight schools hmc, eight schools hmc eager test, eight schools hmc graph test, hmc test

## Slice and auxiliary-variable · ~6 in bank · 4 verified missing

Missing: Shrinkage slice sampling, Multivariate slice sampling, Polya-Gamma data augmentation, Latent slice sampling

- ~ github `pymc-devs/pymc pymc/step_methods`: 8 entries, 2 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: init, arraystep, compound, slicer, state, step sizes
- ✓ wiki `Category:Sampling (statistics)`: 105 entries, 3 already in the bank, 102 new. New: Acceptable quality limit, Acceptance sampling, Acquiescence bias, Area sampling frame, Balanced repeated replication, Belt transect, Bernoulli sampling, Census, Civic lottery, Cluster sampling
- ✓ wiki `Category:Monte Carlo methods`: 152 entries, 13 already in the bank, 139 new. New: Abalone, Agent based computational economics, Antithetic variates, Arianna W. Rosenbluth, ArviZ, Asghar Qadir, Athanasios Papoulis, Augusta H. Teller, Auxiliary particle filter, Auxiliary field Monte Carlo

## Population and tempering · ~8 in bank · 4 verified missing

Missing: Population Monte Carlo, Evolutionary Monte Carlo, Population annealing, Replica exchange Monte Carlo

- ✓ github `tensorflow/probability tensorflow_probability/python/mcmc`: 35 entries, 6 already in the bank, 29 new. New: BUILD, init, diagnostic, diagnostic test, dual averaging step size adaptation, dual averaging step size adaptation test, eight schools hmc, eight schools hmc eager test, eight schools hmc graph test, hmc test
- ✓ wiki `Category:Monte Carlo methods`: 152 entries, 13 already in the bank, 139 new. New: Abalone, Agent based computational economics, Antithetic variates, Arianna W. Rosenbluth, ArviZ, Asghar Qadir, Athanasios Papoulis, Augusta H. Teller, Auxiliary particle filter, Auxiliary field Monte Carlo
- ✓ wiki `Category:Markov chain Monte Carlo`: 14 entries, 11 already in the bank, 3 new. New: Construction of an irreducible Markov chain in the Ising model, Markov Chains and Mixing Times, Markov chain Monte Carlo

## Adaptive · ~9 in bank · 3 verified missing

Missing: Adaptive scaling Metropolis, Adaptive independent Metropolis, Self-adjusted mixture sampling

- ~ github `blackjax-devs/blackjax blackjax/adaptation`: 20 entries, 0 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: init, adjusted mclmc adaptation, base, chees adaptation, laps, laps burn in, low rank adaptation, mass matrix, mclmc adaptation, mclmc lrd adaptation
- ✓ github `blackjax-devs/blackjax blackjax/mcmc`: 30 entries, 13 already in the bank, 17 new. New: init, adjusted mclmc dynamic, composed, diffusions, gist step size, gist trajectory length, integrators, laplace dynamic hmc, laplace hmc, laplace marginal
- ✓ wiki `Category:Markov chain Monte Carlo`: 14 entries, 11 already in the bank, 3 new. New: Construction of an irreducible Markov chain in the Ising model, Markov Chains and Mixing Times, Markov chain Monte Carlo

## Physics and lattice · ~11 in bank · 3 verified missing

Missing: Glauber dynamics, Kawasaki dynamics, Loop algorithm

- ✓ wiki `Category:Monte Carlo methods`: 152 entries, 13 already in the bank, 139 new; lists 1 of the missing (Glauber dynamics). New: Abalone, Agent based computational economics, Antithetic variates, Arianna W. Rosenbluth, ArviZ, Asghar Qadir, Athanasios Papoulis, Augusta H. Teller, Auxiliary particle filter, Auxiliary field Monte Carlo
- ✓ wiki `Category:Computational physics`: 574 entries, 10 already in the bank, 564 new; lists 1 of the missing (Glauber dynamics). New: ADCIRC, ADINA, AIDA, AKLT model, ANNNI model, APFEL, ASTOS, Accessible surface area, Advanced Simulation Library, Advection upstream splitting method

## Trans-dimensional · ~3 in bank · 1 verified missing

Missing: Carlin-Chib method

- ✓ wiki `Category:Markov chain Monte Carlo`: 14 entries, 11 already in the bank, 3 new. New: Construction of an irreducible Markov chain in the Ising model, Markov Chains and Mixing Times, Markov chain Monte Carlo
- ✓ wiki `Category:Monte Carlo methods`: 152 entries, 13 already in the bank, 139 new. New: Abalone, Agent based computational economics, Antithetic variates, Arianna W. Rosenbluth, ArviZ, Asghar Qadir, Athanasios Papoulis, Augusta H. Teller, Auxiliary particle filter, Auxiliary field Monte Carlo

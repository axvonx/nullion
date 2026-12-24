# Scoring: mcmc-sampling-algorithm (Name an MCMC sampling algorithm)

179 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 3 | 0 |
| npe | 4 (2%) | 5 | 0 |
| leak | 0 (0%) | 12 | 0 |
| race | 0 (0%) | 49 | 0 |
| heisenbug | 173 (97%) | 110 | 0 |

Same tier as today: 116/179 (65%).

## Off-by-one (2)

Metropolis 3.1 [0c 0q 1f 0s 0p], Metropolis-Hastings 2.8 [0c 0q 0f 0s 0p]

## Null pointer exception (4)

Gibbs sampling 2.7 [2528c 0q 0f 0s 9p], Hamiltonian Monte Carlo 2.5 [2039c 0q 0f 0s 3p], No-U-Turn Sampler 2.1 [0c 0q 0f 0s 0p], random-walk Metropolis 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (173)

slice sampling 1.7 [256c 0q 0f 0s 0p], parallel tempering 1.6 [542c 0q 3f 0s 1p], Hybrid R algorithm 1.5 [0c 0q 0f 0s 0p], Coordinate sampler 1.4 [0c 0q 0f 0s 0p], DRAM 1.4 [0c 0q 0f 0s 0p], adaptive Metropolis 1.2 [0c 0q 0f 0s 0p], heat-bath 1.2 [0c 0q 0f 0s 0p], Metropolis-adjusted Langevin algorithm 1.2 [632c 0q 0f 0s 0p], Metropolis-coupled MCMC 1.1 [0c 0q 0f 0s 0p], Stochastic Gradient MCMC 1.1 [0c 0q 0f 0s 0p], Metropolis-within-Gibbs 1.1 [0c 0q 0f 0s 0p], blocked Gibbs sampler 1.1 [0c 0q 0f 0s 0p], stochastic gradient Langevin dynamics 1.1 [359c 0q 0f 0s 0p], blocked Gibbs sampling 1.1 [0c 0q 0f 0s 1p], t-walk 1.0 [0c 0q 0f 0s 0p], Reflective slice sampling 1.0 [0c 0q 0f 0s 0p], data augmentation 1.0 [512c 0q 0f 0s 0p], Metropolis-Hastings-Green 1.0 [0c 0q 0f 0s 0p], demon algorithm 0.9 [127c 0q 0f 0s 0p], Glauber dynamics 0.9 [0c 0q 0f 0s 0p], simulated tempering 0.9 [0c 0q 0f 0s 0p], Walk move 0.9 [0c 0q 0f 0s 0p], adaptive Hamiltonian Monte Carlo 0.9 [0c 0q 0f 0s 0p], reversible-jump MCMC 0.9 [216c 0q 0f 0s 0p], random-scan Gibbs 0.9 [0c 0q 0f 0s 0p], IRMH 0.9 [0c 0q 0f 0s 0p], independence sampler 0.9 [0c 0q 0f 0s 0p], hit-and-run sampler 0.8 [0c 0q 0f 0s 0p], unadjusted Langevin algorithm 0.8 [0c 0q 0f 0s 0p], collapsed Gibbs 0.8 [0c 0q 0f 0s 1p], Riemannian HMC 0.8 [0c 0q 0f 0s 0p], Wang-Landau algorithm 0.8 [220c 0q 0f 0s 0p], Swendsen–Wang algorithm 0.8 [0c 0q 0f 0s 0p], Population MCMC 0.8 [0c 0q 0f 0s 0p], Preconditioned No-U-Turn Sampler 0.8 [0c 0q 0f 0s 0p], Randomized HMC 0.8 [0c 0q 0f 0s 0p], Evolutionary Monte Carlo 0.8 [0c 0q 0f 0s 0p], tempered transitions 0.8 [0c 0q 0f 0s 0p], GHMC 0.8 [0c 0q 0f 0s 1p], birth-death MCMC 0.7 [0c 0q 0f 0s 0p], Swendsen-Wang 0.7 [0c 0q 0f 0s 0p], differential evolution MCMC 0.7 [0c 0q 0f 0s 0p], SNAPER Hamiltonian Monte Carlo 0.7 [0c 0q 0f 0s 0p], Boomerang sampler 0.7 [0c 0q 0f 0s 0p], stochastic gradient Hamiltonian Monte Carlo 0.7 [0c 0q 0f 0s 0p], ChEES-HMC 0.7 [0c 0q 0f 0s 0p], stochastic approximation Monte Carlo 0.7 [0c 0q 0f 0s 0p], exchange algorithm 0.7 [0c 0q 0f 0s 0p], Particle Markov chain Monte Carlo 0.7 [0c 0q 0f 0s 0p], Independent Metropolis-Hastings (IMH) 0.7 [0c 0q 0f 0s 0p], Neal's Algorithm 8 0.7 [0c 0q 0f 0s 0p], Guided walk Metropolis 0.7 [0c 0q 0f 0s 0p], Albert-Chib sampler 0.7 [0c 0q 0f 0s 0p], elliptical slice sampling 0.7 [0c 0q 0f 0s 0p], BinaryMetropolis 0.7 [0c 0q 0f 0s 0p], DEMetropolisZ 0.7 [0c 0q 0f 0s 0p], Adaptive MALA 0.7 [0c 0q 0f 0s 0p], Adaptive rejection Metropolis sampling 0.7 [0c 0q 1f 0s 0p], Metropolis light transport 0.7 [257c 0q 0f 0s 0p], CategoricalGibbsMetropolis 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

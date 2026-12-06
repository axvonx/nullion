# Scoring: mcmc-sampling-algorithm (Name an MCMC sampling algorithm)

66 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 4 (6%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 60 (91%) | 60 | 0 |

Same tier as today: 66/66 (100%).

## Off-by-one (2)

Metropolis 3.1 [0c 0q 1f 0s 0p], Metropolis-Hastings 2.8 [0c 0q 0f 0s 0p]

## Null pointer exception (4)

Gibbs sampling 2.7 [2528c 0q 0f 0s 9p], Hamiltonian Monte Carlo 2.5 [2039c 0q 0f 0s 3p], No-U-Turn Sampler 2.1 [0c 0q 0f 0s 0p], random-walk Metropolis 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (60)

slice sampling 1.7 [256c 0q 0f 0s 0p], parallel tempering 1.6 [542c 0q 0f 0s 1p], DRAM 1.4 [0c 0q 0f 0s 0p], adaptive Metropolis 1.2 [0c 0q 0f 0s 0p], heat-bath 1.2 [0c 0q 0f 0s 0p], Metropolis-adjusted Langevin algorithm 1.2 [632c 0q 0f 0s 0p], Metropolis-coupled MCMC 1.1 [0c 0q 0f 0s 0p], Metropolis-within-Gibbs 1.1 [0c 0q 0f 0s 0p], blocked Gibbs sampler 1.1 [0c 0q 0f 0s 0p], stochastic gradient Langevin dynamics 1.1 [359c 0q 0f 0s 0p], blocked Gibbs sampling 1.1 [0c 0q 0f 0s 1p], data augmentation 1.0 [512c 0q 0f 0s 0p], demon algorithm 0.9 [127c 0q 0f 0s 0p], simulated tempering 0.9 [0c 0q 0f 0s 0p], adaptive Hamiltonian Monte Carlo 0.9 [0c 0q 0f 0s 0p], reversible-jump MCMC 0.9 [216c 0q 0f 0s 0p], random-scan Gibbs 0.9 [0c 0q 0f 0s 0p], independence sampler 0.9 [0c 0q 0f 0s 0p], unadjusted Langevin algorithm 0.8 [0c 0q 0f 0s 0p], collapsed Gibbs 0.8 [0c 0q 0f 0s 1p], Riemannian HMC 0.8 [0c 0q 0f 0s 0p], Wang-Landau algorithm 0.8 [220c 0q 0f 0s 0p], tempered transitions 0.8 [0c 0q 0f 0s 0p], GHMC 0.8 [0c 0q 0f 0s 1p], birth-death MCMC 0.7 [0c 0q 0f 0s 0p], Swendsen-Wang 0.7 [0c 0q 0f 0s 0p], differential evolution MCMC 0.7 [0c 0q 0f 0s 0p], stochastic gradient Hamiltonian Monte Carlo 0.7 [0c 0q 0f 0s 0p], stochastic approximation Monte Carlo 0.7 [0c 0q 0f 0s 0p], exchange algorithm 0.7 [0c 0q 0f 0s 0p], elliptical slice sampling 0.7 [0c 0q 0f 0s 0p], overrelaxation 0.6 [0c 0q 0f 0s 0p], multicanonical sampling 0.6 [0c 0q 0f 0s 0p], stepping-out slice sampling 0.6 [0c 0q 0f 0s 0p], coupled HMC 0.6 [0c 0q 0f 0s 0p], ensemble slice sampling 0.6 [0c 0q 0f 0s 0p], dynamic HMC 0.6 [0c 0q 0f 0s 0p], Wolff cluster algorithm 0.6 [0c 0q 0f 0s 0p], multiple-try Metropolis 0.6 [66c 0q 0f 0s 0p], particle Gibbs 0.6 [0c 0q 0f 0s 0p], adaptive direction sampling 0.6 [0c 0q 0f 0s 0p], zig-zag sampler 0.5 [0c 0q 0f 0s 0p], robust adaptive Metropolis 0.5 [0c 0q 0f 0s 0p], stretch move 0.5 [0c 0q 0f 0s 0p], pseudo-marginal Metropolis-Hastings 0.5 [0c 0q 0f 0s 0p], Barker proposal 0.5 [0c 0q 0f 0s 0p], equi-energy sampler 0.5 [0c 0q 0f 0s 0p], delayed-rejection Metropolis-Hastings 0.4 [0c 0q 0f 0s 0p], Houdayer cluster move 0.4 [0c 0q 0f 0s 0p], 1/t Wang-Landau 0.4 [0c 0q 0f 0s 0p], MCLMC 0.4 [0c 0q 0f 0s 0p], jump-diffusion MCMC 0.4 [0c 0q 0f 0s 0p], chromatic Gibbs sampler 0.3 [0c 0q 0f 0s 0p], transition-matrix Monte Carlo 0.3 [0c 0q 0f 0s 0p], worm algorithm 0.3 [0c 0q 0f 0s 0p], preconditioned Crank–Nicolson algorithm 0.3 [152c 0q 0f 0s 0p], bouncy particle sampler 0.3 [0c 0q 0f 0s 0p], GIST 0.3 [0c 0q 8f 0s 0p], periodic orbital MCMC 0.2 [0c 0q 0f 0s 0p], stochastic gradient Nose-Hoover thermostat 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

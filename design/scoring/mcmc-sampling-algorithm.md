# Scoring: mcmc-sampling-algorithm (Name an MCMC sampling algorithm)

66 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 4 (6%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 60 (91%) | 60 | 0 |

Same tier as today: 66/66 (100%).

## Off-by-one (2)

Metropolis 3.1 [0c 0q 1f 0s], Metropolis-Hastings 2.8 [0c 0q 0f 0s]

## Null pointer exception (4)

Gibbs sampling 2.7 [2528c 0q 0f 0s], Hamiltonian Monte Carlo 2.5 [2039c 0q 0f 0s], No-U-Turn Sampler 2.1 [0c 0q 0f 0s], random-walk Metropolis 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (60)

slice sampling 1.7 [256c 0q 0f 0s], parallel tempering 1.6 [542c 0q 0f 0s], DRAM 1.4 [0c 0q 0f 0s], adaptive Metropolis 1.2 [0c 0q 0f 0s], heat-bath 1.2 [0c 0q 0f 0s], Metropolis-adjusted Langevin algorithm 1.2 [632c 0q 0f 0s], Metropolis-coupled MCMC 1.1 [0c 0q 0f 0s], Metropolis-within-Gibbs 1.1 [0c 0q 0f 0s], blocked Gibbs sampler 1.1 [0c 0q 0f 0s], stochastic gradient Langevin dynamics 1.1 [359c 0q 0f 0s], blocked Gibbs sampling 1.1 [0c 0q 0f 0s], data augmentation 1.0 [512c 0q 0f 0s], demon algorithm 0.9 [127c 0q 0f 0s], simulated tempering 0.9 [0c 0q 0f 0s], adaptive Hamiltonian Monte Carlo 0.9 [0c 0q 0f 0s], reversible-jump MCMC 0.9 [216c 0q 0f 0s], random-scan Gibbs 0.9 [0c 0q 0f 0s], independence sampler 0.9 [0c 0q 0f 0s], unadjusted Langevin algorithm 0.8 [0c 0q 0f 0s], collapsed Gibbs 0.8 [0c 0q 0f 0s], Riemannian HMC 0.8 [0c 0q 0f 0s], Wang-Landau algorithm 0.8 [220c 0q 0f 0s], tempered transitions 0.8 [0c 0q 0f 0s], GHMC 0.8 [0c 0q 0f 0s], birth-death MCMC 0.7 [0c 0q 0f 0s], Swendsen-Wang 0.7 [0c 0q 0f 0s], differential evolution MCMC 0.7 [0c 0q 0f 0s], stochastic gradient Hamiltonian Monte Carlo 0.7 [0c 0q 0f 0s], stochastic approximation Monte Carlo 0.7 [0c 0q 0f 0s], exchange algorithm 0.7 [0c 0q 0f 0s], elliptical slice sampling 0.7 [0c 0q 0f 0s], overrelaxation 0.6 [0c 0q 0f 0s], multicanonical sampling 0.6 [0c 0q 0f 0s], stepping-out slice sampling 0.6 [0c 0q 0f 0s], coupled HMC 0.6 [0c 0q 0f 0s], ensemble slice sampling 0.6 [0c 0q 0f 0s], dynamic HMC 0.6 [0c 0q 0f 0s], Wolff cluster algorithm 0.6 [0c 0q 0f 0s], multiple-try Metropolis 0.6 [66c 0q 0f 0s], particle Gibbs 0.6 [0c 0q 0f 0s], adaptive direction sampling 0.6 [0c 0q 0f 0s], zig-zag sampler 0.5 [0c 0q 0f 0s], robust adaptive Metropolis 0.5 [0c 0q 0f 0s], stretch move 0.5 [0c 0q 0f 0s], pseudo-marginal Metropolis-Hastings 0.5 [0c 0q 0f 0s], Barker proposal 0.5 [0c 0q 0f 0s], equi-energy sampler 0.5 [0c 0q 0f 0s], delayed-rejection Metropolis-Hastings 0.4 [0c 0q 0f 0s], Houdayer cluster move 0.4 [0c 0q 0f 0s], 1/t Wang-Landau 0.4 [0c 0q 0f 0s], MCLMC 0.4 [0c 0q 0f 0s], jump-diffusion MCMC 0.4 [0c 0q 0f 0s], chromatic Gibbs sampler 0.3 [0c 0q 0f 0s], transition-matrix Monte Carlo 0.3 [0c 0q 0f 0s], worm algorithm 0.3 [0c 0q 0f 0s], preconditioned Crank–Nicolson algorithm 0.3 [152c 0q 0f 0s], bouncy particle sampler 0.3 [0c 0q 0f 0s], GIST 0.3 [0c 0q 8f 0s], periodic orbital MCMC 0.2 [0c 0q 0f 0s], stochastic gradient Nose-Hoover thermostat 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

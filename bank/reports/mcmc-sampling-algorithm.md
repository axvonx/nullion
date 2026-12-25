# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Markov chain.

## mcmc-sampling-algorithm

23 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Metropolis-Hastings | 0 | 5 | 155 | 0.80 | npe | counts | off-by-one | — |
| parallel tempering | 0 | 4 | 29 | 0.71 | npe | counts | npe | — |
| Gibbs sampling | 0 | 2 | 86 | 0.67 | npe | counts | off-by-one | — |
| reversible-jump MCMC | 0 | 34 | 15 | 0.65 | womm | pin | heisenbug | — |
| Hamiltonian Monte Carlo | 0 | 1 | 80 | 0.57 | npe | counts | off-by-one | — |
| Metropolis-adjusted Langevin algorithm | 0 | 2 | 16 | 0.53 | leak | counts | leak | — |
| multiple-try Metropolis | 0 | 2 | 4 | 0.42 | race | judge | race | — |
| Coupling from the past | 0 | 1 | 4 | 0.32 | womm | pin | race | — |
| slice sampling ⚠ counts said race | 0 | 0 | 12 | 0.23 | npe | judge (override) | npe | — |
| No-U-Turn Sampler ⚠ counts said race | 0 | 0 | 11 | 0.23 | npe | judge (override) | npe | — |
| random-walk Metropolis | 0 | 0 | 11 | 0.23 | race | counts | leak | — |
| elliptical slice sampling | 0 | 0 | 4 | 0.15 | npe | judge | npe | — |
| Barker proposal | 0 | 0 | 4 | 0.15 | heisenbug | judge | heisenbug | — |
| Wang-Landau algorithm | 0 | 0 | 3 | 0.13 | womm | pin | heisenbug | — |
| periodic orbital MCMC | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Riemannian HMC | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| GIST | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| MCLMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| coupled HMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GHMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preconditioned Crank–Nicolson algorithm | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Demon algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dynamic HMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): No-U-Turn Sampler (counts said race, now npe), slice sampling (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## mcmc-sampling-algorithm
_Name an MCMC sampling algorithm_

Works on my machine:
- [ ] Demon algorithm
- [ ] Coupling from the past
- [ ] Wang-Landau algorithm
- [ ] Wang and Landau algorithm
- [ ] Reversible-jump MCMC
- [ ] other: 

Bit Flip:
- [ ] Demon algorithm
- [ ] Coupling from the past
- [ ] preconditioned Crank–Nicolson algorithm
- [ ] Barker proposal
- [ ] periodic orbital MCMC
- [ ] Coupled HMC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 1 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 7 |
| obvious | done | 9 |
| recall | failed | 99 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 08:04 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/mcmc-sampling-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (preconditioned Crank–Nicolson algorithm; Wang-Landau algorithm, reversible-jump MCMC, Coupling from the past): the owner vets them
- scripts/bank/obvious-draft/mcmc-sampling-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 22, pass B kept 20 of 248 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/mcmc-sampling-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 10/66 answers have a verified link (15%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 66 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 13 | 13 |
| Race condition | 17 | 17 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## mcmc-sampling-algorithm
_Name an MCMC sampling algorithm_

Works on my machine:
- [ ] Demon algorithm
- [ ] Coupling from the past
- [ ] Wang-Landau algorithm
- [ ] Wang and Landau algorithm
- [ ] Reversible-jump MCMC
- [ ] other: 

Bit Flip:
- [ ] Demon algorithm
- [ ] Coupling from the past
- [ ] preconditioned Crank–Nicolson algorithm
- [ ] Barker proposal
- [ ] periodic orbital MCMC
- [ ] Coupled HMC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 1 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 7 |
| obvious | done | 9 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 12 |
| precision | done | 19 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:13 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Blocked Gibbs sampling.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:17 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Adaptive Mixture Metropolis, Adaptive Metropolis-within-Gibbs, Binary Hamiltonian Monte Carlo, SNAPER Hamiltonian Monte Carlo, Barker proposal MCMC, Generalized Hamiltonian Monte Carlo, Riemannian manifold Hamiltonian Monte Carlo, Contour stochastic gradient Langevin dynamics.
- Folded into an existing answer as an alias (3): DEMetropolis -> differential evolution MCMC, Elliptical Slice Sampler -> elliptical slice sampling, Random-walk Metropolis-Hastings -> random-walk Metropolis.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 6.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:18 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): adjusted_mclmc_dynamic (Blackjax module/function name for a dynamic-step-size adjusted MCLMC; it's an API identifier, not a named kind. The underlying kind is (adjusted) microcanonical Langevin Monte Carlo, which is not a separate entry here.))

- Accepted into their suggested tiers as (auto), no source names them (13): DEMetropolisZ, Preconditioned Hamiltonian Monte Carlo, Preconditioned No-U-Turn Sampler, CSGLD, IRMH, Polya-Gamma Gibbs sampler, BinaryGibbsMetropolis, BinaryMetropolis, CategoricalGibbsMetropolis, Shrinkage Slice, Slice Simplex, Stochastic Gradient MCMC, Independent Metropolis-Hastings (IMH).
- Folded into an existing answer as an alias (7): Hamiltonian Monte Carlo (HMC) -> Hamiltonian Monte Carlo, Metropolis family -> Metropolis, Normal random walk Metropolis -> random-walk Metropolis, Replica Exchange Monte Carlo -> parallel tempering, Multinomial HMC -> Hamiltonian Monte Carlo, Metropolis-Hastings (MH) -> Metropolis-Hastings, No-U-Turn Sampler (NUTS) -> No-U-Turn Sampler.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 21.
- Left for you in the Inbox: 20 (17 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Metropolis light transport (A rendering algorithm applying Metropolis-Hastings to light transport; an application, not a general MCMC sampler.))

- Accepted into their suggested tiers as (auto), no source names them (8): KBD algorithm, Leimkuhler–Matthews method, Pivot algorithm, Pseudo-marginal Metropolis–Hastings algorithm, Replica cluster move, Reptation Monte Carlo, Swendsen–Wang algorithm, Transition path sampling.
- Folded into an existing answer as an alias (4): Dynamic Adjusted MCLMC -> MCLMC, Uncalibrated Hamiltonian Monte Carlo -> Hamiltonian Monte Carlo, windowed adaptive HMC -> Hamiltonian Monte Carlo, windowed adaptive NUTS -> No-U-Turn Sampler.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 7.
- Left for you in the Inbox: 12 (9 unsure, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:31 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Schrödinger–Föllmer sampler, Laplace HMC, Marginal Latent Gaussian, Metropolis light transport.
- Folded into an existing answer as an alias (2): Snaper HMC -> Hamiltonian Monte Carlo, Multicanonical ensemble -> multicanonical sampling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 2.
- Left for you in the Inbox: 4 (1 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:40 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (27): Adaptive MALA, Adaptive rejection Metropolis sampling, Carlin-Chib method, ChEES-HMC, DREAM, Directed loop algorithm, Event-chain Monte Carlo, Evolutionary Monte Carlo, Glauber dynamics, Griddy Gibbs, Invaded cluster algorithm, Kawasaki dynamics, Kernel adaptive Metropolis-Hastings, Latent slice sampling, Metropolis-Hastings-Green, Microcanonical Hamiltonian Monte Carlo, Neal's Algorithm 8, Particle Gibbs with ancestor sampling, Polar slice sampler, Population MCMC, Randomized HMC, Reflective slice sampling, Shrinking rank slice sampling, Split HMC, Split-merge sampler, Underdamped Langevin Monte Carlo, Walk move.
- Folded into an existing answer as an alias (2): Langevin Monte Carlo -> Metropolis-adjusted Langevin algorithm, Systematic-scan Gibbs sampler -> Gibbs sampling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 0.
- Left for you in the Inbox: 5 (2 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:08 UTC (Sonnet; its 6 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): Generalized Gibbs sampler (A generic descriptive name rather than a standard named method; unsure it is a distinct kind, and the closer fit is Gibbs variants like the generalized Gibbs of Liu & Sabatti, which is obscure.))

- Accepted into their suggested tiers as (auto), no source names them (53): Loop algorithm, ABC-MCMC, Albert-Chib sampler, Automated Factor Slice Sampler, Boomerang sampler, Cabibbo-Marinari algorithm, Carlin-Chib product space method, Chinese restaurant process Gibbs sampler, Coordinate sampler, Correlated pseudo-marginal method, Creutz heat bath, Differential evolution snooker update, Delayed-acceptance Metropolis-Hastings, Discrete Langevin Monte Carlo, Discrete Metropolis-adjusted Langevin algorithm, Discrete unadjusted Langevin algorithm, Energy redistribution path tracing, Firefly Monte Carlo, Geometric cluster algorithm, Gibbs-With-Gradients, Gradient-domain Metropolis light transport, Grouped independence Metropolis-Hastings, Guided walk Metropolis, Hamming ball sampler, Hybrid R algorithm, Interchain Adaptation, Kennedy-Pendleton heat bath, Lifted Metropolis-Hastings, Locally balanced sampler, Monte Carlo within Metropolis, Multi-boson algorithm, Multiplexed Metropolis light transport, Niedermayer algorithm, Oblique Hyperrectangle Slice Sampler, Particle independent Metropolis-Hastings, Path Auxiliary Sampler, Path integral Monte Carlo, Polynomial Hybrid Monte Carlo, Preconditioned SGLD, Primary sample space MLT, Rational Hybrid Monte Carlo, Replica exchange SGLD, Reversible jump MLT, SGLD with control variates, Split-merge MCMC, Sticky Zig-Zag sampler, Stochastic gradient Fisher scoring, Stochastic gradient Riemannian Langevin dynamics, Stochastic search variable selection, Stochastic series expansion, Tempered Gibbs sampler, Zig-Zag sampler with control variates, t-walk.
- Folded into an existing answer as an alias (1): Single-component adaptive Metropolis -> adaptive Metropolis.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 1.
- Left for you in the Inbox: 6 (3 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Laplace Dynamic HMC -> Laplace HMC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mcmc-sampling-algorithm.md: 1.
- Left for you in the Inbox: 4 (1 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

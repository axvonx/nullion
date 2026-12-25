# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: quantum.

## quantum-algorithm

16 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Grover's algorithm | 0 | 171 | 432 | 0.80 | npe | counts | off-by-one | — |
| Quantum Fourier transform | 0 | 115 | 132 | 0.80 | npe | counts | off-by-one | — |
| VQE ⚠ counts said npe | 0 | 88 | 210 | 0.80 | race | judge (override) | race | — |
| Quantum phase estimation | 0 | 52 | 73 | 0.71 | npe | counts | npe | — |
| Shor's algorithm | 0 | 22 | 132 | 0.68 | npe | counts | off-by-one | — |
| Continuous-time quantum walk ⚠ counts said npe | 0 | 72 | 36 | 0.68 | race | judge (override) | race | — |
| Amplitude amplification | 0 | 20 | 102 | 0.65 | womm | pin | race | — |
| Quantum singular value transformation ⚠ counts said npe | 0 | 21 | 60 | 0.61 | race | judge (override) | race | — |
| HHL | 0 | 18 | 50 | 0.58 | npe | counts | leak | — |
| Simon's algorithm | 0 | 19 | 39 | 0.57 | npe | counts | leak | — |
| Quantum counting | 0 | 14 | 22 | 0.50 | womm | pin | race | — |
| Quantum walk search | 0 | 16 | 18 | 0.49 | womm | pin | heisenbug | — |
| Deutsch–Jozsa algorithm | 0 | 5 | 18 | 0.40 | leak | counts | npe | — |
| Bernstein–Vazirani algorithm | 0 | 3 | 16 | 0.36 | leak | counts | npe | — |
| Quantum sort | 0 | 4 | 3 | 0.26 | heisenbug | judge | heisenbug | — |
| Aharonov–Jones–Landau algorithm | 0 | 0 | 1 | 0.06 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Quantum singular value transformation (counts said npe, now race), VQE (counts said npe, now race), Continuous-time quantum walk (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## quantum-algorithm
_Name a quantum algorithm_

Works on my machine:
- [ ] Quantum counting
- [ ] Quantum walk search
- [ ] Amplitude amplification
- [ ] Quantum sort
- [ ] other: 

Bit Flip:
- [ ] Aharonov–Jones–Landau algorithm
- [ ] Quantum sort
- [ ] Continuous-time quantum walk
- [ ] Quantum walk search
- [ ] Quantum singular value transformation
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 39 |
| harvest | done | 0 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 8 |
| obvious | done | 24 |
| recall | failed | 140 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## quantum-algorithm
_Name a quantum algorithm_

Works on my machine:
- [ ] Quantum counting
- [ ] Quantum walk search
- [ ] Amplitude amplification
- [ ] Quantum sort
- [ ] other: 

Bit Flip:
- [ ] Aharonov–Jones–Landau algorithm
- [ ] Quantum sort
- [ ] Continuous-time quantum walk
- [ ] Quantum walk search
- [ ] Quantum singular value transformation
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 39 |
| harvest | done | 0 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 8 |
| obvious | done | 24 |
| recall | done | 16 |
| dupes | done | 0 |
| links | failed | 11 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:13 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/quantum-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Aharonov–Jones–Landau algorithm; Quantum counting, Amplitude amplification, Quantum walk search): the owner vets them
- scripts/bank/obvious-draft/quantum-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 15 of 33 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 57/58 real probe answers playable (98%); 1 Inbox-only, 0 added to the Inbox; misses: Hidden shift algorithm (design/recall/quantum-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 20/60 answers have a verified link (33%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 6 | 6 |
| Race condition | 12 | 12 |
| Heisenbug | 30 | 30 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## quantum-algorithm
_Name a quantum algorithm_

Works on my machine:
- [ ] Quantum counting
- [ ] Quantum walk search
- [ ] Amplitude amplification
- [ ] Quantum sort
- [ ] other: 

Bit Flip:
- [ ] Aharonov–Jones–Landau algorithm
- [ ] Quantum sort
- [ ] Continuous-time quantum walk
- [ ] Quantum walk search
- [ ] Quantum singular value transformation
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 39 |
| harvest | done | 0 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 8 |
| obvious | done | 24 |
| recall | done | 20 |
| dupes | done | 0 |
| links | done | 24 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Hidden shift algorithm (No source line names it, so it rests on memory. The name reads as a generic description of an algorithm for the hidden shift problem, not a name experts use for a specific algorithm. The scope spec's named sub-kinds don't include it, and I'm not confident it is an established name. Heisenbug is plausible for a deep, niche subroutine.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:10 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Hidden shift algorithm, Adiabatic quantum computation, Boson Sampling, DQC1, Element distinctness, HOMFLY polynomial estimation, Hadamard test, Hamiltonian simulation, Hidden linear function problem, Hidden matching, Hidden subgroup problem, Jones polynomial approximation, QGAN, Quantum walk, Solovay–Kitaev algorithm, Swap test, Triangle finding algorithm, Quantum Convolutional Neural Network.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Adiabatic quantum optimization, Hidden shift problem, Quantum Gradient Estimation, Linear Combination of Unitaries (LCU), Quantum Imaginary-Time Evolution, Quantum Semi-Definite Programming, Quantum Singular-Value Decomposition, Grochow-Qiao group isomorphism algorithm.
- Folded into an existing answer as an alias (1): Trotterized Hamiltonian simulation -> Trotter-based simulation.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 26.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Quantum annealing (Quantum annealing is a metaheuristic and a hardware computing paradigm (adiabatic/annealer devices), not a specific named quantum algorithm like those in the scope spec, despite appearing in Wikipedia's Category:Quantum algorithms. Treat it as out of scope; if kept, its tier would be too obscure for npe, which suggests it is mis-tiered.))

- Accepted into their suggested tiers as (auto), no source names them (1): Gradient Estimation and Learning Polynomials.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 1.
- Left for you in the Inbox: 18 (18 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:33 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 4/6; flagged (stayed in the Inbox): Feynman's algorithm (Wikipedia article Feynman's algorithm is in Category:Quantum algorithms, but it is a classical algorithm for simulating quantum circuits (sum over paths), which the scope excludes as classical.); Qubitization / Quantum Signal Processing (Combined entry of two distinct named techniques (qubitization, QSP) from the zoo; a slash-joined pair is not a single name. Each belongs as a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (4): Algorithmic cooling, Abelian hidden subgroup problem, Adiabatic Algorithms, Quantum annealing.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 9.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:50 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): Abelian stabilizer problem algorithm (Kitaev's abelian stabilizer problem is the framing of his phase estimation; this is a descriptive phrase for it, not a distinct commonly named algorithm. Alias/variant of Kitaev's phase estimation.))

- Accepted into their suggested tiers as (auto), no source names them (14): Abelian Hidden Subgroup, Gaussian Boson Sampling, Quantum Adiabatic Algorithm, Approximate quantum Fourier transform, Forrelation algorithm, Glued trees algorithm, Grover–Rudolph state preparation, Kerenidis–Prakash recommendation algorithm, MNRS quantum walk framework, Quantum natural gradient, Quantum simulation by qubitization, Recursive Fourier sampling, Semiclassical quantum Fourier transform, Taylor series Hamiltonian simulation.
- Folded into an existing answer as an alias (1): Quantum eigenvalue estimation -> quantum phase estimation.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:47 UTC (Sonnet; its 3 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (40): Bayesian phase estimation, Brassard-Høyer-Tapp collision algorithm, Decoded quantum interferometry, Farhi–Goldstone–Gutmann NAND tree algorithm, Faster amplitude estimation, Grover's fixed-point search, Grover-meets-Simon, Hallgren's algorithm, Hastings short path algorithm, Interaction picture simulation, Lin-Tong ground state preparation, Linear combination of Hamiltonian simulation, MNRS quantum walk search, Offline Simon's algorithm, Projected variational quantum dynamics, Quantum Hamiltonian descent, Quantum Krylov subspace diagonalization, Quantum Lanczos, Quantum alternating operator ansatz, Quantum complex exponential least squares, Quantum eigenvalue transformation, Quantum equation of motion, Quantum filter diagonalization, Quantum kernel estimation, Quantum recommendation systems algorithm, Quantum simulated annealing, Quantum subspace expansion, Quantum-enhanced Markov chain Monte Carlo, Quantum-selected configuration interaction, Ragavan-Vaikuntanathan algorithm, Recursive QAOA, Sample-based Krylov quantum diagonalization, Sample-based quantum diagonalization, Van Dam's shifted Legendre symbol algorithm, Variable-time amplitude amplification, Variational fast forwarding, Variational quantum classifier, Warm-start QAOA, Yamakawa-Zhandry algorithm, q-means.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): NAND tree evaluation algorithm -> Farhi–Goldstone–Gutmann NAND tree algorithm.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/quantum-algorithm.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

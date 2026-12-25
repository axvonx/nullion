# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cryptography.

## cryptographic-hardness-assumption

17 candidates; 6 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| integer factorization | 1 | 29 | 186 | 0.80 | npe | counts | off-by-one | — |
| Learning With Errors | 0 | 20 | 69 | 0.80 | npe | counts | npe | — |
| discrete logarithm | 0 | 15 | 74 | 0.76 | npe | counts | off-by-one | — |
| Ring-LWE | 0 | 29 | 24 | 0.70 | womm | pin | leak | — |
| Learning Parity with Noise | 0 | 1 | 8 | 0.30 | npe | judge | npe | — |
| Short Integer Solution | 0 | 0 | 7 | 0.20 | npe | judge | npe | — |
| Diffie-Hellman problem | 0 | 0 | 6 | 0.18 | off-by-one | judge | off-by-one | — |
| decisional Diffie-Hellman | 0 | 0 | 3 | 0.13 | npe | judge | npe | — |
| quadratic residuosity problem | 0 | 0 | 1 | 0.07 | womm | pin | leak | — |
| RSA problem ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Sub-group hiding | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| decisional linear ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| decisional composite residuosity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strong RSA | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| phi-hiding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XDH assumption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| higher residuosity problem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cryptographic-hardness-assumption
_Name a cryptographic hardness assumption_

Works on my machine:
- [ ] Ring-LWE
- [ ] Strong RSA
- [ ] XDH assumption
- [ ] Strong RSA assumption
- [ ] Quadratic residuosity problem
- [ ] other: 

Bit Flip:
- [ ] Sub-group hiding
- [ ] higher residuosity problem
- [ ] phi-hiding
- [ ] Higher residuosity problem
- [ ] Phi-hiding assumption
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 6 |
| obvious | done | 12 |
| recall | failed | 74 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 13/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:42 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cryptographic-hardness-assumption.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Sub-group hiding; Ring-LWE, Strong RSA, quadratic residuosity problem): the owner vets them
- scripts/bank/obvious-draft/cryptographic-hardness-assumption.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 15 of 759 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/cryptographic-hardness-assumption-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 19/62 answers have a verified link (31%); prompt link no |
| precision | PASS | 20/20 sampled answers are members (100%), 13/20 with acceptable tier |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 6 | 6 |
| Race condition | 20 | 20 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cryptographic-hardness-assumption
_Name a cryptographic hardness assumption_

Works on my machine:
- [ ] Ring-LWE
- [ ] Strong RSA
- [ ] XDH assumption
- [ ] Strong RSA assumption
- [ ] Quadratic residuosity problem
- [ ] other: 

Bit Flip:
- [ ] Sub-group hiding
- [ ] higher residuosity problem
- [ ] phi-hiding
- [ ] Higher residuosity problem
- [ ] Phi-hiding assumption
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 6 |
| obvious | done | 12 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:07 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Square root modulo n problem (SQROOT).
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:20 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Decisional linear assumption, Planted clique, XDH, co-DDH, NTRU.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:46 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Decisional Diffie–Hellman problem.
- Folded into an existing answer as an alias (1): Computational Diffie–Hellman problem -> Diffie-Hellman problem.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 7.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:27 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Diffie–Hellman assumption -> Diffie-Hellman problem.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:18 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): Approximate GCD problem, Goppa code distinguishing problem, Hidden subset sum problem, Inhomogeneous SIS, Learning With Rounding, Middle-product learning with errors, MinRank problem, One-more discrete logarithm, Pairing inversion problem, Regular syndrome decoding, Square Diffie-Hellman, q-Bilinear Diffie-Hellman Exponent.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:04 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:02 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 9/10; flagged (stayed in the Inbox): Unbalanced Oil and Vinegar problem (UOV is the name of a signature scheme; the underlying assumption is the MQ problem or the UOV key-recovery problem, so this is a scheme name rather than a standard assumption name. Unsure it counts.))

- Accepted into their suggested tiers as (auto), no source names them (49): Algebraic One-More Discrete Logarithm, Alternating Trilinear Form Equivalence, Augmented Bilinear Diffie-Hellman Exponent, Bilinear Diffie-Hellman Exponent, Class Group Discrete Logarithm, Conjugacy Search Problem, Decomposition Search Problem, Evasive LWE, Goldreich's One-Way Function, Group Factorization Search Problem, Hard Subgroup Membership Problem, KEA3, Kernel Matrix Diffie-Hellman, LRSW Assumption, Legendre PRF Assumption, Linear Code Equivalence, Matrix Diffie-Hellman, Matrix Code Equivalence, Module-LWR, Multi-Target Group Action Inverse Problem, One Endomorphism Problem, One-More Diffie-Hellman, Oracle Diffie-Hellman, PRF-ODH, Permutation code equivalence, Restricted syndrome decoding, Ring Learning With Rounding, Semidirect discrete logarithm problem, Sequential squaring assumption, Simultaneous conjugacy search problem, Strong Diffie-Hellman, Strong root assumption, Supersingular Decision Diffie-Hellman, Whipped MQ, Adaptive root assumption, dependent RSA, Group action inverse problem, k-SIS, Lattice isomorphism problem, Low order assumption, parallelization problem, Permuted kernel problem, q-Power Knowledge of Exponent, Repeated squaring assumption, Sparse LPN, Supersingular computational Diffie-Hellman, Supersingular decisional Diffie-Hellman, Supersingular isogeny path problem, Uber assumption.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 1.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:45 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): BASIS assumption (Not sure it exists as a named, standard assumption; no source evidence; unverifiable from memory.); Dual LPN (Dual LPN is a formulation/variant of LPN (dual form), not a distinct named assumption; alias of Learning Parity with Noise.); Order assumption (This is a generic, unclear name. The group order problem is not a standard named hardness assumption, and I am unsure it exists under that name, so I reject it.))

- Accepted into their suggested tiers as (auto), no source names them (22): Braid Diffie-Hellman Problem, Unbalanced Oil and Vinegar problem, Code equivalence problem, Decisional small polynomial ratio, Fractional root assumption, Gap bilinear Diffie-Hellman, Graded decisional Diffie-Hellman, Ideal coset problem, Inverse Diffie-Hellman, Learning subspace with noise, Matsumoto-Imai problem, One-more-ISIS, Power knowledge of exponent, Representation problem, Root problem, SelfTargetMSIS, Semigroup action problem, Sparse subset sum problem, Static Diffie-Hellman problem, Twin Diffie-Hellman, Twisted conjugacy problem, p-subgroup assumption.
- Folded into an existing answer as an alias (1): Strong RSA in class groups -> strong RSA.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 1.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hardness-assumption.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

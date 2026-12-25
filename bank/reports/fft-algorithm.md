# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: FFT, Fourier.

## fft-algorithm

16 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Cooley-Tukey | 0 | 96 | 38 | 0.80 | npe | counts | off-by-one | — |
| Winograd FFT | 0 | 14 | 11 | 0.71 | womm | pin | npe | — |
| radix-4 FFT | 0 | 31 | 2 | 0.58 | npe | counts | npe | — |
| FFTW | 0 | 2 | 27 | 0.53 | leak | counts | leak | — |
| Bluestein's algorithm | 0 | 3 | 7 | 0.49 | off-by-one | judge | off-by-one | — |
| Cyclotomic fast Fourier transform | 0 | 4 | 4 | 0.44 | bitflip | pin | race | — |
| split-radix FFT ⚠ counts said leak | 0 | 33 | 0 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Goertzel algorithm | 0 | 2 | 2 | 0.30 | womm | pin | race | — |
| Good-Thomas algorithm | 0 | 12 | 0 | 0.30 | womm | pin | npe | — |
| Bailey's FFT algorithm | 0 | 1 | 2 | 0.26 | heisenbug | judge | heisenbug | — |
| Sliding DFT | 0 | 0 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| vector-radix FFT | 0 | 2 | 0 | 0.13 | leak | judge | leak | — |
| Rader's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Stockham autosort FFT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bruun's FFT algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Irrational base discrete weighted transform ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): split-radix FFT (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## fft-algorithm
_Name an FFT algorithm_

Works on my machine:
- [ ] Goertzel algorithm
- [ ] Bruun's FFT algorithm
- [ ] Winograd FFT
- [ ] Winograd
- [ ] Good-Thomas algorithm
- [ ] other: 

Bit Flip:
- [ ] Irrational base discrete weighted transform
- [ ] Cyclotomic fast Fourier transform
- [ ] Bailey's FFT algorithm
- [ ] Bruun's FFT algorithm
- [ ] Sliding DFT
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 15 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 7 |
| obvious | done | 7 |
| recall | failed | 129 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 08:05 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/fft-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Cyclotomic fast Fourier transform; Goertzel algorithm, Winograd FFT, Good-Thomas algorithm): the owner vets them
- scripts/bank/obvious-draft/fft-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 15 of 231 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses: Good's algorithm (design/recall/fft-algorithm-probe.md) |
| duplicates | WARN | 2 likely duplicate pairs: 'Bruun's FFT algorithm' duplicates 'Bruun's FFT'; 'Bailey's FFT algorithm' duplicates 'Bailey's FFT' |
| link coverage | WARN | 11/57 answers have a verified link (19%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 57 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 11 | 11 |
| Race condition | 13 | 13 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## fft-algorithm
_Name an FFT algorithm_

Works on my machine:
- [ ] Goertzel algorithm
- [ ] Bruun's FFT algorithm
- [ ] Winograd FFT
- [ ] Winograd
- [ ] Good-Thomas algorithm
- [ ] other: 

Bit Flip:
- [ ] Irrational base discrete weighted transform
- [ ] Cyclotomic fast Fourier transform
- [ ] Bailey's FFT algorithm
- [ ] Bruun's FFT algorithm
- [ ] Sliding DFT
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 15 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 7 |
| obvious | done | 7 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Schönhage-Strassen.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/fft-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Bruun's algorithm, Radix-3, Split-radix.
- Folded into an existing answer as an alias (2): Radix-2 decimation in time FFT -> Cooley-Tukey, Danielson-Lanczos -> Cooley-Tukey.
- Rejected to design/inbox-rejected/fft-algorithm.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:19 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Hexagonal fast Fourier transform, Sparse FFT, cache-oblivious FFT.
- Folded into an existing answer as an alias (1): Chirp-z algorithm -> Bluestein's algorithm.
- Rejected to design/inbox-rejected/fft-algorithm.md: 10.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Radix-2 decimation in frequency FFT -> Cooley-Tukey.
- Rejected to design/inbox-rejected/fft-algorithm.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:28 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Sparse Fourier transform.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fft-algorithm.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:26 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 6/7; flagged (stayed in the Inbox): Nonuniform FFT (NUFFT computes non-equispaced Fourier sums, not the DFT itself; out of scope of the DFT-computing FFT definition.))

- Accepted into their suggested tiers as (auto), no source names them (6): Conjugate-pair FFT, Extended split-radix FFT, Generalized Goertzel algorithm, Radix-2^3, Row-column FFT, Tangent FFT.
- Folded into an existing answer as an alias (5): Burrus-Eschenbacher in-place in-order PFA -> Good-Thomas algorithm, Rabiner-Schafer-Rader chirp z-transform -> Bluestein's algorithm, Rader-Winograd -> Winograd FFT, Winograd large-n algorithm -> Winograd FFT, Winograd small-n modules -> Winograd FFT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fft-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:08 UTC (Sonnet; its 20 unsure to Opus, which answered 20; precision check 9/10; flagged (stayed in the Inbox): Greengard-Lee NUFFT (This is the accelerated Gaussian-gridding NUFFT, a specific instance of the already-listed nonuniform FFT family, so it is a variant of that entry rather than a new kind.))

- Accepted into their suggested tiers as (auto), no source names them (33): Nonuniform FFT, Sande-Tukey, AAFFT, Additive FFT, Bergland real FFT, Binary-exchange FFT, Burrus-Eschenbacher algorithm, Circle FFT, Dutt-Rokhlin algorithm, ECFFT, Exponential of semicircle NUFFT, FFAST, FMM-FFT, Frobenius FFT, Gauss's FFT, Hopping DFT, Kolba-Parks algorithm, Lin-Chung-Han FFT, Min-max NUFFT, Modulated sliding DFT, Pencil decomposition FFT, Polar FFT, Pseudo-polar FFT, Radix-2/8 split-radix FFT, Radix-2^3 FFT, Recursive cyclotomic factorization, Runge-König algorithm, SOI FFT, Singleton's FFT, Slab decomposition FFT, Sorensen real-valued split-radix FFT, Split vector-radix FFT, Truncated Fourier transform.
- Folded into an existing answer as an alias (4): Good's algorithm -> Good-Thomas algorithm, Markel's pruned FFT -> pruned FFT, Skinner's pruned FFT -> pruned FFT, Sliding Goertzel -> Goertzel algorithm.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fft-algorithm.md: 1.
- Left for you in the Inbox: 7 (6 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): Binary-exchange algorithm -> Binary-exchange FFT, Cantor's additive FFT -> Additive FFT, Gao-Mateer FFT -> Additive FFT, Non-uniform FFT (NUFFT) -> Nonuniform FFT, R-FFAST -> FFAST.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fft-algorithm.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

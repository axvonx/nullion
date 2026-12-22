# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: random, generator.

## pseudorandom-number-generator

51 candidates; 21 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| WELL ⚠ counts said off-by-one | 95 | 427 | 64148 | 1.00 | race | judge (override) | race | — |
| ARS ⚠ counts said off-by-one | 1300 | 1419 | 247069 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| PCG | 0 | 26 | 179 | 0.70 | npe | counts | off-by-one | — |
| Linear-feedback shift register | 0 | 17 | 66 | 0.59 | npe | counts | npe | — |
| ISAAC | 0 | 6 | 228 | 0.59 | npe | counts | leak | — |
| Shrinking generator ⚠ counts said npe | 0 | 63 | 9 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| Linear congruential generator ⚠ counts said leak | 0 | 35 | 11 | 0.53 | off-by-one | judge (override) | off-by-one | — |
| Mersenne Twister ⚠ counts said leak | 0 | 15 | 23 | 0.50 | off-by-one | judge (override) | off-by-one | — |
| KISS ⚠ counts said leak | 0 | 8 | 38 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| ChaCha20 | 1 | 3 | 5 | 0.47 | off-by-one | judge | off-by-one | — |
| Self-shrinking generator | 0 | 28 | 2 | 0.40 | bitflip | pin | heisenbug | — |
| xorshift | 0 | 8 | 9 | 0.38 | off-by-one | judge | off-by-one | — |
| ACORN ⚠ counts said leak | 0 | 4 | 13 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Multiple recursive generator | 0 | 14 | 0 | 0.26 | race | counts | heisenbug | — |
| Fortuna | 0 | 3 | 4 | 0.25 | race | judge | race | — |
| Philox | 0 | 1 | 8 | 0.23 | race | judge | race | — |
| Lagged Fibonacci generator | 0 | 5 | 1 | 0.22 | npe | judge | npe | — |
| Tausworthe generator | 0 | 5 | 1 | 0.22 | heisenbug | judge | heisenbug | — |
| Inversive congruential generator | 0 | 5 | 1 | 0.22 | heisenbug | judge | heisenbug | — |
| MIXMAX | 0 | 3 | 2 | 0.21 | heisenbug | judge | heisenbug | — |
| Blum-Micali | 0 | 3 | 2 | 0.21 | heisenbug | judge | heisenbug | — |
| GFSR | 0 | 8 | 0 | 0.21 | heisenbug | judge | heisenbug | — |
| Blum Blum Shub | 0 | 4 | 1 | 0.21 | womm | pin | npe | — |
| RANMAR | 0 | 2 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Multiply-with-carry | 0 | 2 | 1 | 0.16 | race | judge | race | — |
| RANLUX | 0 | 1 | 2 | 0.15 | heisenbug | judge | heisenbug | — |
| LXM | 0 | 1 | 2 | 0.15 | heisenbug | judge | heisenbug | — |
| Feedback with Carry Shift Registers | 0 | 0 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| Middle-square method | 0 | 1 | 1 | 0.12 | womm | pin | race | — |
| xoshiro256** | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Yarrow | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Wichmann-Hill | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Threefry | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Combined multiple recursive generator | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Lehmer generator | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| SplitMix | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Middle-square Weyl sequence | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Park-Miller minimal standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RANDU ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dual EC DRBG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Borosh-Niederreiter generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coveyou generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R250 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subtract with carry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xoroshiro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Knuth's subtractive generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Combined linear congruential generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MT19937-64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doty-Humphrey small fast counting generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jenkins small fast generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PCG-XSH-RR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Mersenne Twister (counts said leak, now off-by-one), Linear congruential generator (counts said leak, now off-by-one), WELL (counts said off-by-one, now race), KISS (counts said leak, now heisenbug), ACORN (counts said leak, now heisenbug), Shrinking generator (counts said npe, now heisenbug), ARS (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## pseudorandom-number-generator
_Name a pseudorandom number generator_

Works on my machine:
- [ ] Middle-square method
- [ ] Wichmann-Hill
- [ ] Linear-feedback shift register
- [ ] Blum Blum Shub
- [ ] other: 

Bit Flip:
- [ ] Self-shrinking generator
- [ ] Feedback with Carry Shift Registers
- [ ] Borosh-Niederreiter generator
- [ ] Coveyou generator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 13 |
| filter | done | 127 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 10 |
| obvious | done | 25 |
| recall | failed | 82 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Coveyou generator (Not confident this name exists as a generator in a source. Coveyou's name is tied to LCG spectral analysis (Coveyou and MacPherson, 1967). Strictness says reject when unsure.).

## Pipeline report

Generated 2026-11-28 21:18 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/pseudorandom-number-generator.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Self-shrinking generator; Middle-square method, Blum Blum Shub): the owner vets them
- scripts/bank/obvious-draft/pseudorandom-number-generator.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 49, pass B kept 45 of 437 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted; skipped: Mersenne Twister (its names match 2 different answers); PCG (its names match 2 different answers) |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/pseudorandom-number-generator-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 39/76 answers have a verified link (51%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 12 | 12 |
| Race condition | 16 | 16 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## pseudorandom-number-generator
_Name a pseudorandom number generator_

Works on my machine:
- [ ] Middle-square method
- [ ] Wichmann-Hill
- [ ] Linear-feedback shift register
- [ ] Blum Blum Shub
- [ ] other: 

Bit Flip:
- [ ] Self-shrinking generator
- [ ] Feedback with Carry Shift Registers
- [ ] Borosh-Niederreiter generator
- [ ] Coveyou generator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 13 |
| filter | done | 127 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 10 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 33 |
| precision | done | 30 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): RC4.
- Folded into an existing answer as an alias (1): Multiplicative congruential generator -> Lehmer generator.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Middle Square Weyl Sequence RNG, Wichmann–Hill generator.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): Naor–Reingold pseudorandom function, Complementary multiply-with-carry, Rule 30, Coveyou, Fishman18, Fishman20, Fishman2x, GFSR4, Knuth ran, Knuth ran2, Knuth ran2002, L'Ecuyer21, ranf, SLATEC, transputer, TT800, Waterman14, ZUF, xorshiftr+.
- Folded into an existing answer as an alias (9): Mersenne Twister (MT19937) -> Mersenne Twister, gsl_rng_mrg -> MRG32k3a, RANLUX389 -> RANLUX, RANLUX-D1 -> RANLUX, RANLUX-D2 -> RANLUX, RANLUX-S0 -> RANLUX, RANLUX-S1 -> RANLUX, RANLUX-S2 -> RANLUX, taus2 -> Tausworthe generator.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 4.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): uni, VAX, Alternating step generator, Generalized inversive congruential generator, Summation generator, Vector inversion generator.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:33 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Maximally periodic reciprocals, rand48, uni32.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:49 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): ANSI X9.31, LFSR113, MRG31k3p, MTGP, Mother of All, PCG64 DXSM.
- Folded into an existing answer as an alias (1): Additive lagged Fibonacci generator -> lagged Fibonacci generator.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

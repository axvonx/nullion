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

### 2026-12-22 23:25 UTC (Sonnet; its 344 unsure to Opus, which answered 284; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (193 more, 46 more flagged); flagged (stayed in the Inbox): A5/1 (A5/1 is a GSM stream cipher, not a named PRNG design; Wikipedia lists it under stream ciphers only.); LILI-128 (LILI-128 is a stream cipher, listed in Wikipedia's stream ciphers category, not a named PRNG design.); LEX (LEX is a stream cipher (Wikipedia Category:Stream ciphers), not named as a PRNG. The Wikipedia title is a disambiguation page.); MICKEY (MICKEY is a stream cipher (Wikipedia Category:Stream ciphers), not a named PRNG design. The harvested line is empty. Not a member under the scope spec.); Goldreich's generator (Goldreich's PRG is a theoretical candidate construction, a one-way-function-based PRG. It is not a standard named deterministic generator in a codebase, and I am unsure it is a recognised name, so I reject it.); ChaCha8 (ChaCha8 is a reduced-round variant of ChaCha20. It is a named variant, but it has no separate paper name, and the spec lists ChaCha20 as a CSPRNG. It is best treated as an alias or variant of ChaCha.); Hurd160 (No source line. Hurd160 and Hurd288 are Boost.Random/Crypto++-style engine names that I cannot confirm; unsure it exists, so reject.); Grain (Grain is a stream cipher family, not a named PRNG in the scope; the Wikipedia evidence is the stream cipher category and a company namesake. Generic name, not a kept PRNG design.); Hurd288 (No source line. Cannot confirm it exists as a named generator; the 'Hurd288Engine' naming is likely from the Intel MKL/Hurd variants, but I am unsure.); HILL generator (No source line. The HILL construction (Håstad-Impagliazzo-Levin-Luby) is a theoretical PRG construction from one-way functions, not commonly named as a 'HILL generator'; unsure it exists as a named generator.); Rabbit (Rabbit is a stream cipher (Wikipedia Category:Stream ciphers), not a named PRNG design. It is a cipher keystream generator, not a PRNG as the category defines it, so I reject it.); ABC (ABC is a stream cipher in Wikipedia's Stream ciphers category, not a PRNG, and the name is also a disambiguation page. Out of scope as a generic cipher.); DICING (A stream cipher, not offered as a PRNG.); Dragon (A stream cipher, and the bare name is ambiguous.); Grain-128a (A stream cipher variant, not a PRNG design.); DECIM (An eSTREAM stream cipher, not offered as a PRNG.); Crypto-1 (A cipher for MIFARE cards, not a PRNG design.); E0 (The Bluetooth stream cipher. The evidence page is a disambiguation page, so the name is ambiguous.); CJCSG (A stream cipher listed in Wikipedia's Stream ciphers category, not a named PRNG design.); F-FCSR (Listed as a stream cipher family; it is not a standalone PRNG design.); FISH (The evidence is a disambiguation page, and the name is ambiguous and generic. It is a stream cipher rather than a PRNG answer.); NLS (A stream cipher; the title is a disambiguation page. It is not a named PRNG.); Panama (A hash/stream cipher primitive; the evidence does not describe it as a PRNG, and the name is ambiguous.); Mir 1 (A stream cipher; the title is a disambiguation page. It is not a named PRNG.); KCipher-2 (A stream cipher (CRYPTREC/ISO standard), not named as a PRNG. The evidence only shows it is a stream cipher.); Hermes8 (A stream cipher from Wikipedia's stream cipher category, not presented as a PRNG.); ORYX (A stream cipher used in cellular data encryption, not a PRNG design.); Leviathan (A stream cipher, not a PRNG. The name is also ambiguous.); MULTI S01 (An encryption scheme (a cipher mode over a PRNG), not a PRNG itself.); HC-256 (Wikipedia lists it only as an eSTREAM stream cipher. It is not named as a PRNG design, so it is out of scope.); SCREAM (Stream cipher whose title is a disambiguation page; no PRNG evidence.); Phelix (Stream cipher with built-in MAC, found only in Category:Stream ciphers; not named as a PRNG design.); SOBER (Stream cipher family found only in the stream cipher category; not a PRNG.); SFINKS (Stream cipher found only in the stream cipher category; not a PRNG.); QUAD (Stream cipher found only in Category:Stream ciphers; the title is a disambiguation page; no PRNG evidence.); SNOW (Stream cipher family found only in Category:Stream ciphers; not named as a PRNG.); SOBER-128 (Stream cipher with MAC, a variant of SOBER; no PRNG evidence.); Pike (Stream cipher found only in the stream cipher category; the title is a disambiguation page; not a PRNG.); SSS (Stream cipher whose title is a disambiguation page; no PRNG evidence.); VMPC (A stream cipher (Variably Modified Permutation Composition) and an alias of the same entry. Not a PRNG as such.); WG (The Welch-Gong stream cipher; the name is also a generic disambiguation page. Not a named PRNG.); TRBDK3 YAEA (A stream cipher from Wikipedia's Stream ciphers category, not a named PRNG design. Nothing shows it is used or documented as one.); ZUC (A stream cipher for 3GPP (Wikipedia Stream ciphers category), not a PRNG design in the scope's sense.); VEST (A stream cipher family (Wikipedia Stream ciphers category) that also does hashing and authenticated encryption. It is not a named PRNG.); TSC 3 (A stream cipher (Wikipedia Stream ciphers category), not recognised as a PRNG design.); ia (Marsaglia-era 'ia' is the Bob Jenkins ISAAC predecessor name, but as a 2-letter token it is too short/generic (under 3 characters); the Wikipedia hit is a disambiguation namesake.); mularx128 (It appears only in SmokeRand's list, with no paper or article showing a standard named design. It looks like a SmokeRand-specific ad hoc generator, so I can't confirm it is a named kind.); ran (Bare 'ran' is the Numerical Recipes function name (ran0/ran1/ran2 routines), ambiguous; a function call and a common word, not a distinct named generator. Wikipedia page is a disambiguation namesake.); sapparot2 (Version variant of sapparot (same design family), so an alias rather than a separate entry.); SFC8 (Tiny 8-bit width variant of SFC, listed only as a test config; it's a width variant of the SFC entry rather than a separately named design.))

- Accepted into their suggested tiers as (auto), no source names them (163): ANSI X9.17 PRNG, ARS-5, Add-with-carry, Alea, DualRand, EFIIX64, Explicit inversive congruential generator, FIPS 186 PRNG, Geffe generator, Gollmann cascade, HC-128, Impagliazzo-Nisan-Wigderson generator, KISS99, LFSR258, MCG31m1, MCG59, MS_DRBG, Nisan's generator, Nisan-Wigderson generator, Quadratic congruential generator, RANECU, RANLUX++, RSA generator, Ranshi, RomuDuoJr, SEAL, SHISHUA, SHR3, SOSEMANUK, Stop-and-go generator, Super-Duper, TripleRand, Trivium, Twisted GFSR (TGFSR), Tyche, Tyche-i, XDRBG, XSadd, gjrand, komirand, lehmer64, mulberry32, sfc32, wyrand, xorshift7, Advanced Randomization System, CryptMT, MUGI, Solitaire, a5rand, aesctr, aesdec2, ara32, arata, arx32, arxfw16, arxfw8ex, biski16, biski32, biski64, biski8, CHIP-32, chip64, CMWC4096, combMRG96, Coveyou128, Coveyou64, CWG64, Dandelion128, Dandelion32, Dandelion64, efiix64x48, flea32x1, fwfarx128ctr, fwfarx256ctr, ghsc128, ghsc256, ghsc64, GJrand64, gmwc128, ibaa, Jenkins small PRNG, JKISS, JKISS32, JLKISS64, konadare192, Marsaglia LCG (69069), LFIB4, L64X128, MELG19937, MELG44497, MELG607, Mitchell-Moore, Deng-Lin MRG 2, Deng-Lin MRG 4, mtc64hi, mtc8, mularx256, mwc128, mwc128x, mwc128xxa32, MWC1616, mwc1616p, mwc1616x, mwc16_32, mwc16x6, mwc192, mwc2110_u64, MWC256, MWC256XXA64, MWC3232X, MWC32X, MWC32XXA8, MWC40XXA8, MWC4159_U64, MWC4691, MWC64X, MWC8222, MZRAN13, r1279, ran2, ranlim32, RANLUX48, ranq1, ranq2, rc4ok, RomuMono, RomuTrio, sapparot, seiran128, SFC16, stormdrop, SuperDuper73, TinyMT32, TinyMT64, tt1600mrt, tylo64, ultra, v3b, w1rand, WELL1024a, Weyl, wob2m, xabc8, xormix32, xoroshiro1024st, xoroshiro1024stst, xoroshiro32, xoroshiro32++, xoroshiro64++, xoroshiro64*, xoroshiro64**, xorrot128, xorshift1024+, xorshift128pp, xorshift160, xorshift64, xorshift96, xoshiro128+, xoshiro128++, xoshiro512++, Yasmarang, Ziff98.
- Folded into an existing answer as an alias (111): MT11213 -> Mersenne Twister, MT2203 -> Mersenne Twister, Philox4x32-10 -> Philox, xor4096 -> Xorgens, alfib -> lagged Fibonacci generator, alfib64x5 -> lagged Fibonacci generator, alfib8x5 -> lagged Fibonacci generator, alfib_lux -> lagged Fibonacci generator, alfib_mod -> lagged Fibonacci generator, CMWC4827 -> Complementary multiply-with-carry, CSWB4288 -> subtract with carry, CSWB4288_64 -> subtract with carry, HICG -> inversive congruential generator, icg128_p2 -> inversive congruential generator, icg31x2 -> inversive congruential generator, ICG64 -> inversive congruential generator, icg64_p2 -> inversive congruential generator, KISS03 -> KISS, KISS03_64 -> KISS, KISS11_32 -> KISS, KISS11_64 -> KISS, KISS32rot -> KISS, KISS4691 -> KISS, KISS64 -> KISS, KISS64rot -> KISS, KISS93 -> KISS, KISS96 -> KISS, lcg127prime -> linear congruential generator, lcg32sc -> linear congruential generator, lcg61prime -> linear congruential generator, lcg64bd -> linear congruential generator, lcg64sc -> linear congruential generator, lcg64sc2 -> linear congruential generator, HP48 LCG -> linear congruential generator, lfib_par -> lagged Fibonacci generator, mlfib17_5 -> lagged Fibonacci generator, mrg_1597_2 -> MRG32k3a, msws64x -> middle-square Weyl sequence, msws_ctr -> middle-square Weyl sequence, MWC48XXA16 -> multiply-with-carry, MWC59 -> multiply-with-carry, MWC63X2 -> multiply-with-carry, MWC64 -> multiply-with-carry, MWC64_2P58 -> multiply-with-carry, MWC64K2A2 -> multiply-with-carry, MWC64K3A3 -> multiply-with-carry, MWC64K3A3EQ -> multiply-with-carry, MWC_KISS96 -> KISS, MWCSC_KISS96 -> KISS, pcg128 -> PCG, PCG32 -> PCG, pcg32_dxsm -> PCG, pcg32_xsl_rr -> PCG, pcg64_64 -> PCG, PCG64 XSL-RR -> PCG, Philox2x32 -> Philox, Philox32 -> Philox, ranval -> Jenkins small fast generator, ranval64 -> Jenkins small fast generator, rwc16446 -> multiply-with-carry, rwc32 -> multiply-with-carry, rwc32sm -> multiply-with-carry, rwc32u48 -> multiply-with-carry, rwc4157 -> multiply-with-carry, rwc64 -> multiply-with-carry, rwc64large -> multiply-with-carry, sezgin63 -> linear congruential generator, skiss32 -> KISS, skiss64 -> KISS, smwc16x8 -> multiply-with-carry, smwc192 -> multiply-with-carry, smwc192lux -> multiply-with-carry, smwc24 -> multiply-with-carry, smwc48 -> multiply-with-carry, smwc48lux -> multiply-with-carry, smwc8x16 -> multiply-with-carry, smwc96 -> multiply-with-carry, SplitMix32 -> SplitMix, splitmix32cbc -> SplitMix, splitmix63 -> SplitMix, splitmix_g1 -> SplitMix, swblux -> RANLUX, swblux64 -> RANLUX, Threefry2x64 -> Threefry, wich2006 -> Wichmann-Hill, xkiss16_awc -> KISS, xkiss16sh_awc -> KISS, xkiss32_awc -> KISS, xkiss32_awc_rot -> KISS, xkiss32sh_awc -> KISS, xkiss64_awc -> KISS, xkiss8_awc -> KISS, xorgens1024 -> Xorgens, xorgens256 -> Xorgens, xorgens512 -> Xorgens, xoroshiro128aox -> xoroshiro, xoroshiro128pp_vec -> xoroshiro, xoroshiro48w16ppp -> xoroshiro, xoroshiro48w8ppp -> xoroshiro, xoroshiro64aox -> xoroshiro, xoroshiro64w16pp -> xoroshiro, xorshift-k4 -> xorshift, xorshift-k5 -> xorshift, xorshift128rp -> xorshift, xorshift192 -> xorshift, xorshift256 -> xorshift, xorshift320 -> xorshift, xorwow_mod -> xorwow, xorwow_w64 -> xorwow, xoshiro128aox -> xoshiro256**, xoshiro256pp_mod -> xoshiro256++.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 13.
- Left for you in the Inbox: 208 (208 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ChaCha8Rand.
- Folded into an existing answer as an alias (66): Park–Miller generator -> Park-Miller minimal standard, ANSI X9.31 PRNG -> ANSI X9.17 PRNG, FIPS 186-2 PRNG -> FIPS 186 PRNG, a5rand32 -> a5rand, a5rand32w -> a5rand, a5randw -> a5rand, ara64 -> ara32, arx64 -> arx32, arxfw16ex2 -> arxfw16, arxfw32 -> arxfw16, arxfw64 -> arxfw16, arxfw8 -> arxfw16, arxfw8ex2 -> arxfw8ex, arxfw8ex3 -> arxfw8ex, biski16_alt -> biski16, biski16_mul -> biski16, biski32_alt -> biski32, biski64_alt -> biski64, biski64_mul -> biski64, biski64sh -> biski64, biski8_alt -> biski8, biski8_mul -> biski8, ghsc64_mod -> ghsc64, ghsc64_old -> ghsc64, GJrand16 -> GJrand64, GJrand32 -> GJrand64, GJrand8 -> GJrand64, komirand16 -> komirand, komirand16w -> komirand, komirand32 -> komirand, komirand32w -> komirand, komirandw -> komirand, LFIB4 u64 -> LFIB4, mwc128x_32 -> mwc128x, MWC64X_U31 -> MWC64X, MWC8222_V2 -> MWC256, romuduojrw -> RomuDuoJr, superduper64 -> Super-Duper, SuperDuper96 -> Super-Duper, trivium32 -> Trivium, trivium64 -> Trivium, tychei64w -> Tyche-i, ultra64 -> ultra, xabc16 -> xabc8, xabc32 -> xabc8, xabc64 -> xabc8, xormix64 -> xormix32, xormix64ctr -> xormix32, xorrot128mn -> xorrot128, xorrot128w32 -> xorrot128, xorrot128w32mrt -> xorrot128, xorrot160 -> xorrot128, xorrot24 -> xorrot128, xorrot256 -> xorrot128, xorrot256mrt -> xorrot128, xorrot32 -> xorrot128, xorrot320 -> xorrot128, xorrot512 -> xorrot128, xorrot512mrt -> xorrot128, xorrot64 -> xorrot128, xorrot64mn -> xorrot128, xorrot64mrt -> xorrot128, xorrot64w16 -> xorrot128, xorrot64w16nn -> xorrot128, xorrot64w32 -> xorrot128, xorrot64w32mn -> xorrot128.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/pseudorandom-number-generator.md: 50.
- Left for you in the Inbox: 91 (91 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

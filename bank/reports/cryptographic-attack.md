# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: attack, cryptanalysis, cipher.

## cryptographic-attack

73 candidates; 20 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| side-channel attack | 19 | 1966 | 576 | 1.00 | off-by-one | counts | npe | — |
| Timing attack | 2 | 414 | 267 | 0.94 | off-by-one | counts | npe | — |
| Spectre ⚠ counts said npe | 35 | 69 | 120 | 0.83 | race | judge (override) | race | — |
| brute force | 1 | 113 | 203 | 0.78 | npe | counts | off-by-one | — |
| BREACH | 1 | 36 | 587 | 0.73 | npe | counts | leak | — |
| power analysis ⚠ counts said npe | 0 | 419 | 73 | 0.71 | race | judge (override) | race | — |
| Meltdown ⚠ counts said npe | 4 | 20 | 52 | 0.69 | race | judge (override) | race | — |
| differential cryptanalysis | 0 | 405 | 51 | 0.68 | npe | counts | npe | — |
| correlation attack ⚠ counts said npe | 0 | 215 | 57 | 0.65 | race | judge (override) | race | — |
| Cache attack ⚠ counts said npe | 0 | 159 | 49 | 0.62 | race | judge (override) | race | — |
| known-plaintext attack | 1 | 47 | 43 | 0.61 | npe | counts | npe | — |
| linear cryptanalysis | 0 | 290 | 22 | 0.60 | npe | counts | npe | — |
| collision attack | 0 | 268 | 22 | 0.60 | npe | counts | npe | — |
| cold boot attack | 3 | 40 | 9 | 0.58 | npe | counts | leak | — |
| chosen-ciphertext attack | 0 | 122 | 37 | 0.58 | npe | counts | npe | — |
| bit-flipping attack ⚠ counts said npe | 0 | 80 | 51 | 0.57 | race | judge (override) | race | — |
| dictionary attack | 0 | 97 | 41 | 0.57 | npe | counts | off-by-one | — |
| downgrade attack | 1 | 26 | 22 | 0.53 | leak | counts | race | — |
| CRIME | 0 | 15 | 99 | 0.51 | leak | counts | leak | — |
| preimage attack | 0 | 155 | 11 | 0.51 | leak | counts | race | — |
| meet-in-the-middle attack | 0 | 149 | 11 | 0.51 | leak | counts | npe | — |
| cube attack ⚠ counts said leak | 0 | 143 | 8 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| ciphertext-only attack | 0 | 31 | 23 | 0.46 | leak | counts | npe | — |
| frequency analysis ⚠ counts said leak | 0 | 18 | 35 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| boomerang attack | 0 | 79 | 8 | 0.45 | leak | counts | race | — |
| related-key attack ⚠ counts said leak | 0 | 97 | 4 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| oracle attack | 0 | 35 | 11 | 0.42 | leak | counts | leak | — |
| differential fault analysis | 0 | 47 | 6 | 0.40 | leak | counts | race | — |
| impossible differential cryptanalysis ⚠ counts said leak | 0 | 110 | 2 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| slide attack | 0 | 36 | 7 | 0.39 | leak | counts | race | — |
| integral cryptanalysis ⚠ counts said leak | 0 | 37 | 3 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| birthday attack ⚠ counts said race | 0 | 20 | 4 | 0.32 | off-by-one | judge (override) | off-by-one | — |
| differential-linear attack | 0 | 27 | 2 | 0.30 | race | counts | race | — |
| Wiener's attack | 0 | 14 | 4 | 0.29 | race | counts | leak | — |
| rainbow table | 0 | 9 | 6 | 0.29 | off-by-one | judge | off-by-one | — |
| Truncated differential cryptanalysis | 0 | 17 | 2 | 0.27 | race | counts | heisenbug | — |
| MDS attack | 2 | 0 | 5 | 0.26 | heisenbug | judge | heisenbug | — |
| rotational cryptanalysis | 0 | 19 | 1 | 0.25 | race | counts | heisenbug | — |
| interpolation attack | 0 | 18 | 1 | 0.24 | race | counts | heisenbug | — |
| rebound attack | 0 | 33 | 0 | 0.23 | race | counts | heisenbug | — |
| padding oracle attack ⚠ counts said heisenbug | 0 | 10 | 1 | 0.21 | npe | judge (override) | npe | — |
| Time/memory/data tradeoff attack | 0 | 9 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Terrapin attack | 0 | 3 | 3 | 0.19 | race | judge | race | — |
| random number generator attack | 0 | 3 | 3 | 0.19 | race | judge | race | — |
| Unknown key-share attack | 0 | 6 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| VMSCAPE attack | 3 | 0 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| biclique attack | 0 | 5 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| higher-order differential cryptanalysis | 0 | 5 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| FREAK | 0 | 1 | 3 | 0.15 | race | judge | race | — |
| POODLE | 0 | 1 | 3 | 0.15 | race | judge | race | — |
| length extension attack | 0 | 3 | 1 | 0.14 | npe | judge | npe | — |
| TAA attack | 2 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| BHI attack | 2 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| pre-play attack | 0 | 2 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Coppersmith's attack | 0 | 1 | 1 | 0.10 | leak | judge | leak | — |
| partitioning cryptanalysis | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Fluhrer, Mantin and Shamir attack | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| acoustic cryptanalysis | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| 3-subset meet-in-the-middle attack | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| XSL attack | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Davies attack | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| mod n cryptanalysis | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Kasiski examination | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| partial-matching meet-in-the-middle attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bar mitzvah attack | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| black-bag cryptanalysis | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| DROWN attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lucky Thirteen attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| small subgroup confinement attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| known-key distinguishing attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turingery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rubber-hose cryptanalysis | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| gardening (cryptanalysis) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): frequency analysis (counts said leak, now off-by-one), birthday attack (counts said race, now off-by-one), padding oracle attack (counts said heisenbug, now npe), power analysis (counts said npe, now race), related-key attack (counts said leak, now heisenbug), impossible differential cryptanalysis (counts said leak, now heisenbug), integral cryptanalysis (counts said leak, now heisenbug), cube attack (counts said leak, now heisenbug), correlation attack (counts said npe, now race), Cache attack (counts said npe, now race), Spectre (counts said npe, now race), bit-flipping attack (counts said npe, now race), Meltdown (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cryptographic-attack
_Name a cryptographic attack_

Works on my machine:
- [ ] Kasiski examination
- [ ] rubber-hose cryptanalysis
- [ ] biclique attack
- [ ] black-bag cryptanalysis
- [ ] gardening (cryptanalysis)
- [ ] Turingery
- [ ] XSL attack
- [ ] Unknown key-share attack
- [ ] Wiener's attack
- [ ] Cold boot attack
- [ ] Truncated differential cryptanalysis
- [ ] other: 

Bit Flip:
- [ ] acoustic cryptanalysis
- [ ] black-bag cryptanalysis
- [ ] Bar mitzvah attack
- [ ] Terrapin attack
- [ ] cube attack
- [ ] Time/memory/data tradeoff attack
- [ ] Truncated differential cryptanalysis
- [ ] Wiener's attack
- [ ] Turingery
- [ ] Unknown key-share attack
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 761 |
| harvest | done | 1031 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 50 |
| merge | done | 10 |
| obvious | done | 25 |
| recall | failed | 68 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: TAA attack (I cannot confirm a named cryptanalysis method called TAA attack exists in any source; the rule says to reject when unsure.), man-in-the-middle (Scope Out rules a generic MITM threat out unless it has a crypto-specific name. The scope's example list puts it at Off-by-one, which conflicts with its own Out ruling; the Out ruling decides membership, so it is rejected and the conflict should be flagged to the owner. Tier is plausible for a widely known term.).

## Pipeline report

Generated 2026-11-28 19:43 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cryptographic-attack.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Bar mitzvah attack; Kasiski examination, rubber-hose cryptanalysis, black-bag cryptanalysis): the owner vets them
- scripts/bank/obvious-draft/cryptographic-attack.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 67, pass B kept 75 of 1668 harvested lines |
| obvious coverage | PASS | 24/24 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Sandwich attack (design/recall/cryptographic-attack-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 62/102 answers have a verified link (61%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 102 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 12 | 12 |
| Race condition | 30 | 30 |
| Heisenbug | 36 | 36 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cryptographic-attack
_Name a cryptographic attack_

Works on my machine:
- [ ] Kasiski examination
- [ ] rubber-hose cryptanalysis
- [ ] biclique attack
- [ ] black-bag cryptanalysis
- [ ] gardening (cryptanalysis)
- [ ] Turingery
- [ ] XSL attack
- [ ] Unknown key-share attack
- [ ] Wiener's attack
- [ ] Cold boot attack
- [ ] Truncated differential cryptanalysis
- [ ] other: 

Bit Flip:
- [ ] acoustic cryptanalysis
- [ ] black-bag cryptanalysis
- [ ] Bar mitzvah attack
- [ ] Terrapin attack
- [ ] cube attack
- [ ] Time/memory/data tradeoff attack
- [ ] Truncated differential cryptanalysis
- [ ] Wiener's attack
- [ ] Turingery
- [ ] Unknown key-share attack
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 761 |
| harvest | done | 1031 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 50 |
| merge | done | 10 |
| obvious | done | 25 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 36 |
| precision | done | 48 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Sandwich attack.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:07 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Hill climbing cryptanalysis (Descriptive phrase for applying the generic hill-climbing optimisation technique to ciphers, not a named attack of its own. No source line names it.))

- Accepted into their suggested tiers as (auto), no source names them (6): Banburismus, Second-preimage attack, Baby-step giant-step, Fermat's factorization attack, ROBOT attack, Triple handshake attack.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:11 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Hill climbing cryptanalysis (Generic optimisation technique for classical ciphers, not a distinct named attack in the literature; no article or source, unsure it exists as a named attack.))

- Accepted into their suggested tiers as (auto), no source names them (10): Adaptive chosen-ciphertext attack, Cross-protocol attack, Electromagnetic attack, Known-key attack, Power analysis attack, AlFardan RC4 attack, Fluhrer-Mantin-Shamir attack, Mantin attack, Paul-Preneel attack, TIME.
- Folded into an existing answer as an alias (2): Adaptive chosen-plaintext attack -> chosen-plaintext attack, Lunchtime attack -> chosen-ciphertext attack.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 4.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Hill climbing cryptanalysis, SSL stripping, Zygalski sheets.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Algebraic attack, Bicycle attack, Cache timing attack, Coppersmith's method, Distinguishing attack, GoFetch, KRACK, Pohlig–Hellman algorithm, Reflection attack, TLBleed.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:53 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): ROCA, Traffic analysis, EFAIL.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:19 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Lucky Microseconds (Variant/alias of the Lucky Thirteen attack family (Lucky Microseconds is a related-named 2015 attack on s2n/timing); not clearly a distinct widely named entry, unsure it stands alone.); Wang's attack (Generic name for Wang et al.'s MD5/SHA-1 collision work; not the name used in the literature, which is usually 'Wang's attack on MD5' or collision attack; too vague.); compression oracle attack (Generic description of the CRIME/BREACH class rather than a distinct name; the named attacks CRIME and BREACH are the proper entries.))

- Accepted into their suggested tiers as (auto), no source names them (24): Bernstein's cache-timing attack, Flush+Flush, Frey-Rück attack, HEIST, Joux's multicollision attack, Kelsey-Schneier second-preimage attack, MOV attack, PTW attack, Pollard's p-1 algorithm, Raccoon attack, SLOTH, Zombie POODLE, chopchop attack, correlation power analysis, crib dragging, expandable message attack, forbidden attack, generalized birthday attack, Herding attack, Identical-prefix collision attack, Lattice attack, Nonce reuse attack, Template attack, Zero-correlation linear cryptanalysis.
- Folded into an existing answer as an alias (3): Oechslin's rainbow table tradeoff -> rainbow table, Vaudenay's padding oracle attack -> padding oracle attack, Twist attack -> invalid curve attack.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:02 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (37): Smart's attack, Multicollision attack, ALPACA, BHT algorithm, BIAS, BLUFFS, Beullens' attack, Castryck-Decru attack, Evict+Reload, Friedman test, Grover's algorithm, Herivel tip, KNOB attack, KyberSlash, LadderLeak, Minerva, PortSmash, Shor's algorithm, TPM-Fail, clock method, dual attack, fast correlation attack, fault sensitivity analysis, General number field sieve, glitch attack, Grill method, Guess-and-determine attack, Ineffective fault attack, Information set decoding, Invisible salamanders, Long message second preimage attack, Partitioning oracle attack, Persistent fault analysis, Primal attack, Rodding, Safe-error attack, Statistical ineffective fault attack.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-attack.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: elliptic.

## elliptic-curve

15 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| P-256 | 0 | 4 | 16 | 0.80 | npe | counts | off-by-one | — |
| Curve25519 | 0 | 5 | 9 | 0.80 | off-by-one | judge | off-by-one | — |
| secp256k1 | 0 | 3 | 10 | 0.74 | npe | counts | off-by-one | — |
| BLS12-381 | 0 | 4 | 4 | 0.68 | npe | judge | npe | — |
| Curve448 | 0 | 5 | 3 | 0.64 | npe | judge | npe | — |
| FourQ | 0 | 1 | 1 | 0.29 | womm | pin | heisenbug | — |
| P-384 | 0 | 0 | 2 | 0.19 | off-by-one | judge | off-by-one | — |
| BN254 | 0 | 0 | 1 | 0.12 | leak | judge | leak | — |
| Grumpkin | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| BLS12-377 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BLS24-315 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BLS24-317 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BW6-633 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| BW6-761 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stark curve | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## elliptic-curve
_Name an elliptic curve_

Works on my machine:
- [ ] Grumpkin
- [ ] FourQ
- [ ] Stark curve
- [ ] Curve25519
- [ ] secp256k1
- [ ] BN254
- [ ] other: 

Bit Flip:
- [ ] BW6-633
- [ ] BLS24-317
- [ ] BW6-761
- [ ] STARK curve
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 1 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 5 |
| obvious | done | 7 |
| recall | failed | 68 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:44 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/elliptic-curve.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (BW6-633; Grumpkin, FourQ, Stark curve): the owner vets them
- scripts/bank/obvious-draft/elliptic-curve.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 15 of 180 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/elliptic-curve-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 15/68 answers have a verified link (22%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 9 | 9 |
| Race condition | 19 | 19 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## elliptic-curve
_Name an elliptic curve_

Works on my machine:
- [ ] Grumpkin
- [ ] FourQ
- [ ] Stark curve
- [ ] Curve25519
- [ ] secp256k1
- [ ] BN254
- [ ] other: 

Bit Flip:
- [ ] BW6-633
- [ ] BLS24-317
- [ ] BW6-761
- [ ] STARK curve
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 1 |
| filter | done | 36 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 5 |
| obvious | done | 7 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 21 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:09 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): ANSSI FRP256v1, E-222, M-511, NIST P-224.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/elliptic-curve.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:02 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): sect163r1, secp160k1, secp160r1, secp160r2, GC256A, GC256B, GC256C, GC256D, GC512A, GC512B, GC512C.
- Folded into an existing answer as an alias (6): brainpoolP256r1tls13 -> brainpoolP256r1, brainpoolP384r1tls13 -> brainpoolP384r1, x25519 -> Curve25519, x448 -> Curve448, curveSM2 -> SM2, Ed448-Goldilocks -> Curve448.
- Rejected to design/inbox-rejected/elliptic-curve.md: 97.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:53 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elliptic-curve.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:24 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): BLS48-581, BN462, Bandersnatch, CP6-782, Curve3617, Curve9767, Ed-on-BLS12-377, MNT4-298, MNT6-298, Tweedledee, Tweedledum, id-GostR3410-2001-CryptoPro-A-ParamSet, id-tc26-gost-3410-2012-256-paramSetA, prime192v2, prime239v1, secp112r1, secq256k1.
- Folded into an existing answer as an alias (1): Wei25519 -> Curve25519.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elliptic-curve.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:05 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): BLS12-383 (No source; I know BLS12-381 and BLS12-377, not a standard BLS12-383. Unsure it exists.); wapip192v1 (No source; I know the Chinese WAPI curve as a 192-bit curve but not this name, so I can't confirm it exists.))

- Accepted into their suggested tiers as (auto), no source names them (35): BLS12-446, BLS12-461, BLS24-479, BN-P638, EcGFp5, FP256BN, FP512BN, Fp254BNb, GLS254, Oakley-EC2N-3, Oakley-EC2N-4, brainpoolP160t1, brainpoolP192t1, brainpoolP224t1, brainpoolP320t1, do255e, do255s, id-GostR3410-2001-CryptoPro-B-ParamSet, id-GostR3410-2001-CryptoPro-C-ParamSet, id-tc26-gost-3410-2012-512-paramSetA, id-tc26-gost-3410-2012-512-paramSetB, id-tc26-gost-3410-2012-512-paramSetC, jq255e, jq255s, NUMSP256D1, NUMSP256T1, NUMSP384D1, NUMSP384T1, NUMSP512D1, NUMSP512T1, wap-wsg-idm-ecid-wtls1, wap-wsg-idm-ecid-wtls12, wap-wsg-idm-ecid-wtls7, wap-wsg-idm-ecid-wtls8, wap-wsg-idm-ecid-wtls9.
- Folded into an existing answer as an alias (1): BN(2,254) -> BN254.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elliptic-curve.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): BN-P256 -> FP256BN.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elliptic-curve.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

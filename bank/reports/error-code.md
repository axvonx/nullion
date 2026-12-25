# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: error correction, error detection, checksum, CRC, parity.

## error-code

58 candidates; 20 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Parity bit | 183 | 3511 | 4274 | 1.00 | off-by-one | counts | off-by-one | — |
| Reed–Solomon error correction | 5 | 64 | 239 | 0.94 | off-by-one | counts | npe | — |
| Low-density parity-check code ⚠ counts said npe | 0 | 846 | 1072 | 0.80 | race | judge (override) | race | — |
| Polar code ⚠ counts said npe | 0 | 106 | 301 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Cyclic redundancy check | 4 | 17 | 85 | 0.76 | npe | counts | off-by-one | — |
| Convolutional code ⚠ counts said npe | 0 | 69 | 136 | 0.71 | race | judge (override) | race | — |
| Hamming code | 2 | 24 | 51 | 0.69 | npe | counts | off-by-one | — |
| BCH code | 0 | 48 | 97 | 0.65 | npe | counts | leak | — |
| Turbo code ⚠ counts said leak | 0 | 23 | 46 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| Reed–Muller code | 0 | 10 | 67 | 0.50 | leak | counts | leak | — |
| PAC code ⚠ counts said leak | 0 | 5 | 22 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Repetition code ⚠ counts said leak | 0 | 2 | 41 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| Turbo product code ⚠ counts said leak | 0 | 12 | 4 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| CRC-32 | 1 | 8 | 1 | 0.32 | off-by-one | judge | off-by-one | — |
| Locally recoverable code | 0 | 1 | 38 | 0.32 | race | counts | heisenbug | — |
| Constant-weight code | 0 | 3 | 11 | 0.29 | race | counts | heisenbug | — |
| Hadamard code | 0 | 3 | 11 | 0.29 | race | counts | leak | — |
| Fountain code | 0 | 3 | 10 | 0.29 | womm | pin | race | — |
| Binary Golay code | 0 | 4 | 7 | 0.28 | npe | judge | npe | — |
| Repeat-accumulate code | 0 | 4 | 6 | 0.27 | heisenbug | judge | heisenbug | — |
| Folded Reed–Solomon code | 0 | 1 | 11 | 0.23 | race | counts | heisenbug | — |
| Locally decodable code | 0 | 0 | 25 | 0.23 | race | counts | heisenbug | — |
| Sparse graph code | 0 | 1 | 9 | 0.22 | heisenbug | judge | heisenbug | — |
| Zigzag code | 0 | 2 | 4 | 0.21 | heisenbug | judge | heisenbug | — |
| Locally testable code | 0 | 0 | 18 | 0.21 | heisenbug | counts | heisenbug | — |
| Expander code | 0 | 0 | 17 | 0.20 | heisenbug | counts | heisenbug | — |
| Long code | 0 | 0 | 17 | 0.20 | heisenbug | counts | heisenbug | — |
| AN codes | 0 | 5 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Cksum | 4 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Coset code | 0 | 0 | 11 | 0.17 | heisenbug | counts | race | — |
| Permutation code | 0 | 0 | 11 | 0.17 | heisenbug | counts | heisenbug | — |
| Fletcher's checksum | 0 | 2 | 2 | 0.17 | leak | judge | leak | — |
| Internet checksum | 0 | 6 | 0 | 0.17 | race | judge | race | — |
| Tornado code | 0 | 1 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Alternant code | 0 | 0 | 8 | 0.15 | heisenbug | judge | heisenbug | — |
| Berger code | 0 | 4 | 0 | 0.14 | npe | judge | npe | — |
| Preparata code | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Rank error-correcting code | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Verhoeff algorithm | 0 | 0 | 3 | 0.10 | womm | pin | npe | — |
| Serial concatenated convolutional code | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Lexicographic code | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Multidimensional parity-check code | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Delsarte–Goethals code | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Adler-32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BSD checksum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Damm algorithm | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Hagelbarger code | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Justesen code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Longitudinal redundancy check ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luhn algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Luhn mod N algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parvaresh–Vardy code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Srivastava code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transverse redundancy check ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC-32C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSV checksum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISBN check digit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cross-interleaved Reed–Solomon coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Convolutional code (counts said npe, now race), Low-density parity-check code (counts said npe, now race), Polar code (counts said npe, now heisenbug), Repetition code (counts said leak, now off-by-one), Turbo code (counts said leak, now heisenbug), Turbo product code (counts said leak, now heisenbug), PAC code (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## error-code
_Name an error-detecting or error-correcting code_

Works on my machine:
- [ ] Turbo code
- [ ] Fountain code
- [ ] Expander code
- [ ] Verhoeff algorithm
- [ ] Damm algorithm
- [ ] Berger code
- [ ] CRC-32C
- [ ] Reed-Solomon
- [ ] Internet checksum
- [ ] other: 

Bit Flip:
- [ ] Hagelbarger code
- [ ] Srivastava code
- [ ] Justesen code
- [ ] Long code
- [ ] Preparata code
- [ ] Internet checksum
- [ ] CRC-32C
- [ ] Turbo code
- [ ] Reed-Solomon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 50 |
| harvest | done | 12 |
| filter | done | 102 |
| compare | done | 0 |
| escalate | done | 46 |
| merge | done | 11 |
| obvious | done | 21 |
| recall | failed | 102 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:46 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/error-code.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Hagelbarger code; Verhoeff algorithm, Damm algorithm, Fountain code): the owner vets them
- scripts/bank/obvious-draft/error-code.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 61, pass B kept 55 of 2373 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/error-code-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 52/87 answers have a verified link (60%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 87 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 5 | 5 |
| Race condition | 18 | 18 |
| Heisenbug | 47 | 47 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## error-code
_Name an error-detecting or error-correcting code_

Works on my machine:
- [ ] Turbo code
- [ ] Fountain code
- [ ] Expander code
- [ ] Verhoeff algorithm
- [ ] Damm algorithm
- [ ] Berger code
- [ ] CRC-32C
- [ ] Reed-Solomon
- [ ] Internet checksum
- [ ] other: 

Bit Flip:
- [ ] Hagelbarger code
- [ ] Srivastava code
- [ ] Justesen code
- [ ] Long code
- [ ] Preparata code
- [ ] Internet checksum
- [ ] CRC-32C
- [ ] Turbo code
- [ ] Reed-Solomon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 50 |
| harvest | done | 12 |
| filter | done | 102 |
| compare | done | 0 |
| escalate | done | 46 |
| merge | done | 11 |
| obvious | done | 21 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 31 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): CRC-16-CCITT, CRC-12.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/error-code.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Algebraic geometry code, Binary Goppa code, Linear code, Perfect code, Serially concatenated convolutional codes.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/error-code.md: 11.
- Left for you in the Inbox: 14 (13 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:18 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ISO/IEC 7064.
- Folded into an existing answer as an alias (2): Fletcher-4 -> Fletcher's checksum, Fletcher-8 -> Fletcher's checksum.
- Rejected to design/inbox-rejected/error-code.md: 3.
- Left for you in the Inbox: 10 (9 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Bacon–Shor code, CCIR 476, CSS code, Cyclic code, Even-weight code, Five-qubit error-correcting code, Gottesman–Kitaev–Preskill code, Hexacode, Lifted-product code, Online codes, Quantum convolutional code, Shor code, Space-time trellis code, Stabilizer code, Steane code, Sudoku code, Surface code, Two-out-of-five code.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/error-code.md: 4.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:54 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 0/2; flagged (stayed in the Inbox): Chipkill (Chipkill is IBM's name for an ECC memory technique/implementation (a SDDC scheme built on symbol-based codes), not a named code itself; it's a product/technology name for a memory protection feature. Listed on Wikipedia category, but it is a system feature rather than a code. Tier 'Memory leak' (systems/domain people) would fit if kept.); Snake-in-the-box code (Snake-in-the-box is a graph theory/coding concept (longest induced path in a hypercube), related to Gray-code-like error-detecting codes in its article, but it is a combinatorial problem and not a named error-detecting scheme used as such; the article resolves to Gray code, which is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/error-code.md: 5.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:25 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): Bose-Lin code, CUSIP check digit, Cauchy Reed-Solomon code, Concatenated code, Duo-binary turbo code, EAN-13 check digit, IBAN check digits, Knuth balanced code, Punctured convolutional code, Recursive systematic convolutional code, Tail-biting convolutional code, Two-rail code, VIN check digit.
- Folded into an existing answer as an alias (3): CRC-64/ECMA-182 -> CRC-64, Extended Golay code -> binary Golay code, RaptorQ -> Raptor code.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/error-code.md: 1.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:07 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/error-code.md: 1.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:05 UTC (Sonnet; its 18 unsure to Opus, which answered 18; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (52): Chipkill, ABA routing number check digit, BASE-R FEC, CRC-15-CAN, CRC-16/DNP, CRC-16/MODBUS, CRC-16/XMODEM, CRC-32/BZIP2, CRC-32/MPEG-2, CRC-32Q, CRC-64/XZ, CRC-8/AUTOSAR, CRC-8/MAXIM-DOW, Clay code, DNA Fountain, EVENODD, G.709 FEC, HEDGES, Helberg code, ISIN check digit, ISO 6346 check digit, ISO 7064 MOD 11-10, ISO 7064 MOD 11-2, ISO 7064 MOD 37,36, ISO 7064 MOD 97-10, ISSN check digit, KP4 FEC, KR4 FEC, LDPC-Staircase, LDPC-Triangle, Liberation code, marker code, Moore code, regenerating code, Row-Diagonal Parity, STAR code, Sliding Window RLC, Tenengolts code, UPC check digit, Varshamov-Tenengolts code, watermark code, X-Code, Zipper code, bivariate bicycle code, cFEC, cat code, color code, oFEC, random linear network coding, residue code, spinal codes, toric code.
- Folded into an existing answer as an alias (1): CRC-16/ARC -> CRC-16.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/error-code.md: 1.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/error-code.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

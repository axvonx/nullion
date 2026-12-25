# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: floating point, float.

## floating-point-format

17 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| posit | 1 | 48 | 302 | 0.80 | womm | pin | leak | — |
| binary64 | 0 | 4 | 13 | 0.77 | npe | counts | off-by-one | — |
| binary32 | 0 | 2 | 17 | 0.67 | npe | counts | off-by-one | — |
| unum | 0 | 4 | 4 | 0.62 | race | judge | race | — |
| binary16 | 1 | 2 | 8 | 0.58 | off-by-one | judge | off-by-one | — |
| bfloat16 | 0 | 0 | 40 | 0.40 | leak | counts | npe | — |
| TF32 | 0 | 1 | 3 | 0.36 | leak | judge | leak | — |
| decimal64 | 0 | 3 | 0 | 0.34 | leak | judge | leak | — |
| binary128 | 0 | 1 | 2 | 0.32 | leak | judge | leak | — |
| DLFloat | 0 | 1 | 0 | 0.17 | bitflip | pin | heisenbug | — |
| binary256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| decimal32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| decimal128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| x87 extended | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| IBM HFP | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Microsoft Binary Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VAX F_floating ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## floating-point-format
_Name a floating-point format_

Works on my machine:
- [ ] IBM HFP
- [ ] x87 extended
- [ ] decimal32
- [ ] posit
- [ ] unum
- [ ] IBM hexadecimal floating point
- [ ] other: 

Bit Flip:
- [ ] Microsoft Binary Format
- [ ] binary256
- [ ] unum
- [ ] Octuple-precision floating-point format
- [ ] DLFloat
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 14 |
| filter | done | 31 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 6 |
| obvious | done | 7 |
| recall | failed | 142 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:51 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/floating-point-format.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (DLFloat; posit, IBM HFP, x87 extended): the owner vets them
- scripts/bank/obvious-draft/floating-point-format.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 17 of 73 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/floating-point-format-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 29/59 answers have a verified link (49%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 8 | 8 |
| Race condition | 17 | 17 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## floating-point-format
_Name a floating-point format_

Works on my machine:
- [ ] IBM HFP
- [ ] x87 extended
- [ ] decimal32
- [ ] posit
- [ ] unum
- [ ] IBM hexadecimal floating point
- [ ] other: 

Bit Flip:
- [ ] Microsoft Binary Format
- [ ] binary256
- [ ] unum
- [ ] Octuple-precision floating-point format
- [ ] DLFloat
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 14 |
| filter | done | 31 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 6 |
| obvious | done | 7 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 13 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): FP8.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/floating-point-format.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): PMBus Linear-11, FP4, FP6.
- Folded into an existing answer as an alias (8): x87 80-bit extended precision -> x87 extended, Quadruple precision -> binary128, __hip_fp8_e4m3 -> FP8 E4M3, __hip_fp8_e5m2 -> FP8 E5M2, x87 extended precision -> x87 extended, float16 -> binary16, float32 -> binary32, float64 -> binary64.
- Rejected to design/inbox-rejected/floating-point-format.md: 6.
- Left for you in the Inbox: 6 (3 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): IEEE 754-2008 binary256, Double-extended.
- Folded into an existing answer as an alias (4): IEEE 754-2008 binary128 -> binary128, IEEE 754-2008 binary16 -> binary16, IEEE 754-2008 decimal32 -> decimal32, IEEE 754-2008 decimal64 -> decimal64.
- Rejected to design/inbox-rejected/floating-point-format.md: 14.
- Left for you in the Inbox: 19 (4 unsure, 15 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): s10e5, Binary Integer Decimal.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/floating-point-format.md: 1.
- Left for you in the Inbox: 18 (3 unsure, 15 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:54 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Minifloat, Largenum.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/floating-point-format.md: 1.
- Left for you in the Inbox: 15 (0 unsure, 0 proposed aliases, 15 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:26 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 4/8; flagged (stayed in the Inbox): takum (Takum is a tapered-precision number format and an alternative to posits, not strictly floating point. It is a real format with a Wikipedia article, but its logarithmic representation puts it outside the floating-point category.); Java BigDecimal (A library class for arbitrary-precision decimals, not a fixed floating-point format. It is an API type, not a format.); Python decimal (A module and context-based arbitrary-precision implementation, not a named bit-layout format. It is a library binding, which the Out rules exclude.); .NET decimal (A language data type (System.Decimal) that maps to a 128-bit decimal format; it is a type binding, not a named format of its own.))

- Accepted into their suggested tiers as (auto), no source names them (4): E8M0, Flexpoint, RGB9E5, decimal256.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/floating-point-format.md: 2.
- Left for you in the Inbox: 20 (5 unsure, 0 proposed aliases, 15 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:06 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): .NET decimal, Java BigDecimal, Python decimal, binary80, takum, 20e4 depth float, AMD Am9511 floating point, Atari BCD floating point, BBC BASIC floating point, FP6 E2M3, FP6 E3M2, FP8 E3M4, FP8 E4M3FNUZ, FP8 E5M2FNUZ, HFP8, HP Saturn BCD float, HP-41 BCD float, HiFloat8, IBM 1620 floating point, IBM 704 floating point, Itanium 82-bit register format, Locomotive BASIC 40-bit float, MIL-STD-1750A 48-bit extended, Microsoft Binary Floating-Point (MSFP), MSX BASIC BCD float, Motorola 68881 packed decimal real, PDP-11 FP11 floating-point format, SHARC 40-bit extended float, Sinclair ZX Spectrum 5-byte float, TI-83 BCD float, TI-89 SMAP II BCD float, TI-99/4A radix-100 float, TMS320C3x floating point, Unsigned 10-bit float, Unsigned 11-bit float, Wozniak 6502 floating point, Xbox 360 7e3 float, Triple-double.
- Folded into an existing answer as an alias (3): FP10 -> R11G11B10F, FP11 -> R11G11B10F, Radiance XYZE -> Radiance RGBE.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (3): Applesoft BASIC floating point -> Microsoft Binary Format, Commodore BASIC 40-bit float -> Microsoft Binary Format, Commodore BASIC floating point -> Microsoft Binary Format.
- Rejected to design/inbox-rejected/floating-point-format.md: 4.
- Left for you in the Inbox: 21 (3 unsure, 3 proposed aliases, 15 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Microsoft Binary Floating-Point (MSFP).
- Folded into an existing answer as an alias (11): IEEE 754 binary32 (single precision) -> binary32, bfloat16 (HIP_R_16BF) -> bfloat16, FP6 E2M3 (HIP_R_6F_E2M3) -> FP6 E2M3, FP6 E3M2 (HIP_R_6F_E3M2) -> FP6 E3M2, FP8 E4M3 (HIP_R_8F_E4M3) -> FP8 E4M3, FP8 E4M3 FNUZ (HIP_R_8F_E4M3_FNUZ) -> FP8 E4M3FNUZ, FP8 E5M2 (HIP_R_8F_E5M2) -> FP8 E5M2, FP8 E5M2 FNUZ (HIP_R_8F_E5M2_FNUZ) -> FP8 E5M2FNUZ, Atari BASIC BCD floating point -> Atari BCD floating point, BBC BASIC 40-bit float -> BBC BASIC floating point, TMS320C4x 40-bit extended -> TMS320C3x floating point.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): binary80 -> x87 extended.
- Rejected to design/inbox-rejected/floating-point-format.md: 0.
- Left for you in the Inbox: 11 (0 unsure, 4 proposed aliases, 7 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

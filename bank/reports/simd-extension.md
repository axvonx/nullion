# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: SIMD, vector, instruction.

## simd-extension

5 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SSE4A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AVX10.2 ⚠ no evidence | 0 | 2 | 1 | 0.00 | race | judge | race | — |
| I8MM ⚠ no evidence | 0 | 0 | 1 | 0.00 | heisenbug | judge | heisenbug | — |
| F16C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AVX512-BMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 3dnow!, altivec, avx, avx-512, avx-ifma, avx-ne-convert, avx-vnni, avx-vnni-int16, avx-vnni-int8, avx10, avx2, avx512-4fmaps, avx512-4vnniw, avx512bf16, avx512bitalg, avx512bw, avx512cd, avx512dq, avx512er, avx512f, avx512fp16, avx512ifma, avx512pf, avx512vbmi, avx512vbmi2, avx512vl, avx512vnni, avx512vp2intersect, avx512vpopcntdq, extended mmx, helium, hvx, lasx, lsx, mdmx, mmi, mmx, msa, neon, rvv, sse, sse2, sse3, sse4.1, sse4.2, sse5, ssse3, sve, sve2, vis, vsx, vxe, xop, xtheadvector

## simd-extension
_Name a SIMD extension_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 18 |
| filter | done | 120 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 1 |
| obvious | done | 21 |
| recall | failed | 103 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: SPE (Synergistic Processing Element is the name of Cell's core type, a processing element rather than an instruction-set extension. Processor and architecture names are out of scope.).

## Pipeline report

Generated 2026-11-29 02:36 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/simd-extension.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/simd-extension.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 3, pass B kept 2 of 1606 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/simd-extension-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 70/73 answers have a verified link (96%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 73 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 4 | 4 |
| Race condition | 18 | 18 |
| Heisenbug | 35 | 35 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## simd-extension
_Name a SIMD extension_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 18 |
| filter | done | 120 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 1 |
| obvious | done | 21 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:15 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): iWMMXt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/simd-extension.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): MIPS MDMX, MVI, MXU, PA-RISC MAX.
- Folded into an existing answer as an alias (2): MIPS SIMD -> MSA, SSE4 -> SSE4.2.
- Rejected to design/inbox-rejected/simd-extension.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Alpha MVI.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/simd-extension.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/simd-extension.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:01 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 0/1; flagged (stayed in the Inbox): DL Boost (DL Boost is Intel's marketing name for a bundle of AVX-512 features (VNNI, BF16), not its own named SIMD extension; the specific extensions are AVX-512 VNNI / AVX-VNNI, so it is an umbrella brand rather than a distinct instruction set entry.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/simd-extension.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:55 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 3/4; flagged (stayed in the Inbox): HiFi (HiFi (Cadence Tensilica HiFi) is a DSP core family, not a named SIMD extension; the only article is 'High fidelity', a namesake. No source line.))

- Accepted into their suggested tiers as (auto), no source names them (3): MIPS DSP ASE, Paired singles, RISC-V P extension.
- Folded into an existing answer as an alias (2): SVE2.1 -> SVE2, VMX128 -> AltiVec.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/simd-extension.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:17 UTC (Sonnet; its 31 unsure to Opus, which answered 31; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (11 more, 2 more flagged); flagged (stayed in the Inbox): Zvfbfwma (A single RISC-V vector BF16 widening multiply-add sub-extension; a narrow part of RVV, essentially one-off instruction support, not a standalone SIMD extension.); FEAT_SVE_AES (Arm feature flag for SVE2 AES instructions, an optional crypto sub-feature (scalar-style crypto, like AES-NI), not a SIMD extension; source line 'None'.); FEAT_DotProd (Arm feature flag for the dot-product instructions (SDOT/UDOT), a small extension of NEON rather than a named SIMD extension; the source line is 'None' so it shows nothing.); FEAT_RDM (Arm feature flag for rounding double multiply accumulate instructions (SQRDMLAH); a one-off instruction group, not a named SIMD extension; source line 'None'.); FEAT_FCMA (Arm architecture feature flag for complex number instructions (FCADD/FCMLA); a feature flag/subset of Advanced SIMD, not a standalone named SIMD extension; source line is 'None'.); FEAT_FHM (Arm feature flag for FP16 fused multiply-long instructions (FMLAL); a few instructions, not a named SIMD extension, and the FEAT_ name is a feature symbol.); Zvfhmin (Zvfhmin is a RISC-V sub-extension of V adding only half-precision vector conversion (FP16 to FP32). It is not a standalone SIMD extension but a data-type subset of RVV, so it is a variant of RVV rather than its own entry. The harvested source line reads 'None' and shows nothing, and the other evidence is only model memory.))

- Accepted into their suggested tiers as (auto), no source names them (24): ARMv6 SIMD, Double Hummer, ESP32-S3 PIE, FEAT_SVE_BitPerm, HPC-ACE, HPC-ACE2, LRBni, MAX-2, MXU2, QPX, SPE2, System/370 Vector Facility, VDSPv2, Vector Facility for z/Architecture, Vector-Enhancements Facility 2, Vector-Enhancements Facility 3, XCVsimd, XpulpNN, XpulpV2, Zve32f, Zve64f, Zve64x, iWMMXt2, MAX.
- Folded into an existing answer as an alias (2): MVE-F -> Helium, SVE2.2 -> SVE2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): 3DNow! Professional -> 3DNow!.
- Rejected to design/inbox-rejected/simd-extension.md: 12.
- Left for you in the Inbox: 10 (9 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): IBM 3090 Vector Facility -> System/370 Vector Facility.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/simd-extension.md: 8.
- Left for you in the Inbox: 1 (0 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Rejected from the simd-extension Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- AMX (suggested: leak) — AMX is a matrix/tile unit, explicitly out of scope.
- CLMUL (suggested: leak) — CLMUL is a scalar-style carry-less multiply, like PCLMULQDQ, out of scope.
- VPCLMULQDQ (suggested: race) — VPCLMULQDQ is a single instruction, vector form of PCLMULQDQ; out of scope.

## 2026-12-07

- FMA | Fused Multiply Add (suggested: leak) — FMA is fused multiply-add instructions, scalar/vector arithmetic extension, not itself a SIMD extension name per scope.
- AMX | AMX subset (suggested: leak) — AMX is a matrix/tile unit, explicitly out of scope.

## 2026-12-07

- MMX and iwMMXt (suggested: npe) — Combines two extensions in one phrase; iwMMXt would be its own answer.

## 2026-12-23

- HiFi (suggested: race) — Tensilica HiFi is a DSP core family, not an ISA extension.
- CVT16 (suggested: heisenbug) — AMD's name for F16C half-float conversion instructions, not a vector extension.
- Fusion F1 (suggested: heisenbug) — Tensilica Fusion F1 is a DSP core, not an extension.
- HiFi 2 (suggested: heisenbug) — HiFi 2 is a DSP core generation, not an extension.
- HiFi 3 (suggested: heisenbug) — HiFi 3 is a DSP core generation, not an extension.
- HiFi 4 (suggested: heisenbug) — HiFi 4 is a DSP core generation, not an extension.
- HiFi 5 (suggested: heisenbug) — HiFi 5 is a DSP core generation, not an extension.
- VFP short vectors (suggested: race) — A descriptive phrase for a mode of VFP.
- Vector-Packed-Decimal Facility (suggested: race) — Decimal arithmetic in vector registers, not lane-parallel SIMD.
- Vector-Packed-Decimal-Enhancement Facility (suggested: heisenbug) — Packed-decimal enhancement, not lane-parallel SIMD.
- DSP (suggested: npe) — Generic word 'DSP' is excluded by scope.
- Horus (suggested: heisenbug) — Not a SIMD extension; likely a namesake or unrelated entry.

## 2026-12-25

- DL Boost (suggested: race) — the precision check: DL Boost is Intel's marketing name for a bundle of AVX-512 features (VNNI, BF16), not its own named SIMD extension; the specific extensions are AVX-512 VNNI / AVX-VNNI, so it is an umbrella brand rather than a distinct instruction set entry.
- FEAT_DotProd (suggested: race) — the precision check: Arm feature flag for the dot-product instructions (SDOT/UDOT), a small extension of NEON rather than a named SIMD extension; the source line is 'None' so it shows nothing.
- FEAT_FCMA (suggested: race) — the precision check: Arm architecture feature flag for complex number instructions (FCADD/FCMLA); a feature flag/subset of Advanced SIMD, not a standalone named SIMD extension; source line is 'None'.
- FEAT_FHM (suggested: race) — the precision check: Arm feature flag for FP16 fused multiply-long instructions (FMLAL); a few instructions, not a named SIMD extension, and the FEAT_ name is a feature symbol.
- FEAT_RDM (suggested: race) — the precision check: Arm feature flag for rounding double multiply accumulate instructions (SQRDMLAH); a one-off instruction group, not a named SIMD extension; source line 'None'.
- FEAT_SVE_AES (suggested: race) — the precision check: Arm feature flag for SVE2 AES instructions, an optional crypto sub-feature (scalar-style crypto, like AES-NI), not a SIMD extension; source line 'None'.
- Zvfbfwma (suggested: heisenbug) — the precision check: A single RISC-V vector BF16 widening multiply-add sub-extension; a narrow part of RVV, essentially one-off instruction support, not a standalone SIMD extension.
- Zvfhmin (suggested: heisenbug) — the precision check: Zvfhmin is a RISC-V sub-extension of V adding only half-precision vector conversion (FP16 to FP32). It is not a standalone SIMD extension but a data-type subset of RVV, so it is a variant of RVV rather than its own entry. The harvested source line reads 'None' and shows nothing, and the other evidence is only model memory.

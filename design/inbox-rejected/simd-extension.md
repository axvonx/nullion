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

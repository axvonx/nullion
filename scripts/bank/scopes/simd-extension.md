# Scope: Name a SIMD extension
id: simd-extension · by: claude (draft: the owner may veto any line)

A named instruction-set extension that gives a CPU or DSP vector or packed-data operations on wide registers, on any architecture, current or historical: x86, Arm, Power, MIPS, SPARC, RISC-V, LoongArch, and DSP cores such as Hexagon. The answer is the extension's name as experts use it, such as "AVX-512" or "NEON". Its one-off instructions, intrinsics, compiler flags, and the bare word "SIMD" do not count.

## Sub-kinds
- x86 vector extensions: MMX, 3DNow!, SSE and SSE2 through SSE4.2, AVX, AVX2, AVX-512, AVX10
- Arm: NEON (Advanced SIMD), SVE and SVE2, Helium (MVE) on Cortex-M
- Power: AltiVec (VMX), VSX
- MIPS: MSA (MIPS SIMD Architecture), and Loongson's MMI
- LoongArch: LSX and LASX
- SPARC: VIS (Visual Instruction Set)
- RISC-V: RVV (the V vector extension)
- DSP and accelerator cores: Hexagon HVX (Qualcomm), AMD XOP (integer SIMD on Bulldozer-era chips)

## In
- Any CPU or DSP vector extension, current or historical, from any architecture.
- The extension's name as its vendor or the architecture manual gives it, including brand names such as Helium.
- Named subsets that are their own extension (SSE4.2, AVX-VNNI, SVE2), since experts name them separately.

## Out
- Instruction mnemonics and intrinsics: vaddps, pshufb, _mm256_add_ps, vaddq_f32.
- Compiler and build flags: -mavx2, -march=armv8-a+sve.
- Generic words: SIMD, vector, vector unit, packed arithmetic, DSP.
- Scalar-only extensions: BMI1 and BMI2, ADX, AES-NI, the SHA extensions, PCLMULQDQ.
- Matrix and tile units: AMX and SME, since they are matrix units, not vector extensions.
- Processor and architecture names: Pentium III, Cortex-A72, AArch64, x86-64, RV64GC.
- Libraries and wrappers: Highway, SIMDe, Intel IPP, Eigen.

## Examples
- off-by-one: MMX, SSE, AVX, NEON, AltiVec
- npe: SSE2, AVX2, SVE, VSX, MSA
- leak: 3DNow!, VIS, AVX-512, RVV, Helium
- race: HVX, LASX, SVE2, AVX10
- heisenbug: MMI, LSX, XOP

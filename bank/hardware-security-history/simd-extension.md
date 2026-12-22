# Name a SIMD extension
id: simd-extension · domain: hardware-security-history · status: approved
> a named SIMD instruction set extension for a processor architecture.

## Off-by-one
- SSE | Streaming SIMD Extensions | SSE1 | Katmai New Instructions | KNI | Internet Streaming SIMD Extensions (auto)
- AVX | Advanced Vector Extensions | AVX1 | Gesher New Instructions | Sandy Bridge New Instructions (auto)

## Works on my machine
- 3DNow! | 3DNow | 3DNow technology
  note: the exclamation mark is part of the name.

## Null pointer exception
- SSE2 | Streaming SIMD Extensions 2 | Willamette New Instructions (auto)
- AVX2 | Advanced Vector Extensions 2 | Haswell New Instructions (auto)
- AVX-512 | Advanced Vector Extensions 512 | Intel AVX512 (auto)
- MMX | Multimedia Acceleration eXtensions | multimedia extension | MMX instruction set | MMX technology | Intel MMX (auto)
- NEON | Arm NEON | advanced simd extension | Advanced SIMD | AdvSIMD | ASIMD (auto)
- SSE3 | Streaming SIMD Extensions 3 | Prescott New Instructions | PNI (auto)
- SSE4.1 | Streaming SIMD Extensions 4.1 | Penryn New Instructions (auto)
- SSSE3 | Supplemental SSE3 | Supplemental Streaming SIMD Extensions 3 (auto)
- SSE4.2 | Streaming SIMD Extensions 4.2 | SSE4 (auto)
- AVX512F | AVX512 Foundation (auto)

## Memory leak
- AltiVec | VMX | Velocity Engine | Vector Multimedia Extension | VMX128 (auto)
- MIPS DSP ASE | MIPS DSP (auto)
- RISC-V P extension | RISC-V Packed SIMD (auto)

## Race condition
- SVE | scalable vector extension | arm sve (auto)
- AVX10 | AVX10.1 (auto)
- SVE2 | Scalable Vector Extension 2 | SVE2.1 (auto)
- MVI (auto)
- Alpha MVI (auto)
- Paired singles (auto)

## Heisenbug
- SSE5 | Streaming SIMD Extensions version 5 (auto)
- AVX-VNNI-INT8 (auto)
- AVX-VNNI-INT16 (auto)
- AVX-IFMA (auto)
- AVX512ER | AVX-512 Exponential and Reciprocal (auto)
- AVX512PF | AVX512 Prefetch (auto)
- AVX512IFMA | AVX-512 Integer Fused Multiply-Add (auto)
- AVX512VBMI | AVX-512 Vector Byte Manipulation Instructions (auto)
- AVX512VBMI2 | AVX-512 Vector Byte Manipulation Instructions 2 (auto)
- AVX512VPOPCNTDQ | AVX-512 Vector Population Count Doubleword and Quadword (auto)
- AVX512BITALG | AVX-512 Bit Algorithms (auto)
- AVX512VP2INTERSECT | AVX-512 Vector Pair Intersection (auto)
- LSX | loongson simd extension (auto)
- AVX512-4FMAPS | 4FMAPS (auto)
- AVX512-4VNNIW | 4VNNIW (auto)
- AVX-NE-CONVERT (auto)
- SSE4A | AMD SSE4a (auto)
- I8MM | Int8 Matrix Multiplication (auto)
- F16C (auto)
- AVX512-BMM (auto)
- Zvbb | Vector Basic Bit-manipulation (auto)
- Zvfh (auto)
- VIS 2.0 | VIS2 (auto)
- VIS 3.0 | VIS3 (auto)
- Zvkned (auto)
- Zvkb (auto)
- Zvksh (auto)
- Zvknha (auto)
- Zve64d (auto)
- Zve32x (auto)
- Zvbc (auto)
- MSA | MIPS MSA | MIPS SIMD Architecture | MIPS SIMD (auto)
- VIS | Visual Instruction Set | SPARC VIS (auto)
- XOP | XOP instruction set (auto)
- MDMX (auto)
- RVV | RISC-V vector extension | V extension | RISC-V V (auto)
- Helium | MVE | M-Profile Vector Extension (auto)
- AVX-VNNI (auto)
- AVX512BW | AVX-512 Byte and Word Instructions (auto)
- AVX512DQ | AVX-512 Doubleword and Quadword (auto)
- AVX512VL | AVX-512 Vector Length (auto)
- AVX512CD | AVX-512 Conflict Detection (auto)
- AVX512VNNI | AVX-512 Vector Neural Network Instructions (auto)
- AVX512BF16 | AVX-512 BFloat16 (auto)
- AVX512FP16 (auto)
- MMI | Loongson MMI (auto)
- LASX | LoongArch Advanced SIMD Extension (auto)
- AVX10.2 (auto)
- Enhanced 3DNow! | 3DNow+ (auto)
- SPE | Signal Processing Engine | PowerPC SPE (auto)
- iWMMXt | Wireless MMX (auto)
- HVX | Hexagon HVX (auto)
- VSX | Vector Scalar Extension (auto)
- VXE (auto)
- IMCI | Initial Many Core Instructions (auto)
- Extended MMX | MMX+ (auto)
- FMA4 | Fused Multiply-Add 4 (auto)
- MIPS-3D | MIPS-3D ASE (auto)
- FMA3 (auto)
- MIPS MDMX (auto)
- MXU | Media Extension Unit (auto)
- PA-RISC MAX (auto)

## Bit Flip
- XTheadVector
  note: T-Head's XuanTie C910 implemented this pre-ratification RVV 0.7.1 vector extension. In 2024 CISPA researchers disclosed GhostWrite, a hardware bug in its vector store instructions that let unprivileged code write arbitrary physical memory. The fix was to disable the vector unit.

## Inbox
- DL Boost (suggested: race)
- HiFi (suggested: race)

# Scoring: simd-extension (Name a SIMD extension)

107 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 11 (10%) | 11 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 3 (3%) | 3 | 0 |
| heisenbug | 90 (84%) | 90 | 0 |

Same tier as today: 107/107 (100%).

## Off-by-one (2)

SSE 4.3 [0c 0q 0f 0s 5p], AVX 4.1 [0c 0q 0f 0s 4p]

## Null pointer exception (11)

SSE2 4.0 [0c 278q 0f 0s 83p], MAX 4.0* [0c 0q 0f 0s 0p], AVX2 3.6 [0c 714q 0f 0s 258p], AVX-512 3.3 [0c 371q 0f 0s 270p], NEON 3.1 [0c 0q 49f 0s 7p], SSE4.1 3.1 [0c 0q 0f 0s 22p], MMX 3.1 [0c 0q 0f 0s 4p], SSE4.2 3.0 [0c 55q 0f 0s 25p], SSE3 2.8 [0c 28q 0f 0s 15p], SSSE3 2.2 [0c 0q 0f 0s 18p], AVX512F 2.1 [0c 0q 0f 0s 8p]

## Memory leak (1)

AltiVec 1.9 [546c 53q 0f 0s 25p]

## Race condition (3)

SVE 1.7 [0c 0q 0f 0s 20p], SVE2 1.3 [0c 0q 0f 0s 37p], AVX10 1.0 [0c 0q 0f 0s 38p]

## Heisenbug (90)

FMA3 1.8 [0c 0q 0f 0s 4p], AVX512VL 1.5 [0c 0q 0f 0s 3p], AVX512BW 1.5 [0c 0q 0f 0s 4p], RVV 1.4 [0c 0q 0f 0s 10p], F16C 1.4 [0c 0q 0f 0s 7p], VSX 1.2 [0c 0q 0f 0s 0p], AVX512CD 1.1 [0c 0q 0f 0s 1p], Enhanced 3DNow! 1.1 [0c 0q 0f 0s 0p], AVX512DQ 1.1 [0c 0q 0f 0s 1p], ARMv6 SIMD 1.1 [0c 0q 0f 0s 0p], AVX-VNNI 1.0 [0c 0q 0f 0s 1p], Extended MMX 1.0 [0c 0q 0f 0s 0p], Paired singles 1.0 [0c 0q 0f 0s 0p], SSE4A 0.9 [0c 0q 0f 0s 3p], FMA4 0.9 [0c 0q 0f 0s 1p], XOP 0.9 [178c 0q 0f 0s 1p], RISC-V P extension 0.9 [0c 0q 0f 0s 1p], Double Hummer 0.9 [0c 0q 0f 0s 0p], AVX512FP16 0.8 [0c 0q 0f 0s 0p], IMCI 0.8 [0c 0q 0f 0s 0p], XCVsimd 0.8 [0c 0q 0f 0s 0p], SPE 0.8 [153c 0q 0f 0s 1p], AVX10.2 0.8 [0c 0q 0f 0s 7p], MVI 0.8 [0c 0q 0f 0s 0p], Helium 0.8 [0c 0q 0f 0s 0p], AVX512VNNI 0.7 [0c 0q 0f 0s 2p], AVX512BF16 0.7 [0c 0q 0f 0s 1p], LASX 0.7 [0c 0q 0f 0s 3p], HVX 0.7 [0c 0q 0f 0s 0p], I8MM 0.7 [0c 0q 0f 0s 2p], AVX512PF 0.7 [0c 0q 0f 0s 0p], MXU 0.6 [281c 0q 0f 0s 0p], MIPS-3D 0.6 [0c 0q 0f 0s 0p], MAX-2 0.6 [0c 0q 0f 0s 0p], QPX 0.6 [0c 0q 0f 0s 0p], VXE 0.6 [0c 0q 0f 0s 0p], AVX-VNNI-INT8 0.6 [0c 0q 0f 0s 0p], MDMX 0.6 [0c 0q 0f 0s 0p], MIPS DSP ASE 0.6 [0c 0q 0f 0s 0p], VIS 2.0 0.6 [0c 0q 0f 0s 0p], Zvkned 0.6 [0c 0q 0f 0s 1p], VIS 0.6 [0c 0q 0f 0s 0p], SSE5 0.6 [118c 0q 0f 0s 0p], MSA 0.6 [0c 0q 0f 0s 1p], AVX512ER 0.6 [0c 0q 0f 0s 0p], VIS 3.0 0.6 [0c 0q 0f 0s 0p], Zvksh 0.6 [0c 0q 0f 0s 1p], SPE2 0.6 [0c 0q 0f 0s 0p], Vector Facility for z/Architecture 0.6 [0c 0q 0f 0s 0p], AVX-IFMA 0.5 [0c 0q 0f 0s 0p], AVX512IFMA 0.5 [0c 0q 0f 0s 1p], AVX512VBMI 0.5 [0c 0q 0f 0s 1p], AVX512VPOPCNTDQ 0.5 [0c 0q 0f 0s 0p], AVX-NE-CONVERT 0.5 [0c 0q 0f 0s 0p], iWMMXt 0.5 [0c 0q 0f 0s 0p], AVX-VNNI-INT16 0.4 [0c 0q 0f 0s 0p], LRBni 0.4 [0c 0q 0f 0s 1p], AVX512VBMI2 0.4 [0c 0q 0f 0s 0p], AVX512BITALG 0.4 [0c 0q 0f 0s 0p], MIPS MDMX 0.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

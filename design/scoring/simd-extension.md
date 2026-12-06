# Scoring: simd-extension (Name a SIMD extension)

75 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 10 (13%) | 10 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 62 (83%) | 62 | 0 |

Same tier as today: 75/75 (100%).

## Off-by-one (2)

SSE 4.3 [0c 0q 0f 0s], AVX 4.1 [0c 0q 0f 0s]

## Null pointer exception (10)

SSE2 4.0 [0c 278q 0f 0s], AVX2 3.6 [0c 714q 0f 0s], AVX-512 3.3 [0c 371q 0f 0s], NEON 3.1 [0c 0q 49f 0s], SSE4.1 3.1 [0c 0q 0f 0s], MMX 3.1 [2365c 0q 0f 0s], SSE4.2 3.0 [0c 0q 0f 0s], SSE3 2.8 [0c 28q 0f 0s], SSSE3 2.2 [0c 0q 0f 0s], AVX512F 2.1 [0c 0q 0f 0s]

## Memory leak (1)

AltiVec 1.9 [546c 53q 0f 0s]

## Race condition (0)



## Heisenbug (62)

FMA3 1.8 [0c 0q 0f 0s], SVE 1.7 [0c 0q 0f 0s], AVX512VL 1.5 [0c 0q 0f 0s], AVX512BW 1.5 [0c 0q 0f 0s], RVV 1.4 [0c 0q 0f 0s], F16C 1.4 [0c 0q 0f 0s], SVE2 1.3 [0c 0q 0f 0s], VSX 1.2 [0c 0q 0f 0s], AVX512CD 1.1 [0c 0q 0f 0s], Enhanced 3DNow! 1.1 [0c 0q 0f 0s], AVX512DQ 1.1 [0c 0q 0f 0s], AVX10 1.0 [0c 0q 0f 0s], AVX-VNNI 1.0 [0c 0q 0f 0s], Extended MMX 1.0 [0c 0q 0f 0s], SSE4A 0.9 [0c 0q 0f 0s], FMA4 0.9 [0c 0q 0f 0s], XOP 0.9 [178c 0q 0f 0s], AVX512FP16 0.8 [0c 0q 0f 0s], IMCI 0.8 [0c 0q 0f 0s], SPE 0.8 [153c 0q 0f 0s], AVX10.2 0.8 [0c 0q 0f 0s], Helium 0.8 [0c 0q 0f 0s], AVX512VNNI 0.7 [0c 0q 0f 0s], AVX512BF16 0.7 [0c 0q 0f 0s], LASX 0.7 [0c 0q 0f 0s], HVX 0.7 [0c 0q 0f 0s], I8MM 0.7 [0c 0q 0f 0s], AVX512PF 0.7 [0c 0q 0f 0s], MIPS-3D 0.6 [0c 0q 0f 0s], VXE 0.6 [0c 0q 0f 0s], AVX-VNNI-INT8 0.6 [0c 0q 0f 0s], MDMX 0.6 [0c 0q 0f 0s], VIS 2.0 0.6 [0c 0q 0f 0s], Zvkned 0.6 [0c 0q 0f 0s], VIS 0.6 [0c 0q 0f 0s], SSE5 0.6 [118c 0q 0f 0s], MSA 0.6 [0c 0q 0f 0s], AVX512ER 0.6 [0c 0q 0f 0s], VIS 3.0 0.6 [0c 0q 0f 0s], Zvksh 0.6 [0c 0q 0f 0s], AVX-IFMA 0.5 [0c 0q 0f 0s], AVX512IFMA 0.5 [0c 0q 0f 0s], AVX512VBMI 0.5 [0c 0q 0f 0s], AVX512VPOPCNTDQ 0.5 [0c 0q 0f 0s], AVX-NE-CONVERT 0.5 [0c 0q 0f 0s], iWMMXt 0.5 [0c 0q 0f 0s], AVX-VNNI-INT16 0.4 [0c 0q 0f 0s], AVX512VBMI2 0.4 [0c 0q 0f 0s], AVX512BITALG 0.4 [0c 0q 0f 0s], Zvkb 0.4 [0c 0q 0f 0s], Zvknha 0.3 [0c 0q 0f 0s], AVX512-BMM 0.3 [0c 0q 0f 0s], Zvfh 0.3 [0c 0q 0f 0s], LSX 0.3 [0c 0q 0f 0s], Zvbc 0.3 [0c 0q 0f 0s], Zve64d 0.2 [0c 0q 0f 0s], Zve32x 0.2 [0c 0q 0f 0s], AVX512-4VNNIW 0.2 [0c 0q 0f 0s], Zvbb 0.2 [0c 0q 0f 0s], MMI 0.2 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

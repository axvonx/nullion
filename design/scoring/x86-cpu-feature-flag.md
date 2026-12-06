# Scoring: x86-cpu-feature-flag (Name an x86 CPU feature flag)

84 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 36 (43%) | 36 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (1%) | 0 | 0 |
| heisenbug | 45 (54%) | 46 | 0 |

Same tier as today: 83/84 (99%).

## Off-by-one (2)

Hyper-threading 6.0* [2713c 411q 0f 0s 115p], hypervisor 5.0* [0c 583q 0f 0s 0p]

## Null pointer exception (36)

SSE 4.0 [2225c 0q 0f 0s 5p], SSE2 3.9 [1559c 278q 0f 0s 83p], AVX 3.9 [0c 0q 0f 0s 4p], NX bit 3.7 [1184c 0q 0f 0s 24p], SSE4 3.6 [0c 55q 0f 0s 68p], MMX 3.6 [0c 0q 0f 0s 3p], AES-NI 3.5 [1526c 36q 0f 0s 0p], SSE3 3.5 [687c 28q 0f 0s 15p], AVX2 3.4 [0c 714q 0f 0s 258p], SSE4.1 3.3 [0c 0q 0f 0s 22p], SSE4.2 3.1 [0c 0q 0f 0s 25p], VMX 3.1 [0c 28q 0f 0s 25p], PAE 2.9 [1193c 0q 0f 0s 0p], SVM 2.9 [0c 8q 0f 0s 12p], POPCNT 2.9 [0c 12q 0f 0s 49p], AVX-512 2.8 [0c 371q 0f 0s 270p], SSSE3 2.8 [574c 0q 0f 0s 18p], FMA 2.8 [1241c 0q 0f 0s 4p], AVX512F 2.5 [0c 0q 0f 0s 8p], RDRAND 2.4 [0c 40q 2f 0s 67p], constant_tsc 2.4 [0c 0q 0f 0s 1p], x87 2.3 [5640c 0q 0f 0s 0p], SGX 2.3 [1403c 1q 0f 0s 59p], RDSEED 2.2 [0c 0q 0f 0s 21p], F16C 2.2 [409c 0q 0f 0s 7p], BMI2 2.2 [0c 0q 0f 0s 12p], BMI1 2.1 [0c 0q 0f 0s 6p], BMI 2.1 [0c 0q 0f 0s 0p], PSE 2.1 [0c 0q 0f 0s 0p], 3DNow! 2.1 [1047c 0q 0f 0s 20p], TSX 2.1 [0c 40q 0f 0s 2p], Extended MMX 2.0 [0c 0q 0f 0s 1p], invariant TSC 2.0 [0c 0q 0f 0s 7p], cx16 2.0 [0c 0q 0f 0s 12p], x2APIC 2.0 [881c 0q 0f 0s 1p], sha512 2.0* [0c 465q 0f 0s 0p]

## Memory leak (0)



## Race condition (1)

TDX 1.0 [514c 0q 0f 0s 24p]

## Heisenbug (45)

PCLMULQDQ 1.9 [394c 0q 0f 0s 12p], AVX512VL 1.9 [0c 0q 0f 0s 3p], 1 GB pages 1.8 [0c 0q 0f 0s 5p], pcid 1.8 [0c 0q 0f 0s 3p], EPT 1.7 [0c 0q 0f 0s 0p], monitor 1.7 [0c 0q 2f 0s 0p], SHA extensions 1.7 [0c 0q 0f 0s 0p], IBRS 1.7 [0c 0q 0f 0s 2p], SMEP 1.6 [0c 0q 0f 0s 6p], ADX 1.6 [101c 0q 0f 0s 3p], HLE 1.6 [0c 0q 0f 0s 0p], sse4a 1.6 [0c 0q 0f 0s 3p], SMAP 1.6 [314c 0q 0f 0s 0p], TXT 1.5 [521c 0q 0f 0s 4p], STIBP 1.5 [0c 0q 0f 0s 2p], XSAVEOPT 1.5 [0c 0q 0f 0s 3p], CLFLUSHOPT 1.4 [0c 0q 0f 0s 3p], SSBD 1.4 [0c 0q 0f 0s 3p], AMX 1.4 [799c 0q 0f 0s 7p], LA57 1.4 [486c 0q 0f 0s 6p], PAT 1.3 [138c 0q 0f 0s 0p], TSC-deadline timer 1.3 [0c 0q 0f 0s 0p], IBPB 1.3 [0c 0q 0f 0s 5p], PKU 1.3 [0c 0q 0f 0s 0p], RDPID 1.2 [0c 0q 0f 0s 1p], PSE-36 1.2 [0c 0q 0f 0s 2p], fma4 1.2 [0c 0q 0f 0s 1p], XOP 1.2 [178c 0q 0f 0s 1p], avx_vnni 1.2 [0c 0q 0f 0s 1p], AVX512VNNI 1.1 [0c 0q 0f 0s 2p], RDCL_NO 1.1 [0c 0q 0f 0s 0p], SERIALIZE 1.1 [0c 0q 2f 0s 0p], CLWB 1.1 [0c 0q 0f 0s 1p], gfni 1.0 [0c 0q 0f 0s 5p], NPT 1.0 [0c 0q 0f 0s 4p], WAITPKG 0.9 [0c 0q 0f 0s 2p], avx512_bf16 0.9 [0c 0q 0f 0s 3p], PadLock 0.8 [51c 0q 0f 0s 0p], TME 0.7 [0c 0q 0f 0s 0p], CLDEMOTE 0.6 [0c 0q 0f 0s 0p], UINTR 0.6 [0c 0q 0f 0s 0p], WRMSRNS 0.6 [0c 0q 0f 0s 0p], ENQCMD 0.5 [0c 0q 0f 0s 0p], MOVDIRI 0.4 [0c 0q 0f 0s 0p], MOVDIR64B 0.4 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: x86-cpu-feature-flag (Name an x86 CPU feature flag)

84 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 36 (43%) | 36 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 46 (55%) | 46 | 0 |

Same tier as today: 84/84 (100%).

## Off-by-one (2)

Hyper-threading 6.0* [2713c 411q 0f 0s], hypervisor 5.0* [0c 583q 0f 0s]

## Null pointer exception (36)

SSE 4.0 [2225c 0q 0f 0s], SSE2 3.9 [1559c 278q 0f 0s], AVX 3.9 [0c 0q 0f 0s], NX bit 3.7 [1184c 0q 0f 0s], SSE4 3.6 [0c 55q 0f 0s], MMX 3.6 [0c 0q 0f 0s], AES-NI 3.5 [1526c 36q 0f 0s], SSE3 3.5 [687c 28q 0f 0s], AVX2 3.4 [0c 714q 0f 0s], SSE4.1 3.3 [0c 0q 0f 0s], SSE4.2 3.1 [0c 0q 0f 0s], VMX 3.1 [0c 28q 0f 0s], PAE 2.9 [1193c 0q 0f 0s], SVM 2.9 [0c 8q 0f 0s], POPCNT 2.9 [0c 12q 0f 0s], AVX-512 2.8 [0c 371q 0f 0s], SSSE3 2.8 [574c 0q 0f 0s], FMA 2.8 [1241c 0q 0f 0s], AVX512F 2.5 [0c 0q 0f 0s], RDRAND 2.4 [0c 40q 2f 0s], constant_tsc 2.4 [0c 0q 0f 0s], x87 2.3 [5640c 0q 0f 0s], SGX 2.3 [1403c 1q 0f 0s], RDSEED 2.2 [0c 0q 0f 0s], F16C 2.2 [409c 0q 0f 0s], BMI2 2.2 [0c 0q 0f 0s], BMI1 2.1 [0c 0q 0f 0s], BMI 2.1 [0c 0q 0f 0s], PSE 2.1 [0c 0q 0f 0s], 3DNow! 2.1 [1047c 0q 0f 0s], TSX 2.1 [0c 40q 0f 0s], Extended MMX 2.0 [0c 0q 0f 0s], invariant TSC 2.0 [0c 0q 0f 0s], cx16 2.0 [0c 0q 0f 0s], x2APIC 2.0 [881c 0q 0f 0s], sha512 2.0* [0c 465q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (46)

PCLMULQDQ 1.9 [394c 0q 0f 0s], AVX512VL 1.9 [0c 0q 0f 0s], 1 GB pages 1.8 [0c 0q 0f 0s], pcid 1.8 [0c 0q 0f 0s], EPT 1.7 [0c 0q 0f 0s], monitor 1.7 [0c 0q 2f 0s], SHA extensions 1.7 [0c 0q 0f 0s], IBRS 1.7 [0c 0q 0f 0s], SMEP 1.6 [0c 0q 0f 0s], ADX 1.6 [101c 0q 0f 0s], HLE 1.6 [0c 0q 0f 0s], sse4a 1.6 [0c 0q 0f 0s], SMAP 1.6 [314c 0q 0f 0s], TXT 1.5 [521c 0q 0f 0s], STIBP 1.5 [0c 0q 0f 0s], XSAVEOPT 1.5 [0c 0q 0f 0s], CLFLUSHOPT 1.4 [0c 0q 0f 0s], SSBD 1.4 [0c 0q 0f 0s], AMX 1.4 [799c 0q 0f 0s], LA57 1.4 [486c 0q 0f 0s], PAT 1.3 [138c 0q 0f 0s], TSC-deadline timer 1.3 [0c 0q 0f 0s], IBPB 1.3 [0c 0q 0f 0s], PKU 1.3 [0c 0q 0f 0s], RDPID 1.2 [0c 0q 0f 0s], PSE-36 1.2 [0c 0q 0f 0s], fma4 1.2 [0c 0q 0f 0s], XOP 1.2 [178c 0q 0f 0s], avx_vnni 1.2 [0c 0q 0f 0s], AVX512VNNI 1.1 [0c 0q 0f 0s], RDCL_NO 1.1 [0c 0q 0f 0s], SERIALIZE 1.1 [0c 0q 2f 0s], CLWB 1.1 [0c 0q 0f 0s], TDX 1.0 [514c 0q 0f 0s], gfni 1.0 [0c 0q 0f 0s], NPT 1.0 [0c 0q 0f 0s], WAITPKG 0.9 [0c 0q 0f 0s], avx512_bf16 0.9 [0c 0q 0f 0s], PadLock 0.8 [51c 0q 0f 0s], TME 0.7 [0c 0q 0f 0s], CLDEMOTE 0.6 [0c 0q 0f 0s], UINTR 0.6 [0c 0q 0f 0s], WRMSRNS 0.6 [0c 0q 0f 0s], ENQCMD 0.5 [0c 0q 0f 0s], MOVDIRI 0.4 [0c 0q 0f 0s], MOVDIR64B 0.4 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

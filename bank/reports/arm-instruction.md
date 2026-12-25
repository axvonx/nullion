# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ARM, AArch64, Thumb, assembly, instruction.

## arm-instruction

528 candidates; 449 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| AND | 1000 | 12538 | 39057 | 1.00 | off-by-one | counts | npe | — |
| INS ⚠ counts said off-by-one | 862 | 9730 | 36609 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| AT ⚠ counts said off-by-one | 217 | 413 | 13459 | 0.98 | heisenbug | judge (override) | heisenbug | — |
| NOT ⚠ counts said off-by-one | 367 | 104 | 9380 | 0.89 | heisenbug | judge (override) | heisenbug | — |
| BIT ⚠ counts said npe | 197 | 141 | 768 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| SUB | 11 | 76 | 1139 | 0.67 | npe | counts | npe | — |
| B | 38 | 45 | 665 | 0.65 | npe | counts | off-by-one | — |
| YIELD ⚠ counts said npe | 5 | 27 | 2562 | 0.61 | race | judge (override) | race | — |
| ADD | 37 | 16 | 671 | 0.59 | npe | counts | off-by-one | — |
| PUSH | 7 | 43 | 429 | 0.58 | npe | counts | npe | — |
| NEG | 4 | 28 | 795 | 0.56 | leak | counts | leak | — |
| MRS | 7 | 33 | 77 | 0.49 | leak | counts | race | — |
| HINT ⚠ counts said leak | 12 | 15 | 141 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| IC ⚠ counts said leak | 5 | 29 | 78 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| MLS | 1 | 16 | 404 | 0.46 | leak | counts | race | — |
| ASR | 1 | 9 | 290 | 0.42 | leak | counts | leak | — |
| ABS | 17 | 11 | 27 | 0.40 | leak | counts | race | — |
| DC ⚠ counts said leak | 0 | 31 | 53 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| MOVI | 0 | 6 | 92 | 0.32 | race | counts | heisenbug | — |
| CLS | 2 | 3 | 54 | 0.30 | race | counts | heisenbug | — |
| POP ⚠ counts said race | 3 | 3 | 28 | 0.28 | npe | judge (override) | npe | — |
| SMC | 7 | 3 | 11 | 0.27 | race | counts | race | — |
| SYS | 65 | 0 | 15 | 0.26 | race | counts | heisenbug | — |
| NOP ⚠ counts said race | 11 | 3 | 4 | 0.24 | npe | judge (override) | npe | — |
| CMP | 2 | 4 | 8 | 0.24 | off-by-one | judge | off-by-one | — |
| MSR | 22 | 0 | 14 | 0.22 | race | counts | race | — |
| ADC ⚠ counts said heisenbug | 2 | 1 | 13 | 0.19 | leak | judge (override) | leak | — |
| DBG | 8 | 2 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| CNT | 4 | 3 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| SBC | 0 | 4 | 6 | 0.19 | leak | judge | leak | — |
| RET ⚠ counts said heisenbug | 18 | 0 | 7 | 0.19 | npe | judge (override) | npe | — |
| EXT | 15 | 0 | 7 | 0.18 | heisenbug | counts | heisenbug | — |
| SEV | 7 | 0 | 12 | 0.18 | heisenbug | counts | race | — |
| RSB | 8 | 0 | 9 | 0.17 | leak | judge | leak | — |
| SADDL | 0 | 1 | 18 | 0.17 | heisenbug | counts | heisenbug | — |
| SVC | 3 | 1 | 5 | 0.17 | leak | judge | leak | — |
| BL | 4 | 1 | 4 | 0.17 | npe | judge | npe | — |
| MUL | 2 | 1 | 6 | 0.17 | npe | judge | npe | — |
| SRI | 0 | 2 | 7 | 0.16 | heisenbug | judge | heisenbug | — |
| LDM ⚠ counts said heisenbug | 2 | 0 | 12 | 0.15 | leak | judge (override) | leak | — |
| HLT | 8 | 0 | 4 | 0.14 | race | judge | race | — |
| REV | 2 | 0 | 11 | 0.14 | heisenbug | counts | race | — |
| STR | 2 | 0 | 9 | 0.13 | npe | judge | npe | — |
| STP | 3 | 0 | 6 | 0.13 | leak | judge | leak | — |
| STM ⚠ counts said heisenbug | 1 | 0 | 11 | 0.13 | leak | judge (override) | leak | — |
| MOV | 6 | 0 | 3 | 0.12 | off-by-one | judge | off-by-one | — |
| FABS | 0 | 2 | 2 | 0.12 | race | judge | race | — |
| LDP ⚠ counts said heisenbug | 0 | 0 | 14 | 0.11 | leak | judge (override) | leak | — |
| WFE | 5 | 0 | 2 | 0.11 | race | judge | race | — |
| BIC | 1 | 0 | 6 | 0.11 | leak | judge | leak | — |
| BSL | 0 | 2 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| MLA ⚠ counts said heisenbug | 0 | 0 | 10 | 0.10 | leak | judge (override) | leak | — |
| SWP | 6 | 0 | 1 | 0.10 | race | judge | race | — |
| CMN | 3 | 1 | 0 | 0.09 | leak | judge | leak | — |
| ADR | 0 | 0 | 7 | 0.09 | leak | judge | leak | — |
| BR | 0 | 0 | 7 | 0.09 | leak | judge | leak | — |
| HVC | 12 | 0 | 0 | 0.09 | heisenbug | counts | race | — |
| STREX | 2 | 1 | 0 | 0.08 | race | judge | race | — |
| LSR | 0 | 0 | 6 | 0.08 | leak | judge | leak | — |
| TST | 0 | 0 | 6 | 0.08 | leak | judge | leak | — |
| PLI | 0 | 0 | 6 | 0.08 | heisenbug | judge | heisenbug | — |
| WFI | 9 | 0 | 0 | 0.08 | race | judge | race | — |
| PLD | 0 | 0 | 4 | 0.07 | race | judge | race | — |
| BFI | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| BFM | 0 | 0 | 3 | 0.06 | heisenbug | judge | heisenbug | — |
| NGC | 0 | 0 | 3 | 0.06 | heisenbug | judge | heisenbug | — |
| ROR | 1 | 0 | 1 | 0.05 | leak | judge | leak | — |
| LDR | 3 | 0 | 0 | 0.05 | off-by-one | judge | off-by-one | — |
| ERET | 3 | 0 | 0 | 0.05 | race | judge | race | — |
| LSL | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| DSB | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| FMAX | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| SLI | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| RSC | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| SEL | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| SMOV | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| CBZ | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| ADRP | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| SDIV | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| TBNZ | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| LDREX | 2 | 0 | 0 | 0.04 | race | judge | race | — |
| BLX | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| MVN | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| VMOV | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| DRPS | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| EON | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| EXTR | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| FMLS | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| SMMLA | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| MOVW | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| BRK | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| LDTR | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| LDREXB | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| STREXB | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| ORR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CBNZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CSEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BLR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LDRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| STRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LDRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| STRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UDIV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SXTB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UXTB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FMUL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FDIV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FMOV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FSQRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MOVZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MOVK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MOVN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MOVT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TEQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BKPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SEVL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DMB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VLDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VSTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VMRS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VMSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ADDHN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADDP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADDV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AESD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AESE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AESIMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AESMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BFC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BFXIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BXJ | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| CCMN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CCMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CINC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLREX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CLZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CMEQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMGT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMHI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMHS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMLT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMTST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CNEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32B ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32W ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32CB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32CH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32CW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC32CX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CSETM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSINC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CSINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CSNEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DCPS1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DCPS2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DCPS3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FABD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FACGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FACGT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FADDP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCCMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCCMPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCMEQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCMGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCMGT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCMLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCMLT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FCMPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCSEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FCVTAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTAU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTMU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTNS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTNU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTPU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTXN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCVTZS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FCVTZU ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FMADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMAXNM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMAXNMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMAXNMV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMAXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMAXV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FMINNM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMINNMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMINNMV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMINP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMLA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FMULX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FNEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FNMADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FNMSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FNMUL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRECPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRECPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRECPX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRINTZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRSQRTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FRSQRTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LD1R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD2R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD3R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LD4R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDARB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDARH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDAXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDAXR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDAXRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDAXRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDNP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDPSW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRSB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDRSH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDRSW ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDTRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDTRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDTRSB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDTRSH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDTRSW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDUR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDURB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDURH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDURSB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDURSH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDURSW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDXR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDXRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDXRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LSLV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LSRV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASRV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RORV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MNEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MVNI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ORN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMUL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PRFM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PRFUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RADDHN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RBIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REV16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REV32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REV64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RSHRN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RSUBHN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SABA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SABAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SABD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SABDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SADALP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SADDLP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SADDLV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SADDW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SBFIZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SBFM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SBFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCVTF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SHA1C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA1H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA1M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA1P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA1SU0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA1SU1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA256H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA256H2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA256SU0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHA256SU1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHLL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHRN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMADDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMAXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMAXV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMINP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMLSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMNEGL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMSUBL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMULH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQABS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQDMLAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQDMLSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQDMULH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQDMULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQNEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQRDMULH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQRSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQRSHRN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQRSHRUN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQSHLU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQSHRN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQSHRUN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQXTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQXTUN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SRHADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SRSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SRSHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SRSRA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSHLL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSRA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSUBL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSUBW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ST1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ST2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ST3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ST4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STLR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STLRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STLRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STLXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STLXR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STLXRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STLXRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STNP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STTRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STTRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STUR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STURB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STURH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STXR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STXRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STXRH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUBHN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUQADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXTH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SXTL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXTW ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SYSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TBL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TBX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TBZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TLBI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRN1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRN2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UABA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UABAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UABD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UABDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADALP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADDLP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADDLV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADDW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UBFIZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UBFM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UBFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UCVTF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UHADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMADDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMAXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMAXV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMINP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMLAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UMLSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMNEGL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMOV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMSUBL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMULH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UMULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UQADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQRSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQRSHRN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQSHRN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQXTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URECPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URHADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URSHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URSHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URSQRTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URSRA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USHL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USHLL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USQADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USRA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USUBL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USUBW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UXTH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UXTL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UZP1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UZP2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZIP1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZIP2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRBT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LDREXD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDREXH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRHT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRSBT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRSHT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PKHBT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PKHTB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QADD16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QADD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QASX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QDADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QDSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QSAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QSUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QSUB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QSUB8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REVSH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RRX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SADD16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SADD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SASX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETEND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHADD16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHADD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHASX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHSAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHSUB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHSUB8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLABB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLALBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLALD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLAWB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLSD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMLSLD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMMLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMMUL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMUAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMULBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMULWB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMUSD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSAT16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSUB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSUB8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STRBT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STRD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STREXD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STREXH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STRHT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXTAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXTAB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXTAH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXTB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADD16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UADD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UASX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHADD16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHADD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHASX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHSAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHSUB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UHSUB8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UMAAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQADD16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQADD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQASX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQSAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQSUB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UQSUB8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USAD8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USADA8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USAT16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USUB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USUB8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UXTAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UXTAB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UXTAH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UXTB16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): POP (counts said race, now npe), NOP (counts said race, now npe), RET (counts said heisenbug, now npe), LDM (counts said heisenbug, now leak), STM (counts said heisenbug, now leak), MLA (counts said heisenbug, now leak), ADC (counts said heisenbug, now leak), LDP (counts said heisenbug, now leak), YIELD (counts said npe, now race), AT (counts said off-by-one, now heisenbug), BIT (counts said npe, now heisenbug), DC (counts said leak, now heisenbug), HINT (counts said leak, now heisenbug), IC (counts said leak, now heisenbug), INS (counts said off-by-one, now heisenbug), NOT (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## arm-instruction
_Name an ARM instruction_

Works on my machine:
- [ ] WFI
- [ ] ADRP
- [ ] CSEL
- [ ] other: 

Bit Flip:
- [ ] UMAAL
- [ ] PKHBT
- [ ] SMLABB
- [ ] SQRDMULH
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 99 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 29 |
| aliases | done | 84 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 8 |
| search | failed | 1 |
| report | pending |  |

## arm-instruction
_Name an ARM instruction_

Works on my machine:
- [ ] WFI
- [ ] ADRP
- [ ] CSEL
- [ ] other: 

Bit Flip:
- [ ] UMAAL
- [ ] PKHBT
- [ ] SMLABB
- [ ] SQRDMULH
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 99 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 29 |
| aliases | done | 84 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 8 |
| search | failed | 1 |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:21 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/arm-instruction.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (BXJ; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/arm-instruction.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 539, pass B kept 528 of 913 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted; skipped: MOV (its names match 4 different answers) |
| head recall | PASS | head 7/8 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 136/151 (90%); 0 Inbox-only, 15 added to the Inbox; misses: LDADD, CAS, BTI, BRAA, RETAA, IT, CPSID, CPSIE, UDF, SB, VADD, VMUL ... (design/recall/arm-instruction-probe.md) |
| link coverage | WARN | 2/528 answers have an article (2 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 528 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 50 | 50 |
| Race condition | 74 | 74 |
| Heisenbug | 389 | 389 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 15.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/arm-instruction.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: BXJ**: oddity: BXJ enters Jazelle state, which let ARM926EJ-S and other ARMv5TEJ cores execute Java bytecode directly in hardware.
- **Works on my machine: none**: No candidate is a known show-off answer: ADRP, CSEL and WFI are listed in the prompt's own examples, so players type them sincerely, and no other ARM mnemonic has a famous in-joke or shibboleth reputation.

Contenders:

- Bit Flip: SETEND: oddity: SETEND lets even user-mode code flip the CPU's data endianness between little and big endian with a single instruction; ARMv8 deprecated it, and Linux can trap and emulate it.
- Bit Flip: SWP: cautionary: SWP, Arm's original atomic swap, was deprecated in ARMv6 in favour of LDREX/STREX and dropped from ARMv8 AArch32, so the Linux kernel offers an option to emulate it for old binaries.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## arm-instruction
_Name an ARM instruction_

Works on my machine:
- [ ] WFI
- [ ] ADRP
- [ ] CSEL
- [ ] other: 

Bit Flip:
- [ ] UMAAL
- [ ] PKHBT
- [ ] SMLABB
- [ ] SQRDMULH
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 99 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 29 |
| aliases | done | 84 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): LDADD, CAS, BTI, BRAA, RETAA, IT, CPSID, CPSIE, UDF, SB, VADD, VMUL, VLD1, VPUSH, VPOP.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arm-instruction.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:40 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (93): ADDG, ADDHA, ADDVA, AUTIASP, BCAX, BFDOT, BFMOPA, BLRAA, BLXNS, BRKA, BXNS, CASP, CDP, CFINV, CNTB, COMPACT, CPYE, CPYM, CPYP, DLS, EOR3, FADDA, FCMLA, FJCVTZS, FMOPA, FMOPS, HISTCNT, INCD, IRG, LD1W, LDAPR, LDCLR, LDEOR, LDFF1B, LDG, LDSET, LDSMAX, LDUMIN, LETP, LUTI2, MCR, MOVPRFX, MRC, PACIA, PACIASP, PFALSE, PTEST, PTRUE, RAX1, RDSVL, RDVL, RFE, RMIF, SDOT, SETF8, SETM, SETP, SG, SHA512H, SMOPA, SMSTART, SMSTOP, SPLICE, SRS, ST1D, STADD, STG, STLUR, TBB, TBH, TT, UDOT, UMOPA, VCTP, VDUP, VEXT, VLDM, VMLA, VMLADAV, VMULL, VPST, VQADD, VREV64, VST1, VTBL, VUZP, VZIP, WHILELO, WHILELT, WLS, XAR, XPACI, XPACLRI.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/arm-instruction.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring: arm-instruction (Name an ARM instruction)

635 answers (Bit Flip and Works on my machine left out); 17 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (1%) | 6 | 0 |
| npe | 26 (4%) | 28 | 0 |
| leak | 3 (0%) | 20 | 0 |
| race | 2 (0%) | 54 | 0 |
| heisenbug | 598 (94%) | 527 | 0 |

Same tier as today: 561/635 (88%).

## Off-by-one (6)

NOP 5.0* [3255c 0q 0f 0s 0p], PUSH 5.0* [0c 0q 1f 0s 0p], POP 5.0* [0c 0q 0f 0s 0p], RET 5.0* [0c 0q 0f 0s 0p], ADD 4.6 [0c 0q 0f 0s 0p], MOV 4.5 [0c 0q 0f 0s 0p]

## Null pointer exception (26)

SUB 3.6 [0c 0q 1f 0s 0p], AND 3.6 [0c 0q 0f 0s 0p], B 3.3 [0c 0q 2f 0s 0p], CMP 3.2 [0c 0q 0f 0s 0p], MUL 3.2 [0c 0q 0f 0s 0p], LDR 3.2 [0c 0q 0f 0s 0p], BR 3.0* [0c 0q 0f 0s 0p], LSL 2.8 [0c 0q 0f 0s 0p], STR 2.6 [0c 0q 0f 0s 0p], ROR 2.6 [0c 0q 0f 0s 0p], ADC 2.5 [0c 0q 0f 0s 0p], BL 2.5 [0c 0q 0f 0s 0p], LSR 2.4 [0c 0q 0f 0s 0p], STRB 2.4 [0c 0q 0f 0s 0p], ORR 2.3 [0c 0q 0f 0s 0p], MOVK 2.2 [0c 0q 0f 0s 0p], LDRB 2.2 [0c 0q 0f 0s 0p], TST 2.2 [0c 0q 0f 0s 0p], EOR 2.1 [0c 0q 0f 0s 0p], SBC 2.1 [0c 0q 0f 0s 0p], SVC 2.1 [0c 0q 0f 0s 0p], NEG 2.1 [0c 0q 0f 0s 0p], LDRH 2.0 [0c 0q 0f 0s 0p], ASR 2.0 [0c 0q 0f 0s 0p], ABS 2.0* [0c 0q 0f 0s 0p], NOT 2.0* [0c 0q 0f 0s 0p]

## Memory leak (3)

BKPT 1.9 [0c 2979q 0f 0s 0p], IT 1.3 [0c 62116q 0f 0s 0p], QSUB 0.6 [0c 405q 0f 0s 0p]

## Race condition (2)

FCMP 1.0 [0c 21q 1f 0s 0p], AESIMC 0.4 [1526c 0q 0f 0s 0p]

## Heisenbug (598)

MOVN 2.0 [0c 0q 0f 0s 0p], BRK 2.0 [0c 0q 0f 0s 0p], STP 1.9 [0c 0q 0f 0s 0p], ADR 1.9 [0c 0q 0f 0s 0p], MOVT 1.9 [0c 0q 0f 0s 0p], CBZ 1.9 [0c 0q 0f 0s 0p], MRS 1.9 [0c 0q 0f 0s 0p], BX 1.9 [0c 0q 0f 0s 0p], LDM 1.9 [0c 0q 0f 0s 0p], MVN 1.8 [0c 0q 0f 0s 0p], ORN 1.8 [0c 0q 0f 0s 0p], STM 1.8 [0c 0q 0f 0s 0p], LDP 1.8 [0c 0q 0f 0s 0p], MOVZ 1.8 [0c 0q 0f 0s 0p], BLX 1.7 [0c 0q 0f 0s 0p], STRD 1.7 [0c 0q 0f 0s 0p], HINT 1.6 [0c 0q 0f 0s 0p], MOVW 1.6 [0c 0q 0f 0s 0p], STUR 1.6 [0c 0q 0f 0s 0p], MLA 1.6 [0c 0q 0f 0s 0p], RSB 1.6 [0c 0q 0f 0s 0p], TEQ 1.6 [0c 0q 0f 0s 0p], MSR 1.6 [0c 0q 0f 0s 0p], CLZ 1.6 [0c 0q 0f 0s 0p], LDUR 1.6 [0c 0q 0f 0s 0p], LDRD 1.6 [0c 0q 0f 0s 0p], USHR 1.6 [0c 0q 0f 0s 0p], WFI 1.5 [0c 0q 0f 0s 0p], LDRSH 1.5 [0c 0q 0f 0s 0p], BIT 1.5 [0c 0q 0f 0s 0p], REV 1.5 [0c 0q 0f 0s 0p], CBNZ 1.5 [0c 0q 0f 0s 0p], LDRSB 1.5 [0c 0q 0f 0s 0p], BLR 1.5 [0c 0q 0f 0s 0p], YIELD 1.5 [0c 0q 0f 0s 0p], SWP 1.5 [0c 0q 0f 0s 0p], VMOV 1.4 [0c 0q 0f 0s 0p], LDREX 1.4 [0c 0q 0f 0s 0p], BIC 1.4 [0c 0q 0f 0s 0p], ERET 1.4 [0c 0q 0f 0s 0p], ADRP 1.4 [0c 0q 0f 0s 0p], SYS 1.4 [0c 0q 0f 0s 0p], VADD 1.4 [0c 0q 0f 0s 0p], LDXR 1.4 [0c 0q 0f 0s 0p], MADD 1.4 [0c 0q 0f 0s 0p], DMB 1.4 [0c 0q 0f 0s 0p], CMN 1.4 [0c 0q 0f 0s 0p], UDIV 1.3 [0c 0q 0f 0s 0p], LDRSW 1.3 [0c 0q 0f 0s 0p], LD1 1.3 [0c 0q 0f 0s 0p], RBIT 1.3 [0c 0q 12f 0s 0p], STREX 1.3 [0c 0q 0f 0s 0p], MVNI 1.3 [0c 0q 0f 0s 0p], STRH 1.3 [0c 0q 0f 0s 0p], SDIV 1.3 [0c 0q 0f 0s 0p], FMOV 1.2 [0c 0q 0f 0s 0p], WFE 1.2 [0c 0q 0f 0s 0p], DSB 1.2 [0c 0q 0f 0s 0p], TBZ 1.2 [0c 0q 0f 0s 0p], VLDR 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

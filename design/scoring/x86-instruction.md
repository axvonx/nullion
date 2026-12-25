# Scoring: x86-instruction (Name an x86 instruction)

1070 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (1%) | 6 | 0 |
| npe | 34 (3%) | 35 | 0 |
| leak | 4 (0%) | 4 | 0 |
| race | 10 (1%) | 10 | 0 |
| heisenbug | 1016 (95%) | 1015 | 0 |

Same tier as today: 1069/1070 (100%).

## Off-by-one (6)

NOT 6.0* [0c 25q 0f 0s 0p], OR 6.0* [0c 152q 0f 0s 0p], MOV 5.0 [0c 0q 0f 0s 0p], ADD 4.8 [0c 0q 0f 0s 0p], XOR 4.7 [0c 172q 0f 0s 0p], PUSH 4.4 [0c 0q 1f 0s 0p]

## Null pointer exception (34)

AND 4.2 [0c 320q 0f 0s 0p], JMP 4.2 [806c 0q 8f 0s 0p], SUB 4.2 [0c 0q 0f 0s 0p], NOP 4.0 [3255c 120q 1f 0s 0p], CALL 4.0 [0c 0q 0f 0s 1p], INC 3.9 [0c 0q 0f 0s 0p], RET 3.7 [0c 0q 0f 0s 0p], DEC 3.5 [0c 0q 0f 0s 0p], CMP 3.5 [0c 0q 0f 0s 0p], POP 3.4 [0c 0q 0f 0s 0p], MUL 3.2 [0c 0q 0f 0s 0p], SYSCALL 3.1 [0c 3764q 1f 0s 25p], INT n 3.0 [2679c 0q 0f 0s 21p], TEST 2.9 [1098c 0q 1f 0s 0p], SAL 2.8 [0c 0q 0f 0s 0p], LEA 2.6 [0c 0q 0f 0s 0p], DIV 2.6 [0c 0q 0f 0s 0p], IMUL 2.6 [0c 0q 0f 0s 18p], MOVZX 2.5 [0c 0q 0f 0s 7p], NEG 2.5 [0c 0q 0f 0s 0p], XCHG 2.5 [0c 0q 3f 0s 26p], CPUID 2.5 [2655c 165q 0f 0s 90p], MOVS 2.4 [0c 0q 0f 0s 17p], INT03 2.4 [0c 0q 0f 0s 1p], LOOP 2.4 [0c 0q 0f 0s 0p], CLI 2.3 [0c 0q 0f 0s 0p], ADC 2.3 [0c 0q 0f 0s 0p], REP 2.2 [0c 0q 0f 0s 15p], PUSHA 2.2 [0c 0q 0f 0s 5p], PUSHF 2.2 [0c 0q 0f 0s 0p], POPP 2.1 [0c 0q 0f 0s 0p], IRET 2.1 [0c 0q 0f 0s 2p], MOVD 2.1 [0c 0q 0f 0s 3p], CMPXCHG 2.0 [0c 0q 0f 0s 20p]

## Memory leak (4)

CRC32 1.9 [0c 589q 0f 0s 0p], RDTSC 1.8 [0c 143q 0f 0s 49p], PREFETCH 1.4 [0c 550q 0f 0s 0p], RDRAND 1.4 [0c 40q 2f 0s 67p]

## Race condition (10)

CMOVcc 1.9 [577c 10q 0f 0s 57p], POPCNT 1.9 [996c 0q 0f 0s 64p], SYSENTER 1.7 [0c 10q 0f 0s 9p], FADD 1.4 [0c 0q 0f 0s 19p], RDSEED 1.1 [0c 0q 0f 0s 21p], LZCNT 1.0 [0c 0q 0f 0s 19p], CMPXCHG8B 0.9 [0c 0q 0f 0s 29p], FDIV 0.9 [0c 0q 0f 0s 74p], CLFLUSH 0.8 [0c 11q 0f 0s 7p], VMFUNC 0.2 [0c 0q 0f 0s 19p]

## Heisenbug (1016)

STI 2.0 [0c 0q 0f 0s 0p], BSWAP 2.0 [0c 0q 0f 0s 7p], IDIV 1.9 [0c 0q 0f 0s 13p], MOVSX 1.9 [0c 0q 0f 0s 1p], LEAVE 1.9 [0c 0q 3f 0s 0p], POPF 1.9 [0c 0q 1f 0s 1p], STD 1.9 [0c 0q 0f 0s 0p], PAUSE 1.9 [0c 0q 2f 0s 0p], HLT 1.9 [426c 0q 0f 0s 0p], OUT 1.8 [0c 0q 0f 0s 0p], RCL 1.8 [0c 0q 0f 0s 0p], MOVSD 1.8 [0c 0q 0f 0s 0p], LOCK 1.8 [0c 0q 4f 0s 0p], SBB 1.8 [0c 0q 0f 0s 0p], CLD 1.8 [0c 0q 0f 0s 0p], PAND 1.7 [0c 0q 0f 0s 0p], MOVSS 1.7 [0c 0q 0f 0s 1p], CLC 1.6 [0c 0q 0f 0s 0p], CMPS 1.6 [0c 0q 0f 0s 4p], STC 1.6 [0c 0q 0f 0s 0p], CWD 1.6 [0c 0q 0f 0s 0p], POPA 1.5 [0c 0q 0f 0s 0p], BTC 1.5 [0c 0q 0f 0s 0p], IN 1.5 [0c 0q 0f 0s 0p], BT 1.5 [0c 0q 0f 0s 2p], TESTUI 1.5 [0c 0q 0f 0s 0p], ADDSD 1.4 [0c 0q 0f 0s 2p], PXOR 1.4 [0c 0q 0f 0s 2p], STOS 1.4 [0c 0q 0f 0s 6p], MOVAPS 1.3 [0c 0q 0f 0s 1p], MOVDQA 1.3 [0c 0q 0f 0s 3p], MOVDQU 1.3 [0c 0q 0f 0s 4p], SYSRET 1.3 [0c 0q 0f 0s 3p], BSF 1.3 [0c 0q 0f 0s 0p], SHRD 1.3 [0c 0q 0f 0s 0p], SETcc 1.3 [0c 0q 2f 0s 4p], SYSEXIT 1.3 [0c 0q 0f 0s 4p], CBW 1.3 [0c 0q 0f 0s 0p], LSL 1.3 [0c 0q 0f 0s 0p], ADDPS 1.3 [0c 0q 0f 0s 4p], ENTER 1.3 [0c 0q 1f 0s 0p], MOVUPS 1.2 [0c 0q 0f 0s 4p], MULSS 1.2 [0c 0q 0f 0s 1p], BTR 1.2 [0c 0q 0f 0s 0p], FLD 1.2 [0c 0q 0f 0s 0p], MULSD 1.2 [0c 0q 0f 0s 0p], POR 1.2 [0c 0q 0f 0s 2p], RDMSR 1.2 [0c 0q 0f 0s 4p], OUTS 1.2 [0c 0q 0f 0s 0p], BTS 1.2 [0c 0q 0f 0s 0p], SQRTPS 1.2 [0c 0q 0f 0s 1p], BSR 1.2 [0c 0q 0f 0s 0p], XORPD 1.2 [0c 0q 0f 0s 1p], LFENCE 1.2 [0c 0q 0f 0s 10p], XORPS 1.2 [0c 0q 0f 0s 2p], ADDPD 1.1 [0c 0q 0f 0s 2p], LODS 1.1 [0c 0q 0f 0s 7p], MAXSD 1.1 [0c 0q 0f 0s 0p], UIRET 1.1 [0c 0q 0f 0s 0p], CMPSD 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

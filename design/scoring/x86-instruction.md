# Scoring: x86-instruction (Name an x86 instruction)

1043 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (1%) | 6 | 0 |
| npe | 34 (3%) | 34 | 0 |
| leak | 10 (1%) | 10 | 0 |
| race | 3 (0%) | 3 | 0 |
| heisenbug | 990 (95%) | 990 | 0 |

Same tier as today: 1043/1043 (100%).

## Off-by-one (6)

NOT 6.0* [0c 25q 0f 0s], OR 6.0* [0c 152q 0f 0s], MOV 5.0 [0c 0q 0f 0s], ADD 4.8 [0c 0q 0f 0s], XOR 4.7 [0c 172q 0f 0s], PUSH 4.4 [0c 0q 1f 0s]

## Null pointer exception (34)

AND 4.2 [0c 320q 0f 0s], JMP 4.2 [806c 0q 8f 0s], SUB 4.2 [0c 0q 0f 0s], NOP 4.0 [3255c 120q 1f 0s], CALL 4.0 [0c 0q 0f 0s], INC 3.9 [0c 0q 0f 0s], RET 3.7 [0c 0q 0f 0s], DEC 3.5 [0c 0q 0f 0s], CMP 3.5 [0c 0q 0f 0s], POP 3.4 [0c 0q 0f 0s], MUL 3.2 [0c 0q 0f 0s], SYSCALL 3.1 [3250c 3764q 1f 0s], INT n 3.0 [2679c 0q 0f 0s], TEST 2.9 [1098c 0q 1f 0s], SAL 2.8 [0c 0q 0f 0s], LEA 2.6 [0c 0q 0f 0s], DIV 2.6 [0c 0q 0f 0s], IMUL 2.6 [0c 0q 0f 0s], MOVZX 2.5 [0c 0q 0f 0s], NEG 2.5 [0c 0q 0f 0s], XCHG 2.5 [0c 0q 3f 0s], CPUID 2.5 [2655c 165q 0f 0s], MOVS 2.4 [0c 0q 0f 0s], INT03 2.4 [0c 0q 0f 0s], LOOP 2.4 [0c 0q 0f 0s], CLI 2.3 [0c 0q 0f 0s], ADC 2.3 [0c 0q 0f 0s], REP 2.2 [0c 0q 0f 0s], PUSHA 2.2 [0c 0q 0f 0s], PUSHF 2.2 [0c 0q 0f 0s], POPP 2.1 [0c 0q 0f 0s], IRET 2.1 [0c 0q 0f 0s], MOVD 2.1 [0c 0q 0f 0s], CMPXCHG 2.0 [0c 0q 0f 0s]

## Memory leak (10)

CRC32 1.9 [0c 589q 0f 0s], RDTSC 1.8 [0c 143q 0f 0s], PREFETCH 1.4 [0c 550q 0f 0s], RDRAND 1.4 [0c 40q 2f 0s], SETcc 1.3 [0c 12102q 2f 0s], VZEROUPPER 0.5 [11178c 0q 0f 0s], ADOX 0.5 [0c 69q 0f 0s], PARAMETERS 0.2 [0c 22954q 0f 0s], CAPABILITIES 0.2 [0c 137q 1f 0s], WAKEUP 0.1 [0c 438q 6f 0s]

## Race condition (3)

POPCNT 1.9 [996c 12q 0f 0s], SYSENTER 1.7 [0c 10q 0f 0s], CLFLUSH 0.8 [0c 11q 0f 0s]

## Heisenbug (990)

STI 2.0 [0c 0q 0f 0s], BSWAP 2.0 [0c 0q 0f 0s], IDIV 1.9 [0c 0q 0f 0s], MOVSX 1.9 [0c 0q 0f 0s], LEAVE 1.9 [0c 0q 3f 0s], POPF 1.9 [0c 0q 1f 0s], STD 1.9 [0c 0q 0f 0s], CMOVcc 1.9 [0c 0q 0f 0s], PAUSE 1.9 [0c 0q 2f 0s], HLT 1.9 [426c 0q 0f 0s], OUT 1.8 [0c 0q 0f 0s], RCL 1.8 [0c 0q 0f 0s], MOVSD 1.8 [0c 0q 0f 0s], LOCK 1.8 [0c 0q 4f 0s], SBB 1.8 [0c 0q 0f 0s], CLD 1.8 [0c 0q 0f 0s], PAND 1.7 [0c 0q 0f 0s], MOVSS 1.7 [0c 0q 0f 0s], CLC 1.6 [0c 0q 0f 0s], CMPS 1.6 [0c 0q 0f 0s], STC 1.6 [0c 0q 0f 0s], CWD 1.6 [0c 0q 0f 0s], POPA 1.5 [0c 0q 0f 0s], BTC 1.5 [0c 0q 0f 0s], IN 1.5 [0c 0q 0f 0s], BT 1.5 [0c 0q 0f 0s], TESTUI 1.5 [0c 0q 0f 0s], ADDSD 1.4 [0c 0q 0f 0s], PXOR 1.4 [0c 0q 0f 0s], FADD 1.4 [0c 0q 0f 0s], STOS 1.4 [0c 0q 0f 0s], MOVAPS 1.3 [0c 0q 0f 0s], MOVDQA 1.3 [0c 0q 0f 0s], MOVDQU 1.3 [0c 0q 0f 0s], SYSRET 1.3 [0c 0q 0f 0s], BSF 1.3 [0c 0q 0f 0s], SHRD 1.3 [0c 0q 0f 0s], SYSEXIT 1.3 [0c 0q 0f 0s], CBW 1.3 [0c 0q 0f 0s], LSL 1.3 [0c 0q 0f 0s], ADDPS 1.3 [0c 0q 0f 0s], ENTER 1.3 [0c 0q 1f 0s], MOVUPS 1.2 [0c 0q 0f 0s], MULSS 1.2 [0c 0q 0f 0s], BTR 1.2 [0c 0q 0f 0s], FLD 1.2 [0c 0q 0f 0s], MULSD 1.2 [0c 0q 0f 0s], POR 1.2 [0c 0q 0f 0s], RDMSR 1.2 [0c 0q 0f 0s], OUTS 1.2 [0c 0q 0f 0s], BTS 1.2 [0c 0q 0f 0s], SQRTPS 1.2 [0c 0q 0f 0s], BSR 1.2 [0c 0q 0f 0s], XORPD 1.2 [0c 0q 0f 0s], LFENCE 1.2 [0c 0q 0f 0s], XORPS 1.2 [0c 0q 0f 0s], ADDPD 1.1 [0c 0q 0f 0s], LODS 1.1 [0c 0q 0f 0s], MAXSD 1.1 [0c 0q 0f 0s], UIRET 1.1 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

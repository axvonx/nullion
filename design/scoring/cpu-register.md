# Scoring: cpu-register (Name a register found inside a CPU (a named register on any processor architecture))

343 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 5 | 0 |
| npe | 23 (7%) | 16 | 0 |
| leak | 2 (1%) | 19 | 0 |
| race | 2 (1%) | 26 | 0 |
| heisenbug | 315 (92%) | 277 | 0 |

Same tier as today: 283/343 (83%).

## Off-by-one (1)

program counter 4.5 [1513c 105q 0f 0s 0p]

## Null pointer exception (23)

stack pointer 4.2 [623c 162q 0f 0s 0p], accumulator 4.1 [986c 0q 0f 0s 0p], general-purpose register 4.0* [0c 0q 0f 0s 0p], RAX 3.6 [0c 0q 0f 0s 0p], status register 3.5 [675c 1502q 2f 0s 0p], RDX 3.3 [0c 0q 0f 0s 0p], frame pointer 3.1 [0c 7q 0f 0s 0p], RBX 3.0 [0c 0q 0f 0s 0p], instruction register 2.8 [457c 0q 0f 0s 0p], floating-point register 2.8 [0c 0q 0f 0s 0p], RDI 2.7 [0c 0q 0f 0s 0p], RSI 2.7 [0c 0q 0f 0s 0p], RCX 2.6 [0c 0q 0f 0s 0p], data register 2.6 [0c 0q 0f 0s 0p], argument pointer 2.6 [0c 0q 0f 0s 0p], DS 2.5 [0c 54q 0f 0s 0p], address register 2.4 [0c 0q 0f 0s 0p], index register 2.4 [336c 0q 0f 0s 0p], link register 2.3 [262c 0q 0f 0s 0p], vector register 2.3 [0c 0q 0f 0s 0p], control register 2.3 [912c 0q 0f 0s 0p], CS 2.2 [0c 0q 0f 0s 0p], pointer register 2.0* [0c 0q 0f 0s 0p]

## Memory leak (2)

HI/LO 1.8 [0c 71q 0f 0s 0p], time CSR 0.3 [0c 268q 1f 0s 0p]

## Race condition (2)

HL 1.4 [0c 0q 0f 3379s 0p], processor interrupt level 0.7 [0c 0q 0f 1831s 0p]

## Heisenbug (315)

B register 2.0 [0c 0q 0f 0s 0p], memory address register 1.9 [595c 0q 0f 0s 0p], memory data register 1.8 [396c 0q 0f 0s 0p], FS 1.8 [0c 0q 0f 0s 0p], SS 1.8 [0c 0q 0f 0s 0p], segment register 1.8 [0c 0q 0f 0s 0p], system register 1.8 [0c 0q 0f 0s 0p], GS 1.7 [0c 0q 0f 0s 0p], ES 1.6 [0c 0q 0f 0s 0p], DE register 1.6 [0c 0q 0f 0s 0p], MMX register 1.6 [0c 0q 0f 0s 0p], time-stamp counter 1.5 [0c 0q 0f 0s 0p], CR0 1.5 [0c 0q 0f 0s 0p], global pointer 1.4 [0c 0q 0f 0s 0p], task register 1.3 [0c 0q 0f 0s 0p], base register 1.2 [0c 0q 0f 0s 0p], debug register 1.2 [270c 0q 0f 0s 0p], zero register 1.2 [238c 0q 0f 0s 0p], floating-point status register 1.2 [0c 0q 0f 0s 0p], CR3 1.1 [0c 0q 0f 0s 0p], shadow register 1.1 [0c 0q 0f 0s 0p], CPU ID register 1.1 [0c 0q 0f 0s 0p], limit register 1.1 [0c 0q 0f 0s 0p], SPSR 1.1 [0c 0q 0f 0s 0p], CR4 1.0 [0c 0q 0f 0s 0p], coprocessor register 1.0 [0c 0q 0f 0s 0p], hvien 1.0 [0c 0q 0f 0s 0p], x87 stack register 0.9 [0c 0q 0f 0s 0p], CR2 0.9 [0c 0q 0f 0s 0p], GDTR 0.9 [0c 0q 0f 0s 0p], TICK 0.9 [0c 0q 1f 0s 0p], access register 0.9 [0c 0q 0f 0s 0p], context register 0.9 [0c 0q 0f 0s 0p], constant register 0.9 [0c 0q 0f 0s 0p], interrupt vector register 0.8 [0c 0q 0f 0s 0p], IDTR 0.8 [0c 0q 0f 0s 0p], FPCR 0.7 [0c 0q 0f 0s 0p], mstatus 0.7 [0c 0q 0f 0s 0p], platform register 0.7 [0c 0q 0f 0s 0p], mepc 0.7 [0c 0q 0f 0s 0p], cycle CSR 0.7 [0c 0q 0f 0s 0p], CR1 0.7 [0c 0q 0f 0s 0p], MPIDR 0.6 [0c 0q 0f 0s 0p], thread pointer 0.6 [0c 0q 0f 0s 0p], sscratch 0.6 [0c 0q 0f 0s 0p], current window pointer 0.6 [0c 0q 0f 0s 0p], DR7 0.6 [0c 0q 0f 0s 0p], SCTLR_EL1 0.6 [0c 0q 0f 0s 0p], instret 0.6 [0c 0q 0f 0s 0p], mask register 0.5 [0c 0q 0f 0s 0p], trap program counter 0.5 [0c 0q 0f 39s 0p], scause 0.5 [0c 0q 0f 0s 0p], graphics status register 0.5 [0c 0q 0f 0s 0p], MXCSR 0.5 [0c 0q 0f 0s 0p], trap level register 0.5 [0c 0q 0f 0s 0p], ISR_EL1 0.5 [0c 0q 0f 0s 0p], hpmcounter 0.5 [0c 0q 0f 0s 0p], mip 0.5 [0c 0q 0f 0s 0p], sepc 0.5 [0c 0q 0f 0s 0p], DR6 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

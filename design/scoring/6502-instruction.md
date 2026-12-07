# Scoring: 6502-instruction (Name a 6502 instruction)

82 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 14 | 0 |
| npe | 28 (34%) | 21 | 0 |
| leak | 12 (15%) | 14 | 0 |
| race | 2 (2%) | 11 | 0 |
| heisenbug | 38 (46%) | 22 | 0 |

Same tier as today: 31/82 (38%).

## Off-by-one (2)

NOP 6.0* [3255c 120q 0f 0s 0p], AND 6.0* [0c 84q 0f 0s 0p]

## Null pointer exception (28)

STA 4.0* [0c 232q 0f 0s 0p], JMP 3.5 [0c 0q 8f 0s 0p], LDA 3.2 [0c 1187q 0f 0s 0p], ADC 3.1 [0c 632q 0f 0s 0p], BEQ 3.0 [0c 0q 0f 0s 0p], CMP 3.0 [0c 156q 0f 0s 0p], RTS 2.9 [0c 0q 0f 0s 0p], BNE 2.8 [0c 0q 0f 0s 0p], LDX 2.7 [0c 0q 0f 0s 0p], SBC 2.7 [0c 0q 0f 0s 0p], INC 2.7 [0c 0q 0f 0s 0p], EOR 2.6 [0c 0q 0f 0s 0p], LDY 2.6 [0c 0q 0f 0s 0p], ORA 2.5 [0c 0q 0f 0s 0p], CLC 2.5 [0c 0q 0f 0s 0p], INX 2.5 [0c 0q 0f 0s 0p], PHA 2.5 [0c 0q 0f 0s 0p], JSR 2.4 [0c 147q 0f 0s 0p], BRK 2.4 [0c 46q 0f 0s 0p], LSR 2.4 [0c 0q 0f 0s 0p], DEC 2.2 [0c 0q 0f 0s 0p], TAX 2.2 [0c 0q 0f 0s 0p], PLA 2.2 [0c 0q 0f 0s 0p], DEX 2.2 [0c 872q 0f 0s 0p], BPL 2.1 [0c 104q 0f 0s 0p], SEC 2.0 [0c 0q 0f 0s 0p], ROL 2.0 [0c 0q 0f 0s 0p], RTI 2.0 [0c 0q 0f 0s 0p]

## Memory leak (12)

BCC 1.9 [0c 215q 0f 0s 0p], ROR 1.9 [0c 338049q 0f 0s 0p], BCS 1.7 [0c 84q 0f 0s 0p], TSX 1.6 [0c 720q 0f 0s 0p], CLI 1.5 [0c 30776q 0f 0s 0p], BMI 1.5 [0c 39q 0f 0s 0p], PHP 1.4 [0c 1475484q 0f 0s 0p], SED 1.1 [0c 37532q 0f 0s 0p], SRE 0.7 [0c 50q 0f 0s 0p], STP 0.7 [0c 83q 0f 0s 0p], ANC 0.4 [0c 749q 0f 0s 0p], XAA 0.3 [0c 155q 0f 0s 0p]

## Race condition (2)

ASL 1.8 [0c 22q 0f 0s 0p], STX 1.6 [0c 13q 0f 0s 0p]

## Heisenbug (38)

CLD 2.0 [0c 1q 0f 0s 0p], STY 1.9 [0c 0q 0f 0s 0p], BIT 1.8 [0c 0q 0f 0s 0p], TXA 1.8 [0c 0q 0f 0s 0p], CPX 1.8 [0c 0q 0f 0s 0p], INY 1.8 [0c 0q 0f 0s 0p], DEY 1.7 [0c 0q 0f 0s 0p], TAY 1.7 [0c 0q 0f 0s 0p], PLP 1.6 [0c 0q 0f 0s 0p], SEI 1.6 [0c 0q 0f 0s 0p], CPY 1.5 [0c 0q 0f 0s 0p], BRA 1.4 [0c 0q 0f 0s 0p], TYA 1.3 [0c 0q 0f 0s 0p], TXS 1.3 [0c 0q 0f 0s 0p], PHX 1.3 [0c 0q 0f 0s 0p], BVC 1.2 [0c 0q 0f 0s 0p], PHY 1.2 [0c 0q 0f 0s 0p], BVS 1.1 [0c 0q 0f 0s 0p], PLY 1.0* [0c 0q 0f 0s 0p], CLV 0.9 [0c 0q 0f 0s 0p], LAX 0.9 [0c 0q 0f 0s 0p], TSB 0.9 [0c 0q 0f 0s 0p], WAI 0.9 [0c 2q 0f 0s 0p], TRB 0.9 [0c 0q 0f 0s 0p], STZ 0.9 [0c 0q 0f 0s 0p], RRA 0.8 [0c 0q 0f 0s 0p], PLX 0.7 [0c 0q 0f 0s 0p], DCP 0.7 [0c 0q 0f 0s 0p], SAX 0.7 [0c 0q 0f 0s 0p], LAS 0.6 [0c 0q 0f 0s 0p], TAS 0.5 [0c 0q 0f 0s 0p], RLA 0.5 [0c 0q 0f 0s 0p], ALR 0.5 [0c 0q 0f 0s 0p], ISC 0.4 [0c 0q 0f 0s 0p], SLO 0.4 [0c 0q 0f 0s 0p], SHX 0.4 [0c 0q 0f 0s 0p], SHA 0.3 [0c 0q 0f 0s 0p], SHY 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: executable-format (Name an executable file format)

35 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (6%) | 3 | 0 |
| npe | 5 (14%) | 5 | 0 |
| leak | 1 (3%) | 4 | 0 |
| race | 1 (3%) | 10 | 0 |
| heisenbug | 26 (74%) | 13 | 0 |

Same tier as today: 17/35 (49%).

## Off-by-one (2)

ELF 3.7 [9410c 8364q 0f 0s 0p], PE 3.4 [3090c 26073q 0f 0s 0p]

## Null pointer exception (5)

a.out 3.1 [979c 0q 0f 0s 0p], APK 3.0 [23715c 1417189q 0f 0s 0p], WebAssembly 2.6 [0c 2947q 1f 0s 0p], .class 2.6 [965c 79765q 1f 0s 0p], Mach-O 2.2 [1717c 811q 4f 0s 0p]

## Memory leak (1)

Universal binary 1.2 [586c 149q 0f 0s 0p]

## Race condition (1)

Fat binary 1.4 [748c 23q 0f 0s 0p]

## Heisenbug (26)

MZ 2.0 [1204c 0q 0f 0s 0p], COM 1.8 [1100c 0q 0f 0s 0p], .dex 1.7 [0c 0q 0f 0s 0p], COFF 1.4 [856c 0q 0f 0s 0p], LX 1.3 [0c 0q 0f 54s 0p], NE 1.1 [322c 0q 0f 0s 0p], PEF 0.9 [156c 0q 0f 0s 0p], .oat 0.8 [0c 0q 0f 0s 0p], XCOFF 0.7 [86c 0q 0f 0s 0p], PIF 0.7 [145c 0q 0f 0s 0p], Arm Image Format 0.7 [17c 0q 0f 0s 0p], bFLT 0.6 [735c 0q 2f 0s 0p], ECOFF 0.6 [39c 0q 0f 0s 0p], LE 0.6 [130c 0q 0f 0s 0p], VMS image 0.5 [0c 0q 0f 0s 0p], CP/M-68K 0.4 [0c 0q 0f 0s 0p], CP/M-86 CMD 0.4 [162c 0q 0f 0s 0p], GOFF 0.4 [56c 0q 0f 0s 0p], Hunk 0.3 [126c 0q 4f 0s 0p], SOM 0.3 [0c 0q 0f 0s 0p], NetWare Loadable Module 0.3 [40c 0q 0f 0s 0p], FDPIC 0.3 [0c 0q 0f 0s 0p], GEMDOS PRG 0.3 [0c 0q 0f 0s 0p], OS/360 Object File Format 0.2 [21c 0q 0f 0s 0p], FlexOS 186 0.2 [0c 0q 0f 0s 0p], FlexOS 286 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

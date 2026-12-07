# Scoring: basic-keyword (Name a BASIC keyword)

98 answers (Bit Flip and Works on my machine left out); 36 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 13 (13%) | 6 | 0 |
| npe | 38 (39%) | 24 | 0 |
| leak | 8 (8%) | 21 | 0 |
| race | 1 (1%) | 23 | 0 |
| heisenbug | 38 (39%) | 24 | 0 |

Same tier as today: 43/98 (44%).

## Off-by-one (13)

IF 5.9 [0c 62116q 0f 0s 0p], FOR 5.6 [0c 71980q 0f 0s 0p], GOTO 5.6 [0c 1068q 6f 0s 0p], PRINT 5.0 [0c 0q 0f 0s 0p], THEN 5.0* [0c 0q 0f 0s 0p], REM 5.0* [0c 0q 0f 0s 0p], NEXT 5.0* [0c 0q 1f 0s 0p], END 5.0* [0c 0q 0f 0s 0p], WHILE 4.9 [0c 0q 0f 0s 0p], ELSE 4.8 [0c 0q 0f 0s 0p], AND 4.5 [0c 95q 0f 0s 0p], INPUT 4.5 [0c 0q 1f 0s 0p], FUNCTION 4.4 [0c 0q 0f 0s 0p]

## Null pointer exception (38)

LET 4.0* [0c 0q 0f 0s 0p], OR 4.0* [0c 158q 0f 0s 0p], NOT 4.0* [0c 53q 0f 0s 0p], RUN 4.0* [0c 51q 0f 0s 0p], LEN 4.0* [0c 0q 0f 0s 0p], STOP 4.0* [0c 0q 1f 0s 0p], DATA 3.0* [0c 0q 0f 0s 0p], NEW 3.0* [0c 0q 0f 0s 0p], READ 3.0* [0c 0q 0f 0s 0p], CALL 3.0* [0c 0q 0f 0s 0p], LIST 3.0* [0c 0q 0f 0s 0p], LOAD 3.0* [0c 0q 0f 0s 0p], SAVE 3.0* [0c 0q 0f 0s 0p], INT 3.0* [0c 13595q 0f 0s 0p], TAB 3.0* [0c 0q 0f 0s 0p], COLOR 3.0* [0c 21872q 4f 0s 0p], UNTIL 2.6 [0c 0q 0f 0s 0p], RESUME 2.5 [0c 0q 0f 0s 0p], CIRCLE 2.5 [0c 0q 2f 0s 0p], USING 2.5 [0c 1814q 0f 0s 0p], SOUND 2.4 [0c 0q 0f 0s 0p], DRAW 2.3 [0c 0q 0f 0s 0p], PEEK 2.2 [0c 0q 22f 0s 0p], RESTORE 2.2 [0c 0q 1f 0s 0p], SCREEN 2.2 [0c 0q 49f 0s 0p], INSTR 2.2 [0c 90q 0f 0s 0p], CONT 2.2 [0c 0q 0f 0s 0p], LEFT$ 2.1 [0c 0q 0f 0s 0p], TRACE 2.1 [0c 0q 1f 0s 0p], SPC 2.1 [0c 26q 0f 0s 0p], VAL 2.0 [0c 26q 0f 0s 0p], DO 2.0* [0c 0q 0f 0s 0p], LOOP 2.0* [0c 0q 0f 0s 0p], GET 2.0* [0c 0q 0f 0s 0p], TO 2.0* [0c 0q 0f 0s 0p], EXIT 2.0* [0c 0q 0f 0s 0p], XOR 2.0* [0c 1636q 0f 0s 0p], DELETE 2.0* [0c 0q 0f 0s 0p]

## Memory leak (8)

CHR$ 2.0 [0c 169q 0f 0s 0p], STRING$ 1.9 [0c 185468q 0f 0s 0p], STR$ 1.8 [0c 184440q 0f 0s 0p], BOX 1.3 [0c 977q 0f 0s 0p], DIRECTORY 1.0* [0c 19710q 0f 0s 0p], DEL 1.0* [0c 317q 0f 0s 0p], PDL 0.7 [0c 64q 0f 0s 0p], TROFF 0.4 [0c 42q 1f 0s 0p]

## Race condition (1)

SCRATCH 0.0* [0c 0q 20f 0s 0p]

## Heisenbug (38)

ASC 1.9 [0c 0q 0f 0s 0p], VTAB 1.9 [0c 0q 0f 0s 0p], WAIT 1.9 [0c 0q 0f 0s 0p], INKEY$ 1.9 [0c 0q 0f 0s 0p], PAINT 1.9 [0c 0q 1f 0s 0p], WINDOW 1.8 [0c 0q 2f 0s 0p], PLAY 1.8 [0c 0q 0f 0s 0p], RENUMBER 1.7 [0c 0q 0f 0s 0p], BACKUP 1.6 [0c 0q 2f 0s 0p], LPRINT 1.6 [0c 0q 5f 0s 0p], STORE 1.5 [0c 0q 1f 0s 0p], MONITOR 1.5 [0c 0q 2f 0s 0p], HTAB 1.4 [0c 0q 0f 0s 0p], INVERSE 1.4 [0c 0q 0f 0s 0p], ONERR 1.4 [0c 0q 0f 0s 0p], VOL 1.3 [0c 0q 0f 0s 0p], DLOAD 1.3 [0c 0q 0f 0s 0p], DSAVE 1.2 [0c 0q 0f 0s 0p], RECALL 1.2 [0c 0q 1f 0s 0p], COLLECT 1.2 [0c 0q 0f 0s 0p], HIMEM 1.1 [0c 0q 0f 0s 0p], SCALE 1.1 [0c 0q 1f 0s 0p], GSHAPE 1.1 [0c 0q 0f 0s 0p], HEADER 1.1 [0c 0q 0f 0s 0p], SSHAPE 1.1 [0c 0q 0f 0s 0p], HOME 1.0* [0c 0q 1f 0s 0p], FLASH 1.0* [0c 0q 1f 0s 0p], POP 1.0* [0c 0q 0f 0s 0p], TRON 1.0* [0c 0q 1f 0s 0p], TEMPO 1.0* [0c 0q 0f 0s 0p], SCRN 0.9 [0c 0q 0f 0s 0p], FILTER 0.9 [0c 0q 1f 0s 0p], JOY 0.9 [0c 0q 0f 0s 0p], LOMEM 0.7 [0c 0q 0f 0s 0p], NOTRACE 0.6 [0c 0q 0f 0s 0p], RREG 0.5 [0c 0q 0f 0s 0p], DVERIFY 0.5 [0c 0q 0f 0s 0p], NORMAL 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

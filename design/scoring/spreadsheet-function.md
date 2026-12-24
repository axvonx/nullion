# Scoring: spreadsheet-function (Name a spreadsheet function)

517 answers (Bit Flip and Works on my machine left out); 90 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 21 (4%) | 32 | 0 |
| npe | 112 (22%) | 96 | 0 |
| leak | 21 (4%) | 62 | 0 |
| race | 5 (1%) | 119 | 0 |
| heisenbug | 358 (69%) | 208 | 0 |

Same tier as today: 325/517 (63%).

## Off-by-one (21)

SUM 6.0 [0c 0q 0f 0s 0p], ROUND 6.0* [0c 0q 2f 0s 0p], AND 6.0* [0c 0q 0f 0s 0p], OR 6.0* [0c 0q 0f 0s 0p], AVERAGE 5.6 [0c 0q 0f 0s 0p], IF 5.6 [0c 0q 0f 0s 53p], MAX 5.2 [0c 0q 0f 0s 0p], COUNT 5.0 [0c 0q 0f 0s 0p], COUNTIF 5.0* [0c 2047q 0f 0s 7p], TODAY 5.0* [0c 0q 0f 0s 0p], DATE 5.0* [0c 0q 0f 0s 0p], LEFT 5.0* [0c 0q 0f 0s 0p], MATCH 5.0* [0c 0q 3f 0s 0p], INDEX 5.0* [0c 0q 0f 0s 0p], NOW 5.0* [0c 0q 0f 0s 0p], XOR 5.0* [0c 0q 0f 0s 0p], DAY 5.0* [0c 0q 0f 0s 0p], LOWER 5.0* [0c 0q 0f 0s 0p], RIGHT 5.0* [0c 0q 0f 0s 0p], VLOOKUP 4.8 [0c 5022q 0f 0s 51p], MIN 4.8 [0c 0q 0f 0s 0p]

## Null pointer exception (112)

LOOKUP 4.3 [0c 0q 0f 0s 0p], CONCATENATE 4.2 [0c 0q 0f 0s 0p], SQRT 4.0* [13513c 414q 0f 0s 0p], ABS 4.0* [7425c 226q 0f 0s 0p], INT 4.0* [0c 0q 0f 0s 0p], MID 4.0* [0c 0q 0f 0s 0p], MOD 4.0* [0c 0q 0f 0s 0p], PI 4.0* [0c 0q 0f 0s 0p], RAND 4.0* [0c 0q 4f 0s 0p], YEAR 4.0* [0c 0q 0f 0s 0p], IFERROR 4.0* [0c 0q 0f 0s 1p], SUMIF 4.0* [0c 0q 0f 0s 3p], TIME 4.0* [0c 0q 41f 0s 0p], MEDIAN 4.0* [0c 0q 1f 0s 0p], LEN 4.0* [0c 0q 0f 0s 0p], MONTH 4.0* [0c 0q 0f 0s 0p], TEXT 4.0* [0c 0q 0f 0s 0p], UPPER 4.0* [0c 0q 0f 0s 0p], FALSE 4.0* [0c 0q 0f 0s 0p], TRUE 4.0* [0c 0q 0f 0s 0p], FILTER 3.1 [0c 0q 1f 0s 0p], WEEKDAY 3.0 [0c 0q 0f 0s 0p], RANDBETWEEN 3.0 [0c 0q 0f 0s 0p], COS 3.0* [0c 0q 0f 0s 0p], ROW 3.0* [0c 0q 0f 0s 0p], SIN 3.0* [0c 0q 0f 0s 0p], TAN 3.0* [0c 0q 0f 0s 0p], AVERAGEIF 3.0 [0c 0q 0f 0s 1p], LOG 3.0* [0c 0q 0f 0s 0p], XLOOKUP 3.0 [0c 174q 0f 0s 27p], CONCAT 3.0* [0c 12141q 3f 0s 0p], REPLACE 3.0* [0c 0q 3f 0s 0p], SORT 3.0* [0c 0q 0f 0s 0p], CHAR 3.0* [0c 0q 0f 0s 0p], FIND 3.0* [0c 0q 0f 0s 0p], HOUR 3.0* [0c 0q 0f 0s 0p], MINUTE 3.0* [0c 0q 0f 0s 0p], SECOND 3.0* [0c 0q 0f 0s 0p], VAR 3.0* [0c 0q 0f 0s 0p], IFS 3.0 [0c 0q 0f 0s 0p], NPV 2.9 [0c 0q 0f 0s 0p], HLOOKUP 2.9 [0c 0q 0f 0s 2p], SUMIFS 2.9 [0c 1292q 0f 0s 6p], SUBSTITUTE 2.9 [0c 0q 0f 0s 0p], TRUNC 2.8 [0c 0q 0f 0s 0p], COUNTIFS 2.8 [0c 0q 0f 0s 1p], TRANSPOSE 2.8 [0c 0q 0f 0s 0p], LN 2.8 [18442c 87q 0f 0s 0p], HYPERLINK 2.7 [0c 19202q 0f 0s 0p], FLOOR 2.7 [0c 0q 0f 0s 0p], VALUE 2.6 [0c 0q 0f 0s 0p], PMT 2.5 [0c 0q 0f 0s 0p], TRIM 2.5 [0c 0q 1f 0s 0p], MODE 2.5 [0c 0q 0f 0s 0p], LCM 2.5 [0c 0q 0f 0s 0p], PERCENTILE 2.5 [0c 0q 0f 0s 0p], GCD 2.5 [8050c 435q 0f 0s 0p], SMALL 2.5 [0c 0q 2f 0s 0p], ISTEXT 2.5 [0c 0q 0f 0s 2p], DATEVALUE 2.4 [0c 0q 0f 0s 2p] ...

## Memory leak (21)

VAR.S 2.0 [0c 53914q 0f 0s 0p], MAXIFS 1.9 [0c 48q 0f 0s 0p], UNICODE 1.8 [0c 26394q 6f 0s 0p], PEARSON 1.8 [0c 155q 0f 0s 0p], POISSON 1.4 [0c 719q 0f 0s 0p], GOOGLEFINANCE 1.4 [0c 435q 0f 0s 4p], INFO 1.4 [0c 225q 2f 0s 0p], VSTACK 1.4 [0c 212q 0f 0s 21p], HSTACK 1.4 [0c 171q 0f 0s 0p], DCOUNT 1.3 [0c 49q 0f 0s 0p], WEBSERVICE 1.3 [0c 60255q 0f 0s 0p], XIRR 1.3 [0c 48q 0f 0s 5p], WEIBULL 1.3 [0c 275q 0f 0s 0p], ARABIC 1.1 [0c 2358q 0f 0s 0p], GOOGLETRANSLATE 1.1 [0c 1905q 1f 0s 0p], STDEV 1.0* [0c 61q 0f 0s 0p], COLUMNS 1.0* [0c 344q 1f 0s 0p], SHEETS 1.0* [0c 54677q 4f 2335s 0p], RTD 1.0 [0c 316q 0f 0s 0p], DELTA 0.7 [6689c 0q 0f 0s 0p], MUNIT 0.6 [0c 155q 5f 0s 0p]

## Race condition (5)

ISODD 2.0 [0c 0q 0f 0s 28p], IMPORTDATA 1.9 [0c 29q 0f 0s 1p], UNICHAR 1.5 [0c 29q 0f 0s 1p], BIN2HEX 1.5 [0c 14q 1f 0s 1p], ATAN 1.0* [0c 13q 0f 0s 0p]

## Heisenbug (358)

ADDRESS 2.0 [0c 0q 0f 0s 0p], FREQUENCY 2.0 [0c 0q 0f 0s 0p], FLOOR.MATH 1.9 [0c 0q 0f 0s 0p], IFNA 1.9 [0c 0q 0f 0s 2p], RATE 1.9 [0c 0q 1f 0s 0p], VAR.P 1.9 [0c 0q 0f 0s 0p], CEILING.MATH 1.9 [0c 0q 0f 0s 0p], DEC2BIN 1.9 [0c 0q 1f 0s 0p], IRR 1.9 [0c 0q 0f 0s 0p], IMPORTRANGE 1.9 [0c 0q 0f 0s 0p], FV 1.9 [0c 0q 0f 0s 0p], ISNA 1.9 [0c 0q 0f 0s 0p], EVEN 1.9 [0c 0q 0f 0s 0p], SEQUENCE 1.9 [0c 0q 0f 0s 0p], DEC2HEX 1.8 [0c 0q 1f 0s 0p], NORMDIST 1.8 [0c 0q 0f 0s 0p], ODD 1.8 [0c 0q 0f 0s 0p], COMBIN 1.8 [0c 0q 0f 0s 0p], TEXTSPLIT 1.8 [0c 0q 0f 0s 2p], EXACT 1.8 [0c 0q 0f 0s 0p], QUOTIENT 1.8 [0c 0q 0f 0s 0p], ISFORMULA 1.8 [0c 0q 0f 0s 0p], BASE 1.8 [0c 0q 0f 0s 0p], TREND 1.8 [0c 0q 2f 0s 0p], XMATCH 1.8 [0c 0q 0f 0s 4p], BIN2DEC 1.7 [0c 0q 1f 0s 0p], SHEET 1.7 [0c 0q 1f 0s 0p], GROUPBY 1.7 [0c 0q 0f 0s 0p], TIMEVALUE 1.7 [0c 0q 0f 0s 0p], ISEMAIL 1.7 [0c 0q 0f 0s 0p], INTERCEPT 1.7 [0c 0q 2f 0s 0p], HEX2BIN 1.7 [0c 0q 3f 0s 0p], SINH 1.7 [0c 0q 0f 0s 0p], BITXOR 1.7 [0c 0q 0f 0s 0p], GEOMEAN 1.7 [0c 0q 0f 0s 17p], ARRAYFORMULA 1.7 [0c 0q 0f 0s 0p], AVERAGEA 1.7 [0c 0q 0f 0s 0p], DEC2OCT 1.7 [0c 0q 0f 0s 0p], RSQ 1.7 [0c 0q 0f 0s 0p], PERCENTILE.INC 1.6 [0c 0q 0f 0s 0p], CLEAN 1.6 [0c 0q 0f 0s 0p], SKEW 1.6 [0c 0q 0f 0s 0p], SUMSQ 1.6 [0c 0q 0f 0s 0p], EFFECT 1.6 [0c 0q 0f 0s 0p], HEX2DEC 1.6 [0c 0q 2f 0s 0p], LAMBDA 1.6 [0c 0q 2f 0s 0p], RANK.AVG 1.6 [0c 0q 0f 0s 0p], PERMUT 1.6 [0c 0q 0f 0s 0p], TRIMMEAN 1.6 [0c 0q 0f 0s 0p], ROMAN 1.6 [0c 0q 0f 0s 0p], PRICE 1.6 [0c 0q 0f 0s 0p], ISERR 1.6 [0c 0q 0f 0s 0p], ISO.CEILING 1.6 [0c 0q 0f 0s 0p], IMAGE 1.6 [0c 0q 2f 0s 0p], COVAR 1.6 [0c 0q 0f 0s 0p], MROUND 1.5 [0c 0q 0f 0s 0p], BITOR 1.5 [0c 0q 0f 0s 0p], GETPIVOTDATA 1.5 [0c 0q 0f 0s 1p], T.DIST 1.5 [0c 0q 0f 0s 0p], AGGREGATE 1.5 [0c 0q 14f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

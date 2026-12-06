# Scoring: spreadsheet-function (Name a spreadsheet function)

168 answers (Bit Flip and Works on my machine left out); 32 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 17 (10%) | 17 | 0 |
| npe | 55 (33%) | 55 | 0 |
| leak | 8 (5%) | 8 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 87 (52%) | 87 | 0 |

Same tier as today: 168/168 (100%).

## Off-by-one (17)

SUM 6.0 [0c 0q 0f 0s 0p], ROUND 6.0* [0c 0q 2f 0s 0p], AND 6.0* [0c 0q 0f 0s 0p], OR 6.0* [0c 0q 0f 0s 0p], AVERAGE 5.6 [0c 0q 0f 0s 0p], IF 5.6 [0c 0q 0f 0s 53p], MAX 5.2 [0c 0q 0f 0s 0p], COUNT 5.0 [0c 0q 0f 0s 0p], COUNTIF 5.0* [0c 2047q 0f 0s 7p], TODAY 5.0* [0c 0q 0f 0s 0p], DATE 5.0* [0c 0q 0f 0s 0p], LEFT 5.0* [0c 0q 0f 0s 0p], MATCH 5.0* [0c 0q 3f 0s 0p], INDEX 5.0* [0c 0q 0f 0s 0p], NOW 5.0* [0c 0q 0f 0s 0p], XOR 5.0* [0c 0q 0f 0s 0p], VLOOKUP 4.8 [0c 5022q 0f 0s 51p]

## Null pointer exception (55)

LOOKUP 4.3 [0c 0q 0f 0s 0p], CONCATENATE 4.2 [0c 0q 0f 0s 0p], IFERROR 4.0* [0c 0q 0f 0s 1p], SUMIF 4.0* [0c 0q 0f 0s 3p], TIME 4.0* [0c 0q 41f 0s 0p], MEDIAN 4.0* [0c 0q 1f 0s 0p], FILTER 3.1 [0c 0q 1f 0s 0p], WEEKDAY 3.0 [0c 0q 0f 0s 0p], AVERAGEIF 3.0 [0c 0q 0f 0s 1p], LOG 3.0* [0c 0q 0f 0s 0p], XLOOKUP 3.0 [0c 174q 0f 0s 27p], CONCAT 3.0* [0c 12141q 3f 0s 0p], REPLACE 3.0* [0c 0q 3f 0s 0p], SORT 3.0* [0c 0q 0f 0s 0p], NPV 2.9 [0c 0q 0f 0s 0p], HLOOKUP 2.9 [0c 0q 0f 0s 2p], SUMIFS 2.9 [0c 1292q 0f 0s 6p], SUBSTITUTE 2.9 [0c 0q 0f 0s 0p], COUNTIFS 2.8 [0c 0q 0f 0s 1p], HYPERLINK 2.7 [0c 19202q 0f 0s 0p], VALUE 2.6 [0c 0q 0f 0s 0p], PMT 2.5 [0c 0q 0f 0s 0p], TRIM 2.5 [0c 0q 1f 0s 0p], MODE 2.5 [0c 0q 0f 0s 0p], LCM 2.5 [0c 0q 0f 0s 0p], GCD 2.5 [8050c 435q 0f 0s 0p], DATEVALUE 2.4 [0c 0q 0f 0s 2p], SUBTOTAL 2.4 [0c 0q 0f 0s 0p], REGEXREPLACE 2.4 [0c 59q 0f 0s 1p], RANK 2.3 [0c 0q 1f 0s 0p], SUMPRODUCT 2.3 [0c 337q 0f 0s 2p], PROPER 2.3 [0c 0q 1f 0s 0p], SLOPE 2.2 [0c 0q 0f 0s 0p], EOMONTH 2.2 [0c 0q 0f 0s 0p], OFFSET 2.2 [0c 0q 0f 0s 0p], UNIQUE 2.2 [0c 0q 0f 0s 0p], FORECAST 2.2 [0c 0q 0f 0s 0p], CHOOSE 2.2 [0c 0q 0f 0s 0p], DAYS 2.2 [0c 0q 0f 0s 0p], AVERAGEIFS 2.2 [0c 0q 0f 0s 0p], STDEV.S 2.2 [0c 0q 0f 0s 0p], REGEXEXTRACT 2.2 [0c 0q 0f 0s 1p], EDATE 2.1 [0c 0q 0f 0s 1p], CORREL 2.1 [0c 0q 0f 0s 1p], WEEKNUM 2.1 [0c 0q 0f 0s 0p], NETWORKDAYS 2.1 [0c 0q 0f 0s 0p], TEXTJOIN 2.1 [0c 349q 0f 0s 3p], INDIRECT 2.1 [0c 0q 0f 0s 0p], ISOWEEKNUM 2.0 [0c 0q 0f 0s 0p], LET 2.0 [0c 0q 0f 0s 0p], ISBLANK 2.0* [0c 0q 0f 0s 7p], ISNUMBER 2.0* [0c 0q 0f 0s 10p], COUNTA 2.0* [0c 0q 0f 0s 3p], COLUMN 2.0* [0c 0q 0f 0s 0p], MAP 2.0* [0c 0q 0f 0s 0p]

## Memory leak (8)

MAXIFS 1.9 [0c 48q 0f 0s 0p], UNICODE 1.8 [0c 26394q 6f 0s 0p], POISSON 1.4 [0c 719q 0f 0s 0p], GOOGLEFINANCE 1.4 [0c 435q 0f 0s 4p], DCOUNT 1.3 [0c 49q 0f 0s 0p], XIRR 1.3 [0c 48q 0f 0s 5p], COLUMNS 1.0* [0c 344q 1f 0s 0p], DELTA 0.7 [6689c 0q 0f 0s 0p]

## Race condition (1)

UNICHAR 1.5 [0c 29q 0f 0s 1p]

## Heisenbug (87)

ADDRESS 2.0 [0c 0q 0f 0s 0p], FREQUENCY 2.0 [0c 0q 0f 0s 0p], FLOOR.MATH 1.9 [0c 0q 0f 0s 0p], IFNA 1.9 [0c 0q 0f 0s 2p], RATE 1.9 [0c 0q 1f 0s 0p], CEILING.MATH 1.9 [0c 0q 0f 0s 0p], DEC2BIN 1.9 [0c 0q 1f 0s 0p], IRR 1.9 [0c 0q 0f 0s 0p], IMPORTRANGE 1.9 [0c 0q 0f 0s 0p], SEQUENCE 1.9 [0c 0q 0f 0s 0p], DEC2HEX 1.8 [0c 0q 1f 0s 0p], NORMDIST 1.8 [0c 0q 0f 0s 0p], EXACT 1.8 [0c 0q 0f 0s 0p], QUOTIENT 1.8 [0c 0q 0f 0s 0p], ISFORMULA 1.8 [0c 0q 0f 0s 0p], TREND 1.8 [0c 0q 2f 0s 0p], XMATCH 1.8 [0c 0q 0f 0s 4p], BIN2DEC 1.7 [0c 0q 1f 0s 0p], SHEET 1.7 [0c 0q 1f 0s 0p], GROUPBY 1.7 [0c 0q 0f 0s 0p], TIMEVALUE 1.7 [0c 0q 0f 0s 0p], INTERCEPT 1.7 [0c 0q 2f 0s 0p], PERCENTILE.INC 1.6 [0c 0q 0f 0s 0p], HEX2DEC 1.6 [0c 0q 2f 0s 0p], LAMBDA 1.6 [0c 0q 2f 0s 0p], ROMAN 1.6 [0c 0q 0f 0s 0p], COVAR 1.6 [0c 0q 0f 0s 0p], T.DIST 1.5 [0c 0q 0f 0s 0p], LINEST 1.5 [0c 0q 0f 0s 0p], IMAGINARY 1.5 [0c 0q 4f 0s 0p], PERCENTRANK 1.5 [0c 0q 0f 0s 0p], IPMT 1.4 [0c 0q 1f 0s 1p], RANDARRAY 1.4 [0c 0q 0f 0s 0p], MMULT 1.4 [0c 0q 0f 0s 0p], MINIFS 1.4 [0c 0q 0f 0s 0p], REPT 1.4 [0c 0q 2f 0s 0p], NORMSDIST 1.4 [0c 0q 0f 0s 0p], XNPV 1.4 [0c 0q 0f 0s 0p], NORMINV 1.4 [0c 0q 0f 0s 0p], DSUM 1.4 [0c 0q 0f 0s 0p], SCAN 1.4 [0c 0q 0f 0s 0p], WORKDAY.INTL 1.3 [0c 0q 0f 0s 0p], YEARFRAC 1.3 [0c 0q 0f 0s 0p], CEILING.PRECISE 1.3 [0c 0q 0f 0s 0p], OCT2DEC 1.3 [0c 0q 0f 0s 0p], DMIN 1.3 [0c 0q 0f 0s 0p], DMAX 1.2 [0c 0q 0f 0s 0p], PPMT 1.2 [0c 0q 0f 0s 1p], IMPRODUCT 1.2 [0c 0q 0f 0s 0p], NORMSINV 1.2 [0c 0q 0f 0s 0p], ISREF 1.1 [0c 0q 0f 0s 1p], DAYS360 1.1 [0c 0q 0f 0s 0p], NUMBERVALUE 1.1 [0c 0q 0f 0s 0p], FLOOR.PRECISE 1.1 [0c 0q 0f 0s 0p], CHOOSECOLS 1.1 [0c 0q 0f 0s 2p], DAVERAGE 1.1 [0c 0q 0f 0s 0p], STANDARDIZE 1.1 [0c 0q 0f 0s 0p], MDETERM 1.1 [0c 0q 0f 0s 0p], COMPLEX 1.1 [0c 0q 0f 0s 0p], MIRR 1.1 [0c 0q 0f 0s 4p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: spreadsheet-function (Name a spreadsheet function)

168 answers (Bit Flip and Works on my machine left out); 32 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 17 (10%) | 16 | 0 |
| npe | 55 (33%) | 55 | 0 |
| leak | 12 (7%) | 12 | 0 |
| race | 1 (1%) | 2 | 0 |
| heisenbug | 83 (49%) | 83 | 0 |

Same tier as today: 165/168 (98%).

## Off-by-one (17)

SUM 6.0 [0c 0q 0f 0s], ROUND 6.0* [0c 0q 2f 0s], AND 6.0* [0c 0q 0f 0s], OR 6.0* [0c 0q 0f 0s], AVERAGE 5.6 [0c 0q 0f 0s], IF 5.6 [0c 0q 0f 0s], MAX 5.2 [0c 0q 0f 0s], COUNT 5.0 [0c 0q 0f 0s], COUNTIF 5.0* [0c 2047q 0f 0s], TODAY 5.0* [0c 0q 0f 0s], DATE 5.0* [0c 0q 0f 0s], LEFT 5.0* [0c 0q 0f 0s], MATCH 5.0* [0c 0q 3f 0s], INDEX 5.0* [0c 0q 0f 0s], NOW 5.0* [0c 0q 0f 0s], XOR 5.0* [0c 0q 0f 0s], VLOOKUP 4.8 [0c 5022q 0f 0s]

## Null pointer exception (55)

LOOKUP 4.3 [0c 0q 0f 0s], CONCATENATE 4.2 [0c 0q 0f 0s], IFERROR 4.0* [0c 0q 0f 0s], SUMIF 4.0* [0c 0q 0f 0s], TIME 4.0* [0c 0q 41f 0s], MEDIAN 4.0* [0c 0q 1f 0s], FILTER 3.1 [0c 0q 1f 0s], WEEKDAY 3.0 [0c 0q 0f 0s], AVERAGEIF 3.0 [0c 0q 0f 0s], LOG 3.0* [0c 0q 0f 0s], XLOOKUP 3.0 [0c 174q 0f 0s], CONCAT 3.0* [0c 12141q 3f 0s], REPLACE 3.0* [0c 0q 3f 0s], SORT 3.0* [0c 0q 0f 0s], NPV 2.9 [0c 0q 0f 0s], HLOOKUP 2.9 [0c 0q 0f 0s], SUMIFS 2.9 [0c 1292q 0f 0s], SUBSTITUTE 2.9 [0c 0q 0f 0s], COUNTIFS 2.8 [0c 0q 0f 0s], HYPERLINK 2.7 [0c 19202q 0f 0s], VALUE 2.6 [0c 0q 0f 0s], PMT 2.5 [0c 0q 0f 0s], TRIM 2.5 [0c 0q 1f 0s], MODE 2.5 [0c 0q 0f 0s], LCM 2.5 [0c 0q 0f 0s], GCD 2.5 [8050c 435q 0f 0s], DATEVALUE 2.4 [0c 0q 0f 0s], SUBTOTAL 2.4 [0c 0q 0f 0s], REGEXREPLACE 2.4 [0c 59q 0f 0s], RANK 2.3 [0c 0q 1f 0s], SUMPRODUCT 2.3 [0c 337q 0f 0s], PROPER 2.3 [0c 0q 1f 0s], SLOPE 2.2 [0c 0q 0f 0s], EOMONTH 2.2 [0c 0q 0f 0s], OFFSET 2.2 [0c 0q 0f 0s], UNIQUE 2.2 [0c 0q 0f 0s], FORECAST 2.2 [0c 0q 0f 0s], CHOOSE 2.2 [0c 0q 0f 0s], DAYS 2.2 [0c 0q 0f 0s], AVERAGEIFS 2.2 [0c 0q 0f 0s], STDEV.S 2.2 [0c 0q 0f 0s], REGEXEXTRACT 2.2 [0c 0q 0f 0s], EDATE 2.1 [0c 0q 0f 0s], CORREL 2.1 [0c 0q 0f 0s], WEEKNUM 2.1 [0c 0q 0f 0s], NETWORKDAYS 2.1 [0c 0q 0f 0s], TEXTJOIN 2.1 [0c 349q 0f 0s], INDIRECT 2.1 [0c 0q 0f 0s], ISOWEEKNUM 2.0 [0c 0q 0f 0s], LET 2.0 [0c 0q 0f 0s], ISBLANK 2.0* [0c 0q 0f 0s], ISNUMBER 2.0* [0c 0q 0f 0s], COUNTA 2.0* [0c 0q 0f 0s], COLUMN 2.0* [0c 0q 0f 0s], MAP 2.0* [0c 0q 0f 0s]

## Memory leak (12)

IMPORTRANGE 1.9 [0c 11729q 0f 0s], MAXIFS 1.9 [0c 48q 0f 0s], UNICODE 1.8 [0c 26394q 6f 0s], GROUPBY 1.7 [0c 27942q 0f 0s], POISSON 1.4 [0c 719q 0f 0s], GOOGLEFINANCE 1.4 [0c 435q 0f 0s], DCOUNT 1.3 [0c 49q 0f 0s], XIRR 1.3 [0c 48q 0f 0s], COLUMNS 1.0* [0c 344q 1f 0s], ROWS 1.0* [0c 7782q 1f 0s], AREAS 0.8 [0c 1357q 0f 0s], DELTA 0.7 [6689c 0q 0f 0s]

## Race condition (1)

UNICHAR 1.5 [0c 29q 0f 0s]

## Heisenbug (83)

ADDRESS 2.0 [0c 0q 0f 0s], FREQUENCY 2.0 [0c 0q 0f 0s], FLOOR.MATH 1.9 [0c 0q 0f 0s], IFNA 1.9 [0c 0q 0f 0s], RATE 1.9 [0c 0q 1f 0s], CEILING.MATH 1.9 [0c 0q 0f 0s], DEC2BIN 1.9 [0c 0q 1f 0s], IRR 1.9 [0c 0q 0f 0s], SEQUENCE 1.9 [0c 0q 0f 0s], DEC2HEX 1.8 [0c 0q 1f 0s], NORMDIST 1.8 [0c 0q 0f 0s], EXACT 1.8 [0c 0q 0f 0s], QUOTIENT 1.8 [0c 0q 0f 0s], ISFORMULA 1.8 [0c 0q 0f 0s], TREND 1.8 [0c 0q 2f 0s], XMATCH 1.8 [0c 0q 0f 0s], BIN2DEC 1.7 [0c 0q 1f 0s], SHEET 1.7 [0c 0q 1f 0s], TIMEVALUE 1.7 [0c 0q 0f 0s], INTERCEPT 1.7 [0c 0q 2f 0s], PERCENTILE.INC 1.6 [0c 0q 0f 0s], HEX2DEC 1.6 [0c 0q 2f 0s], LAMBDA 1.6 [0c 0q 2f 0s], ROMAN 1.6 [0c 0q 0f 0s], COVAR 1.6 [0c 0q 0f 0s], T.DIST 1.5 [0c 0q 0f 0s], LINEST 1.5 [0c 0q 0f 0s], IMAGINARY 1.5 [0c 0q 4f 0s], PERCENTRANK 1.5 [0c 0q 0f 0s], IPMT 1.4 [0c 0q 1f 0s], RANDARRAY 1.4 [0c 0q 0f 0s], MMULT 1.4 [0c 0q 0f 0s], MINIFS 1.4 [0c 0q 0f 0s], REPT 1.4 [0c 0q 2f 0s], NORMSDIST 1.4 [0c 0q 0f 0s], XNPV 1.4 [0c 0q 0f 0s], NORMINV 1.4 [0c 0q 0f 0s], DSUM 1.4 [0c 0q 0f 0s], SCAN 1.4 [0c 0q 0f 0s], WORKDAY.INTL 1.3 [0c 0q 0f 0s], YEARFRAC 1.3 [0c 0q 0f 0s], CEILING.PRECISE 1.3 [0c 0q 0f 0s], OCT2DEC 1.3 [0c 0q 0f 0s], DMIN 1.3 [0c 0q 0f 0s], DMAX 1.2 [0c 0q 0f 0s], PPMT 1.2 [0c 0q 0f 0s], IMPRODUCT 1.2 [0c 0q 0f 0s], NORMSINV 1.2 [0c 0q 0f 0s], ISREF 1.1 [0c 0q 0f 0s], DAYS360 1.1 [0c 0q 0f 0s], NUMBERVALUE 1.1 [0c 0q 0f 0s], FLOOR.PRECISE 1.1 [0c 0q 0f 0s], CHOOSECOLS 1.1 [0c 0q 0f 0s], DAVERAGE 1.1 [0c 0q 0f 0s], STANDARDIZE 1.1 [0c 0q 0f 0s], MDETERM 1.1 [0c 0q 0f 0s], COMPLEX 1.1 [0c 0q 0f 0s], MIRR 1.1 [0c 0q 0f 0s], DCOUNTA 1.1 [0c 0q 0f 0s], DSTDEV 1.0 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: spreadsheet, formula.

## spreadsheet-function

112 candidates; 75 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| VALUE | 24 | 101 | 1803 | 1.00 | off-by-one | counts | off-by-one | — |
| TIME | 13 | 211 | 3628 | 1.00 | off-by-one | counts | npe | — |
| CODE | 2 | 93 | 1166 | 0.85 | npe | counts | npe | — |
| RATE | 3 | 49 | 1053 | 0.81 | npe | counts | npe | — |
| FREQUENCY | 8 | 43 | 333 | 0.80 | npe | counts | leak | — |
| COMPLEX ⚠ counts said npe | 0 | 268 | 2604 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| IF | 14 | 9 | 1329 | 0.78 | npe | counts | off-by-one | — |
| T | 4 | 33 | 680 | 0.77 | npe | counts | npe | — |
| STANDARDIZE ⚠ counts said npe | 3 | 22 | 1132 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| MATCH | 1 | 48 | 610 | 0.73 | npe | counts | npe | — |
| COUNT | 0 | 77 | 689 | 0.73 | npe | counts | off-by-one | — |
| INDEX | 2 | 34 | 303 | 0.70 | npe | counts | npe | — |
| RANK | 0 | 44 | 594 | 0.67 | npe | counts | npe | — |
| MODE | 6 | 13 | 193 | 0.66 | npe | counts | leak | — |
| LOG | 0 | 25 | 564 | 0.62 | npe | counts | npe | — |
| CORREL | 0 | 22 | 313 | 0.58 | npe | counts | leak | — |
| ADDRESS | 4 | 1 | 996 | 0.55 | leak | counts | npe | — |
| POISSON | 0 | 17 | 166 | 0.52 | leak | counts | leak | — |
| REPLACE ⚠ counts said leak | 1 | 5 | 307 | 0.51 | off-by-one | judge (override) | off-by-one | — |
| CHOOSE | 1 | 7 | 183 | 0.51 | leak | counts | npe | — |
| SHEET ⚠ counts said leak | 1 | 11 | 45 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| OFFSET ⚠ counts said leak | 8 | 3 | 31 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| ROWS | 0 | 8 | 136 | 0.45 | leak | counts | npe | — |
| DELTA ⚠ counts said leak | 0 | 11 | 43 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| FORECAST | 0 | 4 | 73 | 0.37 | leak | counts | npe | — |
| NOW | 0 | 2 | 157 | 0.37 | leak | counts | race | — |
| SUBSTITUTE ⚠ counts said leak | 0 | 2 | 123 | 0.35 | off-by-one | judge (override) | off-by-one | — |
| DATE ⚠ counts said leak | 1 | 1 | 73 | 0.34 | off-by-one | judge (override) | off-by-one | — |
| COLUMN | 0 | 1 | 166 | 0.33 | leak | counts | npe | — |
| COLUMNS | 0 | 1 | 166 | 0.33 | leak | counts | npe | — |
| QUOTIENT | 0 | 2 | 83 | 0.33 | leak | counts | leak | — |
| SLOPE | 0 | 4 | 30 | 0.32 | leak | counts | leak | — |
| TREND | 0 | 2 | 50 | 0.30 | race | counts | leak | — |
| LOOKUP ⚠ counts said race | 0 | 4 | 20 | 0.30 | off-by-one | judge (override) | off-by-one | — |
| TODAY ⚠ counts said race | 0 | 1 | 65 | 0.28 | off-by-one | judge (override) | off-by-one | — |
| DAYS | 0 | 1 | 56 | 0.28 | race | counts | leak | — |
| NA | 0 | 1 | 8 | 0.18 | npe | judge | npe | — |
| IMAGINARY | 0 | 0 | 26 | 0.18 | heisenbug | counts | heisenbug | — |
| INDIRECT | 0 | 0 | 25 | 0.17 | womm | pin | npe | — |
| ERROR.TYPE | 0 | 1 | 6 | 0.16 | leak | judge | leak | — |
| GCD ⚠ counts said heisenbug | 0 | 0 | 19 | 0.16 | leak | judge (override) | leak | — |
| ROMAN | 0 | 1 | 5 | 0.16 | leak | judge | leak | — |
| INTERCEPT | 0 | 0 | 6 | 0.10 | leak | judge | leak | — |
| LCM | 0 | 0 | 4 | 0.09 | leak | judge | leak | — |
| HYPERLINK | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| DMAX | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| DMIN | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| BESSELJ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMREAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IRR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| IPMT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PPMT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NPV ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| NORMDIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NORMINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NORMSDIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NORMSINV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| COVAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SUBTOTAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AVERAGEIF ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AVERAGEIFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| COUNTIF ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| COUNTIFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| COUNTA ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| COUNTBLANK ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MAXIFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MINIFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SUMIF ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| SUMIFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SUMPRODUCT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| VLOOKUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| HLOOKUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| REPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TIMEVALUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DATEVALUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DAYS360 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EDATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EOMONTH ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WEEKNUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DSTDEV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSTDEVP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVARP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DAVERAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DCOUNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DCOUNTA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DGET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DPRODUCT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIN2DEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC2BIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC2HEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HEX2DEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OCT2DEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQRTPI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FACTDOUBLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DOLLARDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DOLLARFR | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| MIRR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PERCENTRANK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T.DIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUMX2MY2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUMX2PY2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUMXMY2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NUMBERVALUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WEEKDAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FLOOR.MATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FLOOR.PRECISE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CEILING.MATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CEILING.PRECISE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T.DIST.2T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T.DIST.RT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): COMPLEX (counts said npe, now heisenbug), DELTA (counts said leak, now heisenbug), GCD (counts said heisenbug, now leak), LOOKUP (counts said race, now off-by-one), OFFSET (counts said leak, now heisenbug), REPLACE (counts said leak, now off-by-one), SUBSTITUTE (counts said leak, now off-by-one), TODAY (counts said race, now off-by-one), STANDARDIZE (counts said npe, now heisenbug), DATE (counts said leak, now off-by-one), SHEET (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## spreadsheet-function
_Name a spreadsheet function_

Works on my machine:
- [ ] INDIRECT
- [ ] OFFSET
- [ ] SUMPRODUCT
- [ ] BESSELJ
- [ ] DGET
- [ ] SQRTPI
- [ ] other: 

Bit Flip:
- [ ] BESSELJ
- [ ] DOLLARFR
- [ ] SQRTPI
- [ ] DOLLARDE
- [ ] ROMAN
- [ ] FACTDOUBLE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 12 |
| aliases | done | 27 |
| recall | failed | 100 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## spreadsheet-function
_Name a spreadsheet function_

Works on my machine:
- [ ] INDIRECT
- [ ] OFFSET
- [ ] SUMPRODUCT
- [ ] BESSELJ
- [ ] DGET
- [ ] SQRTPI
- [ ] other: 

Bit Flip:
- [ ] BESSELJ
- [ ] DOLLARFR
- [ ] SQRTPI
- [ ] DOLLARDE
- [ ] ROMAN
- [ ] FACTDOUBLE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 12 |
| aliases | done | 27 |
| recall | failed | 27 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): NUMBERVALUE, STDEV.S, MEDIAN, PERCENTILE.INC, LINEST, MDETERM, XMATCH, AREAS, CHOOSECOLS, REGEXEXTRACT, PROPER, EXACT, REGEXREPLACE, UNICHAR, ENCODEURL, NETWORKDAYS, ISOWEEKNUM, WORKDAY.INTL, YEARFRAC, ISNUMBER, IFNA, ISREF, ISFORMULA, XIRR, XNPV, IMPRODUCT, LET, RANDARRAY, IMPORTRANGE, SCAN, REDUCE, GROUPBY, GOOGLEFINANCE.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:15 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): MMULT, UNICODE, XOR, ERF.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (317): ABS, ACCRINT, ACCRINTM, ACOS, ACOSH, ACOT, ACOTH, AGGREGATE, AMORDEGRC, AMORLINC, ARABIC, ARRAYTOTEXT, ASC, ASIN, ASINH, ATAN, ATAN2, ATANH, AVEDEV, AVERAGEA, BAHTTEXT, BASE, BESSELI, BESSELK, BESSELY, BETA.DIST, BETA.INV, BIN2HEX, BIN2OCT, BINOM.DIST, BINOM.INV, BITAND, BITLSHIFT, BITOR, BITRSHIFT, BITXOR, BYCOL, BYROW, CEILING, CELL, CHAR, CHIDIST, CHIINV, CHISQ.DIST, CHISQ.DIST.RT, CHISQ.INV, CHISQ.INV.RT, CHISQ.TEST, CHITEST, CHOOSEROWS, CLEAN, COMBIN, COMBINA, CONFIDENCE, CONFIDENCE.NORM, CONFIDENCE.T, CONVERT, COS, COSH, COT, COTH, COUPDAYBS, COUPDAYS, COUPDAYSNC, COUPNCD, COUPNUM, COUPPCD, COVARIANCE.S, CRITBINOM, CSC, CSCH, CUBEKPIMEMBER, CUBEMEMBER, CUBESET, CUBESETCOUNT, CUBEVALUE, CUMIPMT, CUMPRINC, DAY, DB, DBCS, DDB, DDE, DEC2OCT, DECIMAL, DEGREES, DETECTLANGUAGE, DEVSQ, DISC, DOLLAR, DROP, DURATION, EASTERSUNDAY, EFFECT, ERF.PRECISE, ERFC, ERFC.PRECISE, EUROCONVERT, EVEN, EXP, EXPAND, EXPON.DIST, F.DIST, F.DIST.RT, F.INV, F.INV.RT, F.TEST, FACT, FIELDVALUE, FILTERXML, FIND, FINDB, FISHER, FISHERINV, FIXED, FLOOR, FORECAST.ETS, FORECAST.LINEAR, FORMULATEXT, FV, FVSCHEDULE, GAMMA, GAMMA.DIST, GAMMA.INV, GAMMALN, GAMMALN.PRECISE, GAUSS, GEOMEAN, GESTEP, GETPIVOTDATA, GROWTH, HARMEAN, HEX2BIN, HEX2OCT, HOUR, HSTACK, HYPGEOM.DIST, IFS, IMABS, IMAGE, IMARGUMENT, IMCONJUGATE, IMCOS, IMCOSH, IMCOT, IMCSC, IMCSCH, IMDIV, IMEXP, IMLN, IMLOG10, IMLOG2, IMPOWER, IMSEC, IMSECH, IMSIN, IMSINH, IMSQRT, IMSUB, IMSUM, IMTAN, INFO, INT, INTRATE, ISERR, ISERROR, ISEVEN, ISLOGICAL, ISNA, ISNONTEXT, ISO.CEILING, ISODD, ISOMITTED, ISPMT, ISTEXT, JIS, KURT, LARGE, LEFTB, LEN, LENB, LN, LOG10, LOGEST, LOGINV, LOGNORM.DIST, LOGNORM.INV, LOWER, MAKEARRAY, MAXA, MDURATION, MID, MIDB, MIN, MINA, MINUTE, MINVERSE, MOD, MODE.MULT, MONTH, MROUND, MULTINOMIAL, MUNIT, NEGBINOM.DIST, NOMINAL, NOT, NPER, OCT2BIN, OCT2HEX, ODD, ODDFPRICE, ODDFYIELD, ODDLPRICE, ODDLYIELD, PDURATION, PEARSON, PERCENTILE, PERCENTILE.EXC, PERCENTRANK.EXC, PERMUT, PERMUTATIONA, PHI, PHONETIC, PI, PIVOTBY, POWER, PRICE, PRICEDISC, PRICEMAT, PROB, PRODUCT, PV, QUARTILE, QUARTILE.EXC, QUARTILE.INC, RADIANS, RAND, RANDBETWEEN, RANK.AVG, RECEIVED, REGISTER.ID, REPLACEB, RIGHT, RIGHTB, ROUNDDOWN, ROUNDUP, ROW, RRI, RSQ, RTD, SEARCH, SEARCHB, SEC, SECH, SECOND, SERIESSUM, SHEETS, SIGN, SIN, SINH, SKEW, SKEW.P, SLN, SMALL, SORTBY, SQRT, STDEV, STDEV.P, STDEVA, STDEVPA, STEYX, STOCKHISTORY, SUMSQ, SWITCH, SYD, T.INV, T.INV.2T, T.TEST, TAKE, TAN, TANH, TBILLEQ, TBILLPRICE, TBILLYIELD, TEXT, TEXTAFTER, TEXTBEFORE, TEXTSPLIT, TOCOL, TOROW, TRANSPOSE, TRIMMEAN, TRIMRANGE, TRUNC, TYPE, UPPER, VALUETOTEXT, VAR, VAR.P, VAR.S, VARA, VARPA, VDB, VSTACK, WEBSERVICE, WEEKNUM_ADD, WEIBULL, WEIBULL.DIST, WORKDAY, WRAPCOLS, WRAPROWS, YEAR, YIELD, YIELDDISC, YIELDMAT, Z.TEST, AI.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): BINOM.DIST.RANGE, CUBEMEMBERPROPERTY, CUBERANKEDMEMBER, FORECAST.ETS.ADD, FORECAST.ETS.CONFINT, FORECAST.ETS.MULT, FORECAST.ETS.PI.ADD, FORECAST.ETS.PI.MULT, FORECAST.ETS.SEASONALITY, FORECAST.ETS.STAT, FORECAST.ETS.STAT.ADD, FORECAST.ETS.STAT.MULT, MULTIPLE.OPERATIONS, NETWORKDAYS.INTL, OPT_PROB_INMONEY.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:46 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): CONVERT_ADD, CONVERT_OOO.
- Folded into an existing answer as an alias (2): NETWORKDAYS_EXCEL2003 -> NETWORKDAYS, WEEKNUM_EXCEL2003 -> WEEKNUM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:58 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): QUERY.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:04 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): ARRAYFORMULA, COPILOT, GOOGLETRANSLATE, IMPORTDATA, IMPORTFEED, IMPORTHTML, IMPORTXML, ISEMAIL, REGEXMATCH, SORTN, SPARKLINE, SPLIT.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/spreadsheet-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## spreadsheet-function
_Name a spreadsheet function_

Works on my machine:
- [ ] INDIRECT
- [ ] OFFSET
- [ ] SUMPRODUCT
- [ ] BESSELJ
- [ ] DGET
- [ ] SQRTPI
- [ ] other: 

Bit Flip:
- [ ] BESSELJ
- [ ] DOLLARFR
- [ ] SQRTPI
- [ ] DOLLARDE
- [ ] ROMAN
- [ ] FACTDOUBLE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 12 |
| aliases | done | 23 |
| recall | failed | 27 |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## spreadsheet-function
_Name a spreadsheet function_

Works on my machine:
- [ ] INDIRECT
- [ ] OFFSET
- [ ] SUMPRODUCT
- [ ] BESSELJ
- [ ] DGET
- [ ] SQRTPI
- [ ] other: 

Bit Flip:
- [ ] BESSELJ
- [ ] DOLLARFR
- [ ] SQRTPI
- [ ] DOLLARDE
- [ ] ROMAN
- [ ] FACTDOUBLE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 12 |
| aliases | done | 23 |
| recall | done | 28 |
| links | done | 0 |
| precision | done | 23 |
| search | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/spreadsheet-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (DOLLARFR; INDIRECT): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 106, pass B kept 107 of 230 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 54/54 common and mid probe answers playable (100%); all depths 82/82 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/spreadsheet-function-probe.md) |
| link coverage | WARN | 2/166 answers have an article (0 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 166 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 23 | 23 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 45 | 45 |
| Memory leak | 34 | 34 |
| Race condition | 12 | 12 |
| Heisenbug | 50 | 50 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 0 listed answers the bank lacks; 27 proposed sources exist (design/source-audit/spreadsheet-function.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: DOLLARFR**: It converts a decimal price into fractional dollar notation (for example, 1.125 to 1-1/8), a legacy financial function almost nobody types, but it is real and documented in Excel and LibreOffice Calc.
- **Works on my machine: INDIRECT**: It builds a cell reference from a text string at calculation time, and its volatility and dynamic-reference tricks are a classic show-off oddity that spreadsheet people love to retell.

Contenders:

- Bit Flip: SQRTPI: It returns the square root of number times pi, an exotic engineering-style function that is real and verifiable but rarely typed.
- Bit Flip: FACTDOUBLE: It computes the double factorial, a mathematical curiosity that is real and documented but almost never used in practice.
- Bit Flip: BESSELJ: It evaluates the Bessel function of the first kind, a deep engineering function that is exotic and verifiable but niche.
- Works on my machine: SUMPRODUCT: It is the array-math workhorse that show-offs reach for to replace helper columns, but it is more a power tool than a famous oddity.
- Works on my machine: OFFSET: It returns a shifted reference that can resize ranges dynamically, a clever trick, though it is less of a retold story than INDIRECT.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## spreadsheet-function
_Name a spreadsheet function_

Works on my machine:
- [ ] INDIRECT
- [ ] OFFSET
- [ ] SUMPRODUCT
- [ ] BESSELJ
- [ ] DGET
- [ ] SQRTPI
- [ ] other: 

Bit Flip:
- [ ] BESSELJ
- [ ] DOLLARFR
- [ ] SQRTPI
- [ ] DOLLARDE
- [ ] ROMAN
- [ ] FACTDOUBLE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 12 |
| aliases | done | 23 |
| recall | done | 27 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

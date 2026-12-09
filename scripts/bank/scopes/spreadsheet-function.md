# Scope: Name a spreadsheet function
id: spreadsheet-function · by: claude (draft: the owner may veto any line)

A named built-in worksheet function that a cell formula can call in Excel, LibreOffice Calc or Google Sheets. Each answer is the function's name as users type it (SUM, VLOOKUP), not a description of what it does. Functions the three apps share and functions only one of them ships both count. Names are accepted whether or not the function is newer than the other apps' versions, as long as the app documents it as built in.

## Sub-kinds
- math and statistics: SUM, ROUND, STDEV.S, SUMPRODUCT, MMULT
- lookup and reference: VLOOKUP, INDEX, MATCH, XLOOKUP, OFFSET, INDIRECT
- text: LEFT, TEXTJOIN, REGEXEXTRACT, SUBSTITUTE, PROPER
- date and time: DATEDIF, EDATE, NETWORKDAYS, ISOWEEKNUM
- logical and information: IF, IFERROR, IFS, ISBLANK, ISNUMBER
- financial: PMT, NPV, XIRR, RATE
- engineering: BESSELJ, DEC2HEX, COMPLEX
- database: DSUM, DGET, DCOUNT
- dynamic arrays, lambdas and web data: FILTER, SEQUENCE, UNIQUE, LET, LAMBDA, IMPORTRANGE, GOOGLEFINANCE

## In
- Any function documented as built in by Excel, LibreOffice Calc or Google Sheets, in any category above, current or retired (for example Excel's compatibility functions such as FORECAST).
- A function that is built in to one app only (IMPORTRANGE in Sheets, LET in Excel), as long as the app ships it.
- The bare function name, with or without the dot (STDEV.S, STDEVS in other apps are both fine if the app documents them).
- FALSE (align 2026-12-09: FALSE() is a documented built-in function in Excel, Sheets and Calc.)
- TRUE (align 2026-12-09: TRUE() is a documented built-in function in Excel, Sheets and Calc.)

## Out
- User-defined functions, named formulas and named ranges, including LAMBDAs saved under a name by the user.
- Add-in functions, such as those from the Analysis ToolPak, Solver, or third-party add-ons, and Apps Script or VBA custom functions.
- Functions of other spreadsheets only (Lotus 1-2-3 @-functions, Apple Numbers, Quattro Pro).
- Query and data-model languages: Power Query M, DAX, Google's QUERY language used inside QUERY() arguments.
- Operators and keywords (+, &, ^, TRUE, FALSE) and error values (#N/A, #REF!).
- Menu features and tools that are not formulas: PivotTable, Goal Seek, Data Validation, conditional formatting, charts.
- Function arguments, cell references and named ranges (A1, $B$2, Sheet1!C3).

## Examples
- off-by-one: SUM, IF, LEFT, COUNTA, VLOOKUP
- npe: INDEX, MATCH, XLOOKUP, IFERROR, TEXTJOIN
- leak: SEQUENCE, LAMBDA, FILTER, GOOGLEFINANCE, IMPORTRANGE
- race: XIRR, RANDARRAY, NOW, LET, NETWORKDAYS.INTL
- heisenbug: ISOWEEKNUM, BESSELJ, DSUM, DGET, OFFSET

## Rulings
- 2026-12-09 · FALSE is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-09 · TRUE is in · by: align (two Sonnet calls agreed) · owner may veto

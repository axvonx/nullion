# Scope: Name a BASIC keyword
id: basic-keyword · by: claude (draft: the owner may veto any line)

A reserved word of a classic BASIC: a statement, clause word, immediate-mode command or built-in function in an 8- or 16-bit-era or Microsoft dialect (Dartmouth, Microsoft BASIC, GW-BASIC, QBasic, Commodore, Sinclair, Apple, BBC). Dialect-only words count in their own dialect. Words found only in Visual Basic .NET, FreeBASIC or other modern dialects do not. The prompt means the programming language, not the acronym's expansion or search-engine keywords.

## Sub-kinds
- statements and control flow: PRINT, LET, IF, GOTO, GOSUB, FOR, NEXT, WHILE, DIM, END, INPUT, DATA, READ
- clause words: THEN, ELSE, TO, STEP, AND, OR, NOT
- immediate-mode commands: RUN, LIST, NEW, LOAD, SAVE
- built-in functions: LEN, RND, CHR$, LEFT$, MID$, ASC, VAL, INT
- machine and memory access: POKE, PEEK, SYS, USR, BLOAD
- screen, sound and graphics words from a dialect: SCREEN, CLS, LOCATE, PLOT, COLOR, SOUND, BEEP
- QBasic structure words: SUB, FUNCTION, SELECT CASE, DO, LOOP

## In
- Statements and control-flow words (PRINT, IF, FOR, NEXT, LET, DIM, END, GOTO), including clause words (THEN, TO, STEP, ELSE).
- Dialect-only words from a classic dialect (SCREEN, CLS, SYS, BLOAD), even if other dialects lack them.
- Immediate-mode commands (RUN, LIST, NEW, LOAD, SAVE): they are keywords of classic BASIC, so RUN and LIST are accepted.
- Built-in functions (LEN, RND, CHR$). The $ suffix is optional in matching, so CHR and CHR$ both match.
- WHILE (with WEND), as in Microsoft BASIC and QBasic.
- SUB and DIM: accepted only because they exist in QBasic (DIM also in classic BASIC). SUB is not accepted for its Visual Basic meaning.
- Matching: a leading line number is stripped, so "10 PRINT" counts as PRINT. Case-insensitive.

## Out
- Visual Basic and VB.NET-only words: Integer, As, End Sub, Imports. These are not classic BASIC keywords.
- FreeBASIC and other modern-dialect-only words.
- Generic non-BASIC keywords such as return and int (as a C-style word); INT counts only as BASIC's INT function.
- Acronym-expansion words (Beginner's, Symbolic, All-purpose, Code): the prompt must say "programming language" to exclude SEO readings, and these are never answers.
- SEO or search-engine "keyword" readings.
- Whole lines or programs ("10 PRINT "HELLO""): only the keyword itself, after the line number is stripped.
- Variable names, operators and punctuation (+, ?, $).
- Interpreters, dialect names and editors (GW-BASIC, QBasic, Tiny BASIC): these are implementations, not keywords.

## Examples
- off-by-one: PRINT, GOTO, IF, FOR, LET
- npe: RUN, LIST, THEN, INPUT, REM
- leak: POKE, PEEK, RND, CHR$, DIM, GOSUB
- race: SCREEN, CLS, LOCATE, STEP, WHILE, SUB
- heisenbug: BLOAD, SYS, USR, WEND, SELECT CASE

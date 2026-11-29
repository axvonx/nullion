# Source audit: parsing-algorithm (Name a parsing algorithm)

Status draft, 39 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## top-down (LL) · ~6 in bank · 2 verified missing

Missing: Predictive parser, Non-recursive predictive parser

- ✓ wiki `Category:Parsing algorithms`: 23 entries, 17 already in the bank, 6 new. New: Bottom up parsing, Inside–outside algorithm, PQCC, Scannerless parsing, Shift reduce parser, Top down parsing
- ✓ github `lark-parser/lark lark/parsers`: 11 entries, 3 already in the bank, 8 new. New: init, earley common, earley forest, grammar analysis, lalr analysis, lalr interactive parser, lalr parser state, xearley
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## bottom-up (LR) · ~11 in bank · 2 verified missing

Missing: Shift-reduce parser, Non-canonical LR parsing

- ✓ github `akimd/bison src`: 97 entries, 4 already in the bank, 93 new. New: .gitignore, AnnotationList, AnnotationList, InadequacyList, InadequacyList, Sbitset, Sbitset, assoc, assoc, closure
- ✓ url `https://en.wikipedia.org/wiki/LR_parser`: HTTP 200, 338674 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Parsing algorithms`: 23 entries, 17 already in the bank, 6 new; lists 1 of the missing (Shift-reduce parser). New: Bottom up parsing, Inside–outside algorithm, PQCC, Scannerless parsing, Shift reduce parser, Top down parsing

## general context-free · ~11 in bank · 2 verified missing

Missing: Tomita's algorithm, Scannerless GLR parser

- ✓ wiki `Category:Parsing algorithms`: 23 entries, 17 already in the bank, 6 new. New: Bottom up parsing, Inside–outside algorithm, PQCC, Scannerless parsing, Shift reduce parser, Top down parsing
- ✓ github `lark-parser/lark lark/parsers`: 11 entries, 3 already in the bank, 8 new. New: init, earley common, earley forest, grammar analysis, lalr analysis, lalr interactive parser, lalr parser state, xearley
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## operator and precedence · ~5 in bank · 2 verified missing

Missing: Weak precedence parsing, Floyd's operator-precedence parser

- ✓ url `https://en.wikipedia.org/wiki/Operator-precedence_parser`: HTTP 200, 147796 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Parsing algorithms`: 23 entries, 17 already in the bank, 6 new. New: Bottom up parsing, Inside–outside algorithm, PQCC, Scannerless parsing, Shift reduce parser, Top down parsing
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## other named designs · ~2 in bank · 2 verified missing

Missing: Link grammar parser, Dependency parser

- ✓ wiki `Category:Parsing`: 107 entries, 18 already in the bank, 89 new. New: ANTLR, Abstract syntax, Attempto Controlled English, Attribute grammar, Augmented transition network, Beautiful Soup, Berkeley Yacc, Bottom up parsing, Camlp4, Center embedding
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## memoizing and backtracking · ~4 in bank · 0 verified missing

- ~ github `python/cpython Parser`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: Python, action helpers, asdl, asdl c, lexer, myreadline, parser, parser invalid, peg api, pegen
- ✓ url `https://en.wikipedia.org/wiki/Packrat_parser`: HTTP 200, 311886 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Parsing`: 107 entries, 18 already in the bank, 89 new. New: ANTLR, Abstract syntax, Attempto Controlled English, Attribute grammar, Augmented transition network, Beautiful Soup, Berkeley Yacc, Bottom up parsing, Camlp4, Center embedding

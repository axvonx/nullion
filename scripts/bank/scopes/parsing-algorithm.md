# Scope: Name a parsing algorithm
id: parsing-algorithm · by: claude (draft: the owner may veto any line)
subtitle: A specific parsing algorithm (e.g. CYK), not a family, a tool (Bison, yacc) or regex

A named method for turning a token stream or string into a parse tree or AST, as the algorithm is described in a textbook, paper, compiler or tool's documentation, or a parser library's source. It covers top-down, bottom-up, general context-free, operator-precedence and memoizing parsers, including named variants and the names of their inventors where people use those names. A parser generator (yacc, ANTLR), a library's API or a grammar notation (BNF, EBNF) names a tool, not an algorithm, and never counts.

## Sub-kinds
- top-down (LL): recursive descent, LL(1), LL(*) (ANTLR's), left-corner parsing
- bottom-up (LR): LR(0), SLR(1), LALR(1) (yacc and Bison's), canonical LR(1), LR-regular parsing
- general context-free: Earley, CYK (Cocke–Younger–Kasami), Valiant's algorithm, GLR (Tomita's), chart parsing, Marpa
- operator and precedence: operator-precedence parsing (Floyd), shunting-yard (Dijkstra), Pratt parsing (top-down operator precedence)
- memoizing and backtracking: packrat parsing, PEG (parsing expression grammars), recursive ascent parsing
- other named designs: Kasami's algorithm (a CYK variant), Marpa's Earley-based parser, Wirth's and Knuth's own named schemes where a textbook names them

## In
- Named algorithms and parser designs from textbooks, papers and real compilers, including named variants (SLR, LALR, LL(*)).
- Algorithms named after the person who published them, when people say the name (Earley, Pratt, Tomita, Valiant).
- Named parsing strategies with a standard name in the literature, even when the code that uses them is a single project's parser.

## Out
- Parser generators and tools: yacc, Bison, ANTLR, PEG.js, lex, flex, Menhir, Lemon.
- Parser APIs and functions: `json.loads`, `ast.parse`, `DOMParser`, `parseInt`.
- Grammar notations and formats: BNF, EBNF, ABNF, ASN.1, the XML grammar.
- Lexing and tokenizing as such, and regex or DFA matching (Thompson NFA, Glushkov construction): they recognize strings but do not build a parse tree.
- One project's private parser, or a specific grammar (the C grammar, a SQL dialect), as opposed to the algorithm that parses it.
- The generic words "parser" and "parsing", and "shift-reduce" alone, which name a technique family rather than one algorithm (LR is the named algorithm).

## Examples
- off-by-one: recursive descent, LL(1), LR(1), CYK
- npe: LALR(1), shunting-yard, Pratt parsing, PEG, Earley
- leak: operator-precedence parsing, packrat parsing, SLR(1), left-corner parsing
- race: GLR (Tomita's), chart parsing, Marpa, Kasami's algorithm
- heisenbug: Valiant's algorithm, LR-regular parsing

## Rulings
- 2026-12-09 · Shift-reduce is a family, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-09 · Shift-reduce parser is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- Shift-reduce: family → redirect (not built yet; no guess spent)
- Shift-reduce parser: family → redirect (not built yet; no guess spent)

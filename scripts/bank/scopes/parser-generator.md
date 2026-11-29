# Scope: Name a parser generator
id: parser-generator · by: claude (draft: the owner may veto any line)

A program that takes a grammar, written in a notation such as BNF, EBNF, PEG or a dialect of one, and produces a parser for it, in any language, past or present. The prompt names the tool that writes parsers, not the parser it writes. Compiler-compiler is the same kind under an older name. Parsing algorithms (LALR, Earley, GLR), grammar formalisms and lexer generators are not separate answers.

## Sub-kinds
- LR and LALR generators: yacc, Bison, Byacc, Lemon (SQLite's generator), Menhir and ocamlyacc (OCaml), Happy (Haskell)
- LL and recursive-descent generators: ANTLR, LLgen, Coco/R, Yapps (Python)
- Generators for Java and .NET: JavaCC, CUP, SableCC, Gardens Point LEX/YACC
- PEG generators: Peggy, PEG.js, Pest (Rust), Canopy
- General and GLR generators: Elkhound, Nearley, Lark (Python), Spirit's grammar tools
- Editor and incremental generators: tree-sitter, which emits C parsers that update as text changes
- Historical compiler-compilers: Meta-II, TMG, the 1960s-70s systems that produced parsers from grammar rules
- Language-workbench generators: SDF with SGLR, and parser generation inside Rascal and Xtext

## In
- Any named tool that generates a parser from a grammar, current or historical, in any language.
- Compiler-compiler, parser compiler, and parser generator, each as an alias of the same answer.
- A generator by its program name or its project name when that is how people say it (Bison, ANTLR, tree-sitter).

## Out
- Lexer generators: lex, flex, re2c, and Ragel as a state-machine tool. They make tokenisers, not parsers.
- Parsing algorithms and formalisms: LALR, Earley, GLR, PEG and EBNF as ideas or notations.
- Parser libraries written by hand: Parsec, nom, pyparsing, and parser combinators. They build a parser at runtime and do not generate one from a grammar.
- Generated parsers and grammar files: `parser.c`, `.y` and `.g4` files, and the output of a run.
- Options, flags and API calls of a generator (`bison -d`, `antlr4 -visitor`).
- Individual grammars and language parsers: the JSON parser, the C parser, the SQL grammar.

## Examples
- off-by-one: yacc, ANTLR, Bison
- npe: Lemon, Menhir, Happy
- leak: Lark, Nearley, JavaCC
- race: Coco/R, SableCC, Peggy
- heisenbug: Elkhound, Meta-II, Canopy

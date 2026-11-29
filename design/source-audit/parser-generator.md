# Source audit: parser-generator (Name a parser generator)

Status draft, 62 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## LR and LALR generators · ~22 in bank · 4 verified missing

Missing: Hyacc, Jacc, Bison++, Yacc++

- ~ local `src/bison`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: doc
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_parser_generators`: HTTP 200, 570527 bytes, naming 3 of the missing (Hyacc, Bison++, Yacc++): needs fetching (fetch-references.py) and an extract

## PEG generators · ~11 in bank · 4 verified missing

Missing: Parboiled, Treetop, Mouse, kpeg

- ✓ url `https://github.com/topics/peg-parser`: HTTP 200, 414678 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Parsing_expression_grammar`: HTTP 200, 299014 bytes, naming 1 of the missing (Parboiled): needs fetching (fetch-references.py) and an extract

## Generators for Java and .NET · ~10 in bank · 3 verified missing

Missing: Irony, Beaver, Jacc

- ✓ url `https://www.nuget.org/packages?q=parser+generator`: HTTP 200, 157966 bytes, naming 1 of the missing (Irony): needs fetching (fetch-references.py) and an extract
- ✓ url `https://github.com/topics/parser-generator`: HTTP 200, 442257 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## General and GLR generators · ~9 in bank · 3 verified missing

Missing: Dparser, Marpa, Yakker

- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_parser_generators`: HTTP 200, 570527 bytes, naming 1 of the missing (Dparser): needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Earley_parser`: HTTP 200, 181984 bytes, naming 1 of the missing (Marpa): needs fetching (fetch-references.py) and an extract

## Language-workbench generators · ~4 in bank · 3 verified missing

Missing: Spoofax, Langium, MontiCore

- ✓ url `https://en.wikipedia.org/wiki/Language_workbench`: HTTP 200, 105495 bytes, naming 1 of the missing (Spoofax): needs fetching (fetch-references.py) and an extract
- ~ github `eclipse-langium/langium packages/langium/src/grammar`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: ast reflection interpreter, generated, index, internal grammar util, langium grammar module, langium grammar.langium, langium types.langium, lsp, references, type system

## Historical compiler-compilers · ~10 in bank · 2 verified missing

Missing: TDPL, Cocktail

- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/Compiler-compiler`: HTTP 200, 247593 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## LL and recursive-descent generators · ~7 in bank · 1 verified missing

Missing: LLnextgen

- ✗ local `src/cpython/Parser/pgen`: no such path under ~/nullion-corpora
- ~ github `antlr/antlr4 tool/src/org/antlr/v4/tool`: 26 entries, 0 already in the bank, 26 new (shares almost nothing with the bank: probably not a list of this category). New: ANTLRMessage, ANTLRToolListener, Alternative, Attribute, AttributeDict, AttributeResolver, BuildDependencyGenerator, DOTGenerator, DefaultToolListener, ErrorManager

## Editor and incremental generators · ~3 in bank · 1 verified missing

Missing: Lezer

- ~ github `lezer-parser/generator src`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: automaton, build, encode, error, grammar, hash, index, lezer generator, log, node
- ✓ url `https://github.com/topics/incremental-parsing`: HTTP 200, 477890 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

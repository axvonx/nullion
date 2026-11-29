# Precision sweep: parser-generator

62 unconfirmed answers judged; 4 moved to the Inbox. Put one back by moving its line to its tier and dropping `(suggested: ...)` (or run promote-inbox.py --any-source).

## Moved to the Inbox

- Spirit Parser Framework (Race condition): Spirit is a C++ parser combinator library. The Out rule excludes parser combinators and hand-written parser libraries, which conflicts with the sub-kind line 'Spirit's grammar tools'. The Out ruling is applied here, so it is not a generator in the Out sense. Tier is plausible if kept.
- Ragel (Heisenbug): The spec's Out list excludes Ragel as a state-machine tool, which makes tokenisers rather than parsers. Heisenbug is also wrong for a well-known tool.
- TWS (Heisenbug): No source line names it as a parser generator; the only evidence is a disambiguation namesake, and I cannot confirm it exists as a generator.
- Eli (Heisenbug): The only evidence is a Wikipedia disambiguation page, which the entry itself flags as possibly a namesake. No source line names Eli as a parser generator, and it is better known as a compiler construction system. Unsure it exists as a parser generator, so false.

## Kept

- Bison
- yacc
- ANTLR (tier doubted: ANTLR is a listed LL generator, named in the category source line. The spec example places ANTLR at off-by-one, but the assigned tier is null pointer exception.)
- Lemon
- tree-sitter
- PEG.js
- Happy
- JavaCC
- PLY
- Lark
- Nearley
- Coco/R
- GOLD Parser
- SableCC
- Xtext
- Pest
- Jison
- Peggy
- ocamlyacc
- CUP
- Racc
- SLY
- LALRPOP
- goyacc
- yecc
- FsYacc
- Yapps
- Grako
- TatSu
- Pegen
- Rascal
- JetPAG
- SDF
- TMG
- Compiler Description Language
- Scannerless Boolean Parser
- Menhir (tier doubted: OCaml LR(1) parser generator; the spec lists it as a generator and gives it as an npe example, so heisenbug is too deep.)
- SYNTAX
- grmtools
- Parse::Yapp
- Grammar-Kit
- pigeon
- Jay
- BYACC/J
- BNFC
- LLgen
- PCCTS
- Grammatica
- GPPG
- Canopy
- Rats!
- Waxeye
- Elkhound
- Dypgen
- Lrama
- gocc
- Ayacc
- Eyapp

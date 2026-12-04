# Scoring: parser-generator (Name a parser generator)

61 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (11%) | 7 | 0 |
| leak | 11 (18%) | 11 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 37 (61%) | 37 | 0 |

Same tier as today: 61/61 (100%).

## Off-by-one (2)

yacc 3.8 [1899c 1929q 38f 0s], Bison 3.4 [1263c 0q 58f 414s]

## Null pointer exception (7)

ANTLR 3.4 [774c 4275q 39f 19055s], JavaCC 2.5 [91c 489q 19f 1278s], PLY 2.5 [0c 0q 0f 0s], Jay 2.5 [0c 0q 0f 0s], Lrama 2.2 [0c 0q 0f 0s], PEG.js 2.1 [1075c 126q 0f 0s], tree-sitter 2.1 [1040c 98q 47f 27616s]

## Memory leak (11)

ocamlyacc 2.0 [0c 90q 0f 0s], Jison 2.0 [0c 139q 0f 0s], Xtext 1.7 [126c 1384q 1f 0s], Nearley 1.6 [0c 31q 0f 0s], Lark 1.4 [0c 104q 2f 0s], FsYacc 1.1 [0c 47q 0f 0s], BNFC 1.1 [0c 41q 6f 633s], TatSu 0.9 [0c 47q 2f 451s], Grako 0.9 [0c 36q 0f 0s], GOLD Parser 0.8 [62c 30q 0f 0s], Grammar-Kit 0.6 [0c 31q 0f 0s]

## Race condition (4)

LALRPOP 1.5 [0c 0q 2f 3518s], yecc 1.2 [0c 10q 0f 0s], SableCC 1.1 [21c 28q 4f 0s], Coco/R 0.8 [69c 20q 2f 0s]

## Heisenbug (37)

CUP 2.0 [0c 0q 12f 30s], Peggy 1.9 [0c 0q 1f 0s], Menhir 1.9 [0c 0q 8f 0s], Compiler Description Language 1.8 [100c 0q 0f 0s], Pest 1.7 [0c 0q 1f 0s], Ayacc 1.6 [0c 0q 1f 25s], Racc 1.4 [0c 0q 3f 570s], LLgen 1.4 [0c 0q 1f 0s], goyacc 1.3 [0c 0q 2f 0s], SLY 1.2 [0c 0q 0f 0s], Rats! 1.2 [0c 0q 12f 0s], BYACC/J 1.1 [149c 0q 14f 0s], OMeta 1.1 [96c 7q 0f 0s], SYNTAX 1.0 [33c 0q 2f 658s], pigeon 1.0* [0c 0q 2f 924s], TMG 1.0 [0c 0q 0f 0s], PCCTS 1.0 [0c 0q 9f 0s], Elkhound 0.9 [0c 0q 2f 18s], Pegged 0.9 [0c 0q 0f 0s], Yapps 0.9 [0c 0q 0f 0s], Pegen 0.9 [0c 0q 0f 0s], SDF 0.9 [35c 0q 0f 0s], Grammatica 0.9 [0c 0q 2f 98s], Waxeye 0.8 [0c 2q 0f 0s], Rascal 0.8 [0c 0q 2f 0s], grmtools 0.8 [0c 0q 0f 0s], gocc 0.8 [0c 2q 1f 665s], TREE-META 0.7 [63c 0q 0f 0s], Parse::Yapp 0.7 [0c 0q 0f 0s], Canopy 0.6 [0c 0q 2f 0s], Eyapp 0.5 [0c 0q 0f 0s], GPPG 0.5 [0c 8q 0f 0s], META II 0.5 [138c 0q 0f 0s], Scannerless Boolean Parser 0.4 [0c 0q 0f 0s], JetPAG 0.4 [0c 0q 0f 0s], Dypgen 0.0* [0c 0q 0f 0s], Happy 0.0* [0c 0q 19f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

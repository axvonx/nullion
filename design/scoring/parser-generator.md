# Scoring: parser-generator (Name a parser generator)

61 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (11%) | 7 | 0 |
| leak | 11 (18%) | 11 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 37 (61%) | 37 | 0 |

Same tier as today: 61/61 (100%).

## Off-by-one (2)

yacc 3.8 [1899c 1929q 38f 0s 132p], Bison 3.4 [1263c 0q 58f 414s 0p]

## Null pointer exception (7)

ANTLR 3.4 [774c 4275q 39f 19055s 70p], JavaCC 2.5 [91c 489q 19f 1278s 1p], PLY 2.5 [0c 0q 0f 0s 0p], Jay 2.5 [0c 0q 0f 0s 0p], Lrama 2.2 [0c 0q 0f 0s 1p], PEG.js 2.1 [1075c 126q 0f 0s 2p], tree-sitter 2.1 [1040c 98q 47f 27616s 0p]

## Memory leak (11)

ocamlyacc 2.0 [0c 90q 0f 0s 0p], Jison 2.0 [0c 139q 0f 0s 2p], Xtext 1.7 [126c 1384q 1f 0s 1p], Nearley 1.6 [0c 31q 0f 0s 5p], Lark 1.4 [0c 104q 2f 0s 0p], FsYacc 1.1 [0c 47q 0f 0s 0p], BNFC 1.1 [0c 41q 6f 633s 2p], TatSu 0.9 [0c 47q 2f 451s 0p], Grako 0.9 [0c 36q 0f 0s 0p], GOLD Parser 0.8 [62c 30q 0f 0s 0p], Grammar-Kit 0.6 [0c 31q 0f 0s 0p]

## Race condition (4)

LALRPOP 1.5 [0c 0q 2f 3518s 7p], yecc 1.2 [0c 10q 0f 0s 1p], SableCC 1.1 [21c 28q 4f 0s 1p], Coco/R 0.8 [69c 20q 2f 0s 0p]

## Heisenbug (37)

CUP 2.0 [0c 0q 12f 30s 0p], Peggy 1.9 [0c 0q 1f 0s 0p], Menhir 1.9 [0c 0q 8f 0s 0p], Compiler Description Language 1.8 [100c 0q 0f 0s 0p], Pest 1.7 [0c 0q 1f 0s 0p], Ayacc 1.6 [0c 0q 1f 25s 0p], Racc 1.4 [0c 0q 3f 570s 0p], LLgen 1.4 [0c 0q 1f 0s 0p], goyacc 1.3 [0c 0q 2f 0s 0p], SLY 1.2 [0c 0q 0f 0s 0p], Rats! 1.2 [0c 0q 12f 0s 0p], BYACC/J 1.1 [149c 0q 14f 0s 0p], OMeta 1.1 [96c 7q 0f 0s 16p], SYNTAX 1.0 [33c 0q 2f 658s 0p], pigeon 1.0* [0c 0q 2f 924s 0p], TMG 1.0 [0c 0q 0f 0s 0p], PCCTS 1.0 [0c 0q 9f 0s 0p], Elkhound 0.9 [0c 0q 2f 18s 0p], Pegged 0.9 [0c 0q 0f 0s 0p], Yapps 0.9 [0c 0q 0f 0s 0p], Pegen 0.9 [0c 0q 0f 0s 0p], SDF 0.9 [35c 0q 0f 0s 1p], Grammatica 0.9 [0c 0q 2f 98s 0p], Waxeye 0.8 [0c 2q 0f 0s 0p], Rascal 0.8 [0c 0q 2f 0s 0p], grmtools 0.8 [0c 0q 0f 0s 3p], gocc 0.8 [0c 2q 1f 665s 0p], TREE-META 0.7 [63c 0q 0f 0s 0p], Parse::Yapp 0.7 [0c 0q 0f 0s 0p], Canopy 0.6 [0c 0q 2f 0s 0p], Eyapp 0.5 [0c 0q 0f 0s 0p], GPPG 0.5 [0c 8q 0f 0s 0p], META II 0.5 [138c 0q 0f 0s 9p], Scannerless Boolean Parser 0.4 [0c 0q 0f 0s 0p], JetPAG 0.4 [0c 0q 0f 0s 0p], Dypgen 0.0* [0c 0q 0f 0s 0p], Happy 0.0* [0c 0q 19f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: parser-generator (Name a parser generator)

204 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 9 (4%) | 10 | 0 |
| leak | 15 (7%) | 15 | 0 |
| race | 14 (7%) | 15 | 0 |
| heisenbug | 164 (80%) | 162 | 0 |

Same tier as today: 202/204 (99%).

## Off-by-one (2)

yacc 3.8 [1899c 1929q 38f 0s 132p], Bison 3.4 [1263c 0q 58f 414s 0p]

## Null pointer exception (9)

ANTLR 3.4 [774c 4275q 39f 19055s 70p], JavaCC 2.5 [91c 489q 19f 1278s 1p], PLY 2.5 [0c 0q 0f 0s 0p], Jay 2.5 [0c 0q 0f 0s 0p], Lrama 2.2 [0c 0q 0f 0s 1p], peg/leg 2.2 [0c 0q 0f 0s 0p], PEG.js 2.1 [1075c 126q 0f 0s 2p], tree-sitter 2.1 [1040c 98q 47f 27616s 0p], CSLY 2.0 [0c 0q 0f 0s 0p]

## Memory leak (15)

ocamlyacc 2.0 [0c 90q 0f 0s 0p], Jison 2.0 [0c 139q 0f 0s 2p], Xtext 1.7 [126c 1384q 1f 0s 1p], Nearley 1.6 [0c 31q 0f 0s 5p], Spirit Parser Framework 1.5 [46c 1437q 3f 0s 0p], Lark 1.4 [0c 104q 2f 0s 0p], LPeg 1.4 [0c 45q 0f 0s 14p], textX 1.3 [0c 37q 0f 0s 0p], FsYacc 1.1 [0c 47q 0f 0s 0p], BNFC 1.1 [0c 41q 6f 633s 2p], TatSu 0.9 [0c 47q 2f 451s 0p], Grako 0.9 [0c 36q 0f 0s 0p], Bisonc++ 0.8 [0c 72q 3f 0s 0p], GOLD Parser 0.8 [62c 30q 0f 0s 0p], Grammar-Kit 0.6 [0c 31q 0f 0s 0p]

## Race condition (14)

LALRPOP 1.5 [0c 0q 2f 3518s 7p], Instaparse 1.4 [0c 20q 0f 0s 2p], rust-peg 1.4 [0c 0q 4f 1611s 0p], Parse::RecDescent 1.4 [0c 21q 0f 0s 0p], yecc 1.2 [0c 10q 0f 0s 1p], SableCC 1.1 [21c 28q 4f 0s 1p], PEGTL 1.1 [0c 0q 27f 2180s 1p], Jacc 1.0* [0c 18q 0f 0s 0p], Parsimonious 1.0 [0c 0q 1f 1921s 0p], cpp-peglib 0.9 [0c 0q 7f 1072s 3p], Marpa 0.8 [0c 24q 0f 0s 0p], Coco/R 0.8 [69c 20q 2f 11s 0p], Parboiled 0.8 [0c 29q 6f 0s 9p], KDevelop-PG-Qt 0.2 [0c 0q 25f 0s 0p]

## Heisenbug (164)

CUP 2.0 [0c 0q 12f 30s 0p], Peggy 1.9 [0c 0q 1f 0s 0p], Eli 1.9 [0c 0q 0f 0s 0p], JS/CC 1.9 [0c 1q 0f 0s 1p], Menhir 1.9 [0c 0q 8f 0s 0p], Compiler Description Language 1.8 [100c 0q 0f 0s 0p], Pest 1.7 [0c 0q 1f 0s 0p], UniCC 1.6 [0c 0q 2f 0s 0p], Ayacc 1.6 [0c 0q 1f 25s 0p], peg.rkt 1.6 [0c 0q 0f 0s 0p], pegc 1.5 [0c 0q 1f 0s 0p], LRSTAR 1.5 [0c 0q 0f 0s 0p], ML-Yacc 1.5 [0c 9q 0f 0s 0p], Racc 1.4 [0c 0q 3f 570s 0p], Visual BNF 1.4 [0c 0q 0f 0s 0p], LLgen 1.4 [0c 0q 1f 0s 0p], xtc 1.3 [0c 0q 0f 0s 0p], goyacc 1.3 [0c 0q 2f 0s 0p], APG 1.3 [0c 0q 0f 9s 0p], Nez 1.3 [0c 0q 0f 0s 0p], SLY 1.2 [0c 0q 0f 0s 0p], APaGeD 1.2 [0c 0q 0f 0s 0p], Elegant 1.2 [0c 0q 0f 0s 0p], Rats! 1.2 [0c 0q 12f 0s 0p], TWS 1.1 [0c 0q 0f 0s 0p], PlyPlus 1.1 [0c 0q 0f 0s 0p], META 5 1.1 [0c 0q 0f 0s 0p], BYACC/J 1.1 [149c 0q 14f 0s 0p], PCYACC 1.1 [0c 0q 0f 0s 0p], Lemon 1.1 [131c 0q 11f 0s 0p], PyLeri 1.1 [0c 0q 0f 0s 0p], Yacc++ 1.1 [0c 0q 0f 0s 0p], SPARK 1.1 [0c 0q 0f 0s 0p], MKS Yacc 1.1 [0c 0q 0f 0s 0p], Ohm 1.1 [0c 2q 0f 0s 0p], ProGrammar 1.1 [0c 0q 0f 0s 0p], kmyacc 1.1 [0c 0q 0f 0s 0p], grammar::peg 1.1 [0c 0q 0f 0s 0p], OMeta 1.1 [96c 7q 0f 0s 16p], Parser Objects 1.1 [0c 0q 0f 0s 0p], brag 1.1 [0c 0q 2f 0s 0p], Treetop 1.1 [0c 0q 1f 0s 0p], Lezer 1.0 [0c 0q 0f 0s 0p], SLK [ 31 ] 1.0 [0c 0q 0f 0s 0p], tsPEG 1.0 [0c 0q 0f 0s 0p], SYNTAX 1.0 [33c 0q 2f 658s 0p], pigeon 1.0* [0c 0q 2f 924s 0p], CTPG 1.0 [0c 0q 4f 489s 0p], TP Yacc 1.0* [0c 0q 0f 0s 0p], CWIC 1.0 [0c 0q 0f 0s 0p], CL-peg 1.0 [0c 0q 0f 0s 0p], TMG 1.0 [0c 0q 0f 0s 0p], Lime 1.0 [0c 0q 9f 0s 0p], lars::Parser 1.0 [0c 0q 0f 0s 0p], Langium 1.0 [0c 0q 0f 0s 1p], MSTA 1.0 [0c 0q 0f 0s 0p], LPG 1.0 [0c 0q 0f 0s 3p], PCCTS 1.0 [0c 0q 9f 0s 0p], Elkhound 0.9 [0c 0q 2f 18s 0p], Drat! 0.9 [0c 7q 1f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

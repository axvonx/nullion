# Scoring: compiler (Name a compiler)

211 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 25 (12%) | 25 | 0 |
| leak | 31 (15%) | 29 | 0 |
| race | 33 (16%) | 27 | 0 |
| heisenbug | 120 (57%) | 128 | 0 |

Same tier as today: 203/211 (96%).

## Off-by-one (2)

GCC 4.9 [10579c 0q 0f 0s 0p], javac 4.5 [208c 1917441q 45f 0s 81p]

## Null pointer exception (25)

Rust 4.0* [91223c 0q 52f 122448s 469p], MSVC 4.0* [4884c 31768q 1f 0s 454p], Clang 3.9 [7423c 10398q 0f 0s 0p], LLVM 3.5 [13503c 6549q 56f 41636s 2084p], Go 3.0* [35566c 72925q 0f 0s 2494p], tsc 3.0* [17052c 0q 31f 111933s 0p], Swift 2.8 [13916c 21q 0f 0s 13p], Babel 2.8 [366c 9754q 3f 44071s 7p], Visual C# 2.4 [0c 1615192q 0f 0s 0p], Turbo C++ 2.3 [5340c 421q 0f 0s 0p], Turbo C 2.3 [3368c 273q 0f 0s 0p], Scala 2.3 [8831c 175q 27f 6340s 3p], Turbo Pascal 2.2 [3026c 119q 0f 0s 426p], Julia 2.0 [8673c 12636q 22f 0s 0p], Zig 2.0 [11816c 0q 0f 43395s 41p]^, Delphi 1.9 [7337c 51905q 0f 0s 740p]^, Roslyn 1.9 [1201c 2866q 3f 20805s 122p]^, kotlinc 1.9 [0c 61q 1f 53665s 23p]^, GraalVM 1.9 [1621c 850q 6f 21765s 238p]^, OCaml 1.6 [0c 7606q 40f 6653s 1260p]^, FPC 1.5 [1662c 1356q 0f 0s 72p]^, Cython 1.4 [2696c 5309q 0f 0s 162p]^, ClojureScript 1.3 [0c 2307q 2f 9390s 174p]^, Haxe 1.1 [1795c 1632q 18f 6966s 100p]^, Vala 0.8 [1710c 1005q 49f 0s 0p]^

## Memory leak (31)

gfortran 1.9 [299c 2743q 0f 0s 23p], CoffeeScript 1.6 [1462c 9755q 11f 0s 123p], Emscripten 1.5 [1209c 1269q 14f 0s 244p], QuickBASIC 1.5 [1178c 40q 0f 0s 83p], ICC 1.5 [831c 751q 0f 0s 83p], Nim 1.4 [3158c 0q 0f 18359s 0p], IL2CPP 1.3 [0c 148q 0f 0s 37p], Dart 1.2 [5835c 199q 0f 0s 2p], Numba 1.2 [554c 2346q 1f 0s 154p], FASM 1.1 [1185c 352q 13f 0s 29p], Jython 1.1 [819c 2793q 15f 655s 40p], QB64 1.1 [692c 70q 5f 0s 20p], CLISP 1.1 [248c 461q 35f 0s 36p], Open Watcom 1.1 [1221c 67q 1f 0s 55p], Binaryen 1.1 [0c 0q 24f 8692s 22p], Chez Scheme 1.0 [521c 91q 21f 0s 70p], THINK C 1.0 [220c 0q 0f 0s 125p], Small-C 1.0 [433c 0q 0f 0s 132p], GnuCOBOL 1.0 [420c 213q 33f 0s 9p], SBCL 0.9 [504c 886q 41f 0s 257p], FreeBASIC 0.9 [828c 44q 14f 1129s 23p], DJGPP 0.9 [465c 33q 1f 0s 61p], Nuitka 0.9 [464c 179q 9f 15267s 26p], chibicc 0.8 [0c 0q 3f 12015s 13p], CHICKEN 0.8 [631c 186q 25f 0s 0p], Yosys 0.8 [0c 189q 23f 0s 55p], PureScript 0.7 [775c 596q 7f 8933s 81p], Oxygene 0.7 [274c 107q 0f 0s 0p], Poly/ML 0.6 [0c 64q 17f 0s 7p], Idris 2 0.5 [0c 35q 9f 3123s 27p], Codon 0.5 [0c 0q 4f 16866s 0p]

## Race condition (33)

TCC 1.5 [2732c 0q 0f 3113s 41p], GHC 1.4 [1007c 0q 0f 3285s 10p], mcs 1.3 [2452c 0q 36f 0s 0p], Nvidia CUDA Compiler 1.3 [208c 0q 0f 0s 51p], Elm 1.3 [2068c 0q 0f 0s 0p], Flang 1.2 [0c 15q 0f 0s 0p], Small Device C Compiler 1.1 [360c 0q 0f 0s 34p], DMD 1.0 [0c 0q 0f 3346s 3p], PGCC 1.0* [0c 13q 0f 0s 0p], LDC 1.0 [0c 0q 0f 1389s 0p], Jikes 0.9 [34c 13q 15f 0s 17p], CoreRT 0.9 [0c 11q 0f 0s 2p], CompCert 0.9 [2164c 11q 4f 2291s 59p], GCL 0.8 [132c 25q 0f 0s 0p], Comeau C/C++ 0.8 [250c 0q 0f 0s 21p], Cfront 0.8 [539c 2q 0f 0s 42p], mypyc 0.8 [0c 9q 0f 0s 34p], LFortran 0.8 [46c 0q 12f 1268s 23p], DirectXShaderCompiler 0.7 [0c 0q 15f 3707s 2p], CMUCL 0.7 [161c 0q 6f 0s 18p], Vyper 0.7 [0c 20q 4f 0s 3p], cc65 0.7 [229c 0q 25f 2717s 13p], gccrs 0.7 [0c 0q 1f 2987s 55p], MLton 0.7 [94c 22q 11f 1106s 25p], CCL 0.6 [110c 19q 0f 0s 5p], Shed Skin 0.5 [49c 4q 5f 1029s 11p], Koka 0.5 [0c 1q 5f 4143s 0p], MTASC 0.5 [56c 12q 5f 28s 3p], Kawa 0.5 [177c 13q 8f 0s 0p], Bigloo 0.4 [50c 14q 12f 177s 5p], PeachPie 0.4 [382c 10q 0f 0s 1p], ABCL 0.3 [0c 16q 13f 0s 20p], arocc 0.0* [0c 0q 1f 1869s 5p]

## Heisenbug (120)

BDS C 1.7 [79c 0q 0f 0s 2p], GNU Compiler for Java 1.6 [372c 0q 0f 0s 0p], bcc 1.6 [0c 0q 0f 0s 0p], Crystal 1.6 [1390c 0q 0f 0s 0p], Turbo Pascal for Windows 1.6 [0c 0q 0f 0s 5p], Arm Compiler 1.5 [0c 0q 0f 0s 0p], Portable C Compiler 1.5 [659c 0q 0f 0s 0p], XL C 1.3 [0c 0q 0f 0s 0p], ocamlc 1.3 [0c 0q 0f 0s 5p], KAI C++ 1.3 [0c 0q 0f 0s 0p], Intel Fortran Compiler 1.3 [208c 0q 0f 0s 4p], ecj 1.3 [0c 0q 0f 0s 0p], Pascal P-compiler 1.2 [0c 0q 0f 0s 6p], lcc 1.2 [614c 0q 1f 0s 0p], fsc 1.2 [0c 0q 0f 0s 0p], Digital Research C 1.2 [0c 0q 0f 0s 0p], IBM XL C++ 1.1 [0c 0q 0f 0s 1p], erlc 1.1 [0c 0q 0f 0s 4p], IBM COBOL 1.1 [241c 0q 0f 0s 3p], Microsoft Pascal 1.1 [129c 0q 0f 0s 3p], QuickC 1.1 [159c 0q 0f 0s 9p], IAR C/C++ Compiler 1.1 [0c 0q 0f 0s 0p], GNAT 1.0 [618c 0q 0f 0s 0p], Allegro Common Lisp 1.0 [189c 0q 0f 0s 0p], Clasp 0.9 [0c 0q 7f 0s 0p], LLVM Flang 0.9 [0c 0q 0f 0s 6p], HP aC++ 0.9 [24c 0q 0f 0s 0p], Corman Common Lisp 0.9 [0c 0q 0f 0s 0p], True BASIC 0.9 [269c 0q 0f 0s 0p], IBM XL Fortran 0.9 [13c 0q 0f 0s 1p], DarkBASIC 0.8 [0c 1q 0f 0s 4p], EDG C/C++ 0.8 [0c 0q 0f 0s 6p], Green Hills Ada 0.8 [0c 0q 0f 0s 0p], PureBasic 0.8 [366c 1q 0f 0s 17p], Zortech C++ 0.8 [302c 0q 0f 0s 14p], Virtual Pascal 0.8 [70c 0q 0f 0s 0p], PGC++ 0.8 [0c 0q 0f 0s 0p], PowerBASIC 0.8 [612c 4q 0f 0s 11p], AMD Optimizing C/C++ Compiler 0.8 [280c 0q 0f 0s 3p], XL Fortran 0.8 [0c 2q 0f 0s 1p], Lattice C 0.8 [207c 0q 0f 0s 0p], cproc 0.8 [0c 0q 8f 858s 0p], MesCC 0.8 [0c 0q 0f 0s 3p], MicroHs 0.8 [0c 0q 2f 0s 17p], Kylix 0.8 [0c 0q 0f 0s 0p], Turbo Ada 0.8 [0c 0q 0f 0s 1p], Standard ML of New Jersey 0.8 [287c 0q 0f 0s 16p], GNU Pascal 0.8 [207c 0q 0f 0s 2p], Factor 0.8 [603c 0q 8f 0s 0p], f2c 0.7 [207c 0q 0f 0s 0p], ECL 0.7 [185c 0q 0f 0s 7p], Pyrex 0.7 [140c 0q 0f 0s 0p], NAG Fortran Compiler 0.7 [0c 0q 0f 0s 1p], Pascal-P 0.7 [0c 0q 0f 0s 6p], FTN95 0.7 [0c 0q 0f 0s 0p], Ark Compiler 0.7 [123c 0q 0f 0s 0p], mocl 0.7 [0c 0q 0f 0s 0p], Salford C++ Compiler 0.7 [0c 0q 0f 0s 0p], Absoft Pro Fortran 0.7 [0c 0q 0f 0s 0p], BlitzMax 0.7 [1383c 5q 0f 0s 6p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

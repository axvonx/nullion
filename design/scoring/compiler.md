# Scoring: compiler (Name a compiler)

211 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 25 (12%) | 25 | 0 |
| leak | 29 (14%) | 29 | 0 |
| race | 27 (13%) | 27 | 0 |
| heisenbug | 128 (61%) | 128 | 0 |

Same tier as today: 211/211 (100%).

## Off-by-one (2)

GCC 4.9 [10579c 0q 0f 0s], javac 4.5 [208c 1917441q 45f 0s]

## Null pointer exception (25)

Rust 4.0* [91223c 0q 52f 122448s], MSVC 4.0* [4884c 31768q 1f 0s], Clang 3.9 [7423c 10398q 0f 0s], LLVM 3.5 [13503c 6549q 56f 41636s], Go 3.0* [35566c 72925q 0f 0s], tsc 3.0* [17052c 0q 31f 111933s], Swift 2.8 [13916c 21q 0f 0s], Babel 2.8 [366c 9754q 3f 44071s], Visual C# 2.4 [0c 1615192q 0f 0s], Turbo C++ 2.3 [5340c 421q 0f 0s], Turbo C 2.3 [3368c 273q 0f 0s], Scala 2.3 [8831c 175q 27f 6340s], Turbo Pascal 2.2 [3026c 119q 0f 0s], Julia 2.0 [8673c 12636q 22f 0s], Zig 2.0 [11816c 0q 0f 43395s]^, Delphi 1.9 [7337c 51905q 0f 0s]^, Roslyn 1.9 [1201c 2866q 3f 20805s]^, kotlinc 1.9 [0c 61q 1f 53665s]^, GraalVM 1.9 [1621c 850q 6f 21765s]^, OCaml 1.6 [0c 7606q 40f 6653s]^, FPC 1.5 [1662c 1356q 0f 0s]^, Cython 1.4 [2696c 5309q 0f 0s]^, ClojureScript 1.3 [0c 2307q 2f 9390s]^, Haxe 1.1 [1795c 1632q 18f 6966s]^, Vala 0.8 [1710c 1005q 49f 0s]^

## Memory leak (29)

gfortran 1.9 [299c 2743q 0f 0s], CoffeeScript 1.6 [1462c 9755q 11f 0s], Emscripten 1.5 [1209c 1269q 14f 0s], QuickBASIC 1.5 [1178c 40q 0f 0s], ICC 1.5 [831c 751q 0f 0s], Nim 1.4 [3158c 0q 0f 18359s], IL2CPP 1.3 [0c 148q 0f 0s], Dart 1.2 [5835c 199q 0f 0s], Numba 1.2 [554c 2346q 1f 0s], FASM 1.1 [1185c 352q 13f 0s], Jython 1.1 [819c 2793q 15f 655s], QB64 1.1 [692c 70q 5f 0s], CLISP 1.1 [248c 461q 35f 0s], Open Watcom 1.1 [1221c 67q 1f 0s], Binaryen 1.1 [0c 0q 24f 8692s], Chez Scheme 1.0 [521c 91q 21f 0s], GnuCOBOL 1.0 [420c 213q 33f 0s], SBCL 0.9 [504c 886q 41f 0s], FreeBASIC 0.9 [828c 44q 14f 1129s], DJGPP 0.9 [465c 33q 1f 0s], Nuitka 0.9 [464c 179q 9f 15267s], chibicc 0.8 [0c 0q 3f 12015s], CHICKEN 0.8 [631c 186q 25f 0s], Yosys 0.8 [0c 189q 23f 0s], PureScript 0.7 [775c 596q 7f 8933s], Oxygene 0.7 [274c 107q 0f 0s], Poly/ML 0.6 [0c 64q 17f 0s], Idris 2 0.5 [0c 35q 9f 3123s], Codon 0.5 [0c 0q 4f 16866s]

## Race condition (27)

TCC 1.5 [2732c 0q 0f 3113s], GHC 1.4 [1007c 0q 0f 3285s], mcs 1.3 [2452c 0q 36f 0s], Elm 1.3 [2068c 0q 0f 0s], Flang 1.2 [0c 15q 0f 0s], DMD 1.0 [0c 0q 0f 3346s], PGCC 1.0* [0c 13q 0f 0s], LDC 1.0 [0c 0q 0f 1389s], Jikes 0.9 [34c 13q 15f 0s], CoreRT 0.9 [0c 11q 0f 0s], CompCert 0.9 [2164c 11q 4f 2291s], GCL 0.8 [132c 25q 0f 0s], LFortran 0.8 [46c 0q 12f 1268s], DirectXShaderCompiler 0.7 [0c 0q 15f 3707s], Vyper 0.7 [0c 20q 4f 0s], cc65 0.7 [229c 0q 25f 2717s], gccrs 0.7 [0c 0q 1f 2987s], MLton 0.7 [94c 22q 11f 1106s], CCL 0.6 [110c 19q 0f 0s], Shed Skin 0.5 [49c 4q 5f 1029s], Koka 0.5 [0c 1q 5f 4143s], MTASC 0.5 [56c 12q 5f 28s], Kawa 0.5 [177c 13q 8f 0s], Bigloo 0.4 [50c 14q 12f 177s], PeachPie 0.4 [382c 10q 0f 0s], ABCL 0.3 [0c 16q 13f 0s], arocc 0.0* [0c 0q 1f 1869s]

## Heisenbug (128)

BDS C 1.7 [79c 0q 0f 0s], GNU Compiler for Java 1.6 [372c 0q 0f 0s], bcc 1.6 [0c 0q 0f 0s], Crystal 1.6 [1390c 0q 0f 0s], Turbo Pascal for Windows 1.6 [0c 0q 0f 0s], Arm Compiler 1.5 [0c 0q 0f 0s], Portable C Compiler 1.5 [659c 0q 0f 0s], XL C 1.3 [0c 0q 0f 0s], ocamlc 1.3 [0c 0q 0f 0s], KAI C++ 1.3 [0c 0q 0f 0s], Nvidia CUDA Compiler 1.3 [208c 0q 0f 0s], Intel Fortran Compiler 1.3 [208c 0q 0f 0s], ecj 1.3 [0c 0q 0f 0s], Pascal P-compiler 1.2 [0c 0q 0f 0s], lcc 1.2 [614c 0q 1f 0s], fsc 1.2 [0c 0q 0f 0s], Digital Research C 1.2 [0c 0q 0f 0s], Small Device C Compiler 1.1 [360c 0q 0f 0s], IBM XL C++ 1.1 [0c 0q 0f 0s], erlc 1.1 [0c 0q 0f 0s], IBM COBOL 1.1 [241c 0q 0f 0s], Microsoft Pascal 1.1 [129c 0q 0f 0s], QuickC 1.1 [159c 0q 0f 0s], IAR C/C++ Compiler 1.1 [0c 0q 0f 0s], THINK C 1.0 [220c 0q 0f 0s], GNAT 1.0 [618c 0q 0f 0s], Small-C 1.0 [433c 0q 0f 0s], Allegro Common Lisp 1.0 [189c 0q 0f 0s], Clasp 0.9 [0c 0q 7f 0s], LLVM Flang 0.9 [0c 0q 0f 0s], HP aC++ 0.9 [24c 0q 0f 0s], Corman Common Lisp 0.9 [0c 0q 0f 0s], True BASIC 0.9 [269c 0q 0f 0s], IBM XL Fortran 0.9 [13c 0q 0f 0s], DarkBASIC 0.8 [0c 1q 0f 0s], EDG C/C++ 0.8 [0c 0q 0f 0s], Green Hills Ada 0.8 [0c 0q 0f 0s], PureBasic 0.8 [366c 1q 0f 0s], Zortech C++ 0.8 [302c 0q 0f 0s], Virtual Pascal 0.8 [70c 0q 0f 0s], PGC++ 0.8 [0c 0q 0f 0s], PowerBASIC 0.8 [612c 4q 0f 0s], AMD Optimizing C/C++ Compiler 0.8 [280c 0q 0f 0s], XL Fortran 0.8 [0c 2q 0f 0s], Comeau C/C++ 0.8 [250c 0q 0f 0s], Lattice C 0.8 [207c 0q 0f 0s], cproc 0.8 [0c 0q 8f 858s], MesCC 0.8 [0c 0q 0f 0s], Cfront 0.8 [539c 2q 0f 0s], MicroHs 0.8 [0c 0q 2f 0s], mypyc 0.8 [0c 9q 0f 0s], Kylix 0.8 [0c 0q 0f 0s], Turbo Ada 0.8 [0c 0q 0f 0s], Standard ML of New Jersey 0.8 [287c 0q 0f 0s], GNU Pascal 0.8 [207c 0q 0f 0s], Factor 0.8 [603c 0q 8f 0s], f2c 0.7 [207c 0q 0f 0s], ECL 0.7 [185c 0q 0f 0s], Pyrex 0.7 [140c 0q 0f 0s], NAG Fortran Compiler 0.7 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

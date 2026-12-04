# Scoring: programming-language (Name a programming language)

1866 answers (Bit Flip and Works on my machine left out); 65 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (1%) | 11 | 0 |
| npe | 88 (5%) | 106 | 5 |
| leak | 237 (13%) | 281 | 2 |
| race | 118 (6%) | 137 | 1 |
| heisenbug | 1413 (76%) | 1331 | 0 |

Same tier as today: 1760/1866 (94%).

## Off-by-one (10)

Py 6.0* [0c 0q 0f 0s], Python 5.7 [119901c 2793q 66f 78326s], JavaScript 5.4 [42112c 2530062q 0f 0s], Java 5.1 [33757c 1922483q 1f 0s], PHP 5.0* [290540c 0q 0f 0s], C# 5.0* [19121c 1615563q 0f 0s], TypeScript 5.0* [17052c 0q 31f 111933s], Ruby 5.0* [12973c 0q 54f 23871s], C++ 4.6 [50570c 807468q 0f 31s], C 4.6 [117694c 0q 0f 0s]

## Null pointer exception (88)

SQL 4.2 [25213c 0q 0f 0s], Swift 4.0* [13916c 333440q 11f 70625s], BASIC 4.0* [12414c 0q 0f 0s], Go 3.8 [35566c 72925q 0f 139838s], Rust 3.7 [91223c 0q 52f 122448s], assembly language 3.6 [0c 44245q 0f 0s], assembler 3.4 [0c 0q 0f 0s], Bash 3.4 [16985c 0q 56f 0s], R 3.1 [59264c 0q 0f 0s], Kotlin 2.9 [0c 95207q 20f 53665s], PowerShell 2.9 [11877c 127535q 16f 0s], D 2.9 [5771c 0q 0f 0s], MATLAB 2.8 [10705c 95222q 2f 0s], Perl 2.8 [10351c 70605q 56f 2367s], Pascal 2.5 [11638c 2620q 0f 0s], Lua 2.4 [0c 0q 1f 0s], Sed 2.4 [3746c 0q 0f 0s], COBOL 2.4 [21658c 1744q 0f 0s], Lisp 2.4 [18461c 0q 1f 0s], Scala 2.4 [8831c 0q 27f 0s], Shell Programming/Introduction 2.4 [0c 0q 0f 0s], Bourne shell 2.3 [3671c 8601q 0f 0s], Pauscal 2.3 [0c 0q 0f 0s], Scratch 2.3 [38309c 0q 20f 0s], WebAssembly 2.3 [13597c 2947q 0f 0s], AWK 2.2 [5870c 0q 0f 0s], Embedded C 2.2 [402c 0q 0f 0s], Visual Basic .NET 2.1 [5738c 140350q 0f 0s], Zsh 2.1 [5142c 0q 1f 0s], Haskell 2.1 [10460c 51334q 0f 0s], Transact-SQL 2.1 [1154c 73221q 1f 0s], Fortran 2.0 [22679c 13087q 0f 0s], Microsoft BASIC 2.0 [1575c 0q 0f 0s], x86 assembly language 2.0 [5169c 135q 0f 0s], Cascading Style Sheets 2.0* [24905c 0q 0f 0s], Visual Basic for Applications 2.0 [3102c 0q 0f 0s], S 2.0* [2387c 0q 0f 0s], F 2.0* [719c 0q 0f 0s], Python 3 2.0* [0c 344360q 0f 0s], Objective-C 1.9 [6956c 292332q 3f 0s]^, Visual Basic Script 1.9 [2683c 19410q 0f 0s]^, Erlang 1.9 [7401c 9699q 42f 0s]^, Julia 1.8 [8673c 12636q 22f 49310s]^, C shell 1.8 [1917c 1138q 43f 0s]^, Arduino 1.7 [12501c 19581q 25f 0s]^, Mathematica 1.6 [4934c 4573q 5f 0s]^, Zig 1.6 [11816c 0q 0f 43395s]^, LabVIEW 1.6 [2371c 1426q 0f 0s]^, XPath 1.6 [1777c 39421q 0f 0s]^, Delphi 1.6 [7337c 51905q 0f 0s]^, Solidity 1.6 [1102c 0q 12f 25782s]^, Prolog 1.6 [7570c 13437q 0f 0s]^, Clojure 1.5 [4677c 17680q 21f 10991s]^, Simulink 1.5 [1592c 2898q 0f 0s]^, OCaml 1.5 [11634c 7606q 40f 6653s]^, Object Pascal 1.5 [1702c 51860q 0f 0s]^, Processing 1.5 [7416c 6965q 13f 548s]^, Common Lisp 1.5 [3991c 6299q 0f 0s]^, KornShell 1.5 [2219c 2756q 0f 0s]^, AutoHotkey 1.4 [5019c 6069q 5f 13555s]^ ...

## Memory leak (237)

Dart 2.0 [5835c 0q 0f 0s], PL/SQL 2.0 [1402c 28945q 0f 0s], make 2.0 [5672c 0q 61f 0s], XML 2.0 [13851c 0q 0f 0s], Groovy 1.9 [0c 0q 21f 5494s], Java 21 1.8 [0c 136q 0f 0s], Elixir 1.8 [5224c 0q 34f 0s], Active Server Pages 1.8 [1467c 376026q 0f 0s], Ada 1.8 [12084c 0q 0f 0s], Classic Visual Basic 1.8 [5871c 0q 0f 0s], Svelte 1.8 [3123c 5858q 0f 0s], SAS Language 1.8 [5306c 0q 0f 0s], TeX 1.7 [10085c 0q 0f 0s], Hack 1.7 [5376c 0q 0f 0s], Blockly 1.7 [797c 198q 0f 0s], Scheme 1.6 [5333c 0q 0f 0s], ladder logic 1.6 [3850c 34q 0f 0s], Extensible Application Markup Language 1.6 [840c 62511q 0f 0s], QBasic 1.6 [2678c 180q 0f 0s], JScript 1.6 [912c 1191q 0f 0s], CoffeeScript 1.6 [1462c 9755q 11f 0s], Turbo C++ 1.5 [5340c 421q 0f 0s], FoxPro 1.5 [2397c 850q 0f 0s], Turbo Pascal 1.5 [3026c 119q 0f 0s], Netwide Assembler 1.5 [1142c 5200q 58f 3369s], dBase 1.4 [2111c 293q 0f 0s], Tcl 1.4 [5151c 0q 0f 0s], Apache Ant 1.4 [529c 15412q 0f 0s], GDScript 1.3 [0c 1036q 0f 0s], Cypher Query Language 1.2 [948c 9853q 0f 0s], PowerBuilder 1.2 [1403c 1314q 0f 0s], Haml 1.2 [178c 3536q 0f 0s], Pig Latin 1.2 [656c 5199q 0f 0s], Emacs Lisp 1.2 [1342c 3861q 0f 0s], QuickBASIC 1.2 [1178c 40q 0f 0s], Nix 1.2 [6003c 0q 0f 18093s], Wolfram Language 1.2 [2225c 107q 0f 0s], Microsoft Macro Assembler 1.2 [868c 2645q 0f 0s], Snap! 1.1 [1073c 339q 0f 0s], G-code 1.1 [4564c 117q 0f 0s], Logo 1.1 [5460c 0q 0f 0s], structured text 1.1 [1742c 132q 0f 0s], PL/pgSQL 1.1 [498c 4337q 0f 0s], Eiffel 1.1 [1867c 289q 0f 0s], Stateflow 1.1 [142c 87q 0f 0s], Karel 1.1 [792c 47q 0f 0s], High Level Shader Language 1.1 [0c 1671q 0f 0s], Ren'Py 1.1 [4212c 97q 12f 0s], Processing.js 1.1 [0c 483q 0f 0s], Bubble 1.0 [6587c 0q 0f 0s], Nim 1.0 [3158c 684q 0f 18359s], OpenGL Shading Language 1.0 [2714c 8168q 51f 0s], AutoIt 1.0 [618c 1825q 2f 0s], Reason 1.0 [495c 360q 0f 0s], Vimscript 1.0 [0c 28162q 0f 0s], Hybris 1.0 [0c 2228q 0f 0s], TI-BASIC 1.0 [958c 241q 0f 0s], CICS 1.0 [929c 215q 0f 0s], B 1.0* [9235c 0q 0f 728s], Scilab 1.0 [975c 863q 18f 0s] ...

## Race condition (118)

J 1.9 [2895c 0q 0f 0s], ML 1.8 [4098c 0q 0f 0s], RPG 1.4 [1609c 0q 0f 0s], PostScript 1.4 [3843c 0q 0f 0s], Apache Groovy 1.4 [3010c 0q 1f 0s], Expect 1.3 [917c 0q 46f 0s], Maple 1.3 [1673c 0q 1f 0s], PL/I 1.2 [3295c 0q 0f 0s], Octave 1.2 [2560c 0q 40f 0s], Elm 1.1 [2068c 0q 0f 0s], INTERCAL 1.1 [2105c 3q 7f 0s], JSFuck 1.1 [1419c 12q 1f 0s], Flex 1.1 [45c 0q 59f 0s], LOLCODE 1.1 [2051c 16q 0f 0s], GNU Common Lisp 1.1 [132c 25q 0f 0s], Raku 1.0 [2550c 0q 1f 0s], ALGOL 1.0 [3555c 22q 1f 0s], Max 1.0 [2501c 0q 0f 0s], ScratchJr 1.0 [1731c 0q 0f 0s], Squirrel 1.0 [979c 0q 22f 1066s], Easy Programming Language 1.0 [385c 10q 2f 0s], Ada 95 1.0 [0c 17q 0f 0s], Modula-2 0.9 [1216c 18q 0f 0s], CHICKEN 0.9 [0c 0q 25f 0s], Mesa 0.9 [508c 0q 55f 0s], S-PLUS 0.9 [330c 26q 0f 0s], Robotc 0.9 [0c 29q 0f 0s], Shakespeare 0.8 [2039c 0q 2f 1831s], BCPL 0.8 [2965c 9q 0f 0s], QML 0.8 [2564c 0q 0f 0s], Grace 0.8 [194c 0q 20f 0s], NIL 0.8 [108c 0q 0f 1933s], KTurtle 0.8 [0c 0q 30f 0s], Oberon 0.7 [1716c 16q 0f 0s], GNU Guile 0.7 [1422c 0q 50f 0s], njs 0.7 [0c 0q 0f 1621s], Asymptote 0.7 [0c 0q 26f 698s], Carbon 0.7 [3316c 5q 2f 0s], Flowgorithm 0.7 [1786c 13q 1f 0s], ChucK 0.7 [412c 0q 14f 1060s], MetaPost 0.7 [307c 14q 0f 0s], STELLA 0.7 [218c 0q 26f 0s], DataFlex 0.7 [231c 20q 0f 0s], Befunge 0.7 [1199c 14q 0f 0s], Stencyl 0.7 [455c 18q 1f 0s], GolfScript 0.7 [0c 14q 1f 0s], TouchDesigner 0.7 [1918c 0q 2f 0s], AngelScript 0.7 [849c 27q 20f 0s], Janet 0.7 [0c 3q 23f 4496s], Dylan 0.7 [794c 12q 0f 0s], Jolie 0.6 [16c 17q 2f 0s], Chapel 0.6 [399c 0q 5f 2054s], Charm++ 0.6 [58c 12q 0f 0s], ALGOL 60 0.6 [2402c 0q 0f 0s], Cirq 0.6 [130c 12q 0f 0s], CLIST 0.6 [51c 27q 5f 0s], Miranda 0.6 [737c 21q 0f 0s], Fennel 0.6 [0c 0q 16f 2767s], Curl 0.6 [773c 0q 68f 0s], S-Lang 0.6 [367c 6q 47f 0s] ...

## Heisenbug (1413)

Visual T# 1.9 [0c 0q 0f 0s], Visual Basic 6 1.9 [0c 0q 0f 0s], Vintage BASIC 1.8 [0c 0q 1f 0s], A# 1.8 [0c 0q 0f 0s], K 1.8 [1454c 0q 0f 0s], jq 1.7 [1251c 0q 0f 0s], Sass 1.7 [1272c 0q 0f 0s], ABasiC 1.7 [0c 0q 0f 0s], Q 1.6 [42c 0q 0f 0s], JSX 1.5 [1234c 0q 0f 0s], GNU Awk 1.5 [0c 0q 0f 0s], CSS preprocessor 1.5 [0c 0q 0f 0s], UNITY 1.5 [156c 0q 0f 0s], ARM Assembly 1.5 [0c 0q 0f 0s], rank 1.4 [10c 0q 1f 0s], Web Language 1.4 [0c 0q 0f 0s], PRINT 1.4 [0c 0q 0f 0s], Snek 1.4 [0c 0q 1f 0s], Pizza 1.4 [219c 0q 0f 0s], Dartmouth BASIC 1.3 [527c 0q 0f 0s], Access BASIC 1.3 [0c 0q 0f 0s], HQ9++ 1.3 [0c 0q 0f 0s], Turbo Basic 1.3 [0c 5q 0f 0s], Microsoft C 1.3 [0c 0q 0f 0s], GEORGE 1.2 [77c 0q 0f 0s], SIGNAL 1.2 [126c 0q 0f 0s], OBJ 1.2 [76c 0q 0f 0s], Oak 1.2 [273c 0q 0f 0s], Euler 1.2 [184c 0q 9f 0s], Haggis 1.2 [182c 0q 0f 0s], IPTSCRAE 1.2 [0c 0q 0f 0s], Move 1.2 [1287c 0q 0f 0s], FOCUS 1.2 [0c 0q 0f 0s], Lingo 1.2 [571c 0q 1f 0s], Portable Standard Lisp 1.2 [55c 0q 0f 0s], Newspeak 1.2 [347c 6q 0f 0s], CGOL 1.2 [62c 0q 0f 0s], ABLE 1.2 [0c 0q 0f 0s], RPG IV 1.2 [0c 0q 0f 0s], Boo 1.1 [624c 0q 0f 0s], Atom 1.1 [51c 0q 7f 0s], Virgil 1.1 [0c 0q 0f 0s], Ada 83 1.1 [0c 0q 0f 0s], PATH 1.1 [0c 0q 1f 0s], RISC-V assembly language 1.1 [924c 0q 0f 0s], SQL*Plus 1.1 [0c 0q 0f 0s], Sinclair BASIC 1.1 [705c 0q 0f 0s], Sing# 1.1 [0c 0q 0f 0s], P# 1.1 [0c 0q 0f 0s], FP 1.1 [417c 0q 0f 0s], ACUCOBOL 1.1 [0c 0q 0f 0s], READ/PRINT 1.1 [0c 0q 0f 0s], CurlyWas 1.1 [0c 0q 0f 0s], Modula 1.1 [275c 0q 0f 0s], Pyrex 1.1 [140c 0q 0f 0s], GAUSS 1.1 [134c 0q 0f 0s], Yorick 1.1 [126c 1q 7f 86s], Sue 1.1 [0c 0q 0f 0s], Famous Writer 1.1 [0c 0q 0f 0s], Microsoft Pascal 1.1 [129c 0q 0f 0s] ...

## Recency: lifted one tier by a rise in the last two years

- Luau: Memory leak -> Null pointer exception — hn "luau": 95 in the two years to 2024-12, 198 since (57 of them in the last 12 months), by 75 people before and 115 since in 68 threads; wiki Luau_(programming_language): no recorded readers in 2024-11 under this or a former title, 3,951 a month now

## Confirmed lines the scores disagree with (never moved)

- Rust: off-by-one in the bank, scores say npe (Rust 3.7 [91223c 0q 52f 122448s])
- Erlang: leak in the bank, scores say npe (Erlang 1.9 [7401c 9699q 42f 0s]^)
- OCaml: leak in the bank, scores say npe (OCaml 1.5 [11634c 7606q 40f 6653s]^)
- Zig: leak in the bank, scores say npe (Zig 1.6 [11816c 0q 0f 43395s]^)
- Prolog: leak in the bank, scores say npe (Prolog 1.6 [7570c 13437q 0f 0s]^)
- APL: race in the bank, scores say leak (APL 0.9 [5617c 0q 0f 0s])
- Forth: race in the bank, scores say leak (Forth 1.0 [6439c 0q 0f 0s])
- BCPL: heisenbug in the bank, scores say race (BCPL 0.8 [2965c 9q 0f 0s])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

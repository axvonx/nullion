# Source audit: compiler (Name a compiler)

Status approved, 70 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## C and C++ native compilers · ~14 in bank · 10 verified missing

Missing: Turbo C, Borland C++, Digital Mars C++, Metrowerks CodeWarrior, Zortech C++, Small-C, SDCC, Portable C Compiler, Amsterdam Compiler Kit, Plan 9 C compiler

- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 5 of the missing (Turbo C, Digital Mars C++, Small-C, Portable C Compiler, Amsterdam Compiler Kit): needs an extract regex to harvest
- ✗ github `sdcc/sdcc src`: gh api: gh: Not Found (HTTP 404)

## JVM, .NET and managed-bytecode compilers · ~5 in bank · 10 verified missing

Missing: Roslyn, ECJ, Jikes, Groovy compiler (groovyc), Ceylon compiler, Eta, Frege, Jython, Xtend, IKVM

- ~ github `dotnet/roslyn src/Compilers`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: .editorconfig, CSharp, Core, Extension, Server, Shared, Test, VisualBasic
- ~ github `openjdk/jdk src/jdk.compiler/share/classes/com/sun/tools/javac`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: Main, api, code, comp, file, jvm, launcher, main, model, package info
- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 3 of the missing (Roslyn, Jikes, Jython): needs an extract regex to harvest

## Transpilers to JavaScript and web targets · ~7 in bank · 10 verified missing

Missing: esbuild, SWC, Closure Compiler, Sucrase, Traceur, LiveScript, ClojureScript, Opal, Fable, Brython

- ~ github `google/closure-compiler src/com/google/javascript/jscomp`: 417 entries, 0 already in the bank, 417 new (shares almost nothing with the bank: probably not a list of this category). New: AbstractCommandLineRunner, AbstractCompiler, AbstractMessageFormatter, AbstractPeepholeOptimization, AbstractPeepholeTranspilation, AbstractScope, AbstractVar, AccessControlUtils, AccessorSummary, AliasStrings
- ~ github `evanw/esbuild internal/js_parser`: 11 entries, 0 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: global name parser, parser, parser lower, parser lower class, parser lower test, parser test, json parser, json parser test, sourcemap parser, ts parser
- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 0 of the missing: needs an extract regex to harvest

## ML, Haskell, Prolog and proof-assistant compilers · ~8 in bank · 10 verified missing

Missing: Standard ML of New Jersey, Poly/ML, Moscow ML, F# compiler, Lean 4, Agda, Clean, Mercury, GNU Prolog, Helium

- ~ github `agda/agda src/full/Agda/Compiler`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: Backend, Backend, Builtin, CallCompiler, Common, JS, MAlonzo, ToTreeless, Treeless
- ✗ github `leanprover/lean4 src/library/compiler`: gh api: gh: Not Found (HTTP 404)
- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 1 of the missing (Mercury): needs an extract regex to harvest

## Lisp and Scheme compilers · ~11 in bank · 10 verified missing

Missing: Bigloo, Chez Scheme, Stalin, Larceny, Kawa, Racket, Clojure, Gauche, Guile, Scheme48

- ~ github `cisco/ChezScheme s`: 127 entries, 0 already in the bank, 127 new (shares almost nothing with the bank: probably not a list of this category). New: 4, 5 1, 5 2, 5 3, 5 4, 5 6, 5 7, 6, 7, a6 options
- ~ github `clojure/clojure src/jvm/clojure`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: asm, java, lang, main
- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 7 of the missing (Bigloo, Chez Scheme, Stalin, Kawa, Racket, Gauche): needs an extract regex to harvest

## Systems-language compilers · ~9 in bank · 8 verified missing

Missing: DMD, LDC, GDC, gccgo, Odin, Carbon, Hare, V

- ~ github `golang/go src/cmd/compile`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: abi internal, default, doc, exportpipe test, internal, main, profile, script test, testdata
- ~ github `dlang/dmd src/dmd`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: backend, mars
- ~ github `rust-lang/rust compiler`: 80 entries, 2 already in the bank, 78 new (shares almost nothing with the bank: probably not a list of this category). New: abi, arena, ast, ast ir, ast lowering, ast passes, ast pretty, attr ir, attr parsing, borrowck

## Shader, GPU and WebAssembly backends · ~3 in bank · 8 verified missing

Missing: glslang, shaderc, FXC, Cg, SPIRV-Cross, Tint, Naga, wasm2c

- ~ github `KhronosGroup/glslang glslang/MachineIndependent`: 43 entries, 0 already in the bank, 43 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (glslang). New: Constant, InfoSink, Initialize, Initialize, IntermTraverse, Intermediate, LiveTraverser, ParseContextBase, ParseHelper, ParseHelper
- ~ github `gfx-rs/wgpu naga/src/back`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: continue forward, dot, glsl, hlsl, mod, msl, pipeline constants, spv, wgsl

## Historic Pascal, BASIC, Fortran and scientific compilers · ~4 in bank · 8 verified missing

Missing: Delphi, QuickBASIC, Flang, g77, Intel Fortran, Lahey Fortran, Absoft Fortran, NAG Fortran

- ~ github `llvm/llvm-project flang`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: .clang format, .clang tidy, .drone, .gitignore, CMakeLists, LICENSE, Maintainers, cmake, docs, examples
- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 7 of the missing (Delphi, QuickBASIC, Flang, Intel Fortran, Lahey Fortran, Absoft Fortran): needs an extract regex to harvest

## Hardware, smart-contract and network DSL compilers · ~3 in bank · 7 verified missing

Missing: solc, Verilator, Icarus Verilog, GHDL, Bluespec compiler, Cairo compiler, Move compiler

- ~ github `ethereum/solidity libsolidity`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, analysis, ast, codegen, formal, interface, parsing
- ~ github `verilator/verilator src`: 380 entries, 0 already in the bank, 380 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Verilator). New: .gdbinit, .gdbinit, .gitignore, AGENTS, CMakeLists, Makefile, Makefile obj, V3Active, V3Active, V3ActiveTop

## Python and dynamic-language-to-native compilers · ~3 in bank · 6 verified missing

Missing: Nuitka, Shed Skin, Pythran, Numba, RPython, Transcrypt

- ~ github `cython/cython Cython/Compiler`: 52 entries, 0 already in the bank, 52 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Pythran). New: AnalysedTreeTransforms, Annotate, AutoDocTransforms, Buffer, Builtin, CmdLine, Code, Code, CodeGeneration, CythonScope
- ~ github `serge-sans-paille/pythran pythran`: 43 entries, 0 already in the bank, 43 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Pythran). New: init, analyses, backend, benchmarks, boost, config, conversion, cxxgen, cxxtypes, dist

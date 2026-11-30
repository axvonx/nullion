# Scope: Name a compiler
id: compiler · by: claude (draft: the owner may veto any line)

A named program that translates source code written in a programming language into another form, such as machine code, bytecode, C, or another high-level language, current or historical. Answers are the compiler's program or project name (GHC, mrustc), not its invocations, versions, flags, or per-instance runs. The category covers native-code, bytecode, source-to-source, and bootstrap compilers for any language.

## Sub-kinds
- native-code compilers: gcc, clang, rustc, GHC, ocamlopt, the Go toolchain's gc
- bytecode and VM-target compilers: javac, kotlinc, Roslyn's csc, Erlang's erlc
- source-to-source translators: CHICKEN (Scheme to C), Cython (Python to C), valac (Vala to C), Haxe, tsc (TypeScript to JavaScript)
- Lisp and Scheme native compilers: SBCL, Gambit, Bigloo
- bootstrap and historical compilers: mrustc, pcc (Portable C Compiler), lcc, Turbo Pascal, Plan 9's 8c
- assembler-compilers the owner has confirmed: FASM

## Main sources
- List of compilers: Wikipedia list of compilers, local copy (401 names new to the bank)
- Compilers: Wikipedia category listing compiler articles (290 names new to the bank)
- NixOS/nixpkgs/pkgs/development/compilers: packaged compilers in nixpkgs (14 names new to the bank)

## In
- Any language, current or historical, including ones with a single compiler.
- Compilers that emit machine code, bytecode, C, JavaScript, or another high-level language.
- Compilers named by program or project name (GHC, Cython), including those known mainly from bootstrapping or history (mrustc, pcc).

## Out
- Interpreters and REPLs that run code without translating it: python, ruby, node, lua.
- Linkers and loaders: ld, lld, ld.so.
- Assemblers as a class: as, nasm, yasm. FASM is the owner-confirmed exception.
- Parser generators and compiler-compilers: yacc, bison, ANTLR.
- Build systems and task runners: make, cmake, bazel.
- Preprocessors run alone: cpp.
- Decompilers and disassemblers: Ghidra, objdump.
- Static analysers and linters: clang-tidy, pylint.
- Compiler libraries and infrastructure: LLVM and libgccjit as libraries. clang and rustc count as compilers.
- JIT tiers inside runtimes: HotSpot's C2, V8's TurboFan.
- Per-instance runs, versions, and flags: gcc -O2, javac 17, kotlinc --version.

## Examples
- off-by-one: gcc, javac, clang, rustc, tsc
- npe: valac, Cython, Haxe, Nuitka, emcc
- leak: Bigloo, Gambit, kotlinc, Roslyn's csc, ocamlopt
- race: lcc, pcc, Plan 9's 8c, Zortech C++
- heisenbug: tcc, Turbo Pascal, Erlang's erlc, Go's gc

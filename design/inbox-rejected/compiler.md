# Rejected from the compiler Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- A86 (suggested: race) — A86 is an assembler; assemblers out of scope.
- GNU Assembler (suggested: npe) — Assembler as a class is out of scope.
- JWasm | JWasm Assembler [ 3 ] (suggested: race) — JWasm is an assembler; out of scope.
- NASM | Netwide Assembler (suggested: leak) — NASM is an assembler; explicitly out.
- Turbo Assembler (suggested: leak) — Turbo Assembler is an assembler; out of scope.
- Microsoft MACRO-80 (suggested: race) — MACRO-80 is an assembler; out of scope.
- Zeus Assembler (suggested: heisenbug) — Zeus Assembler is an assembler; out of scope.
- QBasic (suggested: leak) — QBasic is an interpreter.
- Chipmunk Basic (suggested: heisenbug) — Chipmunk Basic is an interpreter.
- TI Extended BASIC (suggested: race) — TI Extended BASIC is an interpreter.
- Yabasic (suggested: heisenbug) — Yabasic is an interpreter.
- Level I BASIC (suggested: heisenbug) — Level I BASIC is an interpreter in ROM.
- Level II BASIC (suggested: race) — Level II BASIC is an interpreter.
- Level III BASIC (suggested: heisenbug) — Level III BASIC is an interpreter.
- Ch (suggested: heisenbug) — Ch is a C interpreter.
- EDG C++ Front End (suggested: heisenbug) — EDG front end is a compiler front-end library, not standalone.
- RyuJIT (suggested: race) — RyuJIT is a JIT inside the .NET runtime, out of scope.
- gc (suggested: heisenbug) — Too ambiguous; 'gc' is a bare tool name, better under Go's gc.
- Psyco (suggested: race) — Psyco was a Python JIT specializing extension, not a compiler.
- YARV (suggested: race) — YARV is a bytecode VM interpreter, not a compiler program.
- JRuby (suggested: leak) — JRuby is a Ruby implementation/interpreter on the JVM, not primarily a named compiler.
- Gambas (suggested: leak) — Gambas is a BASIC-like language/IDE with an interpreter, not a compiler.
- Screen COBOL | Screen COBOL [ 73 ] (suggested: leak) — Screen COBOL is a language, not a compiler program.
- D (suggested: leak) — D is a language name, not a compiler (DMD, LDC, GDC are).
- Clean (suggested: race) — Clean is a language name, not a compiler program.

## 2026-12-01

- Rocky Mountain BASIC (suggested: heisenbug) — Rocky Mountain BASIC is an interpreted BASIC dialect.

## 2026-12-07

- GNU Assembler (suggested: leak) — GNU Assembler is an assembler, excluded by scope.
- Petite Chez Scheme (suggested: heisenbug) — Petite Chez is the interpreter-only runtime without the compiler.
- Phoenix | Phoenix optimization and analysis framework by Microsoft (suggested: heisenbug) — Phoenix is a compiler framework or infrastructure, which is out of scope.
- RyuJIT (suggested: leak) — RyuJIT is a JIT tier inside the .NET runtime.

## 2026-12-07

- RPCGEN (suggested: leak) — rpcgen generates RPC stubs, so it is an interface generator, not a compiler.

## 2026-12-18

- Psyco (suggested: heisenbug) — Psyco is a JIT specializing extension for Python, a JIT tier not a compiler.
- Cranelift (suggested: race) — Cranelift is a compiler backend library, infrastructure.
- esbuild (suggested: race) — esbuild is a bundler/minifier, not primarily a compiler.
- LuaJIT (suggested: leak) — LuaJIT is a JIT runtime; JIT tiers out of scope.
- Ragel (suggested: leak) — State-machine and lexer generator, which the scope rules out with parser generators.
- Regulus Grammar Compiler (suggested: heisenbug) — Compiles speech grammars, not programming-language source code.

## 2026-12-22

- Ceylon compiler (suggested: race) — Descriptive phrase; the program is ceylonc / ceylon compile
- Hermes compiler (suggested: race) — Descriptive phrase; Hermes is a JS engine, its compiler is hermesc

## 2026-12-23

- SPIRV-Cross (suggested: heisenbug) — Converts SPIR-V binaries back to shader source, which is decompiler-like.
- DCLua (suggested: heisenbug) — DCLua is a Lua VM written in Go, an interpreter rather than a compiler.
- Duktape (suggested: race) — Embeddable JavaScript interpreter engine.
- LabVIEW (suggested: race) — A graphical development environment, not a named compiler.
- OPA-Wasm (suggested: race) — A Wasm build feature and SDK of OPA, not a named compiler.
- PIB (suggested: heisenbug) — PIB is the PHP interpreter compiled to Wasm, an interpreter.
- Rise JVM (suggested: heisenbug) — A JVM runtime implementation, not a compiler.
- RustWasmLoader (suggested: heisenbug) — A webpack loader for Rust and Wasm, not a compiler.
- Ruvy (suggested: heisenbug) — Bundles a preinitialised Ruby interpreter with source code; it does not translate.
- TPython (suggested: heisenbug) — A tinypy-derived Python interpreter.
- Vireo (suggested: heisenbug) — Vireo is NI's runtime for LabVIEW VIs, not a compiler.
- Wacl (suggested: heisenbug) — Tcl interpreter in wasm.
- Wargo (suggested: heisenbug) — A cargo wrapper build tool for WASI, not a compiler.
- WasmLua (suggested: race) — Lua VM running in wasm; interpreter.
- Woz (suggested: heisenbug) — Woz generates progressive web apps from Rust; it is not a compiler.
- Wruby (suggested: race) — Ruby runtime on wasm; interpreter.
- adagl (suggested: heisenbug) — adagl is an Ada WebGL/OpenGL binding library, not a compiler.
- basic-cli (suggested: heisenbug) — Roc platform example, not a compiler.
- basic_rs (suggested: heisenbug) — BASIC interpreter in Rust.
- basicwasm (suggested: heisenbug) — basicwasm is a BASIC interpreter running in wasm, not a compiler.
- Berry (suggested: heisenbug) — Scripting language interpreter.
- berry_web (suggested: heisenbug) — Web build of Berry interpreter.
- erdian718/lua (suggested: heisenbug) — Lua interpreter in Go.
- gobasic (suggested: heisenbug) — BASIC interpreter in Go.
- goja (suggested: race) — JavaScript interpreter in Go.
- haskell-wasm (suggested: heisenbug) — haskell-wasm is a wasm parser, validator and interpreter library, not a compiler.
- julia-wasm (suggested: heisenbug) — Experimental port of the Julia runtime to wasm, not a named compiler.
- loxcraft (suggested: heisenbug) — Lox interpreter.
- wasm-cross (suggested: heisenbug) — Nix setup for cross-compiling GHC to wasm; a toolchain wrapper, not a compiler.

## 2026-12-25

- Retro Forth (suggested: heisenbug) — the precision check: Retro is a Forth system, mostly an interpreter/VM. No source line names it, and I am unsure it counts as a compiler.
- IAR (suggested: race) — the precision check: Bare 'IAR' is the company name (IAR Systems, a disambiguation page), not the compiler's program name; the compiler is 'IAR C/C++ Compiler' / Embedded Workbench. Company name is not a compiler, and as an abbreviation it is ambiguous. Tier 'race' would otherwise be plausible.

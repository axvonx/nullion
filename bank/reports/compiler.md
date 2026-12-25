# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: compiler.

## compiler

87 candidates; 62 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CompCert | 0 | 8 | 29 | 0.80 | npe | counts | leak | — |
| Numba | 0 | 6 | 19 | 0.80 | npe | counts | npe | — |
| Flang | 0 | 4 | 5 | 0.73 | race | judge | race | — |
| ALGOL 68S | 0 | 9 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Roslyn | 0 | 1 | 2 | 0.39 | leak | judge | leak | — |
| Small-C | 0 | 0 | 3 | 0.31 | race | judge | race | — |
| Jikes | 0 | 1 | 1 | 0.30 | leak | judge | leak | — |
| Intel Fortran Compiler | 0 | 1 | 1 | 0.30 | leak | judge | leak | — |
| SPITBOL | 0 | 1 | 1 | 0.30 | heisenbug | judge | heisenbug | — |
| MILEPOST GCC | 0 | 1 | 1 | 0.30 | heisenbug | judge | heisenbug | — |
| Vector Pascal | 0 | 3 | 0 | 0.28 | heisenbug | judge | heisenbug | — |
| FreeBASIC | 0 | 0 | 2 | 0.25 | leak | judge | leak | — |
| Small Device C Compiler | 0 | 0 | 2 | 0.25 | race | judge | race | — |
| Nvidia CUDA Compiler | 0 | 0 | 2 | 0.25 | leak | judge | leak | — |
| Bigloo | 0 | 2 | 0 | 0.23 | leak | judge | leak | — |
| Portable C Compiler | 0 | 2 | 0 | 0.23 | race | judge | race | — |
| Nuitka | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| Standard ML of New Jersey | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| Amsterdam Compiler Kit | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Arden2ByteCode | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| PeachPie | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| SmartEiffel | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Aztec C | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| IBM XL Fortran | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Kawa | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Shed Skin ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Stalin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ikarus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chez Scheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD Optimizing C/C++ Compiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ark Compiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BDS C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cc65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CrossBridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GnuCOBOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM COBOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IL2CPU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KRoC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LFortran ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LibertyEiffel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MTASC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pic Micro Pascal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phalanger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TenDRA Compiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VBCC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Whitesmiths ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| THINK C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QuickC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lattice C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Pascal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNU Pascal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNU Compiler for Java ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Comeau C/C++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Research C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silverfrost FTN95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WATBOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yhc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Watcom C/C++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PowerBASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PureBasic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VSI Pascal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turbo Pascal for Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portable.NET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP aC++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALGOL 68C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALGOL 68RS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bartok ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cfront ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Turbo C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turbo C++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuickBASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HipHop for PHP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pyrex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Dylan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F2c ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| QB64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM XL C++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DarkBASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Absoft Fortran Compilers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlitzMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Corman Common Lisp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh Common Lisp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allegro Common Lisp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtual Pascal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acorn C/C++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALGOL 68-R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: abcl, arocc, babel, binaryen, ccl, chibicc, chicken, clang, clasp, cmucl, codon, coffeescript, cproc, crystal, cython, dart, directxshadercompiler, djgpp, ecl, elm, emscripten, factor, fasm, fpc, gambit, gcc, gcl, gerbil, gfortran, ghc, gnat, go, graalvm, haxe, icc, idris 2, javac, julia, kotlinc, lcc, llvm, mcs, mezzo, microhs, mkcl, mlton, mrustc, msvc, mypyc, nim, ocaml, ocamlc, open watcom, open64, p4c, pakcs, purescript, rml, rust, sbcl, scala, swift, tcc, tsc, turbo pascal, vala, vyper, xl c, yosys, zig

## compiler
_Name a compiler_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 9 |
| filter | done | 89 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 6 |
| aliases | done | 11 |
| recall | failed | 11 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-11-30 05:42 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 44/56 real probe answers playable (79%); 11 Inbox-only, 1 added to the Inbox; misses: Mercury, Gwydion Dylan, erlc, ecj, fsc, Koka, Plan 9's 8c, Zortech C++, MesCC, Digital Mars DMC, Pascal P-compiler, Clean (design/recall/compiler-probe.md): below 85%; promote the Inbox li**

Needs a human look:
- scripts/bank/plans/compiler.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| duplicates | PASS | 0 likely duplicate pairs |
| filter kept | PASS | pass A kept 84, pass B kept 88 of 1039 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | FAIL | 44/56 real probe answers playable (79%); 11 Inbox-only, 1 added to the Inbox; misses: Mercury, Gwydion Dylan, erlc, ecj, fsc, Koka, Plan 9's 8c, Zortech C++, MesCC, Digital Mars DMC, Pascal P-compiler, Clean (design/recall/compiler-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 157 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 4 | 0 |
| Null pointer exception | 23 | 23 |
| Memory leak | 43 | 43 |
| Race condition | 35 | 35 |
| Heisenbug | 49 | 49 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 99.

Source gaps (report only, adopting a source is the owner's call): 12 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/compiler.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## compiler
_Name a compiler_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 9 |
| filter | done | 89 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 6 |
| aliases | done | 11 |
| recall | failed | 7 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: GraalVM (Named as a runtime distribution; its compiler role is native-image (AOT) and the Graal JIT is out of scope as a runtime tier. Tier not evaluated for a non-member.).

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (47): Green Hills Ada, Janus/Ada, True BASIC, VSI BASIC for OpenVMS, bcc, MPW C, PGCC, Whitesmiths C compiler, EKOPath, IAR C/C++ Compiler, KAI C++, Microtec C/C++, EDG C/C++, PGC++, Arm Compiler, Salford C++ Compiler, Diab Compiler, Visual C#, RemObjects C#, IL2CPP, CoreRT, Otterkit, mocl, LDC, SwiftForth, Acorn Fortran 77, Absoft Pro Fortran, Classic Flang, LLVM Flang, FTN95, NAG Fortran Compiler, Tandem Fortran, XL Fortran, Easy-ISLisp, Delphi, Oxygene, Kylix, Tandem Pascal, Jython, gccrs, Gwydion Dylan, erlc, ecj, fsc, Zortech C++, MesCC, Pascal P-compiler.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 25.
- Left for you in the Inbox: 27.

### 2026-12-01 03:13 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): mruby (The project is a lightweight Ruby implementation, which is an interpreter and so out of scope. Its mrbc tool is a compiler, but the named project is not one. The list source line alone does not make it a compiler.))

- Accepted into their suggested tiers as (auto), no source names them (6): Turbo Ada, Interactive ALGOL 68, CLISP, Koka, 8c, Digital Mars DMC.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 1.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:42 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): g++ (g++ is the C++ driver invocation of GCC, not a separate compiler project. Scope excludes invocations, and the only evidence is the GCC article.))

- Accepted into their suggested tiers as (auto), no source names them (4): DMD, Poly/ML, ClojureScript, Pascal-P.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 0.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): Tandem Ada, Tandem C, Cray C/C++, g++, ACK, AOCC, Acorn C, Algol68toC, C++Builder, CodeWarrior, Delphi Prism, FutureBASIC, GDC, HP-C, Intel C++ Compiler Classic, Intel Fortran Compiler Classic, Intel oneAPI DPC++/C++ Compiler, IronScheme, LispWorks, Megamax C, Oracle Developer Studio, PGI, PathScale, RealView Compilation Tools, SAS/C, Synergy DBL, VAX BASIC, Watcom C, GCJ, GPC.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 6.
- Left for you in the Inbox: 41 (41 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): JRuby (JRuby is mainly a Ruby implementation, an interpreter on the JVM that includes a JIT; it's listed on Wikipedia, but the spec excludes interpreters and runtime JIT tiers, so it does not fit as a compiler.))

- Accepted into their suggested tiers as (auto), no source names them (21): Persistent S-algol, High Level Assembly, Mercury, Xojo, Digital Mars C/C++, Oracle C++ Compiler, EDG C++ Front End, EiffelStudio, GFA BASIC, gc, IronPython, IronRuby, MCP COBOL, MIT/GNU Scheme, OS 2200 COBOL, Odra ALGOL 68, Oracle C, SCM, Silverfrost, Tandem C++, XPL.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 0.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:01 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Liberty BASIC, PyPy, mruby, JRuby, MinGW, STklos, ciforth.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 0.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): A-0 System, XLA, Atari Pascal, Borland C++, Clipper, DAP FORTRAN, Deep Blue C, Excelsior JET, GNU Prolog, HLSL2GLSL, IBM XL C/C++ Compilers, IP Pascal, JAL, JRT Pascal, KOMPILER, Laning and Zierler system, Norcroft C compiler, ORCA/Modula-2, Pascal/MT+, PascalABC.NET, PlaidML, Rakudo, shc, TDM-GCC, TenDRA Compiler, Turbo51, VAX Common Lisp, Visual J++, WATFIV, Z88DK, ZBasic.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler.md: 1.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:10 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 9/10; flagged (stayed in the Inbox): Retro Forth (Retro is a Forth system, mostly an interpreter/VM. No source line names it, and I am unsure it counts as a compiler.))

- Accepted into their suggested tiers as (auto), no source names them (20): Digital Mars, Oracle C compiler, pForth, Gforth, Atlast, noForth, Oracle Fortran, GNU Guile, GNU Smalltalk, Gambas, ROSE, Scheme 48, BASIC-PLUS, Elements, Gauche, Harmony Compiler, Icarus Verilog, Impulse C, PACT, Triton.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler.md: 6.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:15 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): 8cc, AssemblyScript, Closure Compiler, Cyclone Scheme, GopherJS, Larceny, M2-Planet, Opal, Pythran, ReScript, elixirc, groovyc, js_of_ocaml, luac, solc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:04 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 0/1; flagged (stayed in the Inbox): IAR (Bare 'IAR' is the company name (IAR Systems, a disambiguation page), not the compiler's program name; the compiler is 'IAR C/C++ Compiler' / Embedded Workbench. Company name is not a compiler, and as an abbreviation it is ambiguous. Tier 'race' would otherwise be plausible.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): arm-none-eabi-gcc -> GCC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:38 UTC (Sonnet; its 66 unsure to Opus, which answered 56; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (121): 9cc, ACO, Apache TVM, Boriel ZX Basic, Brython, Buble, CCS C, CMOC, Cheerp, Circom, CodeVisionAVR, Cosmic C, Dynamic C, FXC, Fable, Fe, Fennel, FunC, Futhark, GBDK, GHCJS, Gleam, Glow, Grain, HI-TECH C, Halide, Huff, IREE, ISPC, Jakt, Keil C51, KickC, LIGO, Lobster, MPLAB XC8, Melange, Millfork, MoonBit, MoonScript, OTCC, Odin, Oscar64, Prog8, Pyccel, Roc, ScaffCC, Scala.js, Slang, Smaller C, Solang, SubC, Sucrase, Svelte, Tint, TinyGo, Traceur, Transcrypt, TypeScriptToLua, V, Vale, Walt, ZoKrates, armcc, batariBASIC, c3c, cgc, cl2000, glslang, glslc, harec, hipcc, Kefir, lacc, llvm-mos, mikroC, naga, quilc, shecc, slimcc, TACO, zksolc, Brainfuck2Wasm, Bytecoder, C4wa, CheerpJ, Ciao Prolog, Co, Cobaul, Eclair, Faust, Forest, Guile Hoot, JWebAssembly, Javy, KCL, Kou, Lys, NativeAOT-LLVM, Nelua, Porffor, RPython, SwiftWasm, TeaVM, ThetaLang, TurboScript, Virgil, WAForth, Wa, Wase, wasm2lua, WebAssemblyCompiler.jl, Wisp, Wonkey, bfwasm, cry-wasm, eclair-lang, eel-wasm, Hermes, jz, NLVM, XCC.
- Folded into an existing answer as an alias (1): Kotlin/Wasm -> kotlinc.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler.md: 29.
- Left for you in the Inbox: 16 (14 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:40 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): Aiken, Austspeed, Cairo, Civet, Clash, DICE, FLOW-MATIC, FORTRAN G, FORTRAN H, GHDL, Google Web Toolkit, HiSoft C, Imba, J2CL, LPython, LegUp, LiveScript, MATH-MATIC, Mad Pascal, Mark Williams C, Mix Power C, NELIAC, PL/C, Pacific C, Petspeed, SmartPy, Verilator, Vitis HLS, WATFOR, Whetstone Algol, bsc, c4, firtool, sv2v.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler.md: 0.
- Left for you in the Inbox: 16 (14 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): ForestLang -> Forest, GHC (WebAssembly backend) -> GHC, KCLVM -> KCL, Wa (凹语言) -> Wa.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler.md: 2.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

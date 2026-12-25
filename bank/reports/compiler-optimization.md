# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: compiler, optimization.

## compiler-optimization

16 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| loop nest optimization | 0 | 240 | 268 | 0.80 | npe | counts | leak | — |
| automatic parallelization | 0 | 50 | 52 | 0.80 | npe | counts | leak | — |
| partial evaluation ⚠ counts said npe | 0 | 64 | 56 | 0.80 | race | judge (override) | race | — |
| software pipelining ⚠ counts said npe | 0 | 45 | 31 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| code motion | 0 | 12 | 12 | 0.52 | leak | counts | npe | — |
| superoptimization ⚠ counts said leak | 0 | 5 | 25 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| code layout ⚠ counts said leak | 1 | 19 | 6 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| rematerialization ⚠ counts said leak | 0 | 7 | 13 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| deforestation | 0 | 5 | 16 | 0.47 | leak | counts | race | — |
| partial redundancy elimination | 0 | 8 | 7 | 0.43 | race | judge | race | — |
| trace scheduling | 0 | 7 | 1 | 0.28 | heisenbug | judge | heisenbug | — |
| value numbering | 0 | 0 | 6 | 0.20 | race | judge | race | — |
| Compile-time function execution | 0 | 2 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| flattening transformation | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| copy elision ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bypass slow division ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): rematerialization (counts said leak, now heisenbug), software pipelining (counts said npe, now heisenbug), superoptimization (counts said leak, now heisenbug), code layout (counts said leak, now heisenbug), partial evaluation (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: aggressive dead code elimination, argument promotion, bit-tracking dead code elimination, bounds check elimination, call-site splitting, cfg flattening, cfg simplification, code sinking, common subexpression elimination, constant folding, constant hoisting, constant merging, constant propagation, constraint elimination, copy propagation, correlated value propagation, critical edge splitting, dead argument elimination, dead code elimination, dead store elimination, dfa jump threading, epilogue vectorization, escape analysis, expression reassociation, full unrolling, function merging, function specialization, global dead code elimination, global value numbering, global variable optimization, guard widening, gvn hoisting, gvn sinking, hot/cold splitting, if-conversion, induction variable simplification, inductive range check elimination, inlining, instruction combining, instruction scheduling, instruction simplification, interprocedural optimization, jump threading, lazy code motion, library call simplification, link-time optimization, load-store vectorization, loop bound splitting, loop data prefetching, loop deletion, loop distribution, loop flattening, loop fusion, loop idiom recognition, loop interchange, loop load elimination, loop peeling, loop predication, loop rotation, loop sinking, loop tiling, loop unrolling, loop unswitching, loop vectorization, loop versioning, loop-closed ssa, loop-invariant code motion, mem2reg, memcpy optimization, merged load-store motion, n-ary reassociation, partial inlining, partial unrolling, peephole optimization, profile-guided optimization, register allocation, scalar replacement of aggregates, scalarization, shrink wrapping, sparse conditional constant propagation, speculative execution, straight-line strength reduction, strength reduction, superword-level parallelism, tail call optimization, tail duplication, tree shaking, unroll-and-jam, vector combining, whole-program devirtualization

## Re-source report

2026-11-30 15:57 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 90 -> 106 (16 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 60): 38 -> 44 playable. Still missed (no source names them; add by hand if they belong): Algebraic simplification, Morel-Renvoise partial redundancy elimination, Superlocal value numbering, Branch chaining, Tail merging, Loop skewing, Loop reversal, Strip mining, Linear function test replacement, Interprocedural constant propagation, Link-time inlining, Procedure cloning, Store-to-load forwarding, Software prefetching, Redundant load elimination, Superblock scheduling.
- Precision on added answers: 10/10 members; tier questionable: Superoptimization, Partial redundancy elimination.
- Sources added to the plan: Category:Compiler optimizations; scope Main sources written: llvm/llvm-project/llvm/lib/Transforms/Utils, llvm/llvm-project/llvm/lib/Transforms/Scalar, llvm/llvm-project/llvm/lib/Transforms/IPO, Compiler optimizations, llvm/llvm-project/llvm/lib/Transforms/Vectorize.
- Cost: 7 calls, 36,998 tokens in, 41,682 out; 181 s wall (scope 19s, memory 39s, sources 8s, pipeline 84s, names 16s, precision 14s).

### Added, by tier

- **Null pointer exception** (1): copy elision
- **Memory leak** (5): Automatic parallelization, Superoptimization, Partial redundancy elimination, code motion, deforestation
- **Race condition** (5): Loop nest optimization, Software pipelining, Partial evaluation, flattening transformation, value numbering
- **Heisenbug** (5): rematerialization, trace scheduling, code layout, bypass slow division, Compile-time function execution

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (2): Local value numbering, Induction variable elimination.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 1.
- Left for you in the Inbox: 2.

### 2026-12-01 03:13 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Induction variable recognition and elimination (A compound description of two steps (an analysis and a transformation), not a single textbook name for a transformation. The only evidence is a Wikipedia article on the concept 'Induction variable', which does not name this transformation, and no source line names it. Its tier fits deep loop-optimization internals if it were a member.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Induction variable recognition and elimination, Block Placement.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 6.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 2/4; flagged (stayed in the Inbox): Aggressive Instruction Combining (Name of an LLVM pass (aggressive-instcombine), not a textbook transformation name; a pass/implementation name, out of scope. Alias of instruction combining at best.); rel-lookup-table-converter (An LLVM pass name (RelLookupTableConverter) with no textbook name; it converts lookup tables to relative form, which is a pass identifier, out per scope.))

- Accepted into their suggested tiers as (auto), no source names them (2): Internalize Global Symbols, MemCpyOpt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Enabling transformation, Loop fission and fusion, Loop optimization, Loop perforation.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:09 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Defunctionalization, Inline caching.
- Folded into an existing answer as an alias (1): Constant folding and propagation -> constant folding.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Branch chaining, Delay slot filling, Dominator-based value numbering, Global code motion, Identical code folding, Interprocedural constant propagation, Lock elision, Store-to-load forwarding, Superblock formation, Tail merging, Value range propagation.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:37 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): Empty base optimization (EBO is a C++ layout rule, an ABI/language-mandated feature of object layout, not a transformation the compiler applies to improve generated code. Weak fit; also Leak tier is too common.))

- Accepted into their suggested tiers as (auto), no source names them (68): All-reduce combining, AoS to SoA conversion, Array contraction, Array padding, Array regrouping, Autobox elimination, Batch normalization folding, Bufferization, Case of known constructor, Constructor specialization, Diamond tiling, Field reordering, Guarded devirtualization, Hyperblock formation, List scheduling, Live range splitting, Machine outlining, Macro-fusion scheduling, Modulo scheduling, Modulo variable expansion, Multi-output fusion, Null check elimination, Operator fusion, Percolation scheduling, Pettis-Hansen code positioning, Reverse if-conversion, Scalar expansion, Static argument transformation, Structure splitting, Supercompilation, Transpose folding, Treegion scheduling, Write barrier elimination, Allocation sinking, Case-of-case, Contification, Dead stripping, Destination propagation, Eta expansion, Function reordering, If-combining, Implicit null check, Indirect call promotion, Lambda lifting, Let floating, load elimination, lock coarsening, loop coalescing, loop normalization, loop reversal, loop skewing, machine code outlining, named return value optimization, niche optimization, on-stack replacement, phi optimization, predictive commoning, register coalescing, return value optimization, shortcut fusion, stack slot coloring, store merging, strip mining, swing modulo scheduling, switch conversion, type specialization, wavefront parallelization, worker/wrapper transformation.
- Folded into an existing answer as an alias (1): Global instruction scheduling -> instruction scheduling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Call-pattern specialization -> Constructor specialization.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/compiler-optimization.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

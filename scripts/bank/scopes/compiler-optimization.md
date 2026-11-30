# Scope: Name a compiler optimization
id: compiler-optimization · by: claude (draft: the owner may veto any line)

A named code transformation that a compiler applies to improve the code it generates, whether the aim is speed, size or power use. It covers transformations on the compiler's intermediate representation and on target-specific backend code, as described in a compiler textbook, paper or compiler's documentation. Accepted answers name the transformation itself, not the tool, flag or pass that implements it.

## Sub-kinds
- local rewrites: peephole optimization, constant folding, algebraic simplification, strength reduction (replacing a multiply with shifts and adds)
- redundancy elimination: common subexpression elimination, global value numbering, partial redundancy elimination, copy propagation
- dead code removal: dead code elimination, dead store elimination, unreachable code elimination
- control-flow transformations: DFA jump threading, branch chaining, block layout, if-conversion (predication)
- loop transformations: loop-invariant code motion, loop unrolling, loop interchange, loop fusion, loop peeling, software pipelining
- interprocedural transformations: inlining, tail call optimization, devirtualization, interprocedural constant propagation
- memory and scheduling: scalar replacement, mem2reg (promoting memory slots to SSA registers), store-to-load forwarding, instruction scheduling, auto-vectorization

## Main sources
- llvm/llvm-project/llvm/lib/Transforms/Utils: shared dead-code and block-removal utilities (90 names new to the bank)
- llvm/llvm-project/llvm/lib/Transforms/Scalar: GVN, PRE, SCCP and copy propagation passes (44 names new to the bank)
- llvm/llvm-project/llvm/lib/Transforms/IPO: interprocedural passes including inlining and devirtualization (36 names new to the bank)
- Compiler optimizations: general optimization transformations (33 names new to the bank)
- llvm/llvm-project/llvm/lib/Transforms/Vectorize: vectorizers including loop and SLP (23 names new to the bank)

## In
- Any named transformation in a compiler textbook, research paper or compiler documentation, from any language or compiler, current or historical.
- Transformations applied at any stage: intermediate representation, backend, or link-time (for example, link-time inlining as a named technique).
- Named families or classes of transformation (loop optimizations, redundancy elimination) when people use the family name as the answer.

## Out
- Compiler flags and optimization levels (-O2, -Os, -ffast-math, /Ox).
- Pass, class or function names from a compiler's source or API (InstCombinePass, a particular LLVM pass object), unless the same name is the textbook name of the transformation.
- Compilers, interpreters, JITs and garbage collectors as systems (GCC, LLVM, HotSpot, V8).
- Parsers, lexers, linkers, assemblers, loaders and build systems, even when they change code.
- Code generation stages that do not improve code, such as instruction selection and register allocation as plain mechanisms, unless the answer is the named optimization itself.
- Profile-guided optimization and other build workflows, unless the answer is a named transformation.

## Examples
- off-by-one: constant folding, dead code elimination, inlining, peephole optimization
- npe: common subexpression elimination, loop-invariant code motion, strength reduction, tail call optimization
- leak: dead store elimination, copy propagation, scalar replacement, loop unrolling
- race: DFA jump threading, global value numbering, partial redundancy elimination, devirtualization
- heisenbug: mem2reg, store-to-load forwarding, loop interchange, software pipelining

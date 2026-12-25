# Rejected from the compiler-optimization Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- Chaitin's algorithm (suggested: leak) — Register allocation algorithm, a mechanism, not an optimization under scope.

## 2026-12-07

- function-attrs (suggested: race) — LLVM pass name; textbook transformation is attribute inference, not this name.
- Chaitin's algorithm (suggested: heisenbug) — Register allocation by graph coloring; not an optimization per scope.
- Always Inline (suggested: race) — LLVM pass forcing inlining of always_inline functions; pass name, not textbook transformation.
- CodeGenPrepare (suggested: heisenbug) — LLVM-specific pass name, not a textbook transformation.
- Loop Simplify (suggested: race) — LLVM canonicalization pass name, not a textbook optimization.
- Lower Atomic (suggested: heisenbug) — Lowers atomic intrinsics; lowering, not an optimization.

## 2026-12-07

- AutoFDO | https://github.com/google/autofdo (suggested: race) — AutoFDO is a profile-guided workflow tool; the line is a URL, not a transformation.

## 2026-12-07

- Aggressive Instruction Combining | aggressive-instcombine (suggested: heisenbug) — LLVM pass name, not a textbook-named transformation.
- MemPGO (suggested: heisenbug) — MemPGO is a profile-guided workflow, not a named transformation.
- Sandbox Vectorizer | The Sandbox Vectorizer (suggested: race) — Names a pass/tool in LLVM, not a textbook transformation.
- rel-lookup-table-converter (suggested: heisenbug) — LLVM pass/file name; not a textbook transformation name.

## 2026-12-23

- Layout assignment (suggested: heisenbug) — XLA's mandatory layout-choosing stage, a codegen mechanism rather than a named optimization
- Matrix transposition of arrays (suggested: race) — Descriptive phrase, not a typeable transformation name

## 2026-12-23, taken out of play by accepted-audit.py

- Bufferization — MLIR lowering from tensors to buffers, not a code-improving optimization

## 2026-12-25

- Empty base optimization (suggested: leak) — the precision check: EBO is a C++ layout rule, an ABI/language-mandated feature of object layout, not a transformation the compiler applies to improve generated code. Weak fit; also Leak tier is too common.

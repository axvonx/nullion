# Source audit: compiler-optimization (Name a compiler optimization)

Status approved, 90 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## loop structure transformations · ~19 in bank · 7 verified missing

Missing: loop reversal, loop skewing, loop normalization, software pipelining, loop coalescing, loop collapsing, loop strip-mining

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 87 entries, 41 already in the bank, 46 new. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces
- ✓ github `llvm/llvm-project llvm/lib/Transforms/Utils`: 99 entries, 9 already in the bank, 90 new. New: AMDGPUEmitPrintf, ASanStackFrameLayout, AddDiscriminators, AssignGUID, AssumeBundleBuilder, BasicBlockUtils, BuildLibCalls, BypassSlowDivision, CMakeLists, CallGraphUpdater
- ✓ wiki `Category:Compiler optimizations`: 62 entries, 19 already in the bank, 43 new; lists 1 of the missing (software pipelining). New: Adaptive optimization, Automatic parallelization, Automatic vectorization, Available expression, Bounds checking elimination, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store

## interprocedural optimization and inlining · ~13 in bank · 7 verified missing

Missing: interprocedural constant propagation, procedure cloning, function outlining, interprocedural register allocation, procedure splitting, identical code folding, indirect call promotion

- ✓ github `llvm/llvm-project llvm/lib/Transforms/IPO`: 51 entries, 13 already in the bank, 38 new. New: Annotation2Metadata, Attributor, AttributorAttributes, BarrierNoopPass, BlockExtractor, CMakeLists, CalledValuePropagation, CrossDSOCFI, ElimAvailExtern, EmbedBitcodePass
- ✓ wiki `Category:Compiler optimizations`: 62 entries, 19 already in the bank, 43 new. New: Adaptive optimization, Automatic parallelization, Automatic vectorization, Available expression, Bounds checking elimination, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store

## local dataflow and algebraic simplification · ~15 in bank · 6 verified missing

Missing: partial redundancy elimination, algebraic simplification, value range propagation, sign extension elimination, redundant load elimination, store-to-load forwarding

- ✓ wiki `Category:Compiler optimizations`: 62 entries, 19 already in the bank, 43 new; lists 1 of the missing (partial redundancy elimination). New: Adaptive optimization, Automatic parallelization, Automatic vectorization, Available expression, Bounds checking elimination, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store
- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 87 entries, 41 already in the bank, 46 new. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces
- ~ github `llvm/llvm-project llvm/lib/Transforms/InstCombine`: 21 entries, 1 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, InstCombineAddSub, InstCombineAndOrXor, InstCombineAtomicRMW, InstCombineCLOptions, InstCombineCLOptions, InstCombineCLOptions, InstCombineCalls, InstCombineCasts, InstCombineCompares

## control-flow restructuring · ~8 in bank · 6 verified missing

Missing: branch folding, block placement, tail merging, branch chaining, switch-to-lookup-table conversion, branch straightening

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 87 entries, 41 already in the bank, 46 new. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces
- ~ github `llvm/llvm-project llvm/lib/CodeGen`: 260 entries, 2 already in the bank, 258 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (branch folding). New: AggressiveAntiDepBreaker, AggressiveAntiDepBreaker, AllocationOrder, AllocationOrder, Analysis, AsmPrinter, AssignmentTrackingAnalysis, AtomicExpandPass, BasicBlockMatchingAndInference, BasicBlockPathCloning

## induction variables, bounds and range checks · ~9 in bank · 6 verified missing

Missing: null check elimination, induction variable substitution, induction variable elimination, range check elimination, loop test replacement, linear function test replacement

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 87 entries, 41 already in the bank, 46 new. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces
- ✓ github `llvm/llvm-project llvm/lib/Transforms/Utils`: 99 entries, 9 already in the bank, 90 new. New: AMDGPUEmitPrintf, ASanStackFrameLayout, AddDiscriminators, AssignGUID, AssumeBundleBuilder, BasicBlockUtils, BuildLibCalls, BypassSlowDivision, CMakeLists, CallGraphUpdater

## memory and aggregate optimization · ~6 in bank · 6 verified missing

Missing: scalar promotion, stack slot coloring, structure splitting, structure peeling, array contraction, field reordering

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 87 entries, 41 already in the bank, 46 new. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces
- ~ github `llvm/llvm-project llvm/lib/CodeGen`: 260 entries, 2 already in the bank, 258 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (stack slot coloring). New: AggressiveAntiDepBreaker, AggressiveAntiDepBreaker, AllocationOrder, AllocationOrder, Analysis, AsmPrinter, AssignmentTrackingAnalysis, AtomicExpandPass, BasicBlockMatchingAndInference, BasicBlockPathCloning

## backend and machine-level optimization · ~5 in bank · 6 verified missing

Missing: register coalescing, rematerialization, delay slot filling, branch relaxation, machine sinking, spill code optimization

- ~ github `llvm/llvm-project llvm/lib/CodeGen`: 260 entries, 2 already in the bank, 258 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (branch relaxation). New: AggressiveAntiDepBreaker, AggressiveAntiDepBreaker, AllocationOrder, AllocationOrder, Analysis, AsmPrinter, AssignmentTrackingAnalysis, AtomicExpandPass, BasicBlockMatchingAndInference, BasicBlockPathCloning
- ✓ wiki `Category:Compiler optimizations`: 62 entries, 19 already in the bank, 43 new; lists 1 of the missing (rematerialization). New: Adaptive optimization, Automatic parallelization, Automatic vectorization, Available expression, Bounds checking elimination, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store

## profile-guided and speculative optimization · ~2 in bank · 6 verified missing

Missing: speculative devirtualization, speculative inlining, speculative load hoisting, trace scheduling, superblock formation, feedback-directed optimization

- ✓ github `llvm/llvm-project llvm/lib/Transforms/IPO`: 51 entries, 13 already in the bank, 38 new. New: Annotation2Metadata, Attributor, AttributorAttributes, BarrierNoopPass, BlockExtractor, CMakeLists, CalledValuePropagation, CrossDSOCFI, ElimAvailExtern, EmbedBitcodePass
- ✓ wiki `Category:Compiler optimizations`: 62 entries, 19 already in the bank, 43 new; lists 1 of the missing (trace scheduling). New: Adaptive optimization, Automatic parallelization, Automatic vectorization, Available expression, Bounds checking elimination, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store

## vectorization and SIMD · ~6 in bank · 5 verified missing

Missing: outer-loop vectorization, loop interleaving, loop reroll, gather-scatter optimization, vector predication

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Vectorize`: 38 entries, 5 already in the bank, 33 new. New: CMakeLists, LoopIdiomVectorize, LoopVectorizationLegality, LoopVectorizationPlanner, LoopVectorizationPlanner, SandboxVectorizer, VPRecipeBuilder, VPlan, VPlan, VPlanAnalysis

## dead code and dead store elimination · ~7 in bank · 4 verified missing

Missing: unreachable code elimination, dead assignment elimination, dead variable elimination, unreachable basic block elimination

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 87 entries, 41 already in the bank, 46 new. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces
- ✓ wiki `Category:Compiler optimizations`: 62 entries, 19 already in the bank, 43 new. New: Adaptive optimization, Automatic parallelization, Automatic vectorization, Available expression, Bounds checking elimination, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store

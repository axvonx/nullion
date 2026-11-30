# Source audit: compiler-optimization (Name a compiler optimization)

Status approved, 90 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## memory and scheduling · ~6 in bank · 6 verified missing

Missing: Store-to-load forwarding, Scalar replacement, Software prefetching, Redundant load elimination, Trace scheduling, Superblock scheduling

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Vectorize`: 27 entries, 4 already in the bank, 23 new, 15% of it already in the tiers. New: CMakeLists, LoopIdiomVectorize, LoopVectorizationLegality, LoopVectorizationPlanner, VPRecipeBuilder, VPlan, VPlanAnalysis, VPlanCFG, VPlanConstruction, VPlanDominatorTree

## loop transformations · ~9 in bank · 5 verified missing

Missing: Software pipelining, Loop skewing, Loop reversal, Strip mining, Linear function test replacement

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 85 entries, 41 already in the bank, 44 new, 48% of it already in the tiers. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces

## redundancy elimination · ~8 in bank · 3 verified missing

Missing: Partial redundancy elimination, Morel-Renvoise partial redundancy elimination, Superlocal value numbering

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Scalar`: 85 entries, 41 already in the bank, 44 new, 48% of it already in the tiers. New: AlignmentFromAssumptions, AnnotationRemarks, CMakeLists, DivRemPairs, DropUnnecessaryAssumes, ExpandMemCmp, FlattenCFGPass, Float2Int, IVUsersPrinter, InferAddressSpaces

## control-flow transformations · ~6 in bank · 3 verified missing

Missing: Branch chaining, Block layout, Tail merging

- ~ github `llvm/llvm-project llvm/lib/CodeGen`: 237 entries, 2 already in the bank, 235 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: AggressiveAntiDepBreaker, AllocationOrder, Analysis, AssignmentTrackingAnalysis, AtomicExpandPass, BasicBlockMatchingAndInference, BasicBlockPathCloning, BasicBlockSections, BasicBlockSectionsProfileReader, BasicTargetTransformInfo

## interprocedural transformations · ~3 in bank · 3 verified missing

Missing: Interprocedural constant propagation, Link-time inlining, Procedure cloning

- ✓ github `llvm/llvm-project llvm/lib/Transforms/IPO`: 49 entries, 13 already in the bank, 36 new, 26% of it already in the tiers. New: Annotation2Metadata, Attributor, AttributorAttributes, BarrierNoopPass, BlockExtractor, CMakeLists, CalledValuePropagation, CrossDSOCFI, ElimAvailExtern, EmbedBitcodePass

## local rewrites · ~4 in bank · 1 verified missing

Missing: Algebraic simplification

- ~ github `llvm/llvm-project llvm/lib/Transforms/InstCombine`: 19 entries, 1 already in the bank, 18 new, 5% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: CMakeLists, InstCombineAddSub, InstCombineAndOrXor, InstCombineAtomicRMW, InstCombineCLOptions, InstCombineCalls, InstCombineCasts, InstCombineCompares, InstCombineInternal, InstCombineLoadStoreAlloca
- ✓ wiki `Category:Compiler optimizations`: 62 entries, 29 already in the bank, 33 new, 31% of it already in the tiers. New: Adaptive optimization, Available expression, Code motion, Compile time function execution, Copy elision, Data flow analysis, Dead store, Deforestation, Enabling transformation, Expression templates

## dead code removal · ~2 in bank · 1 verified missing

Missing: Unreachable code elimination

- ✓ github `llvm/llvm-project llvm/lib/Transforms/Utils`: 99 entries, 9 already in the bank, 90 new, 9% of it already in the tiers. New: AMDGPUEmitPrintf, ASanStackFrameLayout, AddDiscriminators, AssignGUID, AssumeBundleBuilder, BasicBlockUtils, BuildLibCalls, BypassSlowDivision, CMakeLists, CallGraphUpdater

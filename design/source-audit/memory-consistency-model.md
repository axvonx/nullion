# Source audit: memory-consistency-model (Name a memory consistency model)

Status draft, 61 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## classical models from the literature · ~17 in bank · 6 verified missing

Missing: Eventual consistency, Monotonic reads, Read-your-writes consistency, Session consistency, Causal+ consistency, Delta consistency

- ✓ wiki `Category:Consistency models`: 17 entries, 7 already in the bank, 10 new; lists 2 of the missing (Eventual consistency, Delta consistency). New: Cache coherence, Consistency model, Delta consistency, Eventual consistency, Memory barrier, Memory model, Memory ordering, Memory semantics, Strong consistency, Weak consistency
- ✓ url `https://en.wikipedia.org/wiki/Consistency_model`: HTTP 200, 310285 bytes, naming 4 of the missing (Eventual consistency, Read-your-writes consistency, Causal+ consistency, Delta consistency): needs fetching (fetch-references.py) and an extract

## data-race-free models · ~3 in bank · 3 verified missing

Missing: DRF-x, DRF-rlx, DRF-sc

- ✓ wiki `Category:Consistency models`: 17 entries, 7 already in the bank, 10 new. New: Cache coherence, Consistency model, Delta consistency, Eventual consistency, Memory barrier, Memory model, Memory ordering, Memory semantics, Strong consistency, Weak consistency
- ✗ github `herdtools/herdtools7 herd/libdir`: gh api: gh: Not Found (HTTP 404)

## software distributed shared memory models · ~6 in bank · 3 verified missing

Missing: Munin release consistency, TreadMarks lazy release consistency, Midway entry consistency

- ✓ wiki `Category:Consistency models`: 17 entries, 7 already in the bank, 10 new. New: Cache coherence, Consistency model, Delta consistency, Eventual consistency, Memory barrier, Memory model, Memory ordering, Memory semantics, Strong consistency, Weak consistency
- ✓ url `https://en.wikipedia.org/wiki/Distributed_shared_memory`: HTTP 200, 145925 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## hardware ISA models · ~14 in bank · 2 verified missing

Missing: MIPS memory model, PA-RISC memory model

- ✗ github `herdtools/herdtools7 herd/libdir`: gh api: gh: Not Found (HTTP 404)
- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv

## language standards · ~11 in bank · 2 verified missing

Missing: Rust memory model, Fortran memory model

- ✗ github `herdtools/herdtools7 herd/libdir`: gh api: gh: Not Found (HTTP 404)
- ~ github `llvm/llvm-project llvm/docs`: 242 entries, 1 already in the bank, 241 new (shares almost nothing with the bank: probably not a list of this category). New: AArch64SME, AIToolPolicy, AMDGPU, AMDGPUAsyncOperations, AMDGPUDMAOperations, AMDGPUDwarfExtensionAllowLocationDescriptionOnTheDwarfExpressionStack, AMDGPUDwarfExtensionsForHeterogeneousDebugging, AMDGPUExecutionSynchronization, AMDGPUInstructionNotation, AMDGPUInstructionSyntax

## kernel models · ~1 in bank · 2 verified missing

Missing: Windows kernel memory model, XNU memory model

- ✗ local `kernel/linux-src/tools/memory-model`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux tools/memory-model`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, Documentation, README, kernel, kernel, kernel, kernel, litmus tests, lock, scripts

## GPU and accelerator models · ~9 in bank · 2 verified missing

Missing: Metal memory model, HIP memory model

- ~ github `llvm/llvm-project llvm/docs`: 242 entries, 1 already in the bank, 241 new (shares almost nothing with the bank: probably not a list of this category). New: AArch64SME, AIToolPolicy, AMDGPU, AMDGPUAsyncOperations, AMDGPUDMAOperations, AMDGPUDwarfExtensionAllowLocationDescriptionOnTheDwarfExpressionStack, AMDGPUDwarfExtensionsForHeterogeneousDebugging, AMDGPUExecutionSynchronization, AMDGPUInstructionNotation, AMDGPUInstructionSyntax
- ✗ github `herdtools/herdtools7 herd/libdir`: gh api: gh: Not Found (HTTP 404)

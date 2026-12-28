# Scope: Name a memory consistency model
id: memory-consistency-model · by: claude (draft: the owner may veto any line)

A named rule for the order in which writes to shared memory become visible to other threads or processors. This covers the models that CPU ISAs, language standards, kernels, GPU APIs and the research literature define, from strict sequential consistency to weak models with explicit acquire and release. A player who names one of these models, by its common name or its project name, should score. Counting a model's ordering rules as one model is correct; each fence or atomic operation the model provides is not.

## Sub-kinds
- hardware ISA models: x86-TSO, SPARC TSO/PSO/RMO, Arm (ARMv8, ARMv9), RISC-V RVWMO, IBM POWER, Alpha, IA-64 (Itanium)
- language standards: Java memory model (JSR-133), C11 and C++11 memory model, Go memory model, C# memory model
- kernel models: Linux kernel memory model (LKMM)
- GPU and accelerator models: NVIDIA PTX memory model, OpenCL memory model, Vulkan and SPIR-V memory model, HRF (heterogeneous-race-free)
- classical models from the literature: sequential consistency (Lamport 1979), processor consistency, PRAM, causal memory, slow memory, weak ordering, release consistency (Gharachorloo et al. 1990)
- data-race-free models: DRF-0, DRF-1, and the DRF guarantee for a language or ISA
- software distributed shared memory models: entry consistency (Midway), scope consistency (TreadMarks), lazy release consistency

## In
- Any named model of shared-memory ordering from a CPU, language, kernel, GPU API or a paper, current or historical.
- A model named by its project or standard name when that is how people say it ("the C++ memory model", "LKMM").
- Classical models that exist only in the literature, if a paper or textbook names them.
- Distributed models with a name: eventual consistency, strong consistency, read your writes, beside causal consistency. (owner, 2026-12-27)

## Out
- Coherence protocols (MSI, MESI, MOESI, MESIF). They govern writes to one location, not the order across locations.
- Fences, barriers and atomic operations (mfence, dmb, lwsync, memory_order_acquire, std::atomic, volatile).
- Database settings and theorems about replication (quorum reads, CAP).
- Transaction isolation levels (snapshot isolation, serializability, read committed).
- Synchronization primitives built on the model (mutexes, spinlocks, RCU, seqlocks).
- Verification tools and litmus-test suites (herd7, CDSChecker, ThreadSanitizer).
- Relations and axioms named on their own (happens-before, program order), unless a model is named for them.
- A vendor's erratum or one chip's quirk, which is an instance and not a kind.

## Examples
- off-by-one: sequential consistency, x86-TSO, Java memory model, C++11 memory model, release consistency
- npe: ARMv8, RISC-V RVWMO, Linux kernel memory model, Go memory model, PTX memory model
- leak: causal memory, PRAM, processor consistency, DRF-0, OpenCL memory model
- race: IBM POWER, SPARC RMO, Alpha memory model, HRF, SPIR-V memory model
- heisenbug: slow memory, entry consistency, scope consistency, lazy release consistency, weak ordering

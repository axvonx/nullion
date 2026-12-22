# Name a memory consistency model
id: memory-consistency-model · domain: os-systems · status: approved
> Any named model that specifies the allowed orderings of memory reads and writes across processors or replicas, from hardware, language or distributed-systems literature.

## Off-by-one
- sequential consistency | sequential memory consistency | Lamport sequential consistency | sequential consistency model | SC | Sequentially consistent (auto)
- strict consistency (auto)

## Works on my machine
- Alpha memory model | DEC Alpha memory model | DEC Alpha
  note: the reason Linux carried smp_read_barrier_depends(): the one CPU that could reorder dependent loads. pointer chasing was never the same.

## Null pointer exception
- Java memory model | JMM | JSR-133 | Java memory model JSR-133 (auto)
- x86-TSO | Total store order | total store ordering | x86 total store ordering (auto)
- C++11 memory model | C11 memory model | C++ memory model | C/C++11 memory model | Rust memory model (auto)
- ARMv8 | ARM memory model | ARMv8 memory model | AArch64 memory model | AArch64 | ARM64 (auto)
- Go memory model | Golang memory model | Go language memory model (auto)
- processor consistency (auto)
- causal memory | Causal consistency (auto)
- linearizability | linearisability | linearizable | Linearisable (auto)
- SPARC TSO | SPARC Total Store Order (auto)
- JavaScript memory model | ECMAScript memory model | JS memory model (auto)
- weak ordering | Weak Memory Ordering (WMO) | WMO | Weak consistency (auto)
- release-acquire model | Acquire release (auto)
- RC11 | Repaired C11 (auto)

## Memory leak
- ARMv7 (auto)
- OpenMP memory model | OpenMP (auto)

## Race condition
- z/Architecture memory model | s390x memory model (auto)
- UPC memory consistency model | A Proposal for a UPC Memory Consistency Model (auto)
- RISC-V Ztso | RISC-V TSO (auto)

## Heisenbug
- AMDGPU memory model (auto)
- scope consistency (auto)
- lazy release consistency | LRC (auto)
- RCpc | release consistent processor consistent (auto)
- DRF-1 (auto)
- SPARC PSO | PSO | Partial Store Order (auto)
- lazy caching (auto)
- eager release consistency (auto)
- home-based lazy release consistency | HLRC (auto)
- automatic update release consistency | AURC (auto)
- hybrid consistency (auto)
- RCsc | release consistent sequentially consistent (auto)
- mixed consistency (auto)
- HRF-direct (auto)
- HRF-indirect (auto)
- SC-DRF (auto)
- IMM | Intermediate Memory Model (auto)
- Promising semantics (auto)
- location consistency (auto)
- release consistency | release consistency model | Gharachorloo release consistency (auto)
- RISC-V RVWMO | RVWMO | RISC-V memory model | RISC-V weak memory ordering (auto)
- Linux kernel memory model | LKMM | Linux memory model | kernel memory model (auto)
- PTX memory model | PTX | NVIDIA PTX memory model | CUDA memory model (auto)
- IBM POWER memory model | POWER memory model | PowerPC memory model | POWER (auto)
- PRAM consistency | Pipelined RAM consistency | Pipelined RAM | PRAM | FIFO consistency (auto)
- OpenCL memory model (auto)
- DRF-0 | DRF-SC | Data-race-free (auto)
- C# memory model (auto)
- ARMv7 memory model (auto)
- LLVM memory model (auto)
- Vulkan memory model (auto)
- SPARC-V9 memory model (auto)
- ARMv9 memory model (auto)
- Itanium memory model | IA-64 memory model (auto)
- SPIR-V memory model (auto)
- HRF | HRF (heterogeneous-race-free) | heterogeneous-race-free (auto)
- SPARC RMO | RMO | Relaxed Memory Order (auto)
- HSA memory model | Heterogeneous System Architecture memory model (auto)
- original Java memory model | old Java memory model | pre-JSR-133 Java memory model (auto)
- RISC-V RVTSO | RVTSO (auto)
- LoongArch memory model (auto)
- OCaml memory model (auto)
- WebAssembly memory model | Wasm memory model (auto)
- slow memory (auto)
- DRFrlx (auto)
- Delayed consistency (auto)
- z/Architecture storage model | IBM z/Architecture memory model (auto)

## Bit Flip
- entry consistency
  note: Bershad and Zekauskas's 1991 model for CMU's Midway DSM: shared data is guaranteed consistent only when you acquire the specific lock bound to it.

## Inbox
- Delta consistency (suggested: race)
- Flat model (suggested: race)
- Flowing model (suggested: heisenbug)
- Properly labeled models (suggested: heisenbug)

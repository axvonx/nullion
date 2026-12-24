# Scoring: memory-consistency-model (Name a memory consistency model)

93 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 13 (14%) | 13 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 0 (0%) | 11 | 0 |
| heisenbug | 76 (82%) | 65 | 0 |

Same tier as today: 82/93 (88%).

## Off-by-one (2)

sequential consistency 3.8 [327c 0q 0f 0s 0p], strict consistency 3.4 [0c 0q 0f 0s 0p]

## Null pointer exception (13)

Java memory model 3.4 [0c 389q 0f 0s 13p], linearizability 3.2 [1626c 0q 0f 0s 29p], C++11 memory model 3.0 [0c 0q 0f 0s 0p], Go memory model 2.8 [0c 0q 0f 0s 0p], x86-TSO 2.7 [0c 0q 0f 0s 9p], causal memory 2.7 [115c 0q 0f 0s 0p], release-acquire model 2.6 [0c 0q 0f 0s 0p], weak ordering 2.5 [0c 0q 0f 0s 0p], processor consistency 2.3 [0c 0q 0f 0s 0p], SPARC TSO 2.1 [0c 0q 0f 0s 0p], ARMv8 2.1 [0c 2079q 0f 0s 1p], JavaScript memory model 2.0 [0c 0q 0f 0s 0p], RC11 2.0 [0c 0q 0f 0s 1p]

## Memory leak (2)

ARMv7 1.9 [0c 604q 0f 0s 0p], OpenMP memory model 1.8 [0c 6585q 0f 0s 0p]

## Race condition (0)



## Heisenbug (76)

C# memory model 2.0 [0c 0q 0f 0s 0p], release consistency 2.0 [0c 0q 0f 0s 0p], WeakestMO 1.9 [0c 0q 0f 0s 0p], Vulkan memory model 1.8 [0c 0q 0f 0s 0p], IBM POWER memory model 1.8 [0c 0q 1f 0s 0p], RCsc 1.8 [0c 0q 0f 0s 0p], original Java memory model 1.7 [0c 0q 0f 0s 0p], Delayed consistency 1.6 [0c 0q 0f 0s 0p], Kotlin memory model 1.6 [0c 0q 0f 0s 0p], MIPS memory model 1.5 [0c 0q 0f 0s 0p], DRF-1 1.5 [0c 0q 0f 0s 1p], hybrid consistency 1.5 [0c 0q 0f 0s 0p], RCpc 1.5 [0c 0q 2f 0s 3p], ARMv7 memory model 1.5 [0c 0q 0f 0s 0p], PRAM consistency 1.5 [0c 0q 1f 0s 0p], Linux kernel memory model 1.4 [0c 0q 0f 0s 1p], SPARC RMO 1.4 [0c 0q 0f 0s 0p], POP model 1.4 [0c 0q 0f 0s 0p], view-based consistency 1.4 [0c 0q 0f 0s 0p], Itanium memory model 1.4 [0c 0q 0f 0s 0p], Local DRF 1.4 [0c 0q 0f 0s 0p], LLVM memory model 1.4 [0c 0q 0f 0s 0p], mixed consistency 1.4 [0c 0q 0f 0s 0p], Metal memory model 1.3 [0c 0q 0f 0s 0p], DRFrlx 1.3 [0c 0q 0f 0s 0p], DRFx 1.3 [0c 0q 0f 0s 0p], PTX memory model 1.3 [0c 0q 0f 0s 1p], SPARC PSO 1.3 [0c 0q 0f 0s 0p], ARMv9 memory model 1.2 [0c 0q 0f 0s 0p], IMM 1.2 [0c 0q 0f 0s 0p], DRF-0 1.2 [0c 0q 0f 0s 1p], SC-DRF 1.1 [0c 0q 0f 0s 1p], ORC11 1.1 [0c 0q 0f 0s 0p], Strong release-acquire 1.1 [0c 0q 0f 0s 0p], RISC-V Ztso 1.1 [0c 0q 0f 0s 3p], lazy release consistency 1.1 [0c 0q 0f 0s 0p], OpenCL memory model 1.1 [0c 0q 0f 0s 0p], RISC-V RVWMO 1.1 [0c 0q 0f 0s 3p], SPARC-V9 memory model 1.1 [0c 0q 0f 0s 0p], UPC memory consistency model 1.0 [0c 0q 0f 0s 0p], Promising semantics 1.0 [0c 0q 0f 0s 0p], Flowing model 1.0 [0c 0q 0f 0s 0p], IBM 370 memory model 1.0 [0c 0q 0f 0s 0p], location consistency 1.0 [0c 0q 0f 0s 0p], MPI RMA memory model 1.0 [0c 0q 0f 0s 0p], PLpc 0.9 [0c 0q 0f 0s 0p], SPIR-V memory model 0.9 [0c 0q 0f 0s 0p], WebAssembly memory model 0.9 [0c 0q 0f 0s 1p], scope consistency 0.9 [0c 0q 0f 0s 0p], lazy caching 0.8 [0c 0q 0f 0s 0p], OpenSHMEM memory model 0.7 [0c 0q 0f 0s 0p], HRF 0.7 [0c 0q 0f 0s 0p], WebGPU memory model 0.7 [0c 0q 0f 0s 0p], z/Architecture storage model 0.7 [0c 0q 0f 0s 0p], Promising-ARM 0.7 [0c 0q 0f 0s 0p], RISC-V RVTSO 0.7 [0c 0q 0f 0s 0p], Modular relaxed dependencies 0.7 [0c 0q 0f 0s 0p], SYCL memory model 0.7 [0c 0q 0f 0s 0p], slow memory 0.7 [0c 0q 0f 0s 0p], AMDGPU memory model 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

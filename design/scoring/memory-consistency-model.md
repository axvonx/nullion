# Scoring: memory-consistency-model (Name a memory consistency model)

60 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 13 (22%) | 14 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 45 (75%) | 44 | 0 |

Same tier as today: 59/60 (98%).

## Off-by-one (2)

Sequential consistency 3.8 [327c 0q 0f 0s], Strict consistency 3.4 [0c 0q 0f 0s]

## Null pointer exception (13)

Java memory model 3.4 [0c 389q 0f 0s], Linearizability 3.2 [1626c 0q 0f 0s], C++11 memory model 3.0 [0c 0q 0f 0s], Go memory model 2.8 [0c 0q 0f 0s], x86-TSO 2.7 [0c 0q 0f 0s], Causal memory 2.7 [115c 0q 0f 0s], Release-acquire model 2.6 [0c 0q 0f 0s], Weak ordering 2.5 [0c 0q 0f 0s], Processor consistency 2.3 [0c 0q 0f 0s], SPARC TSO 2.1 [0c 0q 0f 0s], ARMv8 2.1 [0c 251q 0f 0s], JavaScript memory model 2.0 [0c 0q 0f 0s], RC11 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (45)

C# memory model 2.0 [0c 0q 0f 0s], Release consistency 2.0 [0c 0q 0f 0s], Vulkan memory model 1.8 [0c 0q 0f 0s], Alpha memory model 1.8 [0c 0q 0f 0s], IBM POWER memory model 1.8 [0c 0q 1f 0s], RCsc 1.8 [0c 0q 0f 0s], Original Java memory model 1.7 [0c 0q 0f 0s], DRF-1 1.5 [0c 0q 0f 0s], Hybrid consistency 1.5 [0c 0q 0f 0s], RCpc 1.5 [0c 0q 2f 0s], ARMv7 memory model 1.5 [0c 0q 0f 0s], PRAM consistency 1.5 [0c 0q 1f 0s], Linux kernel memory model 1.4 [0c 0q 0f 0s], SPARC RMO 1.4 [0c 0q 0f 0s], Itanium memory model 1.4 [0c 0q 0f 0s], LLVM memory model 1.4 [0c 0q 0f 0s], Mixed consistency 1.4 [0c 0q 0f 0s], PTX memory model 1.3 [0c 0q 0f 0s], SPARC PSO 1.3 [0c 0q 0f 0s], ARMv9 memory model 1.2 [0c 0q 0f 0s], IMM 1.2 [0c 0q 0f 0s], DRF-0 1.2 [0c 0q 0f 0s], SC-DRF 1.1 [0c 0q 0f 0s], Lazy release consistency 1.1 [0c 0q 0f 0s], OpenCL memory model 1.1 [0c 0q 0f 0s], RISC-V RVWMO 1.1 [0c 0q 0f 0s], SPARC-V9 memory model 1.1 [0c 0q 0f 0s], Promising semantics 1.0 [0c 0q 0f 0s], Location consistency 1.0 [0c 0q 0f 0s], SPIR-V memory model 0.9 [0c 0q 0f 0s], WebAssembly memory model 0.9 [0c 0q 0f 0s], Scope consistency 0.9 [0c 0q 0f 0s], Lazy caching 0.8 [0c 0q 0f 0s], RISC-V RVTSO 0.7 [0c 0q 0f 0s], Slow memory 0.7 [0c 0q 0f 0s], HRF (heterogeneous-race-free) 0.7 [0c 0q 0f 0s], AMDGPU memory model 0.7 [0c 0q 0f 0s], HSA memory model 0.7 [0c 0q 0f 0s], OCaml memory model 0.7 [0c 0q 0f 0s], Eager release consistency 0.6 [0c 0q 0f 0s], HRF-direct 0.6 [0c 0q 0f 0s], LoongArch memory model 0.4 [0c 0q 0f 0s], Home-based lazy release consistency 0.4 [0c 0q 0f 0s], Automatic update release consistency 0.4 [0c 0q 1f 0s], HRF-indirect 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Name an x86 CPU feature flag
id: x86-cpu-feature-flag · domain: hardware-security-history · status: draft
> a CPU feature flag reported by CPUID or listed in Linux /proc/cpuinfo for x86 processors.

## Off-by-one
- Hyper-threading | SMT | Simultaneous Multithreading | Hyper-Threading Technology (auto)

## Works on my machine

## Null pointer exception
- AVX-512 (auto)
- AVX | Advanced Vector Extensions (auto)
- F16C | 16-bit floating-point conversion (auto)
- PAE | Physical Address Extension (auto)
- RDRAND | DRNG | Digital Random Number Generator (auto)
- SSE3 | PNI | Prescott New Instructions (auto)
- SSSE3 (auto)
- SSE4 (auto)
- SSE | Streaming SIMD Extensions (auto)
- BMI | X86 Bit manipulation instruction set (auto)
- NX bit | no-execute | XD bit | Execute Disable (auto)
- VMX | VT-x | Intel VT-x | Virtual Machine Extensions (auto)
- SVM | AMD-V | Secure Virtual Machine | AMD SVM (auto)
- x87 | FPU (auto)
- SSE4.1 (auto)
- SSE4.2 (auto)
- BMI2 (auto)
- AES-NI | AES instruction set | aes | AES instructions | Advanced Encryption Standard New Instructions | AES New Instructions (auto)
- MMX | MMX instruction set | Multimedia Extensions (auto)
- SSE2 (auto)
- AVX2 (auto)
- POPCNT | population count | POPCOUNT (auto)
- FMA | FMA instruction set | FMA3 (auto)
- SGX | Software Guard Extensions | Intel SGX (auto)
- TSX | Transactional Synchronization Extensions | Intel TSX | RTM (auto)
- BMI1 (auto)
- x2APIC (auto)
- AVX512F (auto)
- RDSEED (auto)
- Extended MMX (auto)
- PSE | Page Size Extension (auto)
- constant_tsc (auto)
- invariant TSC (auto)
- 3DNow! (auto)

## Memory leak
- ADX | Intel ADX | Multi-Precision Add-Carry Instruction Extensions (auto)
- TXT | Trusted Execution Technology (auto)
- XOP | XOP instruction set (auto)

## Race condition
- EPT | Extended Page Tables | Intel EPT (auto)
- 1 GB pages | pdpe1gb (auto)
- RDCL_NO (auto)

## Heisenbug
- AMX | Advanced Matrix Extensions (auto)
- PadLock | VIA PadLock (auto)
- AVX512VL (auto)
- RDPID | Read Processor ID (auto)
- UINTR | User Interrupts (auto)
- WRMSRNS (auto)
- ENQCMD (auto)
- SERIALIZE (auto)
- PCLMULQDQ | CLMUL instruction set (auto)
- SMEP | Supervisor Mode Execution Prevention (auto)
- PAT | Page attribute table (auto)
- SHA extensions | SHA instruction set | SHA-NI (auto)
- SMAP | Supervisor Mode Access Prevention (auto)
- CLFLUSHOPT (auto)
- TSC-deadline timer (auto)
- XSAVEOPT (auto)
- CLWB (auto)
- MPX | Intel MPX | Memory Protection Extensions (auto)
- TDX | Trust Domain Extensions | Intel TDX (auto)
- LA57 | Intel 5-level paging | 5-level paging (auto)
- CLDEMOTE (auto)
- MOVDIRI (auto)
- WAITPKG (auto)
- SSBD | Speculative Store Bypass Disable (auto)
- NPT | Nested Page Tables (auto)
- HLE | Hardware Lock Elision (auto)
- IBRS | Indirect Branch Restricted Speculation (auto)
- IBPB | Indirect Branch Prediction Barrier (auto)
- STIBP | Single Thread Indirect Branch Predictors (auto)
- AVX512VNNI | VNNI (auto)
- MOVDIR64B (auto)
- PKU | Protection Keys (auto)
- TME | Total Memory Encryption (auto)

## Bit Flip
- PSE-36

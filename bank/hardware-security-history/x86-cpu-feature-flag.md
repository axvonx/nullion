# Name an x86 CPU feature flag
id: x86-cpu-feature-flag · domain: hardware-security-history · status: draft
> a CPU feature flag reported by CPUID or listed in Linux /proc/cpuinfo for x86 processors.

## Off-by-one
- Hyper-threading (auto)

## Works on my machine
- TXT | Trusted Execution Technology
- XOP | XOP instruction set
- 3DNow!

## Null pointer exception
- AVX-512 (auto)
- AVX | Advanced Vector Extensions (auto)
- F16C (auto)
- PAE | Physical Address Extension (auto)
- RDRAND (auto)
- SSE3 (auto)
- SSSE3 (auto)
- SSE4 (auto)
- SSE | Streaming SIMD Extensions (auto)
- BMI | X86 Bit manipulation instruction set (auto)
- NX bit | no-execute | XD bit (auto)
- VMX | VT-x | Intel VT-x (auto)
- SVM | AMD-V (auto)
- x87 (auto)
- SSE4.1 (auto)
- SSE4.2 (auto)
- BMI2 (auto)
- AES-NI | AES instruction set | aes | AES instructions (auto)
- MMX | MMX instruction set (auto)
- SSE2 (auto)
- AVX2 (auto)
- POPCNT | population count (auto)
- FMA | FMA instruction set (auto)
- SGX | Software Guard Extensions (auto)
- TSX | Transactional Synchronization Extensions | Intel TSX | RTM (auto)
- BMI1 (auto)
- x2APIC (auto)
- AVX512F (auto)
- RDSEED (auto)
- Extended MMX (auto)
- PSE | Page Size Extension (auto)
- constant_tsc (auto)
- invariant TSC (auto)

## Memory leak
- ADX | Intel ADX (auto)

## Race condition
- EPT (auto)
- 1 GB pages (auto)
- RDCL_NO (auto)

## Heisenbug
- AMX | Advanced Matrix Extensions (auto)
- PadLock | VIA PadLock (auto)
- AVX512VL (auto)
- RDPID (auto)
- UINTR (auto)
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
- MPX | Intel MPX (auto)
- TDX | Trust Domain Extensions (auto)
- LA57 | Intel 5-level paging (auto)
- CLDEMOTE (auto)
- MOVDIRI (auto)
- WAITPKG (auto)
- SSBD (auto)
- NPT (auto)
- HLE (auto)
- IBRS (auto)
- IBPB (auto)
- STIBP (auto)
- AVX512VNNI (auto)
- MOVDIR64B (auto)
- PKU (auto)
- TME (auto)

## Bit Flip
- PSE-36

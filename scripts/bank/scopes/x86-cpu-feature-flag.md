# Scope: Name an x86 CPU feature flag
id: x86-cpu-feature-flag · by: claude (draft: the owner may veto any line)

A named capability an x86 or x86-64 processor reports, whether through CPUID, a documented feature bit, or the feature list a kernel or vendor publishes. Players name the flag, not the chip: SSE2, AES-NI and AVX-512 are feature flags, and so are the short names Linux prints in /proc/cpuinfo. The answer is the feature's own name as its manual or kernel gives it.

## Sub-kinds
- SIMD and vector extensions: MMX, SSE, SSE2, SSE4.1, AVX, AVX2, AVX-512 and its subsets (AVX512F, AVX512VNNI).
- Crypto and bit-manipulation accelerators: AES-NI, PCLMULQDQ, SHA extensions (sha_ni), BMI1, BMI2, ADX, RDRAND, RDSEED.
- Virtualization: VMX (Intel VT-x), SVM (AMD-V), EPT and NPT second-level address translation.
- Memory protection and isolation: SMEP, SMAP, PKU (protection keys), TME, SGX.
- Interrupts and timers: x2APIC, TSC-deadline timer, constant_tsc, invariant TSC.
- Transactional memory: RTM and HLE (Intel TSX).
- Speculative-execution controls: IBRS, IBPB, STIBP, SSBD, and hardware-immunity bits such as RDCL_NO.
- Paging and cache control: PAE, PSE-36, 1 GB pages (pdpe1gb), 5-level paging (LA57), CLFLUSHOPT, CLWB, CLDEMOTE.

## In
- A flag by its manual name or its kernel name: sse4_1 is SSE4.1, pdpe1gb is 1 GB pages. Both are the same flag.
- Family names experts use for a set of flags: AVX-512, AES-NI, SGX, TSX, VT-x, AMD-V.
- Vendor-specific names of one feature, such as Intel's VT-x and AMD's SVM for the same virtualization support.
- A subset named on its own: AVX512VL, RDPID, WAITPKG.

## Out
- Microarchitectures, brands and models: Skylake, Zen 4, Core i7, Xeon, Ryzen.
- Architecture and mode names: x86-64, AMD64, long mode, protected mode, real mode, SMM.
- Individual instruction mnemonics that are not a feature's name: PCMPESTRI, VGATHERDD, RDTSC, CPUID.
- Register, MSR and control-bit names: CR4, EFER, IA32_SPEC_CTRL.
- API constants and boot options: Windows PF_* values from IsProcessorFeaturePresent, Linux options such as nosmap or clearcpuid=.
- Per-instance things: a core, a socket, cpu0, a /sys path.
- Flags from other ISAs: ARM NEON or SVE, RISC-V extensions, POWER VSX.

## Examples
- off-by-one: sse2, avx, aes, popcnt, fpu
- npe: sse4_1, pclmulqdq, rdrand, f16c, bmi2
- leak: x2apic, avx512f, sha_ni, rdseed, xsaveopt
- race: cldemote, movdiri, waitpkg, pku, tme
- heisenbug: serialize, uintr, wrmsrns, enqcmd, amx_tile

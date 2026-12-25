# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: x86, CPU, instruction.

## x86-cpu-feature-flag

38 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SGX ⚠ counts said off-by-one | 17 | 6 | 67 | 0.90 | leak | judge (override) | leak | — |
| AVX | 2 | 33 | 74 | 0.87 | npe | counts | off-by-one | — |
| AVX-512 | 1 | 19 | 41 | 0.85 | npe | counts | leak | — |
| AMX ⚠ counts said npe | 2 | 11 | 22 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| SSE | 2 | 8 | 29 | 0.79 | npe | counts | off-by-one | — |
| TDX ⚠ counts said npe | 22 | 1 | 11 | 0.58 | race | judge (override) | race | — |
| AES-NI | 2 | 8 | 3 | 0.57 | off-by-one | judge | off-by-one | — |
| TSX | 32 | 1 | 9 | 0.56 | leak | counts | leak | — |
| Hyper-threading | 11 | 1 | 7 | 0.50 | leak | counts | npe | — |
| PAT | 14 | 1 | 5 | 0.48 | leak | counts | race | — |
| MMX | 1 | 2 | 5 | 0.41 | off-by-one | judge | off-by-one | — |
| FMA | 0 | 1 | 15 | 0.41 | leak | counts | npe | — |
| TXT | 20 | 0 | 6 | 0.41 | womm | pin | race | — |
| PAE | 9 | 0 | 3 | 0.30 | npe | judge | npe | — |
| SSE4 | 1 | 1 | 1 | 0.23 | npe | judge | npe | — |
| PCLMULQDQ | 0 | 1 | 2 | 0.23 | npe | judge | npe | — |
| SSE2 | 0 | 1 | 2 | 0.23 | off-by-one | judge | off-by-one | — |
| BMI | 0 | 1 | 2 | 0.23 | npe | judge | npe | — |
| MPX | 2 | 0 | 3 | 0.22 | race | judge | race | — |
| RDRAND | 7 | 0 | 1 | 0.21 | npe | judge | npe | — |
| PSE | 1 | 0 | 2 | 0.16 | race | judge | race | — |
| SSBD | 1 | 0 | 2 | 0.16 | race | judge | race | — |
| x87 | 0 | 0 | 2 | 0.12 | npe | judge | npe | — |
| SSE3 | 0 | 1 | 0 | 0.11 | npe | judge | npe | — |
| 3DNow! | 0 | 1 | 0 | 0.11 | womm | pin | leak | — |
| SMAP | 3 | 0 | 0 | 0.09 | leak | judge | leak | — |
| SHA extensions | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| SSSE3 | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| LA57 | 1 | 0 | 0 | 0.05 | race | judge | race | — |
| Extended MMX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F16C ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ADX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PSE-36 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PadLock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XOP | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| CLDEMOTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MOVDIRI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WAITPKG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): AMX (counts said npe, now heisenbug), SGX (counts said off-by-one, now leak), TDX (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## x86-cpu-feature-flag
_Name an x86 CPU feature flag_

Works on my machine:
- [ ] 3DNow!
- [ ] Extended MMX
- [ ] TXT
- [ ] VIA PadLock
- [ ] XOP
- [ ] other: 

Bit Flip:
- [ ] PSE-36
- [ ] XOP
- [ ] PadLock
- [ ] LA57
- [ ] TXT
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 49 |
| harvest | done | 9 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 15 |
| obvious | done | 27 |
| recall | failed | 63 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:38 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/x86-cpu-feature-flag.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (PSE-36; 3DNow!, XOP, TXT): the owner vets them
- scripts/bank/obvious-draft/x86-cpu-feature-flag.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 37 of 932 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | 61/61 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/x86-cpu-feature-flag-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 57/75 answers have a verified link (76%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 75 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 18 | 18 |
| Race condition | 20 | 20 |
| Heisenbug | 9 | 9 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## x86-cpu-feature-flag
_Name an x86 CPU feature flag_

Works on my machine:
- [ ] 3DNow!
- [ ] Extended MMX
- [ ] TXT
- [ ] VIA PadLock
- [ ] XOP
- [ ] other: 

Bit Flip:
- [ ] PSE-36
- [ ] XOP
- [ ] PadLock
- [ ] LA57
- [ ] TXT
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 49 |
| harvest | done | 9 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 15 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 26 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): avx512_bf16, avx_vnni, sse4a, fma4, gfni, sha512, hypervisor, monitor, pcid, cx16.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (23): ACPI, APIC, APX, AVX10, ABM, Hardware Duty Cycling, Extended 3DNow!, Instruction Based Sampling (IBS), LZCNT, Machine Check Exception, Machine Check Architecture, Memory Type Range Registers, Processor Serial Number, Intel Processor Trace, SHA, SM3, SM4, Enhanced SpeedStep, TSC, Thermal Monitor 2, Trailing Bit Manipulation, Virtual 8086 Mode Extensions, XSAVE.
- Folded into an existing answer as an alias (2): Intel VT-x / AMD-V -> VMX, Nested Paging -> NPT.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 5/7; flagged (stayed in the Inbox): PTS (Source is cpufeatures.h where PTS is the Intel Package Thermal Status (X86_FEATURE_PTS, 'pts' flag); it is real, but the evidence line is just the bare 'PTS' and ambiguous; actually pts is a real cpuinfo flag, so it should be a member.); PTI (Page Table Isolation is a kernel mitigation (Meltdown), not a CPU-reported feature; 'pti' appears in cpuinfo only as a software-synthesized flag, but kernel doc section is about mitigation, and the name is an abbreviation/software feature rather than a hardware CPUID capability.))

- Accepted into their suggested tiers as (auto), no source names them (5): Time Stamp Counter, Control-flow Enforcement Technology, AMD Secure Memory Encryption, Intel Trust Domain Extensions, bus_lock_detect.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:05 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 1/3; flagged (stayed in the Inbox): PTI (Page Table Isolation is a kernel mitigation for Meltdown, not a CPUID feature bit. The cpuinfo doc line is a section heading. Linux does print a synthetic 'pti' flag, but it reports a kernel software state, not a hardware capability.); PTS (In cpufeatures.h, PTS is the Intel digital thermal sensor package-level flag (X86_FEATURE_PTS, cpuinfo 'pts'), which is a real CPUID bit (CPUID.06H:EAX[6], package thermal status). That makes it a real flag, but the evidence shows only the bare line 'PTS' with no confirmation, and the disambiguation page suggests a namesake. Unsure, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (1): shadow stack.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (48): PTI, PTS, amd_ssbd, amx_bf16, amx_int8, arat, arch_capabilities, avic, avx512_fp16, avx512_vbmi, avx512_vpopcntdq, avx512bw, avx512cd, avx512dq, avx512ifma, decodeassists, ept_ad, flexpriority, flush_l1d, fsgsbase, ibrs_enhanced, ibt, md_clear, mds_no, nonstop_tsc, ospke, pause_filter, PGE, RTM_ALWAYS_ABORT, SEV, SEV-ES, SEV-SNP, SPEC_CTRL, SSB_NO, taa_no, TPR_SHADOW, TSC_ADJUST, TSC_KNOWN_FREQ, TSX_FORCE_ABORT, TSXLDTRK, UMIP, VAES, VGIF, VIRT_SSBD, vmcb_clean, VNMI, VPCLMULQDQ, VPID.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:35 UTC (Sonnet; its 4 unsure to Opus, which answered 3; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (61 more, 7 more flagged); flagged (stayed in the Inbox): Centaur MCR (Memory Configuration Registers on Centaur/WinChip are MSR-like registers, not a CPUID feature flag; out per register rule.); AMX-AVX512 (Not a real CPUID flag; AMX has amx_tile/int8/bf16/fp16, and AMX-AVX512 is not a Linux flag. Model memory only, no source.); Cyrix ARR (Cyrix ARRs are Address Range Registers, a register/MSR-like mechanism. Linux cpuinfo does list a 'cyrix_arr' flag, but 'Cyrix ARR' with a space is a prose-style name for the registers, not the flag; out under the register rule.); RNG (Listed on the Wikipedia CPUID page, but it is the VIA PadLock RNG feature name, which Linux calls rng/xstore. It is borderline, and as a common-word-like short generic name it is better rejected as too generic; the real flag players would name is RDRAND.); SBDR_SSDP_NO (It is an IA32_ARCH_CAPABILITIES MSR bit, not a CPUID or cpuinfo flag. Out as an MSR bit.); PBRSB_NO (It is an IA32_ARCH_CAPABILITIES MSR bit (post-barrier return stack buffer immunity), not a CPUID flag. Out as an MSR/control-bit name.); GDS_NO (It is an IA32_ARCH_CAPABILITIES MSR bit (Gather Data Sampling immunity), not a CPUID leaf flag. The spec's RDCL_NO example is borderline, but these _NO bits are mostly MSR bits, not flags in /proc/cpuinfo.); RFDS_NO (It is an IA32_ARCH_CAPABILITIES MSR bit (Register File Data Sampling immunity), not a CPUID feature flag. Out as an MSR bit.); FBSDP_NO (It is a bit in the IA32_ARCH_CAPABILITIES MSR (fast-store-forwarding/FBSDP immunity), not a CPUID feature flag. Linux does not list it in cpuinfo flags. Falls under the Out rule on register/MSR bits, although the hardware-immunity bit RDCL_NO is cited as an example.); CQM MBM total (Kernel name is cqm_mbm_total (Memory Bandwidth Monitoring total). The spaced form 'CQM MBM total' is a spelling variant of that flag, so it is not a clean name, and its sibling cqm_mbm_local points the same way. Treat as punctuation variant, not a distinct entry.); Intel Turbo Boost (Turbo Boost is a marketing name for dynamic frequency scaling, not a CPUID feature flag or /proc/cpuinfo flag. The CPUID Wikipedia page mentions it (the related CPUID bit is IDA, Intel Dynamic Acceleration, or 'turbo'/'ida' in cpuinfo), but the brand name itself is not the flag. Out as a brand/marketing name.))

- Accepted into their suggested tiers as (auto), no source names them (70): AMX-TF32, AVX10.2, LASS, LKGS, MOVRS, PSCHANGE_MC_NO, RAO-INT, USER_MSR, ace, ace2, amx_complex, amx_fp16, aperfmperf, arch_lbr, arch_perfmon, avx_ifma, avx_ne_convert, avx_vnni_int8, bts, CAT_L3, CDP_L3, CMOV, CMPccXADD, CPPC, CQM, CX8, CXMMX, DEBUG_SWAP, DS_CPL, DTHERM, EPB, FlushByAsid, FRED, FXSR, HFI, HWP, HWP_EPP, IDA, IPI_VIRT, LAM, LBRV, longrun, lrti, mba, ept_mode_based_exec, nrip_save, overflow_recov, pbe, pdcm, pebs, perfctr_core, pfthreshold, phe, ple, pln, pmm, posted_intr, prefetchi, sep, sgx_lc, shadow_vmcs, sme_coherent, unrestricted_guest, user_shstk, vm_page_flush, vmpl, x2AVIC, xcrypt, xstore, VIA/Zhaoxin PadLock.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 1.
- Left for you in the Inbox: 13 (12 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 18:08 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 9/10; flagged (stayed in the Inbox): CQM MBM total (A descriptive phrase for cqm_mbm_total (kernel flag), not the flag's own name; written as a prose fragment with spaces, so it is a variant of cqm_mbm_total.))

- Accepted into their suggested tiers as (auto), no source names them (33): AMX-AVX512, FBSDP_NO, GDS_NO, PBRSB_NO, RFDS_NO, SBDR_SSDP_NO, Centaur MCR, Cyrix ARR, RNG, AMX-FP8, AMX-MOVRS, MSRLIST, PML, RSBA, ace2_en, ace_en, amd_dcm, cpb, cpuid_fault, extd_apicid, hwp_notify, lwp, misalignsse, nopl, phe_en, pmm_en, preemption_timer, rep_good, ring3mwait, rng_en, tsc_reliable, xtopology, xtpr.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 0.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): SHA extensions (sha_ni) -> SHA extensions.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/x86-cpu-feature-flag.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

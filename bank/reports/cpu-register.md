# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: register, CPU, processor.

## cpu-register

350 candidates; 242 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| accumulator | 105 | 112 | 529 | 1.00 | off-by-one | counts | off-by-one | — |
| general-purpose register | 75 | 52 | 48 | 0.98 | off-by-one | counts | npe | — |
| mip ⚠ counts said off-by-one | 36 | 65 | 43 | 0.94 | heisenbug | judge (override) | heisenbug | — |
| vector register ⚠ counts said off-by-one | 58 | 32 | 47 | 0.92 | leak | judge (override) | leak | — |
| HL | 4 | 17 | 112 | 0.76 | npe | counts | leak | — |
| base register | 8 | 53 | 10 | 0.74 | npe | counts | leak | — |
| control register | 187 | 8 | 15 | 0.71 | npe | counts | npe | — |
| status register | 223 | 8 | 11 | 0.68 | npe | counts | npe | — |
| ES | 76 | 2 | 37 | 0.67 | npe | counts | leak | — |
| link register | 29 | 8 | 18 | 0.67 | npe | counts | npe | — |
| CS | 30 | 3 | 40 | 0.67 | npe | counts | leak | — |
| DS | 14 | 7 | 24 | 0.66 | npe | counts | leak | — |
| TICK ⚠ counts said npe | 85 | 5 | 14 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| shadow register ⚠ counts said npe | 14 | 22 | 7 | 0.64 | race | judge (override) | race | — |
| GS ⚠ counts said npe | 16 | 7 | 16 | 0.62 | race | judge (override) | race | — |
| data register | 28 | 7 | 11 | 0.61 | npe | counts | npe | — |
| program counter | 23 | 4 | 13 | 0.57 | npe | counts | off-by-one | — |
| hpmcounter ⚠ counts said npe | 3 | 2 | 46 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| hip ⚠ counts said leak | 1 | 5 | 26 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| system register | 52 | 4 | 7 | 0.55 | leak | counts | leak | — |
| address register | 24 | 10 | 4 | 0.54 | leak | counts | npe | — |
| debug register | 54 | 6 | 4 | 0.53 | leak | counts | leak | — |
| index register | 7 | 9 | 5 | 0.50 | npe | judge | npe | — |
| FS | 56 | 1 | 11 | 0.50 | leak | counts | race | — |
| bank register ⚠ counts said leak | 4 | 16 | 2 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| sip | 1 | 7 | 6 | 0.44 | heisenbug | judge | heisenbug | — |
| SS | 8 | 1 | 13 | 0.43 | leak | counts | leak | — |
| RCX | 21 | 2 | 5 | 0.43 | leak | counts | npe | — |
| floating-point register | 18 | 3 | 3 | 0.41 | leak | counts | npe | — |
| limit register | 34 | 3 | 2 | 0.40 | leak | counts | leak | — |
| task register | 1 | 3 | 7 | 0.38 | heisenbug | judge | heisenbug | — |
| DE register | 6 | 2 | 5 | 0.38 | race | judge | race | — |
| stack pointer | 9 | 4 | 2 | 0.37 | off-by-one | judge | off-by-one | — |
| test register | 1 | 6 | 2 | 0.34 | heisenbug | judge | heisenbug | — |
| RSI | 9 | 1 | 4 | 0.33 | leak | judge | leak | — |
| CPU ID register | 67 | 0 | 3 | 0.32 | leak | counts | race | — |
| bound register | 2 | 2 | 4 | 0.32 | heisenbug | judge | heisenbug | — |
| mask register | 11 | 0 | 6 | 0.31 | race | counts | race | — |
| context register | 4 | 1 | 4 | 0.30 | heisenbug | judge | heisenbug | — |
| sie | 5 | 0 | 8 | 0.30 | heisenbug | judge | heisenbug | — |
| instruction register ⚠ counts said race | 2 | 11 | 0 | 0.30 | off-by-one | judge (override) | off-by-one | — |
| thread pointer | 4 | 1 | 3 | 0.28 | race | judge | race | — |
| frame pointer ⚠ counts said race | 12 | 1 | 1 | 0.25 | npe | judge (override) | npe | — |
| segment register ⚠ counts said race | 10 | 0 | 3 | 0.25 | npe | judge (override) | npe | — |
| access register | 8 | 1 | 1 | 0.23 | heisenbug | judge | heisenbug | — |
| RDI | 9 | 0 | 2 | 0.21 | leak | judge | leak | — |
| time-stamp counter | 4 | 1 | 1 | 0.21 | leak | judge | leak | — |
| B register | 7 | 0 | 2 | 0.20 | race | judge | race | — |
| version register | 2 | 1 | 1 | 0.19 | heisenbug | judge | heisenbug | — |
| CR3 ⚠ counts said heisenbug | 14 | 0 | 1 | 0.19 | leak | judge (override) | leak | — |
| scalar register | 0 | 1 | 2 | 0.18 | race | judge | race | — |
| RAX ⚠ counts said heisenbug | 12 | 1 | 0 | 0.18 | off-by-one | judge (override) | off-by-one | — |
| CR2 | 5 | 0 | 1 | 0.15 | race | judge | race | — |
| platform register | 3 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| capability register | 15 | 0 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| ISR_EL1 | 13 | 0 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| zero register | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| pointer register | 12 | 0 | 0 | 0.11 | heisenbug | counts | race | — |
| CR0 ⚠ counts said heisenbug | 10 | 0 | 0 | 0.10 | leak | judge (override) | leak | — |
| MPIDR | 10 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| CR1 | 1 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| interrupt vector register | 1 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| memory refresh register | 1 | 0 | 1 | 0.10 | bitflip | pin | heisenbug | — |
| global pointer | 1 | 0 | 1 | 0.10 | leak | judge | leak | — |
| HI/LO | 1 | 0 | 1 | 0.10 | race | judge | race | — |
| RBX | 8 | 0 | 0 | 0.09 | npe | judge | npe | — |
| RDX | 8 | 0 | 0 | 0.09 | npe | judge | npe | — |
| FPCR | 8 | 0 | 0 | 0.09 | race | judge | race | — |
| ID_AA64ISAR0_EL1 | 7 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| ID_AA64MMFR0_EL1 | 7 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| ID_AA64PFR0_EL1 | 7 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| cycle CSR | 6 | 0 | 0 | 0.08 | race | judge | race | — |
| FSCR | 5 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| tile register | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| misa | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| hie | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| CR4 | 4 | 0 | 0 | 0.07 | race | judge | race | — |
| SCTLR_EL1 | 3 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| XCR0 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| CCSIDR_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| CONTEXTIDR_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| CSSELR_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ID_AA64SMFR0_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ID_AA64ZFR0_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| MVFR0_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| POR_EL0 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| TRBIDR_EL1 | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| VRSAVE | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| XER | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ZA register | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| constant register | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| CR8 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| DR7 | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| floating-point status register | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| SPSR | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| CNTPOFF_EL2 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| HCRX_EL2 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| ID_AA64DFR0_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| ID_AA64FPFR0_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| MDSCR_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| MPAM1_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| MPAMHCR_EL2 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| MPAMSM_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| OSLAR_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| PMSELR_EL0 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| SMCR_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| SMIDR_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| SVCR | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| TCR_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| TTBR0_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| ZCR_EL1 | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| satp | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| scause | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| sepc | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| sscratch | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| sstatus | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| stval | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| stvec | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| coprocessor register | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| GDTR | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| IDTR | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| LDTR | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| memory address register ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| memory data register ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DR6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| x87 stack register ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MMX register ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| graphics status register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| global level register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACTLR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACTLRMASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMAIR2_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBFCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBIDR0_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBINFINJ_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBSRCINJ_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBTGTINJ_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRBTS_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLIDR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPACR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPACRMASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DACR32_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DCZID_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ERXGSR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FAR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FPMR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GCSCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GMID_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAFGRTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HDBSSBR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HDBSSPROD_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HDFGRTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HDFGWTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HFGITR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HFGRTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HFGWTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HPFAR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_APR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_CR0_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_HPPIR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_IAFFIDR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_ICSR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_IDR0_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_NMIAR1_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_PCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_PPI_ACTIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_PPI_PENDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_PPI_ENABLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_PPI_HMR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICC_PPI_PRIORITYR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_APR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_CONTEXTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_HCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_HFGITR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_HFGRTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_HFGWTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_MISR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_PPI_ACTIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_PPI_DVIR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_PPI_ENABLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_PPI_PENDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_PPI_PRIORITYR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_VCTLR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_VMCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICH_VTR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ID_AA64AFR0_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LORC_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOREA_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LORID_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LORN_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LORSA_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MAIR2_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MDCCINT_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MDCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MDSELR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MDSTEPOP_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPAMIDR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPAMVPM0_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPAMVPMV_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NVHCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSDTRRX_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSDTRTX_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSECCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PFAR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PIRE0_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PIR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMBIDR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMBLIMITR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMBMAR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMBPTR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMBSR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMCCNTSVR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMECR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMIAR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMICFILTR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMICNTR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMICNTSVR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSDSFR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSEVFR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSFCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSICR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSIDR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSIRR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSLATFR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSNEVFR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMSSCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMUACR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMZR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RCWMASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RCWSMASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| S2PIR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| S2POR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCTLR2_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCTLR2MASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCTLRMASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCXTNUM_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMPRIMAP_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMPRI_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMACCESSR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMCFGR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMCNTENSET_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMCR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMDEVAFF_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMDEVARCH_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMIIDR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMINTENSET_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMOVSSET_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMSCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMSELR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPMZR_EL0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCR2_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCR2MASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCRMASK_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBBASER_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBLIMITR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBMAR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBMPAM_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBPTR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBSR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBTRG_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRCITECR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRFCR_EL1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VNCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VTCR_EL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hcounteren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hedeleg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| henvcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hgatp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hgeie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hgeip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hideleg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hstateen0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hstatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| htimedelta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| htinst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| htval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hvictl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hvien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hvip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hviprio1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| instret ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| marchid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mcause ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| menvcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mepc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mhartid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mideleg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mimpid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mireg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| miselect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mscratch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mseccfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mstatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtopei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mtopi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mtval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mtvec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mvendorid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mvien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mvip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pmpaddr0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pmpcfg0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scounteren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scountinhibit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scountovf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| seed CSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| senvcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sireg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| siselect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| srmcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sstateen0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stimecmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stopei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stopi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| time CSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vcsr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vector length register ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vlenb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vstart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vtype ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vxrm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vxsat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MXCSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPEFSCR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tile configuration register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ancillary state register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CANSAVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CANRESTORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLEANWIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OTHERWIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WSTATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| current window pointer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| window invalid mask ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| processor interrupt level ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trap base register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trap level register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trap next program counter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trap program counter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TSTATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trap type register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALLINT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BSR0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| coprocessor queue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| floating-point queue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| argument pointer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): RAX (counts said heisenbug, now off-by-one), instruction register (counts said race, now off-by-one), frame pointer (counts said race, now npe), shadow register (counts said npe, now race), vector register (counts said off-by-one, now leak), segment register (counts said race, now npe), GS (counts said npe, now race), CR0 (counts said heisenbug, now leak), CR3 (counts said heisenbug, now leak), hip (counts said leak, now heisenbug), hpmcounter (counts said npe, now heisenbug), mip (counts said off-by-one, now heisenbug), TICK (counts said npe, now heisenbug), bank register (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: shadow register (Names a technique (banked or alternate register sets) rather than one register; register windows and banking are out of scope. The Z80 alternate registers are BC', DE' and HL', which are general-purpose registers.).

## Pipeline report

Generated 2026-12-25 06:55 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cpu-register.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 3 aliases claimed by two candidates were kept on one only: DR4 (of DR6, kept by debug register); DR5 (of DR7, kept by debug register); gp register (of global pointer, kept by general-purpose register)
- Bit Flip / Works on my machine are PRELIMINARY (memory refresh register; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/cpu-register.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 491, pass B kept 498 of 5440 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted; skipped: memory address register (its names match 2 different answers) |
| head recall | PASS | head 12/13 well-known probe answers playable (92%, bar 80% for claude-sonnet-5-5); all depths 91/107 (85%); 0 Inbox-only, 16 added to the Inbox; misses: AF, stack limit register, frame register, next program counter, A register (LMC), program status, loop counter, APSR, MSR (PowerPC), IPSR, EPSR, segment base register ... (design/recall/cpu-register-probe.md) |
| link coverage | WARN | 12/344 answers have an article (12 found now) (3%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 344 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 16 | 16 |
| Memory leak | 19 | 19 |
| Race condition | 26 | 26 |
| Heisenbug | 277 | 277 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 22.

Source gaps (report only, adopting a source is the owner's call): 23 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/cpu-register.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: memory refresh register**: oddity: The Z80's R register counts up on every instruction fetch to drive DRAM refresh, and games and loaders abused it as a random-number source and a decryption key.
- **Works on my machine: none**: No register clearly passes all three tests: the well-known ones are sincere textbook answers, and the obscure ones carry no show-off reputation.

Contenders:

- Bit Flip: test register: oddity: The 386 had test registers TR6 and TR7 for testing the TLB, and the 486 added TR3–TR5 for its cache, but the Pentium removed them and a MOV to them there raises an invalid-opcode exception.
- Works on my machine: CR3: Kernel-minded players might type it to signal they know paging, since reloading it on an address-space switch is a familiar systems shorthand for TLB flush cost.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cpu-register
_Name a register found inside a CPU (a named register on any processor architecture)_

Works on my machine:
- [ ] CR3
- [ ] link register
- [ ] zero register
- [ ] instruction register
- [ ] time-stamp counter
- [ ] Time Stamp Counter
- [ ] program counter
- [ ] XMM0
- [ ] other: 

Bit Flip:
- [ ] memory refresh register
- [ ] MXCSR
- [ ] test register
- [ ] refresh register
- [ ] shadow register
- [ ] graphics status register
- [ ] seed CSR
- [ ] HI/LO register
- [ ] mscratch
- [ ] window invalid mask
- [ ] Y register
- [ ] CANSAVE
- [ ] ZA register
- [ ] shadow stack pointer
- [ ] count register
- [ ] access register
- [ ] platform register
- [ ] argument pointer
- [ ] capability register
- [ ] tile register
- [ ] Z register
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 47 |
| harvest | done | 19 |
| filter | done | 195 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 44 |
| aliases | done | 65 |
| recall | done | 67 |
| links | done | 0 |
| precision | done | 13 |
| search | done | 4 |
| report | running |  |

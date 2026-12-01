# Scoring: acpi-table (Name an ACPI table)

60 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 4 (7%) | 5 | 0 |
| leak | 4 (7%) | 4 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 50 (83%) | 49 | 0 |

Same tier as today: 59/60 (98%).

## Off-by-one (2)

DSDT 2.8 [0c 15q 0f 0s], SSDT 2.7 [0c 2058q 0f 0s]

## Null pointer exception (4)

FADT 2.5 [0c 0q 0f 0s], RSDP 2.4 [0c 0q 0f 0s], RSDT 2.3 [0c 0q 2f 0s], MADT 2.3 [881c 0q 0f 0s]

## Memory leak (4)

TPM2 1.6 [9377c 0q 0f 0s], UEFI 1.4 [0c 3810q 0f 0s], MCFG 1.2 [25520c 0q 0f 0s], BERT 1.2 [0c 1783q 0f 0s]

## Race condition (0)



## Heisenbug (50)

XSDT 2.0 [0c 0q 0f 0s], HPET 1.8 [685c 7q 0f 0s], SLIC 1.5 [0c 0q 0f 0s], FACS 1.4 [0c 0q 0f 0s], DMAR 1.3 [0c 0q 0f 0s], SDEV 1.1 [0c 0q 0f 0s], SRAT 1.1 [0c 0q 0f 0s], SPCR 1.1 [0c 0q 0f 0s], BOOT 1.1 [0c 0q 3f 0s], HMAT 1.0 [0c 0q 1f 0s], PSDT 1.0 [0c 0q 0f 0s], NFIT 1.0 [0c 0q 0f 0s], SLIT 0.9 [0c 0q 2f 0s], ECDT 0.9 [0c 0q 0f 0s], PHAT 0.9 [0c 0q 8f 0s], CPEP 0.9 [0c 0q 0f 0s], VIOT 0.9 [0c 0q 0f 0s], MSCT 0.8 [0c 0q 0f 0s], HEST 0.8 [0c 0q 0f 0s], BGRT 0.8 [0c 0q 0f 0s], CSRT 0.8 [0c 0q 0f 0s], WDAT 0.8 [0c 0q 1f 0s], MSDM 0.8 [0c 0q 0f 0s], GTDT 0.7 [0c 0q 0f 0s], CEDT 0.7 [0c 0q 0f 0s], PDTT 0.7 [0c 0q 0f 0s], IORT 0.7 [0c 0q 0f 0s], PPTT 0.7 [0c 0q 0f 0s], WSMT 0.7 [0c 0q 0f 0s], LPIT 0.7 [0c 0q 0f 0s], DBG2 0.6 [0c 0q 0f 0s], MPST 0.6 [0c 0q 0f 0s], FPDT 0.6 [0c 0q 0f 0s], AEST 0.6 [0c 0q 0f 0s], APMT 0.6 [0c 0q 0f 0s], IVRS 0.6 [0c 0q 0f 0s], MAT 0.5 [0c 0q 0f 0s], WPBT 0.5 [0c 0q 0f 0s], RGRT 0.5 [0c 0q 2f 0s], PCCT 0.5 [0c 0q 0f 0s], PBT 0.5 [0c 0q 0f 0s], SPMI 0.5 [0c 0q 0f 0s], WAET 0.5 [0c 0q 0f 0s], EINJ 0.4 [0c 0q 0f 0s], VFCT 0.4 [0c 0q 0f 0s], RAS2 0.4 [0c 0q 0f 0s], MPAM 0.4 [0c 0q 0f 0s], RASF 0.3 [0c 0q 0f 0s], ERST 0.3 [0c 0q 0f 0s], AGDI 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

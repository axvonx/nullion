# Scoring: acpi-table (Name an ACPI table)

60 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 4 (7%) | 4 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 53 (88%) | 53 | 0 |

Same tier as today: 60/60 (100%).

## Off-by-one (2)

DSDT 2.8 [0c 15q 0f 0s 16p], SSDT 2.7 [0c 2058q 0f 0s 11p]

## Null pointer exception (4)

FADT 2.5 [0c 0q 0f 0s 1p], RSDP 2.4 [0c 0q 0f 0s 0p], RSDT 2.3 [0c 0q 2f 0s 0p], MADT 2.3 [881c 0q 0f 0s 1p]

## Memory leak (1)

UEFI 1.4 [0c 3810q 0f 0s 0p]

## Race condition (0)



## Heisenbug (53)

XSDT 2.0 [0c 0q 0f 0s 0p], HPET 1.8 [685c 7q 0f 0s 0p], TPM2 1.6 [0c 0q 0f 0s 0p], SLIC 1.5 [0c 0q 0f 0s 0p], FACS 1.4 [0c 0q 0f 0s 0p], DMAR 1.3 [0c 0q 0f 0s 0p], MCFG 1.2 [0c 0q 0f 0s 0p], BERT 1.2 [0c 0q 0f 0s 0p], SDEV 1.1 [0c 0q 0f 0s 0p], SRAT 1.1 [0c 0q 0f 0s 0p], SPCR 1.1 [0c 0q 0f 0s 0p], BOOT 1.1 [0c 0q 3f 0s 0p], HMAT 1.0 [0c 0q 1f 0s 2p], PSDT 1.0 [0c 0q 0f 0s 1p], NFIT 1.0 [0c 0q 0f 0s 0p], SLIT 0.9 [0c 0q 2f 0s 0p], ECDT 0.9 [0c 0q 0f 0s 0p], PHAT 0.9 [0c 0q 8f 0s 0p], CPEP 0.9 [0c 0q 0f 0s 0p], VIOT 0.9 [0c 0q 0f 0s 0p], MSCT 0.8 [0c 0q 0f 0s 0p], HEST 0.8 [0c 0q 0f 0s 0p], BGRT 0.8 [0c 0q 0f 0s 1p], CSRT 0.8 [0c 0q 0f 0s 0p], WDAT 0.8 [0c 0q 1f 0s 1p], MSDM 0.8 [0c 0q 0f 0s 1p], GTDT 0.7 [0c 0q 0f 0s 0p], CEDT 0.7 [0c 0q 0f 0s 0p], PDTT 0.7 [0c 0q 0f 0s 0p], IORT 0.7 [0c 0q 0f 0s 0p], PPTT 0.7 [0c 0q 0f 0s 0p], WSMT 0.7 [0c 0q 0f 0s 2p], LPIT 0.7 [0c 0q 0f 0s 0p], DBG2 0.6 [0c 0q 0f 0s 0p], MPST 0.6 [0c 0q 0f 0s 2p], FPDT 0.6 [0c 0q 0f 0s 0p], AEST 0.6 [0c 0q 0f 0s 13p], APMT 0.6 [0c 0q 0f 0s 0p], IVRS 0.6 [0c 0q 0f 0s 17p], MAT 0.5 [0c 0q 0f 0s 0p], RGRT 0.5 [0c 0q 2f 0s 0p], PCCT 0.5 [0c 0q 0f 0s 0p], PBT 0.5 [0c 0q 0f 0s 0p], SPMI 0.5 [0c 0q 0f 0s 0p], WAET 0.5 [0c 0q 0f 0s 0p], PMTT 0.5 [0c 0q 0f 0s 0p], EINJ 0.4 [0c 0q 0f 0s 0p], VFCT 0.4 [0c 0q 0f 0s 0p], RAS2 0.4 [0c 0q 0f 0s 0p], MPAM 0.4 [0c 0q 0f 0s 0p], RASF 0.3 [0c 0q 0f 0s 0p], ERST 0.3 [0c 0q 0f 0s 0p], AGDI 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ACPI.

## acpi-table

38 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| DSDT ⚠ counts said heisenbug | 23 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| MADT ⚠ counts said heisenbug | 25 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| BOOT | 60 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| SSDT ⚠ counts said heisenbug | 21 | 0 | 0 | 0.19 | npe | judge (override) | npe | — |
| SRAT ⚠ counts said heisenbug | 14 | 0 | 0 | 0.17 | npe | judge (override) | npe | — |
| RSDP ⚠ counts said heisenbug | 12 | 0 | 0 | 0.16 | npe | judge (override) | npe | — |
| FADT ⚠ counts said heisenbug | 11 | 0 | 0 | 0.16 | off-by-one | judge (override) | off-by-one | — |
| EINJ | 10 | 0 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| HPET | 9 | 0 | 0 | 0.14 | npe | judge | npe | — |
| RAS2 | 9 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| XSDT | 7 | 0 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| SLIT | 5 | 0 | 0 | 0.11 | leak | judge | leak | — |
| MCFG | 5 | 0 | 0 | 0.11 | npe | judge | npe | — |
| DMAR | 5 | 0 | 0 | 0.11 | npe | judge | npe | — |
| RSDT | 4 | 0 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| IVRS | 4 | 0 | 0 | 0.10 | leak | judge | leak | — |
| HEST | 2 | 0 | 0 | 0.07 | race | judge | race | — |
| SPCR | 2 | 0 | 0 | 0.07 | womm | pin | leak | — |
| BGRT | 2 | 0 | 0 | 0.07 | womm | pin | leak | — |
| BERT | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| ERST | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| IORT | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| FACS | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| FPDT | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| MAT | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| GTDT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PPTT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DBG2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSDM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TPM2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WAET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SLIC | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| PCCT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMTT | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| RASF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PBT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): DSDT (counts said heisenbug, now off-by-one), MADT (counts said heisenbug, now off-by-one), SSDT (counts said heisenbug, now npe), SRAT (counts said heisenbug, now npe), FADT (counts said heisenbug, now off-by-one), RSDP (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## acpi-table
_Name an ACPI table_

Works on my machine:
- [ ] BGRT
- [ ] SPCR
- [ ] IVRS
- [ ] SLIC
- [ ] MSDM
- [ ] PCCT
- [ ] other: 

Bit Flip:
- [ ] WAET
- [ ] CSRT
- [ ] DBG2
- [ ] PMTT
- [ ] MPST
- [ ] RASF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 10 |
| filter | done | 46 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 6 |
| obvious | done | 9 |
| recall | failed | 63 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:57 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/acpi-table.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (PMTT; BGRT, SLIC, SPCR): the owner vets them
- scripts/bank/obvious-draft/acpi-table.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 29, pass B kept 28 of 928 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: WDRT (design/recall/acpi-table-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 17/61 answers have a verified link (28%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 6 | 6 |
| Race condition | 8 | 8 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## acpi-table
_Name an ACPI table_

Works on my machine:
- [ ] BGRT
- [ ] SPCR
- [ ] IVRS
- [ ] SLIC
- [ ] MSDM
- [ ] PCCT
- [ ] other: 

Bit Flip:
- [ ] WAET
- [ ] CSRT
- [ ] DBG2
- [ ] PMTT
- [ ] MPST
- [ ] RASF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 10 |
| filter | done | 46 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 6 |
| obvious | done | 9 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 13 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): WDRT (No source line names it, and the only evidence is a Wikipedia article of that title that may be a namesake. I cannot confirm WDRT as an ACPI table from the evidence or from memory, so I judge it not a member. If it were a real table, the heisenbug tier would be plausible for such an obscure one.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): WDRT, BDAT, CCEL, DBGP, DRTM, ETDT, MCHI, NBFT, PRMT, SBST, SDEI, STAO, TCPA, WDDT.
- Folded into an existing answer as an alias (1): Embedded Controller Boot Resources Table -> ECDT.
- Rejected to design/inbox-rejected/acpi-table.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Smart Battery Table, ACPI RAS Feature Table, Platform Memory Topology Table, CC Event Log Table, SVKL.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:48 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): S3PT (Evidence is only the spec's 'S3PT Pointer' line. That is a record in the FPDT, and the line does not show S3PT is a separate table. From memory S3PT (S3 Performance Table) does have its own signature in the spec, so it is probably a real table, but I am not sure enough to accept it. If accepted, 'leak' would be too common a tier, since it is obscure and sits in the same tier as SLIT or BGRT; heisenbug fits better.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:50 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/3; flagged (stayed in the Inbox): SWFT (The evidence is only a quoted word 'SWFT' on the ACPI 6.5 page, with no table definition behind it. I know of no ACPI table with this signature, and I'm unsure it exists. It is likely a stray string, so I'm rejecting it.))

- Accepted into their suggested tiers as (auto), no source names them (2): Storage Volume Key Location Table, S3PT.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): CRAT, NHLT.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:13 UTC (Sonnet; its 18 unsure to Opus, which answered 11; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): ACPI RAS2 Feature Table (Spec section title for the RAS2 table (signature RAS2); a descriptive name/alias, not the four-character signature entry; would duplicate RAS2.); Non-HDAudio Link Table (Descriptive name of the NHLT table (signature NHLT), a spec-title alias of NHLT; the category is identified by four-character signature.); OSDT (No source line; OSDT is a legacy/override SSDT-like name (a variant of SSDT/ACPICA 'OSDT' reserved signature), not clearly a spec table; unsure it exists as a spec-defined table.); FIDT (FIDT is not a signature I can confirm in the ACPI spec. It comes only from model memory with no source line, so I'm unsure it exists.))

- Accepted into their suggested tiers as (auto), no source names them (17): SWFT, ASF!, ASPT, CDIT, DTPR, ERDT, IOVT, KEYP, MHSP, MRRM, RHCT, RIMT, RQSC, XENV, IBFT, IERS, IRDT.
- Folded into an existing answer as an alias (7): Non HDAudio Link Table (NHLT) -> NHLT, Secure Devices table (SDEV) -> SDEV, Heterogeneous Memory Attribute Table (HMAT) -> HMAT, Platform Debug Trigger Table (PDTT) -> PDTT, Platform Health Assessment Table (PHAT) -> PHAT, Virtual I/O Translation Table (VIOT) -> VIOT, CC Event Log ACPI Table (CCEL) -> CCEL.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 27.
- Left for you in the Inbox: 16 (11 unsure, 0 proposed aliases, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): FACS (Firmware ACPI Control Structure) -> FACS, DSDT (Differentiated System Description Table) -> DSDT, SSDT (Secondary System Description Table) -> SSDT, PSDT (Persistent System Description Table) -> PSDT, MADT (Multiple APIC Description Table) -> MADT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/acpi-table.md: 4.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

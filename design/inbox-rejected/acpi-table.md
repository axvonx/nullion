# Rejected from the acpi-table Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Firmware Basic Boot Performance Table | 5.2.24.6. Firmware Basic Boot Performance Table (suggested: heisenbug) — A record type inside FPDT, not a table of its own.

## 2026-12-07

- OEMx (suggested: leak) — Placeholder for OEM-defined tables, not a specific table.
- Performance Records (suggested: race) — Performance Records are records inside FPDT/S3PT, not a table.
- SpaLocationCookie (suggested: heisenbug) — A field name inside a table, not a table.
- gbmc (suggested: heisenbug) — Not a known ACPI table; likely a parsing artifact from a header.

## 2026-12-18

- AmHealthy (suggested: heisenbug) — AmHealthy is not a table; likely a field or flag name in the spec.

## 2026-12-23

- MTMR (suggested: heisenbug) — MTMR is a Simple Firmware Interface table, not an ACPI table.
- VRTC (suggested: heisenbug) — Intel MID vRTC belongs to the SFI platform, not an ACPI table.
- S3 Performance Table | 5.2.24.10. S3 Performance Table (suggested: heisenbug) — A sub-record of FPDT, not a table with its own signature.
- 5.2.24.11. Microcontroller Boot Performance Table (suggested: heisenbug) — FPDT sub-record heading with a section number.
- 5.2.24.8. Host Firmware Boot Performance Table (suggested: heisenbug) — FPDT sub-record heading with a section number.
- Clock Domain (suggested: heisenbug) — Clock Domain is a concept, not a table.
- Common Memory Device (suggested: heisenbug) — Common Memory Device is a structure, not a table.
- Common Memory Device Header (suggested: heisenbug) — A structure header, not a table.
- MBPT Pointer (suggested: heisenbug) — A pointer record inside FPDT, not a table with its own signature.
- _MAF (suggested: heisenbug) — AML object name (leading underscore), not a table.
- _MBM (suggested: heisenbug) — AML object name, not a table.
- _MEM (suggested: heisenbug) — AML object name, not a table.
- _MIF (suggested: heisenbug) — AML object name, not a table.
- _MOD (suggested: heisenbug) — AML object name, not a table.
- _MSG (suggested: heisenbug) — AML object name, not a table.
- _MSM (suggested: heisenbug) — AML object name, not a table.
- _MTL (suggested: heisenbug) — AML object name, not a table.
- _MTP (suggested: heisenbug) — AML object name, not a table.
- _NTT (suggested: heisenbug) — AML object name, not a table.
- _PAR (suggested: heisenbug) — AML object name, not a table.
- _PSE (suggested: heisenbug) — AML object name, not a table.
- _PTP (suggested: heisenbug) — AML object name, not a table.
- _PUR (suggested: heisenbug) — AML object name, not a table.
- _RBO (suggested: heisenbug) — AML object name, not a table.
- _RBW (suggested: heisenbug) — AML object name, not a table.
- _RDI (suggested: heisenbug) — AML object name, not a table.
- _RNG (suggested: heisenbug) — AML object name, not a table.

## 2026-12-25

- FIDT (suggested: heisenbug) — the precision check: FIDT is not a signature I can confirm in the ACPI spec. It comes only from model memory with no source line, so I'm unsure it exists.
- OSDT (suggested: heisenbug) — the precision check: No source line; OSDT is a legacy/override SSDT-like name (a variant of SSDT/ACPICA 'OSDT' reserved signature), not clearly a spec table; unsure it exists as a spec-defined table.
- ACPI RAS2 Feature Table | 5.2.21. ACPI RAS2 Feature Table (suggested: race) — the precision check: Spec section title for the RAS2 table (signature RAS2); a descriptive name/alias, not the four-character signature entry; would duplicate RAS2.
- Non-HDAudio Link Table (suggested: heisenbug) — the precision check: Descriptive name of the NHLT table (signature NHLT), a spec-title alias of NHLT; the category is identified by four-character signature.

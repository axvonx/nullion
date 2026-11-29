# Scope: Name an ACPI table
id: acpi-table · by: claude (draft: the owner may veto any line)

A named table that firmware hands to the OS under the ACPI specification or an ACPI-related extension: a System Description Table with a four-character signature, or a Definition Block of AML bytecode. Covers tables from any ACPI platform, including vendor-specific, ARM and AMD ones, and the RSDP root pointer, which the spec treats as the entry point to the table set. Judged by whether the ACPI spec, a kernel doc or a firmware vendor's documentation names it as a table.

## Sub-kinds
- root pointers: RSDP (root pointer), RSDT and XSDT (root System Description Tables)
- definition blocks: DSDT (main AML namespace), SSDT (supplementary AML, e.g. SSDT for CPU or battery)
- fixed hardware: FADT (FACP), FACS (firmware waking vector)
- interrupts and topology: MADT (APIC), SRAT (NUMA affinity), SLIT (NUMA distances), PPTT (processor topology)
- timers and buses: HPET (event timer), MCFG (PCIe config space base)
- IOMMU: DMAR (Intel VT-d), IVRS (AMD-Vi)
- error reporting: HEST, BERT, ERST
- platform and boot: BGRT (boot logo), SPCR (serial console), DBG2 (debug port), TPM2, WAET, BOOT, MSDM, ECDT, SLIC
- ARM: GTDT (generic timer), IORT (I/O remapping), CSRT (core resources)

## In
- Any System Description Table with a four-letter signature defined in the ACPI spec.
- Vendor-defined tables that firmware publishes with a signature and a spec or kernel doc entry (e.g. MSDM, SLIC).
- Definition blocks named by their table (DSDT, SSDT), as the table, not the code inside.

## Out
- AML objects, methods and control methods inside tables: _OSC, _DSM, _PRT, _CRS, _STA.
- Namespace paths and device objects: \_SB.PCI0, \_SB.LNKA, \_GPE.
- ACPI registers and fields: PM1a_CNT, SLP_TYP, GPE0_BLK.
- Sleep and idle states: S3, S5, C3, D0.
- Tools, APIs and kernel functions: iasl, acpidump, AcpiGetTable, acpi_tb_*.
- The ACPI specification, ACPICA, and the EFI System Table or SMBIOS tables (not ACPI tables).
- Device Tree nodes and tables from non-ACPI platforms.

## Examples
- off-by-one: DSDT, FADT, MADT, RSDT, XSDT
- npe: SSDT, SRAT, MCFG, DMAR, HPET
- leak: BGRT, SPCR, SLIT, IVRS, PPTT
- race: HEST, BERT, GTDT, IORT, TPM2
- heisenbug: ERST, DBG2, WAET, MSDM, CSRT

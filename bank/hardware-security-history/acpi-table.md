# Name an ACPI table
id: acpi-table · domain: hardware-security-history · status: draft
> a table defined by the ACPI specification, identified by its four-character signature.

## Off-by-one
- DSDT | Differentiated System Description Table (auto)
- SSDT (auto)

## Works on my machine
- SPCR | console redirection table | Serial Port Console Redirection Table
- BGRT | Boot Graphics Resource Table
- SLIC | software licensing table | Software Licensing Description Table

## Null pointer exception
- RSDP | rsdp table (auto)
- MADT | apic description table (auto)
- FADT | FACP (auto)
- RSDT (auto)

## Memory leak
- MCFG | mapped configuration table (auto)
- BERT | error record table (auto)
- TPM2 | TPM 2.0 table | Trusted Platform Module 2.0 table (auto)
- UEFI (auto)

## Heisenbug
- ERST | record serialization table (auto)
- DBG2 | debug port table (auto)
- MSDM | data management table (auto)
- EINJ | error injection table (auto)
- BOOT | boot flag table (auto)
- WAET (auto)
- CSRT (auto)
- FPDT | performance data table (auto)
- MAT | memory attributes table (auto)
- PCCT | communications channel table (auto)
- RAS2 | ras2 feature table (auto)
- RASF | ras feature table (auto)
- MPST (auto)
- PBT | platform binary table (auto)
- CEDT (auto)
- MSCT (auto)
- PHAT (auto)
- WDAT (auto)
- VIOT (auto)
- AGDI (auto)
- APMT (auto)
- MPAM (auto)
- RGRT (auto)
- AEST (auto)
- SDEV (auto)
- SPMI (auto)
- CPEP (auto)
- WPBT (auto)
- VFCT (auto)
- WSMT (auto)
- PDTT (auto)
- XSDT (auto)
- SRAT | resource affinity table (auto)
- DMAR | dma remapping table (auto)
- HPET | event timer table (auto)
- SLIT | locality information table | distance information table | System Locality Information Table (auto)
- PPTT | properties topology table | Processor Properties Topology Table (auto)
- IVRS | I/O Virtualization Reporting Structure (auto)
- FACS | Firmware ACPI Control Structure (auto)
- ECDT (auto)
- NFIT (auto)
- HEST | error source table | Hardware Error Source Table (auto)
- GTDT | timer description table | Generic Timer Description Table (auto)
- IORT | I/O Remapping Table (auto)
- HMAT (auto)
- LPIT (auto)
- PSDT (auto)

## Bit Flip
- PMTT | memory topology table

## Inbox
- WDRT (suggested: heisenbug)

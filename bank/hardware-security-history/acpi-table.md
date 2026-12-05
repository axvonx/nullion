# Name an ACPI table
id: acpi-table · domain: hardware-security-history · status: approved
> a table defined by the ACPI specification, identified by its four-character signature.

## Off-by-one
- DSDT | Differentiated System Description Table (auto)
- SSDT | Secondary System Description Table (auto)

## Null pointer exception
- RSDP | rsdp table | Root System Description Pointer (auto)
- MADT | apic description table | Multiple APIC Description Table (auto)
- FADT | FACP | Fixed ACPI Description Table (auto)
- RSDT | Root System Description Table (auto)

## Memory leak
- UEFI (auto)

## Heisenbug
- ERST | record serialization table | Error Record Serialization Table (auto)
- DBG2 | debug port table | Debug Port Table 2 (auto)
- MSDM | data management table | Microsoft Data Management Table (auto)
- EINJ | error injection table (auto)
- BOOT | boot flag table | Simple Boot Flag Table (auto)
- WAET | Windows ACPI Emulated Devices Table (auto)
- CSRT | Core System Resource Table (auto)
- FPDT | performance data table | Firmware Performance Data Table (auto)
- MAT | memory attributes table (auto)
- PCCT | communications channel table | Platform Communications Channel Table (auto)
- RAS2 | ras2 feature table (auto)
- RASF | ras feature table (auto)
- MPST | Memory Power State Table (auto)
- PBT | platform binary table (auto)
- CEDT | CXL Early Discovery Table (auto)
- MSCT | Maximum System Characteristics Table (auto)
- PHAT | Platform Health Assessment Table (auto)
- WDAT | Watchdog Action Table (auto)
- VIOT | Virtual I/O Translation Table (auto)
- AGDI (auto)
- APMT | Arm Performance Monitoring Unit Table (auto)
- MPAM | Memory Partitioning and Monitoring Table (auto)
- RGRT | Regulatory Graphics Resource Table (auto)
- AEST (auto)
- SDEV | Secure Devices Table (auto)
- SPMI (auto)
- CPEP | Corrected Platform Error Polling Table (auto)
- VFCT (auto)
- WSMT | Windows SMM Security Mitigations Table (auto)
- PDTT | Platform Debug Trigger Table (auto)
- XSDT | Extended System Description Table (auto)
- SRAT | resource affinity table | System Resource Affinity Table (auto)
- DMAR | dma remapping table (auto)
- HPET | event timer table | High Precision Event Timer Table (auto)
- SLIT | locality information table | distance information table | System Locality Information Table (auto)
- PPTT | properties topology table | Processor Properties Topology Table (auto)
- IVRS | I/O Virtualization Reporting Structure (auto)
- FACS | Firmware ACPI Control Structure (auto)
- ECDT (auto)
- NFIT | NVDIMM Firmware Interface Table (auto)
- HEST | error source table | Hardware Error Source Table (auto)
- GTDT | timer description table | Generic Timer Description Table (auto)
- IORT | I/O Remapping Table (auto)
- HMAT | Heterogeneous Memory Attribute Table (auto)
- LPIT | Low Power Idle Table (auto)
- PSDT | Persistent System Description Table (auto)
- SPCR | console redirection table | Serial Port Console Redirection Table (auto)
- BGRT | Boot Graphics Resource Table (auto)
- SLIC | software licensing table | Software Licensing Description Table (auto)
- MCFG | mapped configuration table (auto)
- TPM2 | TPM 2.0 table | Trusted Platform Module 2.0 table (auto)
- BERT | error record table (auto)
- PMTT | memory topology table (auto)

## Bit Flip
- WPBT
  note: The Windows Platform Binary Table lets firmware hand Windows an executable to run at every boot; Lenovo used it in 2015 (Lenovo Service Engine) to reinstall its software even after a clean Windows install, and Eclypsium showed in 2021 that Windows would accept WPBT binaries signed with revoked or expired certificates.

## Inbox
- WDRT (suggested: heisenbug)

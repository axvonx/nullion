# Scope: Name a Windows stop code (BSOD)
id: windows-bug-check · by: claude (draft: the owner may veto any line)

A Windows bug check, the fatal kernel-mode error that halts the system and shows the blue screen (stop screen), identified by its symbolic name such as IRQL_NOT_LESS_OR_EQUAL. Its hex code (0x0000000A) is accepted as an alias for the same answer. It covers bug checks across Windows NT, 2000, XP, Vista and later, including Windows 10 and 11, and both the documented bug check reference and names seen in headers (bugcodes.h), the Windows Driver Kit and crash-analysis tools. General Windows error codes and HRESULTs are not bug checks.

## Sub-kinds
- memory and paging faults: PAGE_FAULT_IN_NONPAGED_AREA, KERNEL_DATA_INPAGE_ERROR, MEMORY_MANAGEMENT, BAD_POOL_HEADER, DRIVER_CORRUPTED_EXPOOL
- IRQL and driver faults: IRQL_NOT_LESS_OR_EQUAL, DRIVER_IRQL_NOT_LESS_OR_EQUAL, DRIVER_POWER_STATE_FAILURE, DRIVER_VERIFIER_DETECTED_VIOLATION
- watchdog and timing faults: DPC_WATCHDOG_VIOLATION, CLOCK_WATCHDOG_TIMEOUT, SYSTEM_SERVICE_EXCEPTION
- critical process and system faults: CRITICAL_PROCESS_DIED, CRITICAL_STRUCTURE_CORRUPTION, SYSTEM_THREAD_EXCEPTION_NOT_HANDLED, KERNEL_SECURITY_CHECK_FAILURE
- storage and boot faults: INACCESSIBLE_BOOT_DEVICE, UNMOUNTABLE_BOOT_VOLUME, NTFS_FILE_SYSTEM, FAT_FILE_SYSTEM
- hardware faults: WHEA_UNCORRECTABLE_ERROR, MACHINE_CHECK_EXCEPTION, UNEXPECTED_KERNEL_MODE_TRAP
- user-initiated and diagnostic bug checks: MANUALLY_INITIATED_CRASH, MANUALLY_INITIATED_POWER_BUTTON_HOLD, LIVE_SYSTEM_DUMP-type codes

## In
- Any bug check with a symbolic name, by that name.
- The hex code as an alias of the same bug check (0x0000000A for IRQL_NOT_LESS_OR_EQUAL), not as a separate answer.
- Historical bug checks from NT-era Windows and current ones from Windows 11.
- Bug checks that the Microsoft docs list, even if rare or reserved for debugging (MANUALLY_INITIATED_CRASH).

## Out
- Bug check parameters (the four numbers displayed with the code) and per-crash instances.
- Windows error codes: Win32 error codes (ERROR_ACCESS_DENIED), NTSTATUS values (STATUS_ACCESS_VIOLATION) and HRESULTs (E_FAIL, 0x80070005).
- Friendly stop-screen messages and the sad-face text ("Your PC ran into a problem"), which are not bug check names.
- Non-Windows crash screens: Linux kernel panic, macOS panic, Guru Meditation.
- Application crashes and Windows Error Reporting events, and other non-fatal events.
- Debugger commands and crash-analysis tools (WinDbg, !analyze, BlueScreenView), and the dump file types (MEMORY.DMP, minidump).
- API calls and symbols such as KeBugCheck and KeBugCheckEx.

## Examples
- off-by-one: IRQL_NOT_LESS_OR_EQUAL, CRITICAL_PROCESS_DIED, PAGE_FAULT_IN_NONPAGED_AREA, SYSTEM_SERVICE_EXCEPTION, INACCESSIBLE_BOOT_DEVICE
- npe: KERNEL_SECURITY_CHECK_FAILURE, MEMORY_MANAGEMENT, UNMOUNTABLE_BOOT_VOLUME, DRIVER_IRQL_NOT_LESS_OR_EQUAL, SYSTEM_THREAD_EXCEPTION_NOT_HANDLED
- leak: DPC_WATCHDOG_VIOLATION, WHEA_UNCORRECTABLE_ERROR, BAD_POOL_HEADER, NTFS_FILE_SYSTEM, KERNEL_DATA_INPAGE_ERROR
- race: CLOCK_WATCHDOG_TIMEOUT, DRIVER_POWER_STATE_FAILURE, MACHINE_CHECK_EXCEPTION, UNEXPECTED_KERNEL_MODE_TRAP, DRIVER_VERIFIER_DETECTED_VIOLATION
- heisenbug: MANUALLY_INITIATED_CRASH, CRITICAL_STRUCTURE_CORRUPTION, DRIVER_CORRUPTED_EXPOOL, FAT_FILE_SYSTEM, MANUALLY_INITIATED_POWER_BUTTON_HOLD

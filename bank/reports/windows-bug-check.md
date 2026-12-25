# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: bug check, BSOD, stop code.

## windows-bug-check

421 candidates; 419 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| APC_INDEX_MISMATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEVICE_QUEUE_NOT_BUSY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_AFFINITY_SET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_DATA_ACCESS_TRAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_PROCESS_ATTACH_ATTEMPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_PROCESS_DETACH_ATTEMPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_SOFTWARE_INTERRUPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IRQL_NOT_DISPATCH_LEVEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IRQL_NOT_GREATER_OR_EQUAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IRQL_NOT_LESS_OR_EQUAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| NO_EXCEPTION_HANDLING_SUPPORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MAXIMUM_WAIT_OBJECTS_EXCEEDED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MUTEX_LEVEL_NUMBER_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NO_USER_MODE_CONTEXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPIN_LOCK_ALREADY_OWNED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SPIN_LOCK_NOT_OWNED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THREAD_NOT_MUTEX_OWNER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRAP_CAUSE_UNKNOWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EMPTY_THREAD_REAPER_LIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CREATE_DELETE_LOCK_NOT_LOCKED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LAST_CHANCE_CALLED_FROM_KMODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CID_HANDLE_CREATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CID_HANDLE_DELETION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REFERENCE_BY_POINTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BAD_POOL_HEADER ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MEMORY_MANAGEMENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PFN_SHARE_COUNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PFN_REFERENCE_COUNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NO_SPIN_LOCK_AVAILABLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KMODE_EXCEPTION_NOT_HANDLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SHARED_RESOURCE_CONV_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_APC_PENDING_DURING_EXIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUOTA_UNDERFLOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FAT_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTFS_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NPFS_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDFS_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RDR_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CORRUPT_ACCESS_TOKEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURITY_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INCONSISTENT_IRP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PANIC_STACK_SWITCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PORT_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCSI_DISK_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DATA_BUS_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INSTRUCTION_BUS_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_OF_INVALID_CONTEXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PHASE0_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PHASE1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UNEXPECTED_INITIALIZATION_CALL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CACHE_MANAGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NO_MORE_IRP_STACK_LOCATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DEVICE_REFERENCE_COUNT_NOT_ZERO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FLOPPY_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SERIAL_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_EXIT_OWNED_MUTEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_UNWIND_PREVIOUS_USER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_SERVICE_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| INTERRUPT_UNWIND_ATTEMPTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTERRUPT_EXCEPTION_NOT_HANDLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MULTIPROCESSOR_CONFIGURATION_NOT_SUPPORTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NO_MORE_SYSTEM_PTES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TARGET_MDL_TOO_SMALL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MUST_SUCCEED_POOL_EMPTY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATDISK_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NO_SUCH_PARTITION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MULTIPLE_IRP_COMPLETE_REQUESTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INSUFFICIENT_SYSTEM_MAP_REGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEREF_UNKNOWN_LOGON_SESSION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REF_UNKNOWN_LOGON_SESSION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CANCEL_STATE_IN_COMPLETED_IRP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAGE_FAULT_WITH_INTERRUPTS_OFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IRQL_GT_ZERO_AT_SYSTEM_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STREAMS_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FATAL_UNHANDLED_HARD_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NO_PAGES_AVAILABLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PFN_LIST_CORRUPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NDIS_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAGE_FAULT_IN_NONPAGED_AREA ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| REGISTRY_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MAILSLOT_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NO_BOOT_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LM_SERVER_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DATA_COHERENCY_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTRUCTION_COHERENCY_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XNS_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTDISK_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PINBALL_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRITICAL_SERVICE_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SET_ENV_VAR_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNSUPPORTED_PROCESSOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OBJECT_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURITY_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROCESS_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OBJECT1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURITY1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYMBOLIC_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MEMORY1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CACHE_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONFIG_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FILE_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IO1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LPC_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROCESS1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REFMON_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION2_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION3_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION4_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION5_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASSIGN_DRIVE_LETTERS_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONFIG_LIST_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BAD_SYSTEM_CONFIG_INFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CANNOT_WRITE_CONFIGURATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROCESS_HAS_LOCKED_PAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_STACK_INPAGE_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PHASE0_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MISMATCHED_HAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KERNEL_DATA_INPAGE_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| INACCESSIBLE_BOOT_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| BUGCODE_NDIS_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_MORE_MEMORY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SYSTEM_THREAD_EXCEPTION_NOT_HANDLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| UNEXPECTED_KERNEL_MODE_TRAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NMI_HARDWARE_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SPIN_LOCK_INIT_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DFS_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETUP_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MBR_CHECKSUM_MISMATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_MODE_EXCEPTION_NOT_HANDLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PP0_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PP1_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UP_DRIVER_ON_MP_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_KERNEL_HANDLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_STACK_LOCKED_AT_EXIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_WORK_QUEUE_ITEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BOUND_IMAGE_UNSUPPORTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| END_OF_NT_EVALUATION_PERIOD | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| INVALID_REGION_OR_SEGMENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_LICENSE_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UDFS_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MACHINE_CHECK_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| USER_MODE_HEALTH_MONITOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_POWER_STATE_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INTERNAL_POWER_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PCI_BUS_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MEMORY_IMAGE_CORRUPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACPI_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CNSS_FILE_SYSTEM_FILTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACPI_BIOS_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BAD_EXHANDLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION_HAS_VALID_POOL_ON_EXIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL_MEMORY_ALLOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DRIVER_DEBUG_REPORT_REQUEST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BGI_DETECTED_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DRIVER_INIT_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ATTEMPTED_SWITCH_FROM_DPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CHIPSET_DETECTED_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION_HAS_VALID_VIEWS_ON_EXIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_BOOT_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_BOOT_DUPLICATE_ADDRESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_HIBERNATED_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATTEMPTED_WRITE_TO_READONLY_MEMORY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MUTEX_ALREADY_OWNED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BC_BLUETOOTH_VERIFIER_FAULT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BC_BTHMINI_VERIFIER_FAULT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STATUS_CANNOT_LOAD_REGISTRY_FILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WINLOGON_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STATUS_IMAGE_CHECKSUM_MISMATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPECIAL_POOL_DETECTED_MEMORY_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BAD_POOL_CALLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DRIVER_VERIFIER_DETECTED_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DRIVER_CORRUPTED_EXPOOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_CAUGHT_MODIFYING_FREED_POOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TIMER_OR_DPC_INVALID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IRQL_UNEXPECTED_VALUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_VERIFIER_IOMANAGER_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PNP_DETECTED_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_LEFT_LOCKED_PAGES_IN_PROCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAGE_FAULT_IN_FREED_SPECIAL_POOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAGE_FAULT_BEYOND_END_OF_ALLOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_UNLOADED_WITHOUT_CANCELLING_PENDING_OPERATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TERMINAL_SERVER_DRIVER_MADE_INCORRECT_MEMORY_REFERENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_CORRUPTED_MMPOOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_IRQL_NOT_LESS_OR_EQUAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BUGCODE_ID_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_PORTION_MUST_BE_NONPAGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_SCAN_AT_RAISED_IRQL_CAUGHT_IMPROPER_DRIVER_UNLOAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_PAGE_FAULT_IN_FREED_SPECIAL_POOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_PAGE_FAULT_BEYOND_END_OF_ALLOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DRIVER_UNMAPPING_INVALID_VIEW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_USED_EXCESSIVE_PTES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOCKED_PAGES_TRACKER_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_PTE_MISUSE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_CORRUPTED_SYSPTES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_INVALID_STACK_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POOL_CORRUPTION_IN_FILE_AREA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANUALLY_INITIATED_CRASH1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMPERSONATING_WORKER_THREAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACPI_BIOS_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_RETURNED_AT_BAD_IRQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANUALLY_INITIATED_CRASH | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| RESOURCE_NOT_OWNED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_INVALID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_VERIFIER_DMA_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_FLOATING_POINT_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_CANCEL_OF_FILE_OPEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACTIVE_EX_WORKER_THREAD_TERMINATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THREAD_STUCK_IN_DEVICE_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIRTY_MAPPED_PAGES_CONGESTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION_HAS_VALID_SPECIAL_POOL_ON_EXIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNMOUNTABLE_BOOT_VOLUME ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CRITICAL_PROCESS_DIED ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| STORAGE_MINIPORT_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCSI_VERIFIER_DETECTED_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HARDWARE_INTERRUPT_STORM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DISORDERLY_SHUTDOWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CRITICAL_OBJECT_TERMINATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FLTMGR_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PCI_VERIFIER_DETECTED_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_OVERRAN_STACK_BUFFER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RAMDISK_BOOT_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_RETURNED_STATUS_REPARSE_FOR_VOLUME_OPEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTTP_DRIVER_CORRUPTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATTEMPTED_EXECUTE_OF_NOEXECUTE_MEMORY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIRTY_NOWRITE_PAGES_CONGESTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BUGCODE_USB_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RESERVE_QUEUE_OVERFLOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOADER_BLOCK_MISMATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLOCK_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DPC_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MUP_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGP_INVALID_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGP_GART_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGP_ILLEGALLY_REPROGRAMMED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THIRD_PARTY_FILE_SYSTEM_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRITICAL_STRUCTURE_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APP_TAGGING_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FSRTL_EXTRA_CREATE_PARAMETER_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WDF_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_MEMORY_MANAGEMENT_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RESOURCE_MANAGER_EXCEPTION_NOT_HANDLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECURSIVE_NMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSRPC_STATE_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DXGKRNL_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VIDEO_SHADOW_DRIVER_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGP_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_TDR_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| VIDEO_TDR_TIMEOUT_DETECTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VIDEO_SCHEDULER_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EM_INITIALIZATION_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_RETURNED_HOLDING_CANCEL_LOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATTEMPTED_WRITE_TO_CM_PROTECTED_STORAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EVENT_TRACING_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TOO_MANY_RECURSIVE_FAULTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_DRIVER_HANDLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BITLOCKER_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WHEA_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CRYPTO_SELF_TEST_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WHEA_UNCORRECTABLE_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NMR_INVALID_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETIO_INVALID_POOL_CALLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAGE_NOT_ZERO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_RETURNED_WITH_BAD_IO_PRIORITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_RETURNED_WITH_BAD_PAGING_IO_PRIORITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MUI_NO_VALID_SYSTEM_LANGUAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FAULTY_HARDWARE_CORRUPTED_PAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXFAT_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VOLSNAP_OVERLAPPED_TABLE_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_MDL_RANGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VHD_BOOT_INITIALIZATION_FAILED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DYNAMIC_ADD_PROCESSOR_MISMATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_EXTENDED_PROCESSOR_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESOURCE_OWNER_POINTER_INVALID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DPC_WATCHDOG_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DRIVE_EXTENDER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REGISTRY_FILTER_DRIVER_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VHD_BOOT_HOST_VOLUME_NOT_ENOUGH_SPACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_HANDLE_MANAGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GPIO_CONTROLLER_DRIVER_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_SECURITY_CHECK_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| KERNEL_MODE_HEAP_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PASSIVE_INTERRUPT_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_IO_BOOST_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRITICAL_INITIALIZATION_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STORAGE_DEVICE_ABNORMALITY_DETECTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_ENGINE_TIMEOUT_DETECTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VIDEO_TDR_APPLICATION_BLOCKED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROCESSOR_DRIVER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BUGCODE_USB3_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURE_BOOT_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ABNORMAL_RESET_DETECTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REFS_FILE_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_WMI_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOC_SUBSYSTEM_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FATAL_ABNORMAL_RESET_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXCEPTION_SCOPE_INVALID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOC_CRITICAL_DEVICE_REMOVED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PDC_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCPIP_AOAC_NIC_ACTIVE_REFERENCE_LEAK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNSUPPORTED_INSTRUCTION_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_PUSH_LOCK_FLAGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_LOCK_ENTRY_LEAKED_ON_THREAD_TERMINATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNEXPECTED_STORE_EXCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OS_DATA_TAMPERING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WINSOCK_DETECTED_HUNG_CLOSESOCKET_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_THREAD_PRIORITY_FLOOR_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ILLEGAL_IOMMU_PAGE_FAULT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL_ILLEGAL_IOMMU_PAGE_FAULT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDBUS_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_RETURNED_WITH_SYSTEM_PAGE_PRIORITY_ACTIVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PDC_WATCHDOG_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOC_SUBSYSTEM_FAILURE_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BUGCODE_NDIS_DRIVER_LIVE_DUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONNECTED_STANDBY_WATCHDOG_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_ATOMIC_CHECK_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LIVE_SYSTEM_DUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_AUTO_BOOST_INVALID_LOCK_RELEASE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_TEST_CONDITION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_CRITICAL_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_STATUS_IO_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_RESOURCE_CALL_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_SNAPSHOT_DEVICE_INFO_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_STATE_TRANSITION_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_VOLUME_ARRIVAL_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_VOLUME_REMOVAL_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_CLUSTER_WATCHDOG_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_RUNDOWN_PROTECTION_FLAGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_SLOT_ALLOCATOR_FLAGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ERESOURCE_INVALID_RELEASE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_CLUSSVC_DISCONNECT_WATCHDOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRYPTO_LIBRARY_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COREMSGCALL_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COREMSG_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PREVIOUS_FATAL_ABNORMAL_RESET_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELAM_DRIVER_DETECTED_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CLUSPORT_STATUS_IO_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROFILER_CONFIGURATION_ILLEGAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PDC_LOCK_WATCHDOG_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNEXPECTED_REVOCATION_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MICROCODE_REVISION_MISMATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DWMINIT_TIMEOUT_FALLBACK_BDD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSVFS_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BAD_OBJECT_HEADER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURE_KERNEL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HYPERGUARD_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURE_FAULT_UNHANDLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_PARTITION_REFERENCE_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_CRITICAL_FAILURE_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PF_DETECTED_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_AUTO_BOOST_LOCK_ACQUISITION_WITH_RAISED_IRQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DXGKRNL_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMB_SERVER_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOADER_ROLLBACK_DETECTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_SECURITY_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UFX_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KERNEL_STORAGE_SLOT_IN_USE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_RETURNED_WHILE_ATTACHED_TO_SILO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TTM_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_POWER_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_SVHDX_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TTM_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_CALLOUT_WATCHDOG_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN32K_CALLOUT_WATCHDOG_BUGCHECK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CALL_HAS_NOT_RETURNED_WATCHDOG_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIPS_SW_HW_DIVERGENCE_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USB_DRIPS_BLOCKER_SURPRISE_REMOVAL_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BLUETOOTH_ERROR_RECOVERY_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMB_REDIRECTOR_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DXGKRNL_BLACK_SCREEN_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DIRECTED_FX_TRANSITION_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXCEPTION_ON_INVALID_STACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNWIND_ON_INVALID_STACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_MINIPORT_FAILED_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_MINIPORT_BLACK_SCREEN_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_VERIFIER_DETECTED_VIOLATION_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IO_THREADPOOL_DEADLOCK_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FAST_ERESOURCE_PRECONDITION_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STORE_DATA_STRUCTURE_CORRUPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANUALLY_INITIATED_POWER_BUTTON_HOLD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USER_MODE_HEALTH_MONITOR_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYNTHETIC_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_SILO_DETACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXRESOURCE_TIMEOUT_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_CALLBACK_STACK_ADDRESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVALID_KERNEL_STACK_ADDRESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HARDWARE_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACPI_FIRMWARE_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TELEMETRY_ASSERTS_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKER_THREAD_INVALID_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WFP_INVALID_OPERATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UCMUCSI_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER_PNP_WATCHDOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WORKER_THREAD_RETURNED_WITH_NON_DEFAULT_WORKLOAD_CLASS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EFS_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UCMUCSI_FAILURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL_IOMMU_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL_BLOCKED_PROCESSOR_INTERNAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPI_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DMA_COMMON_BUFFER_VECTOR_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BUGCODE_MBBADAPTER_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BUGCODE_WIFIADAPTER_DRIVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROCESSOR_START_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEVICE_DIAGNOSTIC_LOG_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIDEO_DXGKRNL_SYSMM_FATAL_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ILLEGAL_ATS_INITIALIZATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURE_PCI_CONFIG_SPACE_ACCESS_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DAM_WATCHDOG_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HANDLE_ERROR_ON_CRITICAL_THREAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KASAN_ENLIGHTENMENT_VIOLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KASAN_ILLEGAL_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APPLICATION_HANG_KERNEL_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HYPERVISOR_ERROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MANUALLY_INITIATED_BLACKSCREEN_HOTKEY_LIVE_DUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XBOX_ERACTRL_CS_TIMEOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THREAD_TERMINATE_HELD_MUTEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLUSTER_CSV_STATE_TRANSITION_INTERVAL_LIVEDUMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## windows-bug-check
_Name a Windows stop code (BSOD)_

Works on my machine:
- [ ] MANUALLY_INITIATED_CRASH
- [ ] CLOCK_WATCHDOG_TIMEOUT
- [ ] DRIVER_POWER_STATE_FAILURE
- [ ] WHEA_UNCORRECTABLE_ERROR
- [ ] other: 

Bit Flip:
- [ ] END_OF_NT_EVALUATION_PERIOD
- [ ] XBOX_ERACTRL_CS_TIMEOUT
- [ ] MANUALLY_INITIATED_BLACKSCREEN_HOTKEY_LIVE_DUMP
- [ ] INSTALL_MORE_MEMORY
- [ ] PINBALL_FILE_SYSTEM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 134 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 43 |
| aliases | done | 103 |
| recall | failed | 106 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## windows-bug-check
_Name a Windows stop code (BSOD)_

Works on my machine:
- [ ] MANUALLY_INITIATED_CRASH
- [ ] CLOCK_WATCHDOG_TIMEOUT
- [ ] DRIVER_POWER_STATE_FAILURE
- [ ] WHEA_UNCORRECTABLE_ERROR
- [ ] other: 

Bit Flip:
- [ ] END_OF_NT_EVALUATION_PERIOD
- [ ] XBOX_ERACTRL_CS_TIMEOUT
- [ ] MANUALLY_INITIATED_BLACKSCREEN_HOTKEY_LIVE_DUMP
- [ ] INSTALL_MORE_MEMORY
- [ ] PINBALL_FILE_SYSTEM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 134 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 43 |
| aliases | done | 103 |
| recall | failed | 1 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:17 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/windows-bug-check.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (END_OF_NT_EVALUATION_PERIOD; MANUALLY_INITIATED_CRASH): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/windows-bug-check.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 425, pass B kept 421 of 540 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 15/15 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 84/84 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/windows-bug-check-probe.md) |
| link coverage | WARN | 0/420 answers have an article (0 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 420 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 13 | 13 |
| Race condition | 50 | 50 |
| Heisenbug | 342 | 342 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

Source gaps (report only, adopting a source is the owner's call): 0 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/windows-bug-check.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: END_OF_NT_EVALUATION_PERIOD**: oddity: Expired Windows NT evaluation and beta builds deliberately bring the system down with the END_OF_NT_EVALUATION_PERIOD bug check.
- **Works on my machine: MANUALLY_INITIATED_CRASH** (insider): Insiders type it as the on-demand crash triggered by the Ctrl+Scroll Lock keyboard hotkey or NotMyFault, the bug check that exists to be caused on purpose.

Contenders:

- Bit Flip: SYSTEM_LICENSE_VIOLATION: other: In 1996 Mark Russinovich and Bryce Cogswell showed that NT 4.0 Workstation and Server shared one kernel and differed mainly by a registry product-type value, which Windows guards by bug-checking with SYSTEM_LICENSE_VIOLATION when it is tampered with.
- Bit Flip: PINBALL_FILE_SYSTEM: first: "Pinball" was the internal codename of HPFS, the OS/2 High Performance File System that early Windows NT supported, and the codename survives in this bug check's name.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## windows-bug-check
_Name a Windows stop code (BSOD)_

Works on my machine:
- [ ] MANUALLY_INITIATED_CRASH
- [ ] CLOCK_WATCHDOG_TIMEOUT
- [ ] DRIVER_POWER_STATE_FAILURE
- [ ] WHEA_UNCORRECTABLE_ERROR
- [ ] other: 

Bit Flip:
- [ ] END_OF_NT_EVALUATION_PERIOD
- [ ] XBOX_ERACTRL_CS_TIMEOUT
- [ ] MANUALLY_INITIATED_BLACKSCREEN_HOTKEY_LIVE_DUMP
- [ ] INSTALL_MORE_MEMORY
- [ ] PINBALL_FILE_SYSTEM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 134 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 43 |
| aliases | done | 103 |
| recall | done | 10 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/windows-bug-check.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:35 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 7/10, second sample 5/7; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (rejected): REGISTRY_LIVE_DUMP (No source line; only model memory, and I cannot confirm this exact name.); INVALID_THREAD_AFFINITY_STATE (No source line; only model memory, and I cannot confirm it exists as a bug check.); BREAKAWAY_CABLE_TRANSITION (No source line; only model memory, and I cannot confirm this bug check name or its 0x1E3 code.); CRASHDUMP_WATCHDOG_TIMEOUT (Memory-only with no source line or article, and I am not sure it exists.); AZURE_DEVICE_FW_DUMP (Memory-only with no source line or article, and I cannot confirm this symbolic bug check exists.))

- Accepted into their suggested tiers as (auto), no source names them (12): CLUSTER_CSV_STATE_TRANSITION_INTERVAL_LIVEDUMP, WVR_LIVEDUMP_APP_IO_TIMEOUT, WVR_LIVEDUMP_CRITICAL_ERROR, WVR_LIVEDUMP_RECOVERY_IOCONTEXT_TIMEOUT, WVR_LIVEDUMP_REPLICATION_IOCONTEXT_TIMEOUT, WVR_LIVEDUMP_STATE_FAILURE, WVR_LIVEDUMP_STATE_TRANSITION_TIMEOUT, XBOX_CORRUPTED_IMAGE_BASE, XBOX_INVERTED_FUNCTION_TABLE_OVERFLOW, XBOX_SHUTDOWN_WATCHDOG_TIMEOUT, XBOX_VMCTRL_CS_TIMEOUT, XBOX_XDS_WATCHDOG_TIMEOUT.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/windows-bug-check.md: 5.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

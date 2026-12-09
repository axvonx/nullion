# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Windows.

## win32-api-function

59 candidates; 55 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| WaitForSingleObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CreateEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CloseHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CreateThread ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CreateProcess ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SetEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ResetEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OpenEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DuplicateHandle | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| PulseEvent | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| RegisterWaitForSingleObject | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| CreateBoundaryDescriptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AddSIDToBoundaryDescriptor | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| DeleteBoundaryDescriptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IoCreateDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IoDeleteDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IoAttachDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoDetachDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoOpenDeviceRegistryKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IoOpenDeviceInterfaceRegistryKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IoCreateNotificationEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoCreateSynchronizationEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoIs32bitProcess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IoReportDetectedDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IoSetHardErrorOrVerifyDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IoWMIWriteEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WmiFireEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeWaitForSingleObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeInitializeEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeSetEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeClearEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeDelayExecutionThread ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeWaitForMutexObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ObDereferenceObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ObReferenceObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ObReferenceObjectByHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ExAllocatePool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ExFreePool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PsCreateSystemThread ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsGetCurrentProcess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MmBuildMdlForNonPagedPool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RtlCheckRegistryKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZwOpenKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwCreateKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwEnumerateKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwCreateDirectoryObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZwSetValueKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwQueryValueKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwNotifyChangeKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZwEnumerateTransactionObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZwEnumerateValueKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwOpenSymbolicLinkObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZwDeleteValueKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwQueryKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwDeleteKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZwMakeTemporaryObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZwFlushKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AddDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PoFxRegisterDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## win32-api-function
_Name a Windows API function_

Works on my machine:
- [ ] PulseEvent
- [ ] RegisterWaitForSingleObject
- [ ] DuplicateHandle
- [ ] other: 

Bit Flip:
- [ ] MmBuildMdlForNonPagedPool
- [ ] RtlCheckRegistryKey
- [ ] IoSetHardErrorOrVerifyDevice
- [ ] AddSIDToBoundaryDescriptor
- [ ] IoIs32bitProcess
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 1 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | failed | 61 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: AddDevice (The AddDevice routine is documented in the WDK, but it is a callback a driver implements for the PnP manager, not a function a caller invokes. It is not exported by any system DLL, so it sits outside the scope's 'exported function' membership. Owner call if they count documented callbacks.).

## Pipeline report

Generated 2026-11-29 07:15 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/win32-api-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (AddSIDToBoundaryDescriptor; PulseEvent, RegisterWaitForSingleObject, DuplicateHandle): the owner vets them
- scripts/bank/obvious-draft/win32-api-function.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 59, pass B kept 57 of 1068 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/win32-api-function-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 104/119 answers have a verified link (87%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 119 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 27 | 27 |
| Memory leak | 32 | 32 |
| Race condition | 23 | 23 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## win32-api-function
_Name a Windows API function_

Works on my machine:
- [ ] PulseEvent
- [ ] RegisterWaitForSingleObject
- [ ] DuplicateHandle
- [ ] other: 

Bit Flip:
- [ ] MmBuildMdlForNonPagedPool
- [ ] RtlCheckRegistryKey
- [ ] IoSetHardErrorOrVerifyDevice
- [ ] AddSIDToBoundaryDescriptor
- [ ] IoIs32bitProcess
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 1 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 80 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:20 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): WriteProcessMemory, KeBugCheckEx, closesocket.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/win32-api-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:01 UTC (Sonnet; precision check 8/10, second sample 8/10; flagged (stayed in the Inbox): RtlFindLeastSignificantBit (Native ntdll Rtl export, not a documented Win32 API per the scope; evidence is only the ntdll list.); RtlCompressBuffer (Native ntdll export; the scope excludes ntdll Rtl exports not documented as Windows API. Evidence is only Geoff Chappell's ntdll list.); RtlComputeCrc32 (ntdll native export; the scope spec excludes ntdll exports not documented as Windows API, and the evidence is only Geoff Chappell's listing.); RtlFindLastBackwardRunClear (Native ntdll Rtl export; the spec excludes native ntdll exports that Microsoft does not document as Windows API.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (6): CreateBoundaryDescriptorA -> CreateBoundaryDescriptor, CreateBoundaryDescriptorW -> CreateBoundaryDescriptor, CreateEventA -> CreateEvent, CreateEventW -> CreateEvent, FindFirstFileA -> FindFirstFile, FindFirstFileW -> FindFirstFile.
- Rejected to design/inbox-rejected/win32-api-function.md: 1808.
- Left for you in the Inbox: 1036 (1036 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:41 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): RtlEnlargedIntegerMultiply (ntdll Rtl function. The scope excludes native ntdll exports not documented as Windows API, and the evidence comes only from Chappell's ntdll index and Wine's list. (It is a legacy macro/routine in the WDK, but not clearly documented as a function.)))

- Accepted into their suggested tiers as (auto), no source names them (561): AcquireSRWLockExclusive, AcquireSRWLockShared, ActivateActCtx, AddDllDirectory, AddIntegrityLabelToBoundaryDescriptor, AddRefActCtx, AddResourceAttributeAce, AddScopedPolicyIDAce, AddSecureMemoryCacheCallback, AddVectoredContinueHandler, AddVectoredExceptionHandler, AllocConsole, AllocateUserPhysicalPages, AllocateUserPhysicalPagesNuma, ApplicationRecoveryFinished, ApplicationRecoveryInProgress, AreFileApisANSI, AssignProcessToJobObject, AttachConsole, BackupRead, BackupSeek, BackupWrite, Beep, BindIoCompletionCallback, CLSIDFromString, CallbackMayRunLong, CalloutOnFiberStack, CancelDeviceWakeupRequest, CancelIo, CancelIoEx, CancelSynchronousIo, CancelThreadpoolIo, CancelTimerQueueTimer, CancelWaitableTimer, ChangeTimerQueueTimer, CheckRemoteDebuggerPresent, CheckTokenCapability, CheckTokenMembershipEx, ClearCommBreak, ClearCommError, ClosePackageInfo, ClosePrivateNamespace, CloseThreadpool, CloseThreadpoolCleanupGroup, CloseThreadpoolCleanupGroupMembers, CloseThreadpoolIo, CloseThreadpoolTimer, CloseThreadpoolWait, CloseThreadpoolWork, CoCreateFreeThreadedMarshaler, CoCreateGuid, CoCreateInstanceFromApp, CoDisconnectObject, CoFreeUnusedLibraries, CoFreeUnusedLibrariesEx, CoGetApartmentType, CoGetContextToken, CoGetCurrentLogicalThreadId, CoGetInterfaceAndReleaseStream, CoGetMarshalSizeMax, CoGetObjectContext, CoGetStandardMarshal, CoInitializeSecurity, CoMarshalInterThreadInterfaceInStream, CoMarshalInterface, CoRegisterClassObject, CoReleaseMarshalData, CoResumeClassObjects, CoRevokeClassObject, CoSuspendClassObjects, CoSwitchCallContext, CoTaskMemAlloc, CoTaskMemRealloc, CoUninitialize, CoUnmarshalInterface, CompareFileTime, CompareObjectHandles, CompareStringEx, CompareStringOrdinal, ConnectNamedPipe, ContinueDebugEvent, ConvertCalDateTimeToSystemTime, ConvertDefaultLocale, ConvertFiberToThread, ConvertNLSDayOfWeekToWin32DayOfWeek, ConvertThreadToFiber, ConvertThreadToFiberEx, CopyContext, CopyFile2, CopyLZFile, CreateConsoleScreenBuffer, CreateFiber, CreateFiberEx, CreateFile2, CreateFileMappingFromApp, CreateILockBytesOnHGlobal, CreateIoCompletionPort, CreateJobSet, CreateMemoryResourceNotification, CreatePipe, CreateRemoteThreadEx, CreateStreamOnHGlobal, CreateTapePartition, CreateThreadpool, CreateThreadpoolCleanupGroup, CreateThreadpoolIo, CreateThreadpoolTimer, CreateThreadpoolWait, CreateThreadpoolWork, CreateTimerQueue, DeleteFiber, DisableThreadLibraryCalls, DiscardVirtualMemory, EnumCalendarInfoExEx, EnumDateFormatsExEx, EnumSystemGeoID, EnumSystemLocalesEx, EnumTimeFormatsEx, FileTimeToLocalFileTime, FindClose, FindNLSStringEx, FindStringOrdinal, FlsAlloc, FlsFree, FlsGetValue, FlsSetValue, FlushFileBuffers, FlushViewOfFile, FmtIdToPropStgName, FreeLibrary, FreePropVariantArray, GetCPInfo, GetCalendarInfoEx, GetConvertStg, GetCurrencyFormatEx, GetDateFormatEx, GetDurationFormatEx, GetFileInformationByHandleEx, GetFileSizeEx, GetFileTime, GetFileType, GetHGlobalFromILockBytes, GetHGlobalFromStream, GetLocaleInfoEx, GetNLSVersionEx, GetNumberFormatEx, GetOverlappedResultEx, GetProcessHeap, GetQueuedCompletionStatus, GetQueuedCompletionStatusEx, GetSystemDefaultLocaleName, GetThreadErrorMode, GetTimeFormatEx, GetUserDefaultLocaleName, GetUserGeoID, GetWriteWatch, HeapCompact, HeapDestroy, HeapFree, HeapReAlloc, HeapSetInformation, HeapSize, IIDFromString, IdnToAscii, IdnToNameprepUnicode, IdnToUnicode, InitializeSListHead, InterlockedFlushSList, InterlockedPopEntrySList, InterlockedPushEntrySList, InterlockedPushListSListEx, IsDebuggerPresent, IsNormalizedString, IsThreadAFiber, IsValidCodePage, IsValidLocaleName, IsValidNLSVersion, LCIDToLocaleName, LCMapStringEx, LoadPackagedLibrary, LocalFileTimeToFileTime, LocaleNameToLCID, LockFileEx, MapViewOfFileFromApp, MulDiv, NormalizeString, OfferVirtualMemory, OpenFileMappingFromApp, PostQueuedCompletionStatus, PropStgNameToFmtId, PropVariantClear, PropVariantCopy, QueryDepthSList, QueryOptionalDelayLoadedAPI, RaiseException, RaiseFailFastException, ReadClassStg, ReadClassStm, ReadFileEx, ReclaimVirtualMemory, ResetWriteWatch, ResolveDelayLoadedAPI, ResolveDelayLoadsFromDll, ResolveLocaleName, RoGetAgileReference, SetEndOfFile, SetFileInformationByHandle, SetFilePointer, SetFilePointerEx, SetFileTime, SetLastError, SetProcessValidCallTargets, SetThreadErrorMode, SetUnhandledExceptionFilter, StgCreateDocfile, StgCreateDocfileOnILockBytes, StgCreatePropSetStg, StgCreatePropStg, StgCreateStorageEx, StgIsStorageFile, StgIsStorageILockBytes, StgOpenPropStg, StgOpenStorage, StgOpenStorageEx, StgOpenStorageOnILockBytes, StgSetTimes, StringFromCLSID, StringFromGUID2, StringFromIID, SwitchToFiber, UnlockFileEx, UnmapViewOfFile, UnmapViewOfFileEx, VirtualAllocFromApp, VirtualFree, VirtualProtectFromApp, VirtualQuery, WriteClassStg, WriteClassStm, WriteFileEx, AppPolicyGetMediaFoundationCodecLoading, AppPolicyGetWindowingModel, DbgBreakPoint, DbgPrint, DbgPrintEx, DbgPrintReturnControlC, DbgQueryDebugFilterState, DbgSetDebugFilterState, DebugBreakProcess, DebugSetProcessKillOnExit, DeleteAtom, ExitProcess, GetCurrentApplicationUserModelId, GetCurrentPackageFamilyName, GetCurrentPackageFullName, GetCurrentPackageId, GetCurrentPackageInfo, GetCurrentPackagePath, GetExitCodeProcess, GetMailslotInfo, GetPackageFamilyName, GetPackageFullName, GetPackagePathByFullName, GetPackagesByPackageFamily, GlobalDeleteAtom, GlobalFlags, GlobalMemoryStatus, GlobalReAlloc, GlobalUnlock, InitAtomTable, InitOnceBeginInitialize, InitOnceComplete, InitOnceExecuteOnce, InvalidateNLSCache, IsBadCodePtr, IsBadHugeReadPtr, IsBadHugeWritePtr, IsBadReadPtr, IsBadWritePtr, LdrRegisterDllNotification, LdrUnregisterDllNotification, NtQuerySystemInformation, RtlAbsoluteToSelfRelativeSD, RtlAddAccessAllowedAce, RtlAddAccessAllowedAceEx, RtlAddAce, RtlAddAtomToAtomTable, RtlAddFunctionTable, RtlAddGrowableFunctionTable, RtlCaptureContext, RtlCaptureStackBackTrace, RtlCompareMemory, RtlCopyUnicodeString, RtlCreateAcl, RtlCreateHashTable, RtlCreateHashTableEx, RtlCreateHeap, RtlCreateRegistryKey, RtlCreateSecurityDescriptor, RtlCreateServiceSid, RtlDecompressBuffer, RtlDecompressBufferEx, RtlDecompressFragment, RtlDeleteElementGenericTable, RtlDeleteElementGenericTableAvl, RtlDeleteElementGenericTableAvlEx, RtlDeleteFunctionTable, RtlDeleteHashTable, RtlDeleteRegistryValue, RtlDowncaseUnicodeString, RtlDuplicateUnicodeString, RtlEndEnumerationHashTable, RtlEnlargedUnsignedDivide, RtlEnlargedUnsignedMultiply, RtlEnumerateEntryHashTable, RtlEnumerateGenericTable, RtlEnumerateGenericTableAvl, RtlEnumerateGenericTableWithoutSplaying, RtlEnumerateGenericTableWithoutSplayingAvl, RtlEqualPrefixSid, RtlEqualSid, RtlEqualString, RtlEqualUnicodeString, RtlEthernetAddressToStringA, RtlEthernetStringToAddressA, RtlExtendedIntegerMultiply, RtlExtendedLargeIntegerDivide, RtlExtendedMagicDivide, RtlFillMemory, RtlFindClearBits, RtlFindClearBitsAndSet, RtlFindLastBackwardRunClear, RtlFindLeastSignificantBit, RtlFindLongestRunClear, RtlFindMostSignificantBit, RtlFindNextForwardRunClear, RtlFindSetBits, RtlFindSetBitsAndClear, RtlFreeAnsiString, RtlFreeHeap, RtlFreeOemString, RtlFreeSid, RtlFreeUnicodeString, RtlGUIDFromString, RtlGetCompressionWorkSpaceSize, RtlGetCurrentTransaction, RtlGetDaclSecurityDescriptor, RtlGetElementGenericTable, RtlGetElementGenericTableAvl, RtlGetFirstRange, RtlGetGroupSecurityDescriptor, RtlGetNextEntryHashTable, RtlGetNextRange, RtlGetNtProductType, RtlGetOwnerSecurityDescriptor, RtlGetSaclSecurityDescriptor, RtlGetVersion, RtlHashUnicodeString, RtlInitAnsiString, RtlInitString, RtlInitUnicodeString, RtlInitUnicodeStringEx, RtlInitWeakEnumerationHashTable, RtlInitializeBitMap, RtlInitializeGenericTable, RtlInitializeGenericTableAvl, RtlInitializeSid, RtlInsertElementGenericTable, RtlInsertElementGenericTableAvl, RtlInsertElementGenericTableFull, RtlInsertElementGenericTableFullAvl, RtlInsertEntryHashTable, RtlInstallFunctionTableCallback, RtlInt64ToUnicodeString, RtlIntegerToUnicodeString, RtlIoDecodeMemIoResource, RtlIpv4AddressToStringA, RtlIpv4AddressToStringExA, RtlIpv4AddressToStringExW, RtlIpv4AddressToStringW, RtlIpv4StringToAddressA, RtlIpv4StringToAddressExA, RtlIpv4StringToAddressExW, RtlIpv4StringToAddressW, RtlIpv6AddressToStringA, RtlIpv6AddressToStringExA, RtlIpv6AddressToStringExW, RtlIpv6AddressToStringW, RtlIpv6StringToAddressA, RtlIpv6StringToAddressExA, RtlIpv6StringToAddressExW, RtlIpv6StringToAddressW, RtlIsGenericTableEmpty, RtlIsGenericTableEmptyAvl, RtlIsNameInExpression, RtlIsNameLegalDOS8Dot3, RtlIsRangeAvailable, RtlLengthRequiredSid, RtlLengthSecurityDescriptor, RtlLengthSid, RtlLocalTimeToSystemTime, RtlLookupElementGenericTable, RtlLookupElementGenericTableAvl, RtlLookupFunctionEntry, RtlMapGenericMask, RtlMoveMemory, RtlMultiByteToUnicodeN, RtlMultiByteToUnicodeSize, RtlNtStatusToDosError, RtlNumberGenericTableElements, RtlNumberGenericTableElementsAvl, RtlNumberOfClearBits, RtlNumberOfClearBitsInRange, RtlNumberOfSetBits, RtlNumberOfSetBitsInRange, RtlOemStringToUnicodeString, RtlOemToUnicodeN, RtlPinAtomInAtomTable, RtlPrefixUnicodeString, RtlQueryAtomInAtomTable, RtlQueryDepthSList, RtlQueryRegistryValues, RtlRandom, RtlRandomEx, RtlRbInsertNodeEx, RtlRbRemoveNode, RtlRealPredecessor, RtlRealSuccessor, RtlRemoveEntryHashTable, RtlRestoreContext, RtlSecondsSince1970ToTime, RtlSelfRelativeToAbsoluteSD, RtlSetAllBits, RtlSetBit, RtlSetBits, RtlSetControlSecurityDescriptor, RtlSetDaclSecurityDescriptor, RtlSetGroupSecurityDescriptor, RtlSetOwnerSecurityDescriptor, RtlSetSaclSecurityDescriptor, RtlStringFromGUID, RtlStronglyEnumerateEntryHashTable, RtlSubAuthorityCountSid, RtlSubAuthoritySid, RtlTestBit, RtlTestProtectedAccess, RtlTimeFieldsToTime, RtlTimeToSecondsSince1970, RtlTimeToSecondsSince1980, RtlTimeToTimeFields, RtlUnicodeStringToAnsiString, RtlUnicodeStringToInteger, RtlUnicodeStringToOemString, RtlUnicodeToMultiByteN, RtlUnicodeToMultiByteSize, RtlUnwind, RtlUnwindEx, RtlUpcaseUnicodeChar, RtlUpcaseUnicodeString, RtlUpperString, RtlUshortByteSwap, RtlValidAcl, RtlValidRelativeSecurityDescriptor, RtlValidSecurityDescriptor, RtlValidSid, RtlValidateUnicodeString, RtlVerifyVersionInfo, RtlVirtualUnwind, RtlWalkFrameChain, RtlWeaklyEnumerateEntryHashTable, RtlWriteRegistryValue, RtlZeroMemory, SetMailslotInfo, SetProcessWorkingSetSize, SetThreadToken, VerSetConditionMask, ZwAllocateVirtualMemory, ZwClearEvent, ZwCommitComplete, ZwCommitEnlistment, ZwCommitTransaction, ZwCreateEnlistment, ZwCreateKeyTransacted, ZwCreateResourceManager, ZwCreateSection, ZwCreateTransaction, ZwCreateTransactionManager, ZwDeleteFile, ZwFlushBuffersFile, ZwFlushBuffersFileEx, ZwFreeVirtualMemory, ZwFsControlFile, ZwIsProcessInJob, ZwLoadDriver, ZwMapViewOfSection, ZwOpenDirectoryObject, ZwOpenEnlistment, ZwOpenFile, ZwOpenKeyEx, ZwOpenKeyTransacted, ZwOpenKeyTransactedEx, ZwOpenProcess, ZwOpenProcessToken, ZwOpenProcessTokenEx, ZwOpenResourceManager, ZwOpenSection, ZwOpenThreadToken, ZwOpenThreadTokenEx, ZwOpenTransaction, ZwOpenTransactionManager, ZwPrePrepareComplete, ZwPrePrepareEnlistment, ZwPrepareComplete, ZwPrepareEnlistment, ZwPropagationComplete, ZwPropagationFailed, ZwQueryDirectoryFile, ZwQueryEaFile, ZwQueryInformationEnlistment, ZwQueryInformationFile, ZwQueryInformationProcess, ZwQueryInformationResourceManager, ZwQueryInformationThread, ZwQueryInformationToken, ZwQueryInformationTransaction, ZwQueryInformationTransactionManager, ZwQuerySecurityObject, ZwQuerySymbolicLinkObject, ZwQueryVolumeInformationFile, ZwReadFile, ZwReadOnlyEnlistment, ZwRecoverEnlistment, ZwRecoverResourceManager, ZwRecoverTransactionManager, ZwRenameTransactionManager, ZwRollbackComplete, ZwRollbackEnlistment, ZwRollbackTransaction, ZwRollforwardTransactionManager, ZwSetEaFile, ZwSetEvent, ZwSetInformationEnlistment, ZwSetInformationFile, ZwSetInformationKey, ZwSetInformationProcess, ZwSetInformationResourceManager, ZwSetInformationThread, ZwSetInformationTransaction, ZwSetInformationTransactionManager, ZwSetSecurityObject, ZwSetVolumeInformationFile, ZwSinglePhaseReject, ZwTerminateProcess, ZwUnloadDriver, ZwUnmapViewOfSection, ZwWaitForSingleObject, ZwWriteFile, lstrcatA, lstrcpyA, vDbgPrintExWithPrefix, CryptGenRandom.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/win32-api-function.md: 76.
- Left for you in the Inbox: 400 (400 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

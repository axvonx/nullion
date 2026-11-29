# Source audit: win32-api-function (Name a Windows API function)

Status draft, 119 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## files and I/O · ~7 in bank · 10 verified missing

Missing: ReadFileEx, WriteFileEx, SetFilePointer, GetFileSizeEx, FlushFileBuffers, DeleteFile, MoveFileEx, CopyFileEx, FindNextFile, LockFileEx

- ✗ github `winehq/wine dlls/kernel32`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY
- ✓ url `https://learn.microsoft.com/en-us/windows/win32/api/`: HTTP 200, 46481 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## memory · ~8 in bank · 10 verified missing

Missing: VirtualFree, VirtualProtect, VirtualQuery, HeapFree, HeapDestroy, GlobalAlloc, LocalAlloc, UnmapViewOfFile, CreateFileMapping, NtAllocateVirtualMemory

- ✗ github `winehq/wine dlls/kernel32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/ntdll`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY

## processes and threads · ~14 in bank · 10 verified missing

Missing: TerminateProcess, ExitProcess, OpenThread, SuspendThread, ResumeThread, GetExitCodeProcess, TerminateThread, GetCurrentProcessId, SetThreadPriority, NtCreateThreadEx

- ✗ github `winehq/wine dlls/kernel32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/ntdll`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY

## synchronization · ~12 in bank · 10 verified missing

Missing: WaitForMultipleObjects, CreateMutex, ReleaseMutex, CreateSemaphore, ReleaseSemaphore, InitializeCriticalSection, LeaveCriticalSection, SleepConditionVariableCS, AcquireSRWLockExclusive, WakeByAddressSingle

- ✗ github `winehq/wine dlls/kernel32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/ntdll`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY

## windows and drawing · ~8 in bank · 10 verified missing

Missing: DefWindowProc, DispatchMessage, TranslateMessage, PostMessage, ShowWindow, DestroyWindow, BeginPaint, EndPaint, GetDC, FillRect

- ✗ github `winehq/wine dlls/user32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/gdi32`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY

## registry · ~3 in bank · 10 verified missing

Missing: RegCreateKeyEx, RegCloseKey, RegQueryValueEx, RegDeleteKey, RegDeleteValue, RegEnumKeyEx, RegEnumValue, RegNotifyChangeKeyValue, RegLoadKey, RegSaveKey

- ✗ github `winehq/wine dlls/advapi32`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY
- ✓ url `https://learn.microsoft.com/en-us/windows/win32/api/`: HTTP 200, 46481 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## networking (Winsock) · ~5 in bank · 10 verified missing

Missing: socket, bind, listen, accept, send, recv, closesocket, WSACleanup, WSASend, WSARecv

- ✗ github `winehq/wine dlls/ws2_32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/mswsock`: gh api: gh: Not Found (HTTP 404)

## security · ~8 in bank · 10 verified missing

Missing: OpenThreadToken, AdjustTokenPrivileges, LookupPrivilegeValue, GetTokenInformation, DuplicateTokenEx, ImpersonateLoggedOnUser, CreateRestrictedToken, LookupAccountSid, SetSecurityInfo, CryptEncrypt

- ✗ github `winehq/wine dlls/advapi32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/secur32`: gh api: gh: Not Found (HTTP 404)

## COM and shell · ~6 in bank · 10 verified missing

Missing: CoUninitialize, CoCreateGuid, CoGetClassObject, CoInitialize, CoSetProxyBlanket, SHGetFolderPath, SHFileOperation, SHCreateItemFromParsingName, SHBrowseForFolder, DragQueryFile

- ✗ github `winehq/wine dlls/ole32`: gh api: gh: Not Found (HTTP 404)
- ✗ github `winehq/wine dlls/shell32`: gh api: gh: Not Found (HTTP 404)

## kernel-mode (WDK) · ~48 in bank · 10 verified missing

Missing: IoCallDriver, IoCompleteRequest, IoBuildDeviceIoControlRequest, IoCreateFile, IoAllocateIrp, KeAcquireSpinLock, KeReleaseSpinLock, ExAllocatePoolWithTag, ExFreePoolWithTag, MmMapIoSpace

- ~ local `src/windows-driver-docs`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, ci pipeline, LICENSE CODE, windows driver docs pr, README, CONTRIBUTING
- ✓ url `https://learn.microsoft.com/en-us/windows-hardware/drivers/ddi/`: HTTP 200, 38764 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

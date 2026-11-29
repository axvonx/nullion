# Scope: Name a Windows API function
id: win32-api-function · by: claude (draft: the owner may veto any line)

A function that Microsoft documents as part of the Windows API: the Win32 functions exported by kernel32, user32, gdi32, advapi32, ole32, ws2_32, shell32 and the rest of the Windows SDK, plus the kernel-mode routines in the WDK. Counts by name, with or without its A or W suffix (CreateFile and CreateFileW are one answer). Judges go by what a programmer calling Windows would find in the Microsoft docs or headers, and the answer is the function's own name, not the DLL, the header or a type it uses.

## Sub-kinds
- files and I/O: CreateFileW, ReadFile, WriteFile, FindFirstFileW, DeviceIoControl
- memory: VirtualAlloc, HeapAlloc, MapViewOfFile, GlobalLock
- processes and threads: CreateProcessW, CreateThread, OpenProcess, CreateToolhelp32Snapshot, SuspendThread
- synchronization: WaitForSingleObject, EnterCriticalSection, WaitOnAddress, InterlockedCompareExchange
- windows and drawing (user32, gdi32): CreateWindowExW, MessageBoxW, BitBlt, TextOutW
- registry: RegOpenKeyExW, RegSetValueExW, RegDisablePredefinedCache
- networking (Winsock): WSAStartup, connect, getaddrinfo, WSAWaitForMultipleEvents
- security: AccessCheck, LogonUserW, OpenProcessToken
- COM and shell: CoCreateInstance, ShellExecuteW, SHGetKnownFolderPath
- kernel-mode (WDK): IoCreateDevice, ExAllocatePool2, ZwClose

## In
- Any documented Win32, Winsock, COM or shell function, including legacy and obsolete ones the docs still describe.
- The A and W forms of a function, and the plain name, all as the same answer.
- Documented WDK kernel-mode routines, including the Zw* ones (ZwClose, ZwCreateFile).

## Out
- Macros, constants and types: HANDLE, OVERLAPPED, MAX_PATH, INFINITE, WM_PAINT.
- Error codes and messages: ERROR_ACCESS_DENIED, E_FAIL, WM_* messages.
- Interface methods: IFileDialog::Show, ID3D11Device::CreateBuffer (the interface is the API, its methods are not named functions).
- Calls from other platforms: .NET methods (File.ReadAllText), PowerShell cmdlets (Get-ChildItem), Python ctypes wrappers.
- Native ntdll exports (NtCreateFile, RtlInitUnicodeString) that Microsoft does not document as Windows API.
- Undocumented or internal exports (ntdll's RtlpXxx, user32 internals) and Wine-only names.
- DLL names, API set names (api-ms-win-core-*), registry keys and command-line tools (sc.exe).

## Examples
- off-by-one: CreateFile, ReadFile, MessageBox, GetLastError
- npe: GetProcAddress, RegOpenKeyEx, CreateToolhelp32Snapshot, ShellExecute
- leak: VirtualAllocEx, HeapCreate, SHGetKnownFolderPath, CryptAcquireContext
- race: InterlockedCompareExchange, WaitOnAddress, SignalObjectAndWait, WSAWaitForMultipleEvents
- heisenbug: GetLargePageMinimum, SetThreadStackGuarantee, DeleteBoundaryDescriptor, RegDisablePredefinedCache

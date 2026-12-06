# Authority discovery: win32-api-function (Name a Windows API function)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://geoffchappell.com/studies/windows/win32/kernel32/api/index.htm: head 44/67, bank 47/122, 1952 list items. Geoff Chappell's master table of kernel32.dll exports across known Windows versions.
  - new to the bank (examples): Home, Feedback, Consult, Function, AcquireSRWLockExclusive, AcquireSRWLockShared, AcquireStateLock, ActivateActCtx, ActivateActCtxWorker, AddAtomA, AddAtomW, AddConsoleAliasA, AddConsoleAliasW, AddDllDirectory, AddIntegrityLabelToBoundaryDescriptor, AddLocalAlternateComputerNameA, AddLocalAlternateComputerNameW, AddRefActCtx, AddRefActCtxWorker, AddResourceAttributeAce
- ★ candidate https://mingw.googlesource.com/mingw-w64/+/94db02086fdb0d88c87a2f3292b6940ec8dd431e/mingw-w64-crt/lib64/kernel32.def: head 40/67, bank 42/122, 11 list items. MinGW-w64 kernel32.def module-definition file, a machine-readable list of kernel32.dll exported functions.
- · https://geoffchappell.com/studies/windows/win32/ntdll/api/index.htm: head 28/67, bank 44/122, 2733 list items. Geoff Chappell's master list of ntdll.dll exports (native API), covering x86, x64 and WoW64 builds.
- · https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/ntxxx-routines: head 14/67, bank 27/122, 115 list items. Microsoft's official index of the NtXxx Windows Native System Services routines.
- · https://learn.microsoft.com/windows/win32/apiindex/windows-api-list: head 1/67, bank 1/122, 313 list items. Microsoft's official Windows API list (the API index), covering Win32 functions as documented by Microsoft.
- · https://learn.microsoft.com/en-us/windows/win32/api/: head 0/67, bank 0/122, 79 list items. Root of Microsoft's Win32 API reference, which links the documented functions by header and module.

# Authority discovery: win32-api-function (Name a Windows API function)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://gist.github.com/herrcore/641742e1e32c30d8a85e90d332d3d5f8: head 67/67, bank 113/122, 31 list items. JSON gist of Windows DLL export names, derived from OALabs exports.json, which a script can ingest directly.
- · https://mingw.googlesource.com/mingw-w64/+/refs/heads/master/mingw-w64-crt/lib32/ntdll.def: head 28/67, bank 44/122, 11 list items. mingw-w64 export definition file for ntdll.dll. It lists every exported native API function (Nt*, Zw*, Rtl*, Ldr* and others).
- · https://geoffchappell.com/studies/windows/win32/ntdll/api/index.htm: head 28/67, bank 44/122, 2733 list items. Geoff Chappell's master index of NTDLL exports, covering the native API functions.
- · https://willus.com/mingw/colinp/win32/fn2lib/index.html: head 3/67, bank 3/122, 25 list items. Win32 library index by function name, mapping each Win32 function to the library that exports it.
- · https://learn.microsoft.com/windows/win32/apiindex/windows-api-list: head 1/67, bank 1/122, 313 list items. Official Microsoft Windows API index, listing the Win32 API reference content by technology area, with links to the function lists.
- · https://msdn.microsoft.com/de-de/library/aa383688.aspx: head 0/67, bank 0/122, 42 list items. Microsoft's 'Functions in Alphabetical Order' list of Win32 API functions. It is an older copy, but it is complete and easy to parse.

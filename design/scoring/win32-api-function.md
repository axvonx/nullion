# Scoring: win32-api-function (Name a Windows API function)

3421 answers (Bit Flip and Works on my machine left out); 45 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (0%) | 48 | 0 |
| npe | 292 (9%) | 321 | 0 |
| leak | 19 (1%) | 669 | 0 |
| race | 14 (0%) | 1130 | 0 |
| heisenbug | 3093 (90%) | 1253 | 0 |

Same tier as today: 1434/3421 (42%).

## Off-by-one (3)

MessageBox 5.1 [0c 1871q 0f 0s 3p], ShowWindow 5.0* [0c 56q 0f 0s 2p], Sleep 4.8 [0c 0q 0f 0s 0p]

## Null pointer exception (292)

GetLastError 4.1 [0c 87q 0f 0s 8p], CreateFile 4.1 [0c 472q 0f 0s 12p], DeleteFile 4.1 [0c 2120q 0f 0s 0p], SendMessage 4.1 [0c 951q 1f 0s 0p], LoadLibrary 4.0 [0c 561q 2f 4515s 18p], socket 4.0* [0c 0q 7f 0s 0p], ShellExecute 4.0 [0c 525q 0f 0s 6p], select 4.0* [0c 0q 0f 0s 0p], CreateProcess 3.9 [0c 617q 0f 0s 21p], ReadFile 3.7 [0c 2386q 0f 0s 0p], CreateThread 3.7 [0c 71q 0f 0s 7p], WriteFile 3.7 [0c 501q 0f 0s 0p], GetEnvironmentVariable 3.7 [0c 0q 0f 0s 0p], PostMessage 3.6 [0c 889q 0f 0s 0p], CopyFile 3.6 [0c 744q 0f 0s 0p], GetFileAttributes 3.5 [0c 0q 0f 0s 1p], CreateDirectory 3.5 [0c 193q 0f 0s 1p], SetEnvironmentVariable 3.5 [0c 0q 0f 0s 5p], CloseHandle 3.4 [0c 0q 0f 0s 6p], CreateWindowEx 3.4 [0c 88q 0f 0s 7p], GetCurrentProcess 3.4 [0c 0q 0f 0s 0p], GetProcAddress 3.4 [0c 109q 0f 0s 8p], GetMessage 3.3 [0c 49q 0f 0s 0p], ExitProcess 3.3 [0c 0q 0f 0s 2p], GetWindowText 3.3 [0c 0q 0f 0s 0p], GetUserName 3.3 [0c 0q 0f 0s 0p], closesocket 3.3 [0c 12q 0f 0s 0p], FindWindow 3.3 [0c 151q 0f 0s 2p], MoveFile 3.2 [0c 52q 1f 0s 0p], VirtualAlloc 3.2 [0c 65q 0f 0s 21p], FindFirstFile 3.1 [0c 0q 0f 0s 1p], SetTimer 3.1 [0c 0q 0f 0s 0p], GetTempPath 3.1 [0c 0q 0f 0s 0p], GetKeyState 3.1 [0c 0q 0f 0s 2p], GetLocalTime 3.1 [0c 0q 0f 0s 0p], GetCurrentProcessId 3.1 [0c 0q 0f 0s 0p], GetTickCount 3.1 [0c 33q 0f 0s 3p], SetCursorPos 3.1 [0c 0q 0f 0s 1p], LoadImage 3.0 [0c 179q 0f 0s 0p], SetCurrentDirectory 3.0 [0c 0q 0f 0s 0p], GetFileSize 3.0 [0c 0q 0f 0s 0p], SetFocus 3.0* [0c 436q 0f 0s 0p], recv 3.0* [0c 670q 2f 0s 0p], send 3.0* [0c 0q 1f 0s 0p], DrawText 3.0* [0c 342q 0f 0s 0p], accept 3.0* [0c 0q 0f 0s 0p], bind 3.0* [0c 0q 53f 0s 0p], listen 3.0* [0c 0q 3f 0s 0p], GetCurrentDirectory 3.0 [0c 0q 0f 0s 0p], GetSystemTime 3.0 [0c 0q 0f 0s 0p], KeWaitForSingleObject 3.0 [0c 0q 0f 0s 0p], CreateMutex 3.0 [0c 0q 0f 0s 1p], CreateFont 3.0 [0c 0q 0f 0s 0p], SetFileAttributes 2.9 [0c 0q 0f 0s 0p], WaitForSingleObject 2.9 [0c 87q 0f 0s 7p], setsockopt 2.9 [0c 143q 0f 0s 24p], TerminateProcess 2.9 [0c 0q 0f 0s 2p], HeapAlloc 2.9 [0c 28q 0f 0s 7p], GetModuleFileName 2.9 [0c 26q 0f 0s 0p], GetClipboardData 2.9 [0c 0q 0f 0s 0p] ...

## Memory leak (19)

SearchPath 2.0 [0c 129q 0f 0s 0p], InterlockedIncrement 2.0 [0c 34q 0f 0s 0p], CreateProcessAsUser 1.9 [0c 115q 0f 0s 2p], Polyline 1.9 [0c 1066q 0f 0s 0p], FindWindowEx 1.9 [0c 38q 0f 0s 1p], OpenThread 1.8 [0c 95q 0f 0s 0p], LockFile 1.7 [0c 112q 1f 0s 0p], HeapSize 1.7 [0c 131q 0f 0s 0p], ReadDirectoryChangesW 1.7 [0c 66q 0f 0s 3p], AlphaBlend 1.6 [0c 568q 0f 0s 0p], QueueUserWorkItem 1.6 [0c 37q 0f 0s 0p], gethostbyaddr 1.6 [0c 42q 0f 0s 0p], mciSendString 1.6 [0c 47q 0f 0s 0p], GetCaretPos 1.5 [0c 32q 0f 0s 0p], recvfrom 1.0* [0c 128q 0f 0s 6p], sendto 1.0* [0c 264q 0f 0s 0p], FloodFill 1.0* [0c 481q 0f 0s 0p], LoadModule 1.0* [0c 30q 0f 0s 0p], getaddrinfo 0.9 [0c 262q 0f 0s 71p]

## Race condition (14)

CreateBitmap 2.0 [0c 13q 0f 0s 0p], WSACleanup 1.9 [0c 12q 0f 0s 0p], StretchBlt 1.9 [0c 20q 0f 0s 1p], RtlCopyMemory 1.8 [0c 16q 0f 0s 0p], CreateDIBSection 1.7 [0c 19q 0f 0s 2p], SetDllDirectory 1.6 [0c 14q 0f 0s 0p], PathCombine 1.6 [0c 21q 0f 0s 0p], SetThreadAffinityMask 1.6 [0c 23q 0f 0s 1p], GetDIBits 1.5 [0c 26q 0f 0s 0p], inet_ntop 1.4 [0c 18q 0f 0s 4p], AnimateWindow 1.4 [0c 13q 0f 0s 0p], MiniDumpWriteDump 1.4 [0c 26q 0f 0s 0p], StretchDIBits 1.2 [0c 15q 0f 0s 0p], StartPage 1.0* [0c 29q 0f 0s 0p]

## Heisenbug (3093)

OpenClipboard 2.0 [0c 0q 0f 0s 0p], GetThreadContext 2.0 [0c 0q 0f 0s 1p], CompareString 2.0 [0c 0q 0f 0s 0p], WSARecv 2.0 [0c 0q 0f 0s 1p], GetFileAttributesEx 2.0 [0c 0q 0f 0s 1p], QueryPerformanceFrequency 2.0 [0c 0q 0f 0s 0p], SHGetFileInfo 2.0 [0c 0q 0f 0s 0p], CreateRectRgn 2.0 [0c 0q 0f 0s 0p], DuplicateHandle 2.0 [0c 0q 0f 0s 1p], GetWindowLongPtr 2.0 [0c 0q 0f 0s 2p], FindFirstFileEx 1.9 [0c 0q 0f 0s 0p], RtlMoveMemory 1.9 [0c 0q 0f 0s 0p], ClientToScreen 1.9 [0c 0q 0f 0s 0p], EndPaint 1.9 [0c 0q 0f 0s 0p], GetTokenInformation 1.9 [0c 0q 0f 0s 0p], MapVirtualKey 1.9 [0c 0q 0f 0s 0p], RegEnumKey 1.9 [0c 0q 0f 0s 0p], IsCharAlphaNumeric 1.9 [0c 0q 0f 0s 0p], RoundRect 1.9 [0c 7q 0f 0s 0p], GetDeviceCaps 1.9 [0c 0q 0f 0s 0p], CloseWindow 1.9 [0c 0q 0f 0s 0p], DefWindowProc 1.9 [0c 0q 0f 0s 2p], GetSystemTimeAsFileTime 1.9 [0c 0q 0f 0s 3p], PtInRect 1.9 [0c 0q 0f 0s 1p], GetProcessTimes 1.9 [0c 0q 0f 0s 1p], InternetOpen 1.9 [0c 0q 0f 0s 0p], CreateFile2 1.9 [0c 0q 0f 0s 2p], WritePrivateProfileString 1.9 [0c 0q 0f 0s 0p], ReadFileEx 1.9 [0c 0q 0f 0s 0p], IsWindows10OrGreater 1.9 [0c 0q 0f 0s 0p], CallWindowProc 1.9 [0c 0q 0f 0s 0p], AllocConsole 1.9 [0c 0q 0f 0s 3p], HeapDestroy 1.9 [0c 0q 0f 0s 0p], SHGetSpecialFolderPath 1.9 [0c 0q 0f 0s 0p], GetPriorityClass 1.9 [0c 0q 0f 0s 0p], GetProfileString 1.9 [0c 0q 0f 0s 0p], RegQueryInfoKey 1.9 [0c 0q 0f 0s 0p], SetComputerName 1.9 [0c 0q 0f 0s 0p], ioctlsocket 1.9 [0c 0q 0f 0s 0p], CopyFileEx 1.9 [0c 0q 0f 0s 0p], Process32Next 1.9 [0c 0q 0f 0s 0p], CreateProcessWithTokenW 1.9 [0c 0q 0f 0s 0p], inet_pton 1.9 [0c 0q 0f 0s 5p], FlashWindow 1.9 [0c 0q 0f 0s 0p], GlobalFree 1.9 [0c 0q 0f 0s 0p], Process32First 1.9 [0c 0q 0f 0s 0p], ClearEventLog 1.9 [0c 0q 0f 0s 0p], GetFileSecurity 1.9 [0c 0q 0f 0s 0p], getservbyname 1.9 [0c 0q 0f 0s 3p], VirtualAllocEx 1.9 [0c 0q 0f 0s 2p], IsWindowsVistaOrGreater 1.9 [0c 0q 0f 0s 0p], CreateToolhelp32Snapshot 1.9 [0c 0q 0f 0s 1p], EnumProcessModules 1.9 [0c 0q 0f 0s 0p], GlobalReAlloc 1.9 [0c 0q 0f 0s 0p], GetClassInfo 1.9 [0c 0q 0f 0s 0p], SetProcessDPIAware 1.9 [0c 0q 0f 0s 1p], DllUnregisterServer 1.9 [0c 0q 0f 0s 1p], MsgWaitForMultipleObjects 1.9 [0c 0q 0f 0s 0p], OpenFile 1.9 [0c 0q 0f 0s 0p], CloseServiceHandle 1.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

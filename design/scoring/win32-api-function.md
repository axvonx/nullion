# Scoring: win32-api-function (Name a Windows API function)

120 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 43 (36%) | 43 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 74 (62%) | 74 | 0 |

Same tier as today: 120/120 (100%).

## Off-by-one (2)

MessageBox 5.1 [0c 1871q 0f 0s 3p], Sleep 4.8 [0c 0q 0f 0s 0p]

## Null pointer exception (43)

GetLastError 4.1 [0c 87q 0f 0s 8p], CreateFile 4.1 [0c 472q 0f 0s 12p], SendMessage 4.1 [0c 951q 1f 0s 0p], LoadLibrary 4.0 [0c 561q 2f 4515s 18p], ShellExecute 4.0 [0c 525q 0f 0s 6p], CreateProcess 3.9 [0c 617q 0f 0s 21p], ReadFile 3.7 [0c 2386q 0f 0s 0p], CreateThread 3.7 [0c 71q 0f 0s 7p], WriteFile 3.7 [0c 501q 0f 0s 0p], CloseHandle 3.4 [0c 0q 0f 0s 6p], CreateWindowEx 3.4 [0c 43q 0f 0s 7p], GetProcAddress 3.4 [0c 109q 0f 0s 8p], GetMessage 3.3 [0c 49q 0f 0s 0p], closesocket 3.3 [0c 12q 0f 0s 0p], VirtualAlloc 3.2 [0c 65q 0f 0s 21p], FindFirstFile 3.1 [0c 0q 0f 0s 1p], KeWaitForSingleObject 3.0 [0c 0q 0f 0s 0p], WaitForSingleObject 2.9 [0c 87q 0f 0s 7p], HeapAlloc 2.9 [0c 28q 0f 0s 7p], OpenProcess 2.8 [0c 48q 0f 0s 3p], CreateEvent 2.8 [0c 0q 0f 0s 1p], SetEvent 2.8 [0c 0q 0f 0s 0p], ReadProcessMemory 2.7 [0c 202q 0f 0s 3p], WriteProcessMemory 2.7 [0c 0q 0f 0s 4p], BitBlt 2.7 [0c 167q 0f 0s 29p], TextOut 2.7 [0c 38q 0f 0s 0p], DeviceIoControl 2.6 [0c 116q 0f 0s 0p], MapViewOfFile 2.6 [0c 0q 0f 0s 1p], SetWindowsHookEx 2.5 [0c 246q 0f 0s 5p], CreateRemoteThread 2.5 [0c 45q 0f 0s 4p], LogonUser 2.4 [0c 0q 0f 0s 0p], RegOpenKeyEx 2.4 [0c 0q 0f 0s 0p], EnterCriticalSection 2.4 [0c 0q 0f 0s 2p], RegSetValueEx 2.4 [0c 0q 0f 0s 0p], CoCreateInstance 2.3 [0c 0q 0f 0s 1p], ShellExecuteEx 2.3 [0c 79q 0f 0s 1p], HeapCreate 2.3 [0c 0q 0f 0s 0p], WSAStartup 2.2 [0c 53q 0f 0s 1p], ResetEvent 2.1 [0c 3q 0f 0s 0p], OpenProcessToken 2.1 [0c 0q 0f 0s 0p], RegisterClassEx 2.1 [0c 0q 0f 0s 0p], KeSetEvent 2.1 [0c 0q 0f 0s 0p], connect 2.0* [0c 0q 0f 0s 0p]

## Memory leak (1)

getaddrinfo 0.9 [0c 262q 0f 0s 71p]

## Race condition (0)



## Heisenbug (74)

DuplicateHandle 2.0 [0c 0q 0f 0s 1p], VirtualAllocEx 1.9 [0c 0q 0f 0s 2p], CreateToolhelp32Snapshot 1.9 [0c 0q 0f 0s 1p], CoTaskMemFree 1.8 [0c 0q 0f 0s 1p], CoInitializeEx 1.8 [0c 0q 0f 0s 0p], RtlCopyMemory 1.8 [0c 0q 0f 0s 0p], ObDereferenceObject 1.8 [0c 0q 0f 0s 0p], WSASocket 1.7 [0c 0q 0f 0s 0p], SHGetKnownFolderPath 1.7 [0c 0q 0f 0s 1p], AccessCheck 1.7 [0c 0q 0f 0s 0p], GlobalLock 1.6 [0c 0q 0f 0s 0p], CryptAcquireContext 1.6 [0c 0q 0f 0s 0p], IoCreateDevice 1.5 [0c 0q 0f 0s 0p], PsGetCurrentProcess 1.5 [0c 0q 0f 0s 0p], KeClearEvent 1.5 [0c 0q 0f 0s 0p], KeInitializeEvent 1.4 [0c 0q 0f 0s 0p], KeWaitForMutexObject 1.4 [0c 0q 0f 0s 0p], OpenEvent 1.3 [0c 0q 0f 0s 0p], ExAllocatePool 1.3 [0c 0q 0f 0s 1p], InterlockedCompareExchange 1.3 [0c 0q 0f 0s 0p], GetOverlappedResult 1.3 [0c 5q 0f 0s 1p], QueueUserAPC 1.3 [0c 0q 0f 0s 6p], WSAIoctl 1.2 [0c 0q 0f 0s 0p], NtQueryInformationProcess 1.2 [0c 0q 0f 0s 1p], ZwCreateFile 1.2 [0c 0q 0f 0s 1p], RegisterWaitForSingleObject 1.2 [0c 0q 0f 0s 0p], AddDevice 1.1 [0c 0q 0f 0s 0p], IoIs32bitProcess 1.1 [0c 0q 0f 0s 0p], ObReferenceObject 1.1 [0c 0q 0f 0s 0p], SignalObjectAndWait 1.1 [0c 0q 0f 0s 1p], IoAttachDevice 1.1 [0c 0q 0f 0s 0p], ExFreePool 1.1 [0c 0q 0f 0s 0p], KeDelayExecutionThread 1.1 [0c 0q 0f 0s 0p], IoDeleteDevice 1.0 [0c 0q 0f 0s 0p], WSAWaitForMultipleEvents 1.0 [0c 0q 0f 0s 1p], ZwClose 1.0 [0c 0q 0f 0s 0p], ZwOpenKey 1.0 [0c 0q 0f 0s 0p], IoCreateSynchronizationEvent 0.9 [0c 0q 0f 0s 0p], IoDetachDevice 0.9 [0c 0q 0f 0s 0p], ObReferenceObjectByHandle 0.9 [0c 0q 0f 0s 0p], KeBugCheckEx 0.9 [0c 0q 0f 0s 0p], PsCreateSystemThread 0.9 [0c 0q 0f 0s 0p], ZwCreateKey 0.9 [0c 0q 0f 0s 0p], ExAllocatePool2 0.8 [0c 0q 0f 0s 1p], WaitOnAddress 0.7 [0c 0q 0f 0s 13p], IoOpenDeviceRegistryKey 0.7 [0c 0q 0f 0s 0p], ZwDeleteKey 0.7 [0c 0q 0f 0s 0p], IoReportDetectedDevice 0.7 [0c 0q 0f 0s 0p], IoCreateNotificationEvent 0.6 [0c 0q 0f 0s 0p], ZwQueryValueKey 0.6 [0c 0q 0f 0s 0p], ZwNotifyChangeKey 0.6 [0c 0q 0f 0s 0p], ZwQueryKey 0.6 [0c 0q 0f 0s 0p], ZwSetValueKey 0.5 [0c 0q 0f 0s 0p], GetLargePageMinimum 0.5 [0c 0q 0f 0s 0p], RegDisablePredefinedCache 0.5 [0c 0q 0f 0s 0p], ZwDeleteValueKey 0.5 [0c 0q 0f 0s 0p], ZwCreateDirectoryObject 0.4 [0c 0q 0f 0s 0p], WmiFireEvent 0.4 [0c 0q 0f 0s 0p], ZwOpenSymbolicLinkObject 0.4 [0c 0q 0f 0s 0p], RtlCheckRegistryKey 0.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

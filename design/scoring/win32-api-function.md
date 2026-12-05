# Scoring: win32-api-function (Name a Windows API function)

120 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 43 (36%) | 43 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 74 (62%) | 74 | 0 |

Same tier as today: 120/120 (100%).

## Off-by-one (2)

MessageBox 5.1 [0c 1871q 0f 0s], Sleep 4.8 [0c 0q 0f 0s]

## Null pointer exception (43)

GetLastError 4.1 [0c 87q 0f 0s], CreateFile 4.1 [0c 472q 0f 0s], SendMessage 4.1 [0c 951q 1f 0s], LoadLibrary 4.0 [0c 561q 2f 4515s], ShellExecute 4.0 [0c 525q 0f 0s], CreateProcess 3.9 [0c 617q 0f 0s], ReadFile 3.7 [0c 2386q 0f 0s], CreateThread 3.7 [0c 71q 0f 0s], WriteFile 3.7 [0c 501q 0f 0s], CloseHandle 3.4 [0c 0q 0f 0s], CreateWindowEx 3.4 [0c 43q 0f 0s], GetProcAddress 3.4 [0c 109q 0f 0s], GetMessage 3.3 [0c 49q 0f 0s], closesocket 3.3 [0c 12q 0f 0s], VirtualAlloc 3.2 [0c 65q 0f 0s], FindFirstFile 3.1 [0c 0q 0f 0s], KeWaitForSingleObject 3.0 [0c 0q 0f 0s], WaitForSingleObject 2.9 [0c 87q 0f 0s], HeapAlloc 2.9 [0c 28q 0f 0s], OpenProcess 2.8 [0c 48q 0f 0s], CreateEvent 2.8 [0c 0q 0f 0s], SetEvent 2.8 [0c 0q 0f 0s], ReadProcessMemory 2.7 [0c 202q 0f 0s], WriteProcessMemory 2.7 [0c 0q 0f 0s], BitBlt 2.7 [0c 167q 0f 0s], TextOut 2.7 [0c 38q 0f 0s], DeviceIoControl 2.6 [0c 116q 0f 0s], MapViewOfFile 2.6 [0c 0q 0f 0s], SetWindowsHookEx 2.5 [0c 246q 0f 0s], CreateRemoteThread 2.5 [0c 45q 0f 0s], LogonUser 2.4 [0c 0q 0f 0s], RegOpenKeyEx 2.4 [0c 0q 0f 0s], EnterCriticalSection 2.4 [0c 0q 0f 0s], RegSetValueEx 2.4 [0c 0q 0f 0s], CoCreateInstance 2.3 [0c 0q 0f 0s], ShellExecuteEx 2.3 [0c 79q 0f 0s], HeapCreate 2.3 [0c 0q 0f 0s], WSAStartup 2.2 [0c 53q 0f 0s], ResetEvent 2.1 [0c 3q 0f 0s], OpenProcessToken 2.1 [0c 0q 0f 0s], RegisterClassEx 2.1 [0c 0q 0f 0s], KeSetEvent 2.1 [0c 0q 0f 0s], connect 2.0* [0c 0q 0f 0s]

## Memory leak (1)

getaddrinfo 0.9 [0c 262q 0f 0s]

## Race condition (0)



## Heisenbug (74)

DuplicateHandle 2.0 [0c 0q 0f 0s], VirtualAllocEx 1.9 [0c 0q 0f 0s], CreateToolhelp32Snapshot 1.9 [0c 0q 0f 0s], CoTaskMemFree 1.8 [0c 0q 0f 0s], CoInitializeEx 1.8 [0c 0q 0f 0s], RtlCopyMemory 1.8 [0c 0q 0f 0s], ObDereferenceObject 1.8 [0c 0q 0f 0s], WSASocket 1.7 [0c 0q 0f 0s], SHGetKnownFolderPath 1.7 [0c 0q 0f 0s], AccessCheck 1.7 [0c 0q 0f 0s], GlobalLock 1.6 [0c 0q 0f 0s], CryptAcquireContext 1.6 [0c 0q 0f 0s], IoCreateDevice 1.5 [0c 0q 0f 0s], PsGetCurrentProcess 1.5 [0c 0q 0f 0s], KeClearEvent 1.5 [0c 0q 0f 0s], KeInitializeEvent 1.4 [0c 0q 0f 0s], KeWaitForMutexObject 1.4 [0c 0q 0f 0s], OpenEvent 1.3 [0c 0q 0f 0s], ExAllocatePool 1.3 [0c 0q 0f 0s], InterlockedCompareExchange 1.3 [0c 0q 0f 0s], GetOverlappedResult 1.3 [0c 5q 0f 0s], QueueUserAPC 1.3 [0c 0q 0f 0s], WSAIoctl 1.2 [0c 0q 0f 0s], NtQueryInformationProcess 1.2 [0c 0q 0f 0s], ZwCreateFile 1.2 [0c 0q 0f 0s], RegisterWaitForSingleObject 1.2 [0c 0q 0f 0s], AddDevice 1.1 [0c 0q 0f 0s], IoIs32bitProcess 1.1 [0c 0q 0f 0s], ObReferenceObject 1.1 [0c 0q 0f 0s], SignalObjectAndWait 1.1 [0c 0q 0f 0s], IoAttachDevice 1.1 [0c 0q 0f 0s], ExFreePool 1.1 [0c 0q 0f 0s], KeDelayExecutionThread 1.1 [0c 0q 0f 0s], IoDeleteDevice 1.0 [0c 0q 0f 0s], WSAWaitForMultipleEvents 1.0 [0c 0q 0f 0s], ZwClose 1.0 [0c 0q 0f 0s], ZwOpenKey 1.0 [0c 0q 0f 0s], IoCreateSynchronizationEvent 0.9 [0c 0q 0f 0s], IoDetachDevice 0.9 [0c 0q 0f 0s], ObReferenceObjectByHandle 0.9 [0c 0q 0f 0s], KeBugCheckEx 0.9 [0c 0q 0f 0s], PsCreateSystemThread 0.9 [0c 0q 0f 0s], ZwCreateKey 0.9 [0c 0q 0f 0s], ExAllocatePool2 0.8 [0c 0q 0f 0s], WaitOnAddress 0.7 [0c 0q 0f 0s], IoOpenDeviceRegistryKey 0.7 [0c 0q 0f 0s], ZwDeleteKey 0.7 [0c 0q 0f 0s], IoReportDetectedDevice 0.7 [0c 0q 0f 0s], IoCreateNotificationEvent 0.6 [0c 0q 0f 0s], ZwQueryValueKey 0.6 [0c 0q 0f 0s], ZwNotifyChangeKey 0.6 [0c 0q 0f 0s], ZwQueryKey 0.6 [0c 0q 0f 0s], ZwSetValueKey 0.5 [0c 0q 0f 0s], GetLargePageMinimum 0.5 [0c 0q 0f 0s], RegDisablePredefinedCache 0.5 [0c 0q 0f 0s], ZwDeleteValueKey 0.5 [0c 0q 0f 0s], ZwCreateDirectoryObject 0.4 [0c 0q 0f 0s], WmiFireEvent 0.4 [0c 0q 0f 0s], ZwOpenSymbolicLinkObject 0.4 [0c 0q 0f 0s], RtlCheckRegistryKey 0.4 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

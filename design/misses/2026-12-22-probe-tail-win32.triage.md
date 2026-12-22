# Missed-guess triage: 2026-12-22-probe-tail-win32.md (2026-12-22)

## win32-api-function · Name a Windows API function

- AcceptEx (×1): **to the Inbox** as AcceptEx (leak): Winsock extension function exported by mswsock.dll and documented by Microsoft.
- AlphaBlend (×1): **to the Inbox** as AlphaBlend (leak): GDI function exported by msimg32.dll and documented by Microsoft.
- ExAllocatePoolWithTag (×1): **to the Inbox** as ExAllocatePoolWithTag (race): Native kernel export of ntoskrnl.exe, documented in the Windows Driver Kit.
- ExInitializeResourceLite (×1): **to the Inbox** as ExInitializeResourceLite (heisenbug): Native kernel export of ntoskrnl.exe, documented in the Windows Driver Kit.
- IoBuildDeviceIoControlRequest (×1): **to the Inbox** as IoBuildDeviceIoControlRequest (heisenbug): Native kernel export of ntoskrnl.exe, documented in the Windows Driver Kit.
- KeQueryPerformanceCounter (×1): **to the Inbox** as KeQueryPerformanceCounter (race): Native kernel export of ntoskrnl.exe, documented in the Windows Driver Kit.
- ProbeForRead (×1): **to the Inbox** as ProbeForRead (heisenbug): Native kernel routine exported by ntoskrnl.exe and documented in the Windows Driver Kit.

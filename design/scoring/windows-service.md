# Scoring: windows-service (Name a Windows service)

63 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (5%) | 5 | 0 |
| npe | 35 (56%) | 11 | 0 |
| leak | 4 (6%) | 15 | 0 |
| race | 0 (0%) | 20 | 0 |
| heisenbug | 21 (33%) | 12 | 0 |

Same tier as today: 21/63 (33%).

## Off-by-one (3)

Task Scheduler 5.0* [0c 8164q 2f 0s 0p], Windows Update 5.0 [0c 3321q 0f 0s 0p], Windows Firewall 4.5 [0c 1471q 1f 0s 0p]

## Null pointer exception (35)

Microsoft Defender Antivirus Service 4.2 [0c 627q 0f 0s 0p], Print Spooler 4.2 [0c 58q 0f 0s 0p], Event Log 4.0 [0c 2312q 14f 0s 0p], Windows Audio 3.5 [0c 130q 0f 0s 0p], DHCP Client 3.4 [0c 5380q 32f 0s 0p], Remote Desktop Services 3.3 [0c 968q 0f 0s 0p], Remote Procedure Call 3.2 [0c 0q 0f 0s 0p], Windows Search 3.1 [0c 723q 0f 0s 0p], Windows Management Instrumentation 3.0 [0c 0q 0f 0s 0p], Windows Installer 3.0 [0c 9463q 1f 0s 0p], DNS Client 2.9 [0c 9q 0f 0s 0p], Security Center 2.9 [0c 45q 0f 0s 0p], Server 2.9 [0c 0q 0f 0s 0p], Plug and Play 2.8 [0c 62q 0f 0s 0p], Windows Time 2.8 [0c 47q 0f 0s 0p], Active Directory Domain Services 2.7 [0c 0q 0f 0s 0p], World Wide Web Publishing Service 2.6 [0c 0q 0f 0s 0p], Messenger 2.6 [0c 0q 1f 0s 0p], Background Intelligent Transfer Service 2.6 [0c 3640q 1f 0s 0p], Remote Registry 2.5 [0c 57q 0f 0s 0p], Telnet 2.5 [0c 3502q 0f 0s 0p], Windows Error Reporting Service 2.4 [0c 252q 0f 0s 0p], Volume Shadow Copy 2.4 [0c 182q 0f 0s 0p], Internet Connection Sharing 2.3 [0c 26q 1f 0s 0p], WLAN AutoConfig 2.3 [0c 0q 0f 0s 0p], Netlogon 2.3 [0c 45q 0f 0s 0p], Windows Backup 2.2 [0c 350q 0f 0s 0p], SysMain 2.2 [0c 31q 1f 0s 0p], Cryptographic Services 2.2 [0c 0q 0f 0s 0p], BitLocker Drive Encryption Service 2.2 [0c 1244q 0f 0s 0p], Windows Remote Management 2.2 [0c 770q 0f 0s 0p], Indexing Service 2.1 [0c 72q 0f 0s 0p], Workstation 2.1 [0c 82q 0f 0s 0p], Wireless Zero Configuration 2.1 [0c 0q 0f 0s 0p], Fax 2.0* [0c 0q 0f 0s 0p]

## Memory leak (4)

Distributed Transaction Coordinator 1.8 [0c 441q 0f 0s 0p], OpenSSH Authentication Agent 1.5 [0c 957q 0f 0s 0p], Encrypting File System 1.4 [0c 97q 0f 0s 0p], Virtual Disk 1.4 [0c 142q 0f 0s 0p]

## Race condition (0)



## Heisenbug (21)

Group Policy Client 2.0 [0c 0q 0f 0s 0p], Remote Access Connection Manager 1.8 [0c 0q 0f 0s 0p], Computer Browser 1.8 [0c 0q 0f 0s 0p], SSDP Discovery 1.7 [0c 0q 0f 0s 0p], DCOM Server Process Launcher 1.7 [0c 0q 0f 0s 0p], File Replication Service 1.7 [0c 0q 0f 0s 0p], Network List Service 1.7 [0c 0q 0f 0s 0p], Windows Image Acquisition 1.6 [0c 0q 0f 0s 0p], Logical Disk Manager 1.5 [0c 0q 0f 0s 0p], System Event Notification Service 1.5 [0c 7q 0f 0s 0p], ClipBook 1.4 [0c 0q 1f 0s 0p], Secondary Logon 1.3 [0c 0q 0f 0s 0p], Windows Push Notifications System Service 1.3 [0c 0q 0f 0s 0p], Simple TCP/IP Services 1.3 [0c 0q 0f 0s 0p], Link-Layer Topology Discovery Mapper 1.2 [0c 0q 0f 0s 0p], Application Layer Gateway Service 1.2 [0c 0q 0f 0s 0p], Windows Connection Manager 1.2 [0c 0q 0f 0s 0p], Shell Hardware Detection 1.0 [0c 0q 0f 0s 0p], Power 1.0* [0c 0q 1f 77s 0p], NetDDE 1.0 [0c 0q 1f 0s 0p], TPM Base Services 0.9 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

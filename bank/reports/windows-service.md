# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Windows, service.

## windows-service

52 candidates; 31 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Task Scheduler | 27 | 2581 | 2845 | 1.00 | off-by-one | counts | npe | — |
| Server ⚠ counts said off-by-one | 65 | 941 | 2840 | 1.00 | leak | judge (override) | leak | — |
| Computer Browser ⚠ counts said npe | 0 | 78 | 282 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Plug and Play | 2 | 22 | 150 | 0.78 | npe | counts | leak | — |
| Workstation | 2 | 27 | 45 | 0.71 | npe | counts | leak | — |
| Messenger ⚠ counts said npe | 1 | 21 | 26 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Event Log | 0 | 22 | 58 | 0.58 | npe | counts | off-by-one | — |
| Windows Search | 0 | 29 | 22 | 0.53 | leak | counts | npe | — |
| Remote Procedure Call ⚠ counts said leak | 1 | 8 | 26 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| Indexing Service ⚠ counts said leak | 0 | 22 | 15 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Windows Time ⚠ counts said leak | 0 | 20 | 16 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| Windows Update ⚠ counts said leak | 0 | 7 | 17 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| BitLocker Drive Encryption Service | 4 | 0 | 4 | 0.31 | race | judge | race | — |
| Windows Audio | 0 | 3 | 4 | 0.24 | leak | judge | leak | — |
| Telnet | 0 | 2 | 6 | 0.24 | race | judge | race | — |
| Windows Management Instrumentation | 2 | 1 | 0 | 0.20 | leak | judge | leak | — |
| Windows Firewall | 0 | 4 | 1 | 0.20 | npe | judge | npe | — |
| Remote Desktop Services | 0 | 4 | 1 | 0.20 | leak | judge | leak | — |
| Windows Installer | 1 | 2 | 0 | 0.19 | leak | judge | leak | — |
| Encrypting File System | 0 | 1 | 3 | 0.16 | race | judge | race | — |
| Microsoft Defender Antivirus Service | 0 | 0 | 4 | 0.11 | npe | judge | npe | — |
| Virtual Disk | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Logical Disk Manager | 1 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| DNS Client | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Application Layer Gateway Service | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| DCOM Server Process Launcher | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Windows Error Reporting Service | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| DHCP Client ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Netlogon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Secondary Logon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Simple TCP/IP Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WLAN AutoConfig ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Background Intelligent Transfer Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Multimedia Class Scheduler Service | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Volume Shadow Copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wireless Zero Configuration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Connection Sharing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Link-Layer Topology Discovery Mapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Transaction Coordinator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| File Replication Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Remote Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Image Acquisition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Push Notifications System Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SSDP Discovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Connection Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Network List Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| System Event Notification Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenSSH Authentication Agent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TPM Base Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remote Access Connection Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Group Policy Client ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shell Hardware Detection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Computer Browser (counts said npe, now heisenbug), Remote Procedure Call (counts said leak, now off-by-one), Server (counts said off-by-one, now leak), Windows Time (counts said leak, now off-by-one), Windows Update (counts said leak, now off-by-one), Messenger (counts said npe, now heisenbug), Indexing Service (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## windows-service
_Name a Windows service_

Works on my machine:
- [ ] Messenger
- [ ] Netlogon
- [ ] Secondary Logon
- [ ] Indexing Service
- [ ] Telnet
- [ ] other: 

Bit Flip:
- [ ] Simple TCP/IP Services
- [ ] Multimedia Class Scheduler Service
- [ ] Link-Layer Topology Discovery Mapper
- [ ] Application Layer Gateway Service
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 1 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 81 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## windows-service
_Name a Windows service_

Works on my machine:
- [ ] Messenger
- [ ] Netlogon
- [ ] Secondary Logon
- [ ] Indexing Service
- [ ] Telnet
- [ ] other: 

Bit Flip:
- [ ] Simple TCP/IP Services
- [ ] Multimedia Class Scheduler Service
- [ ] Link-Layer Topology Discovery Mapper
- [ ] Application Layer Gateway Service
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 1 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 13 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 64 -> 64 (0 added). Scope: existing.
- Head recall (probe of 66): 37 -> 37 playable. Still missed (no source names them; add by hand if they belong): Windows Event Collector, COM+ Event System, Network Connections, Network Location Awareness, TCP/IP NetBIOS Helper, WinHTTP Web Proxy Auto-Discovery Service, Function Discovery Resource Publication, Peer Name Resolution Protocol, Security Accounts Manager, Credential Manager, Smart Card, Application Identity, Application Information, Certificate Propagation, Windows Biometric Service, Software Protection, Windows Modules Installer, Disk Defragmenter, Delivery Optimization, Diagnostic Policy Service, Xbox Live Auth Manager, Bluetooth Support Service, Themes, Clipboard User Service, Windows Audio Endpoint Builder, Connected Devices Platform Service, Windows Font Cache Service, Alerter, Telephony.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Windows components, Windows communication and services, Windows services, reactos/reactos/base/services.
- Cost: 1 calls, 6,007 tokens in, 9,619 out; 39 s wall (memory 37s, sources 3s).

### Added, by tier

## windows-service
_Name a Windows service_

Works on my machine:
- [ ] Messenger
- [ ] Netlogon
- [ ] Secondary Logon
- [ ] Indexing Service
- [ ] Telnet
- [ ] other: 

Bit Flip:
- [ ] Simple TCP/IP Services
- [ ] Multimedia Class Scheduler Service
- [ ] Link-Layer Topology Discovery Mapper
- [ ] Application Layer Gateway Service
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 1 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 87 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## windows-service
_Name a Windows service_

Works on my machine:
- [ ] Messenger
- [ ] Netlogon
- [ ] Secondary Logon
- [ ] Indexing Service
- [ ] Telnet
- [ ] other: 

Bit Flip:
- [ ] Simple TCP/IP Services
- [ ] Multimedia Class Scheduler Service
- [ ] Link-Layer Topology Discovery Mapper
- [ ] Application Layer Gateway Service
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 1 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 43 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (266): User Profile Service, System Events Broker, Background Tasks Infrastructure Service, Application Information, COM+ Event System, Windows Event Collector, Network Location Awareness, Routing and Remote Access, Network Connections, TCP/IP NetBIOS Helper, DHCP Server, DNS Server, Function Discovery Resource Publication, IP Helper, Alerter, Security Accounts Manager, Credential Manager, Kerberos Key Distribution Center, Smart Card, Windows Biometric Service, Microsoft Defender Antivirus Network Inspection Service, Windows Defender Advanced Threat Protection Service, Certificate Propagation, Windows Modules Installer, Update Orchestrator Service, Delivery Optimization, Disk Defragmenter, Diagnostic Policy Service, Windows Medic Service, Software Protection, Performance Logs and Alerts, Microsoft Software Shadow Copy Provider, Storage Service, Windows Insider Service, Xbox Live Auth Manager, Bluetooth Support Service, Clipboard User Service, Xbox Live Game Save, Xbox Accessory Management Service, Windows Audio Endpoint Builder, Themes, Print Workflow, Touch Keyboard and Handwriting Panel Service, Geolocation Service, Connected Devices Platform Service, Remote Desktop Configuration, Telephony, Downloaded Maps Manager, Windows Mobile Hotspot Service, Human Interface Device Service, Program Compatibility Assistant Service, Windows Camera Frame Server, Remote Access Auto Connection Manager, Fast User Switching Compatibility, Help and Support, NT LM Security Support Provider, Uninterruptible Power Supply, Removable Storage, Distributed Link Tracking Client, IPsec Policy Agent, Smart Card Helper, Windows Firewall/Internet Connection Sharing (ICS), COM+ System Application, Windows Process Activation Service, Windows Font Cache Service, UPnP Device Host, Secure Socket Tunneling Protocol Service, WinHTTP Web Proxy Auto-Discovery Service, Peer Name Resolution Protocol, Windows Update Medic Service, Windows Store Service, Offline Files, Xbox Live Networking Service, Connected User Experiences and Telemetry, Parental Controls, Sensor Service, Windows Media Center Scheduler Service, Network DDE DSDM, Terminal Services Session Directory, Windows Media Player Network Sharing Service, Remote Storage Engine, Portable Media Serial Number Service, Message Queuing, AVCTP Service, ActiveX Installer, Agent Activation Runtime, AllJoyn Router Service, App Readiness, AppX Deployment Service, Application Identity, Application Management, AssignedAccessManager Service, Auto Time Zone Updater, Base Filtering Engine, Block Level Backup Engine Service, Bluetooth Audio Gateway Service, Bluetooth User Support Service, BranchCache, CNG Key Isolation, Capability Access Manager Service, Capture Service, Cellular Time, Client License Service, Cloud Backup and Restore Service, Connected Devices Platform User Service, Contact Data, CscService, DPS, Data Sharing Service, Data Usage, DevQuery Background Discovery Broker, Device Association Broker, Device Association Service, Device Install Service, Device Management Enrollment Service, Device Setup Manager, DevicesFlowUserSvc, Diagnostic Execution Service, Diagnostic System Host, Display Enhancement Service, Display Policy Service, Embedded Mode, Enterprise App Management Service, EventSystem, Extensible Authentication Protocol, FDResPub, File History Service, FontCache, FontCache3.0.0.0, Function Discovery Provider Host, GameDVR and Broadcast User Service, GraphicsPerfSvc, HV Host Service, HomeGroupProvider, Hyper-V Data Exchange Service, Hyper-V Guest Service Interface, Hyper-V Guest Shutdown Service, Hyper-V Heartbeat Service, Hyper-V PowerShell Direct Service, Hyper-V Remote Desktop Virtualization Service, Hyper-V Time Synchronization Service, Hyper-V Volume Shadow Copy Requestor, IKE and AuthIP IPsec Keying Modules, IP Translation Configuration Service, IPBusEnum, KeyIso, KtmRm for Distributed Transaction Coordinator, Language Experience Service, Local Profile Assistance Service, Local Session Manager, Mcx2Svc, Messaging Service, Microsoft Account Sign-in Assistant, Microsoft App-V Client, Microsoft Passport, Microsoft Passport Container, Microsoft Storage Spaces SMP, Microsoft Store Install Service, Microsoft Windows SMS Router Service, Microsoft iSCSI Initiator Service, Natural Authentication, Net.Tcp Port Sharing Service, Netman, Network Connected Devices Auto-Setup, Network Connection Broker, Network Connectivity Assistant, Network Setup Service, Network Store Interface Service, PNRP Machine Name Publication Service, PNRPsvc, Payments and NFC/SE Manager, PcaSvc, Peer Networking Grouping, Peer Networking Identity Manager, PeerDistSvc, PerfHost, Performance Counter DLL Host, Performance Logs & Alerts, Phone Service, PolicyAgent, Portable Device Enumerator Service, Printer Extensions and Notifications, ProfSvc, ProtectedStorage, Quality Windows Audio Video Experience, Radio Management Service, RasAuto, Recommended Troubleshooting Service, Remote Procedure Call (RPC) Locator, RemoteAccess, Retail Demo Service, RpcEptMapper, SCardSvr, SDRSVC, SNMP Trap, Sensor Data Service, Sensor Monitoring Service, SessionEnv, Shared PC Account Manager, Smart Card Device Enumeration Service, Smart Card Removal Policy, Spatial Data Service, Spot Verifier, SstpSvc, State Repository Service, Still Image Acquisition Events, StorSvc, Storage Tiers Management, Sync Host, System Guard Runtime Monitor Broker, TabletInputService, TrkWks, TrustedInstaller, UI0Detect, Udk User Service, UmRdpService, User Data Access, User Data Storage, User Experience Virtualization Service, User Manager, UxSms, Volumetric Audio Compositor Service, WMI Performance Adapter, WMPNetworkSvc, WPCSvc, WPDBusEnum, WWAN AutoConfig, WalletService, WarpJITSvc, WatAdminSvc, WbioSrvc, WcsPlugInService, WdiServiceHost, WdiSystemHost, Web Account Manager, WebClient, Wecsvc, Wi-Fi Direct Services Connection Manager Service, WinHttpAutoProxySvc, Windows Connect Now - Config Registrar, Windows Encryption Provider Host Service, Windows License Manager Service, Windows Perception Service, Windows Perception Simulation Service, Windows Push Notifications User Service, Windows PushToInstall Service, Wired AutoConfig, Work Folders, defragsvc, dot3svc, ehRecvr, ehSched, fdPHost, hidserv, hkmsvc, iphlpsvc, lmhosts, napagent, nsi, p2pimsvc, p2psvc, pla, sppsvc, swprv, Problem Reports and Solutions Control Panel Support, Windows Driver Foundation - User-mode Driver Framework.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/windows-service.md: 3.
- Left for you in the Inbox: 32 (32 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:00 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Optimize drives (Optimize Drives is the defrag UI/tool and a scheduled task; the underlying service is 'Optimize drives' (defragsvc) display name is actually 'Optimize drives' in services.msc, but unsure it counts; known service defragsvc exists with display name 'Optimize drives'. Treat as real but the tier is too deep: Race is plausible.))

- Accepted into their suggested tiers as (auto), no source names them (25): RPC Endpoint Mapper, Windows Management Service, Windows Security Service, Time Broker, AeLookupSvc, AppIDSvc, AppMgmt, Appinfo, AudioEndpointBuilder, BFE, COMSysApp, CertPropSvc, EapHost, IKEEXT, KtmRm, MSiSCSI, NetTcpPortSharing, PNRPAutoReg, QWAVE, RpcLocator, SCPolicySvc, SensrSvc, WwanSvc, Core Messaging, Thread Ordering Server.
- Folded into an existing answer as an alias (5): NlaSvc -> Network Location Awareness, SamSs -> Security Accounts Manager, TapiSrv -> Telephony, VaultSvc -> Credential Manager, bthserv -> Bluetooth Support Service.
- Rejected to design/inbox-rejected/windows-service.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: DHCP Server (This is the DHCP Server role, installed separately on Windows Server (the service is DHCPServer). Server roles are out of scope, and the Wikipedia hit is for the protocol, not a service.).

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/windows-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Multimedia Class Scheduler Service; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 50, pass B kept 46 of 701 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | PASS | head 35/35 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 135/138 (98%); 3 Inbox-only, 0 added to the Inbox; misses: Core Messaging, Time Broker, Distributed File System Replication, Net Logon legacy, Security Center legacy (design/recall/windows-service-probe.md) |
| link coverage | WARN | 35/331 answers have an article (0 found now) (11%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 331 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 36 | 36 |
| Memory leak | 62 | 62 |
| Race condition | 133 | 133 |
| Heisenbug | 96 | 96 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 11 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/windows-service.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Multimedia Class Scheduler Service**: cautionary: In Windows Vista, MMCSS throttled network throughput to about 10,000 packets per second during media playback, a bug Mark Russinovich publicly explained in 2007.
- **Works on my machine: none**: No candidate is a sincere answer for nobody with a nameable in-joke reputation: Messenger, Telnet and Indexing Service are obvious or textbook picks, while Netlogon and Secondary Logon are just mid-depth admin knowledge.

Contenders:

- Bit Flip: Messenger: cautionary: Spammers abused the Messenger service to put net send pop-up ads on internet-exposed PCs, so Microsoft disabled it by default in Windows XP SP2.
- Bit Flip: Computer Browser: oddity: Windows PCs held 'browser elections' over the network to decide which machine became the master browser that kept the list of computers on the LAN.
- Works on my machine: Messenger: The pop-up spam service (net send) is the famous removed service, but ordinary players who know it would type it sincerely, so it likely fails the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## windows-service
_Name a Windows service_

Works on my machine:
- [ ] Messenger
- [ ] Netlogon
- [ ] Secondary Logon
- [ ] Indexing Service
- [ ] Telnet
- [ ] other: 

Bit Flip:
- [ ] Simple TCP/IP Services
- [ ] Multimedia Class Scheduler Service
- [ ] Link-Layer Topology Discovery Mapper
- [ ] Application Layer Gateway Service
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 1 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 26 |
| aliases | done | 140 |
| recall | done | 57 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 1 |
| report | running |  |

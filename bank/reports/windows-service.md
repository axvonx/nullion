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

## Pipeline report

Generated 2026-12-06 08:55 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 19/28 well-known probe answers playable (68%, bar 80% for claude-sonnet-5-5); all depths 55/122 (45%); 66 Inbox-only, 1 added to the Inbox; misses: RPC Endpoint Mapper, User Profile Service, System Events Broker, Background Tasks Infrastructure Service, Windows Managem**

Needs a human look:
- scripts/bank/plans/windows-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Multimedia Class Scheduler Service; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 50, pass B kept 46 of 701 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | FAIL | head 19/28 well-known probe answers playable (68%, bar 80% for claude-sonnet-5-5); all depths 55/122 (45%); 66 Inbox-only, 1 added to the Inbox; misses: RPC Endpoint Mapper, User Profile Service, System Events Broker, Background Tasks Infrastructure Service, Windows Management Service, Application Information, COM+ Event System, Windows Event Collector, Network Location Awareness, Routing and Remote Access, Network Connections, TCP/IP NetBIOS Helper ... (design/recall/windows-service-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 64 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 15 | 15 |
| Race condition | 20 | 20 |
| Heisenbug | 12 | 12 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 67.

Source gaps (report only, adopting a source is the owner's call): 73 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/windows-service.md).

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
| aliases | done | 9 |
| recall | failed | 13 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

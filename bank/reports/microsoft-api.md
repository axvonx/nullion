# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Microsoft, Windows, .NET, DirectX, Win32.

## microsoft-api

136 candidates; 78 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| .NET | 1916 | 36259 | 15625 | 1.00 | off-by-one | counts | off-by-one | — |
| .NET Remoting ⚠ counts said off-by-one | 19 | 644 | 546 | 1.00 | race | judge (override) | race | — |
| .NET Framework | 0 | 171 | 153 | 0.80 | npe | counts | npe | — |
| .NET Gadgeteer ⚠ counts said npe | 13 | 10 | 11 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| Win32 | 3 | 24 | 13 | 0.56 | npe | counts | off-by-one | — |
| ASP.NET | 0 | 65 | 14 | 0.54 | leak | counts | npe | — |
| DirectX ⚠ counts said leak | 1 | 21 | 8 | 0.47 | off-by-one | judge (override) | off-by-one | — |
| Win32s ⚠ counts said leak | 2 | 16 | 6 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| WinG ⚠ counts said leak | 0 | 12 | 19 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| ML.NET | 0 | 9 | 5 | 0.32 | heisenbug | judge | heisenbug | — |
| Microsoft Detours | 0 | 4 | 10 | 0.32 | race | counts | heisenbug | — |
| Infer.NET | 0 | 12 | 3 | 0.31 | race | counts | heisenbug | — |
| Windows Forms | 0 | 3 | 9 | 0.29 | leak | judge | leak | — |
| Common Language Runtime | 0 | 8 | 2 | 0.26 | leak | judge | leak | — |
| Entity Framework | 0 | 7 | 1 | 0.22 | leak | judge | leak | — |
| Winsock | 1 | 3 | 1 | 0.22 | leak | judge | leak | — |
| ASP.NET MVC | 0 | 4 | 2 | 0.21 | leak | judge | leak | — |
| ADO.NET ⚠ counts said heisenbug | 0 | 13 | 0 | 0.21 | leak | judge (override) | leak | — |
| Roslyn | 0 | 2 | 3 | 0.20 | heisenbug | judge | heisenbug | — |
| ActiveX | 0 | 3 | 2 | 0.19 | leak | judge | leak | — |
| Microsoft XNA | 0 | 5 | 1 | 0.19 | race | judge | race | — |
| ASP.NET Core | 0 | 3 | 1 | 0.16 | leak | judge | leak | — |
| Windows Communication Foundation | 0 | 6 | 0 | 0.15 | leak | judge | leak | — |
| Windows Workflow Foundation | 0 | 6 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Component Object Model | 0 | 2 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| DirectX Raytracing | 0 | 2 | 1 | 0.14 | race | judge | race | — |
| Windows Management Instrumentation | 2 | 1 | 0 | 0.14 | leak | judge | leak | — |
| DCOM | 0 | 4 | 0 | 0.13 | race | judge | race | — |
| Microsoft UI Automation | 0 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| Parallel Extensions | 0 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| Windows Runtime | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| Orleans | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| .NET Micro Framework | 0 | 3 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Microsoft Silverlight | 0 | 3 | 0 | 0.11 | race | judge | race | — |
| Windows Presentation Foundation | 0 | 3 | 0 | 0.11 | off-by-one | judge | off-by-one | — |
| Common Language Infrastructure | 0 | 3 | 0 | 0.11 | race | judge | race | — |
| ASP.NET AJAX | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Windows Driver Model | 0 | 2 | 0 | 0.09 | race | judge | race | — |
| Microsoft Transaction Server | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| COM Structured Storage | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| DirectInput | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Windows Driver Frameworks | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Microsoft Speech API | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Microsoft Sync Framework | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Language Integrated Query | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Blazor | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Sensor API | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| HTTP Server API | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| .NET My Services | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ASP.NET Web Forms | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| ActiveMovie | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Microsoft CryptoAPI | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Direct2D | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Direct3D | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| DirectPlay | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Managed DirectX | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Dynamic Language Runtime | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| VxD | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| MAPI | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Microsoft RPC | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Windows Native API | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| XInput | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Network Driver Interface Specification | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ASP.NET Razor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ASP.NET Dynamic Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Active Template Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ActiveX Data Objects ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Address Windowing Extensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Collaboration Data Objects ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Common Log File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| D3DX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Protection API ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectCompute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectDraw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectMusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectSound ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectWrite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectX Graphics Infrastructure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectX Video Acceleration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAudio2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cross-platform Audio Creation Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fahrenheit | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Dynamic Data Exchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Extensible Application Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Extensible Storage Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graphics Device Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Internet Server Application Programming Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jet Data Access Objects ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kernel-Mode Driver Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| User-Mode Driver Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Display Driver Model ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Layered Service Provider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Control Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Foundation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Active Accessibility ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Data Access Components ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Enterprise Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Foundation Class Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Managed Extensibility Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OLE Automation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Object Linking and Embedding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OLE DB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Database Connectivity ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Telephony Application Programming Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Security Support Provider Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SignalR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Universal Windows Platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| C++/WinRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Identity Foundation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Template Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows UI Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Image Acquisition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Imaging Component ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinJS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Text Object Model ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web Services Enhancements ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Platform Invocation Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COM Interop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClickOnce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Biometric Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Text Services Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Ribbon Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Core Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Image Mastering API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Power Management Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectX Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I/O completion port ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Overlapped I/O ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Process Status API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compression API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Information Bridge Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows App SDK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQL CLR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Network Diagnostics Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): .NET Remoting (counts said off-by-one, now race), .NET Gadgeteer (counts said npe, now heisenbug), ADO.NET (counts said heisenbug, now leak), DirectX (counts said leak, now off-by-one), WinG (counts said leak, now heisenbug), Win32s (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## microsoft-api
_Name a Microsoft API or framework_

Works on my machine:
- [ ] Microsoft Silverlight
- [ ] Microsoft XNA
- [ ] ActiveX Data Objects
- [ ] Silverlight
- [ ] XNA
- [ ] DirectPlay
- [ ] other: 

Bit Flip:
- [ ] Fahrenheit
- [ ] Win32s
- [ ] WinG
- [ ] .NET My Services
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 30 |
| aliases | done | 24 |
| recall | failed | 74 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## microsoft-api
_Name a Microsoft API or framework_

Works on my machine:
- [ ] Microsoft Silverlight
- [ ] Microsoft XNA
- [ ] ActiveX Data Objects
- [ ] Silverlight
- [ ] XNA
- [ ] DirectPlay
- [ ] other: 

Bit Flip:
- [ ] Fahrenheit
- [ ] Win32s
- [ ] WinG
- [ ] .NET My Services
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 30 |
| aliases | done | 24 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 10 |
| search | failed | 8 |
| report | pending |  |

## microsoft-api
_Name a Microsoft API or framework_

Works on my machine:
- [ ] Microsoft Silverlight
- [ ] Microsoft XNA
- [ ] ActiveX Data Objects
- [ ] Silverlight
- [ ] XNA
- [ ] DirectPlay
- [ ] other: 

Bit Flip:
- [ ] Fahrenheit
- [ ] Win32s
- [ ] WinG
- [ ] .NET My Services
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 30 |
| aliases | done | 24 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 10 |
| search | failed | 8 |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/microsoft-api.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Fahrenheit; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 136, pass B kept 125 of 1177 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: ASP.NET (its names match 2 different answers) |
| head recall | PASS | head 25/28 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 80/97 (82%); 17 Inbox-only, 0 added to the Inbox; misses: CNG, ETW, ConPTY, Windows Filtering Platform, .NET Standard, DirectStorage, DirectXMath, DirectComposition, Classic ASP, SQL Server Native Client, DB-Library, ADOX ... (design/recall/microsoft-api-probe.md) |
| link coverage | PASS | 115/144 answers have an article (115 found now) (80%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 144 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 18 | 18 |
| Race condition | 35 | 35 |
| Heisenbug | 78 | 78 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

Source gaps (report only, adopting a source is the owner's call): 17 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/microsoft-api.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Fahrenheit**: cautionary: Fahrenheit was the 1997 Microsoft–SGI effort to unify Direct3D and OpenGL into one graphics architecture, and it collapsed without ever shipping.
- **Works on my machine: none**: Silverlight, XNA and ADO are sincere answers an ordinary tech-literate player would type, and DirectPlay is only a mid-depth legacy answer with no in-joke reputation, so none pass the three tests.

Contenders:

- Bit Flip: WinG: first: WinG, released in 1994, was Microsoft's first attempt to make Windows viable for fast action games, and it was the direct precursor of DirectX.
- Bit Flip: Win32s: oddity: Win32s let 32-bit Win32 programs run on 16-bit Windows 3.1 by thunking their calls down to the 16-bit system.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## microsoft-api
_Name a Microsoft API or framework_

Works on my machine:
- [ ] Microsoft Silverlight
- [ ] Microsoft XNA
- [ ] ActiveX Data Objects
- [ ] Silverlight
- [ ] XNA
- [ ] DirectPlay
- [ ] other: 

Bit Flip:
- [ ] Fahrenheit
- [ ] Win32s
- [ ] WinG
- [ ] .NET My Services
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 30 |
| aliases | done | 24 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 5 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (16): Event Tracing for Windows, ConPTY, Windows Filtering Platform, .NET Standard, DirectStorage, DirectXMath, DirectComposition, Classic ASP, SQL Server Native Client, DB-Library, ADOX, Storport, AVStream, Filter Manager, Virtual HID Framework, NetAdapterCx.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/microsoft-api.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:08 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): ADOMD.NET, ADSI, Active Scripting, .NET Aspire, Asynchronous Agents Library, Background Intelligent Transfer Service, Broadcast Driver Architecture, C++ AMP, Concurrency Runtime, Cryptography API: Next Generation, DirectSR, DirectX Tool Kit, GameInput, IddCx, Kernel Streaming, MSMQ, Microsoft Agent, PLINQ, Parallel Patterns Library, PortCls, Razor Pages, React Native for Windows, SQL Server Management Objects, Semantic Kernel, Video for Windows, Visual Basic Extension, Visual Studio Tools for Office, WCF RIA Services, Win2D, WinHTTP, WinINet, WinUSB, Windows Implementation Libraries, Windows ML, Windows Open Services Architecture, Windows Runtime C++ Template Library, X3DAudio, YARP.
- Folded into an existing answer as an alias (1): BITS -> Background Intelligent Transfer Service.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/microsoft-api.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

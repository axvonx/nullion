# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Microsoft, Windows, Xbox, MSN.

## killed-by-microsoft

562 candidates; 417 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Links ⚠ counts said off-by-one | 18 | 54 | 520 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| Kinect | 1 | 230 | 98 | 0.85 | npe | counts | npe | — |
| HoloLens | 0 | 80 | 91 | 0.79 | npe | counts | leak | — |
| Microsoft Academic ⚠ counts said npe | 0 | 68 | 86 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| Microsoft Publisher | 3 | 15 | 316 | 0.76 | npe | counts | leak | — |
| Atom | 6 | 6 | 106 | 0.73 | npe | counts | leak | — |
| Hearts | 0 | 32 | 106 | 0.72 | npe | counts | leak | — |
| Windows NT | 11 | 158 | 2 | 0.69 | npe | counts | npe | — |
| Windows XP | 6 | 38 | 6 | 0.66 | npe | counts | off-by-one | — |
| Windows 10 | 2 | 23 | 23 | 0.65 | npe | counts | npe | — |
| Windows 95 | 15 | 23 | 3 | 0.61 | npe | counts | npe | — |
| Singularity ⚠ counts said npe | 0 | 13 | 70 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Windows 7 | 1 | 27 | 10 | 0.56 | npe | counts | off-by-one | — |
| Windows 8 | 1 | 18 | 13 | 0.55 | leak | counts | npe | — |
| Windows 2000 | 5 | 41 | 1 | 0.54 | leak | counts | npe | — |
| Windows 2.0 | 6 | 2 | 25 | 0.54 | leak | counts | leak | — |
| Windows Vista ⚠ counts said leak | 3 | 31 | 2 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| Windows Mobile | 0 | 27 | 9 | 0.50 | leak | counts | npe | — |
| Windows Phone | 0 | 25 | 6 | 0.46 | leak | counts | npe | — |
| Flip | 0 | 2 | 67 | 0.46 | leak | counts | race | — |
| Xbox One | 3 | 11 | 3 | 0.46 | leak | counts | npe | — |
| Xbox 360 | 2 | 24 | 1 | 0.44 | leak | counts | npe | — |
| Cortana | 0 | 5 | 24 | 0.44 | leak | counts | npe | — |
| WinG ⚠ counts said leak | 0 | 7 | 16 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Windows 1 | 10 | 1 | 5 | 0.41 | leak | counts | leak | — |
| Windows CE | 1 | 16 | 2 | 0.41 | leak | counts | leak | — |
| Windows Embedded | 0 | 9 | 9 | 0.41 | race | judge | race | — |
| Windows Server 2008 | 1 | 9 | 4 | 0.40 | leak | judge | leak | — |
| Mixer | 0 | 1 | 41 | 0.38 | leak | counts | race | — |
| Windows 98 | 3 | 9 | 1 | 0.38 | npe | judge | npe | — |
| Windows 8.1 | 1 | 4 | 7 | 0.38 | npe | judge | npe | — |
| Skype | 0 | 9 | 6 | 0.38 | npe | judge | npe | — |
| Windows Continuum ⚠ counts said leak | 0 | 1 | 29 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Windows Maps | 1 | 6 | 3 | 0.35 | race | judge | race | — |
| Azure Kinect | 0 | 5 | 7 | 0.34 | race | judge | race | — |
| Original Xbox | 6 | 3 | 0 | 0.28 | npe | judge | npe | — |
| Windows Server 2012 | 3 | 2 | 1 | 0.27 | leak | judge | leak | — |
| Internet Explorer | 0 | 5 | 2 | 0.26 | off-by-one | judge | off-by-one | — |
| XNA | 0 | 7 | 1 | 0.25 | leak | judge | leak | — |
| Windows Server 2003 ⚠ counts said race | 0 | 14 | 0 | 0.25 | npe | judge (override) | npe | — |
| Hover! | 1 | 0 | 8 | 0.24 | race | judge | race | — |
| Windows Live | 0 | 11 | 0 | 0.23 | race | counts | leak | — |
| Windows Phone 8 | 0 | 3 | 2 | 0.22 | leak | judge | leak | — |
| Microsoft Forefront | 0 | 0 | 12 | 0.22 | heisenbug | counts | race | — |
| WinHelp | 0 | 2 | 3 | 0.22 | race | judge | race | — |
| Tay | 0 | 1 | 5 | 0.22 | leak | judge | leak | — |
| Metro | 0 | 1 | 5 | 0.22 | race | judge | race | — |
| Luna | 0 | 0 | 10 | 0.21 | heisenbug | counts | race | — |
| MSN Messenger | 0 | 8 | 0 | 0.20 | npe | judge | npe | — |
| Microsoft Robotics Developer Studio | 0 | 8 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Encarta | 0 | 2 | 2 | 0.19 | leak | judge | leak | — |
| Windows Me | 2 | 2 | 0 | 0.19 | npe | judge | npe | — |
| 3D Scan | 0 | 0 | 8 | 0.19 | heisenbug | judge | heisenbug | — |
| Windows NT 4.0 | 0 | 6 | 0 | 0.18 | npe | judge | npe | — |
| Windows 3.1 | 0 | 6 | 0 | 0.18 | npe | judge | npe | — |
| Pocket PC 2000 | 1 | 0 | 3 | 0.17 | race | judge | race | — |
| HealthVault | 0 | 5 | 0 | 0.16 | race | judge | race | — |
| Windows Phone 7 | 0 | 5 | 0 | 0.16 | leak | judge | leak | — |
| Microsoft Live Labs | 0 | 2 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Windows CardSpace | 0 | 2 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Windows Messaging | 0 | 2 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Microsoft Works | 0 | 1 | 2 | 0.16 | leak | judge | leak | — |
| Microsoft Art Gallery | 0 | 1 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Xamarin | 0 | 1 | 2 | 0.16 | leak | judge | leak | — |
| Windows Server 2012 R2 | 2 | 0 | 1 | 0.15 | leak | judge | leak | — |
| Microsoft Flight | 0 | 4 | 0 | 0.15 | race | judge | race | — |
| Windows Defender | 0 | 0 | 4 | 0.14 | leak | judge | leak | — |
| Microsoft Points | 0 | 3 | 0 | 0.13 | race | judge | race | — |
| Microsoft Tablet PC | 0 | 3 | 0 | 0.13 | race | judge | race | — |
| Windows DNA | 0 | 3 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Microsoft Solutions Framework | 0 | 3 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| MS-DOS | 0 | 1 | 1 | 0.12 | npe | judge | npe | — |
| Windows File Manager | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| Windows Speech Recognition | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| Skype for Business Online | 0 | 1 | 1 | 0.12 | leak | judge | leak | — |
| Microsoft Dynamics CRM | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| Microsoft Site Server | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Windows NT 3.5 | 1 | 1 | 0 | 0.12 | race | judge | race | — |
| Zo | 0 | 0 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| Charms bar | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| RoundTable | 0 | 0 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| SideWinder | 3 | 0 | 0 | 0.11 | race | judge | race | — |
| Surface Pro (1st generation) | 3 | 0 | 0 | 0.11 | race | judge | race | — |
| HyperTerminal | 3 | 0 | 0 | 0.11 | race | judge | race | — |
| Zune | 0 | 2 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| FrontPage | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Microsoft Transaction Server | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Team Foundation Server | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| Microsoft InfoPath | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Clippy | 0 | 0 | 2 | 0.09 | off-by-one | judge | off-by-one | — |
| Expression Design | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Picture It! | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Sidewalk.com | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Microsoft Agent | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Microsoft Messaging | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Microsoft Stream | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Silverlight | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Surface RT | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Microsoft 3D Viewer | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Microsoft Tips | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| System Policy Editor | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows Essentials | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| PixelSense | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Windows Live Spaces | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Windows Live Writer | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Live Labs Pivot | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| DirectPlay | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows Mail | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| NTBackup | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Remote Installation Services | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows Mixed Reality | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Windows To Go | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Microsoft BASIC | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Microsoft Pascal | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Microsoft Visual Programming Language | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows 3.0 | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Image Composite Editor | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows 10 S | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Windows Compute Cluster Server | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| VxD | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Microsoft Virtual Earth | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Microsoft Band | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Groove Music | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Sunrise Calendar | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Active Channel | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Action Center | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Microsoft My Phone | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Live Connect | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows Live Mesh | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Program Manager | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Windows Media Services | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Microsoft Space Simulator | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Spec Explorer | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Visual Studio Team Services | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| AltspaceVR | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Office Online | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Windows 2.1 | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Windows RT | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Microsoft Virtual Server | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Microsoft Movies & TV | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| HomeOS | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| ActiveSync | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Live Labs Listas | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IntelliMouse | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| LifeCam | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Surface Book | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Microsoft Write | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Windows Services for UNIX | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Windows for Workgroups 3.11 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Windows Virtual PC | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Windows 9x ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Edge Legacy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Windows Movie Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Bob | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Visual Basic 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WordPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nokia Lumia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Money ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Media Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Visual SourceSafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outlook Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NetMeeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Visual J++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xenix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Popfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wunderlist ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Games for Windows Live ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Project Spark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3D Pinball ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| 3D Movie Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ActiMates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BootVis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creative Writer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Sound System 80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectBand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectX Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fine Artist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Explorer for Mac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Internet Explorer for UNIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Live Search Books ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Anti-Virus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Ancient Lands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft AutoRoute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft BackOffice Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Bookshelf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Cinemania ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Classroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Comic Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Cordless Phone System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Dangerous Creatures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Diagnostics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Digital Image ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Download Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Entertainment Pack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Expression Encoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Expression Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft GIF Animator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Java Virtual Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kaizala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Kin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liquid Motion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MapPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Mesh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Multimedia Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Music Central ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Office Accounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Office Picture Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Personal Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Photo Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PhotoDraw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Plus! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Response Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Streets & Trips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| V-Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vizact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebMatrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Word Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft at Work ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MonoDevelop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paint 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Photosynth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quick View ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RichCopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQL Server Compact ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smart Personal Objects Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tafiti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Threedegrees ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual FoxPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Web Platform Installer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xbox 360 HD DVD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .NET Compact Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bing Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bing Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows People app ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Center Mobile Device Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinJS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows 10 Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Embedded Automotive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Marketplace for Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobile 5.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobile 6.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobile Device Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Phone Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Handheld PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSN Companion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portable Media Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smart Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows CE 5.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Embedded CE 6.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Embedded Compact 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacEnhancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Broadband Networking ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Display Dock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Fingerprint Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Asha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surface 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Duo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Hub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Pro X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Laptop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surface Laptop Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surface Laptop SE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surface Laptop Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Dev Kit 2023 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Journal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Z-80 SoftCard | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| MSN Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSN China ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSN Groups ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSN Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSN QnA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSN TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSN Video Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft adCenter Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft pubCenter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OneDrive Groups ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Agents ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Alerts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Barcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Call ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Devices ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Events ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Favorites ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live FrameIt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Gallery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live OneCare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Live OneCare Safety Scanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Personalized Experience ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Toolbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Video Messages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Web Messenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live for TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Photo Gallery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xinmsn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deepfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Office Live ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seadragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D Maze ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Active Desktop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ActiveMovie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Briefcase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CAPICOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COMMAND.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Calendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cardfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClipBook Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XACT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| D3DX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows DVD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Desktop Cleanup Wizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectDraw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectMusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Watson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DriveSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EdgeHTML ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| File Replication Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GINA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imaging for Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indexing Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InkBall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS-DOS Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSCDEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Managed DirectX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Desktop Gadgets ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Help 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Messenger service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft POSIX subsystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ScanDisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Documents ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Network Places ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTLDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NWLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetShow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phone Companion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reality Lab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Recovery Console ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reversi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sysedit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrueType core fonts for the Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video for Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WCF Data Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web Services Enhancements ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Address Book ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Aero ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Anytime Upgrade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows DVD Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Desktop Update ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Easy Transfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Genuine Advantage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Media Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Meeting Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Messenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Open Services Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Rally ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows SideShow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Ultimate Extras ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Winqual ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wireless Zero Configuration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1 vs. 100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Age of Empires Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Age of Empires: Castle Siege ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Call of Duty: Warzone Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chess Titans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Combat Flight Simulator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DONKEY.BAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Room ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gears Pop! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JezzBall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Ants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Arcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Baseball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Golf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft International Soccer 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Pinball Arcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Train Simulator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Midtown Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mighty Doom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minecraft Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Monster Truck Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motocross Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NBA Inside Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFL Fever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Purble Place ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rodent's Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XSN Sports ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mahjong Titans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Internet Backgammon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATL Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Active Platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Center Test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLR Profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeView ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Managed Extensions for C++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Delta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MACRO-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual Studio Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QuickC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Speech Application SDK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandcastle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual InterDev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual J# ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Visual Test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Altair BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga Basic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Applesoft BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atari Microsoft BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C/AL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Color BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commodore BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GW-BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IronRuby ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MBASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSX BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QBasic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QuickBASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BASICA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spectravideo Extended BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRS-80 Level II BASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TASC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WordBASIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HoloStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bing Bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skype Qik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xbox Live Gold ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Desktop Optimization Pack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Security Essentials ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PageDefrag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SyncToy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows SteadyState ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 86-DOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows NT 3.1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows NT 3.51 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Fundamentals for Legacy PCs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSX-DOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Lens ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Office Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Office Remote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Power Virtual Agents ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Commerce Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Content Management Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forefront Identity Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forefront Threat Management Gateway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Forefront Unified Access Gateway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Identity Integration Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Merchant Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Office PerformancePoint Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Office Project Portfolio Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Speech Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Center Advisor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Center Essentials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Search Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Disk Defragmenter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Whiteboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teams Live Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dev Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outlook Lite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual Studio App Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Bridge for iOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Subsystem for Android ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hyper-V Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Delve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Server Essentials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xbox Games Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Storage Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remix 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows MultiPoint Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodePlex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| So.cl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Family Safety ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Outlook Hotmail Connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xbox Fitness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acompli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft TechNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Home Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zune Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Hohm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Expression Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProClarity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows MultiPoint Mouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows 3.2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows 11 SE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Server 2003 R2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Server 2008 R2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Server Foundation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows HPC Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Essential Business Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Small Business Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Embedded Standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows NT Embedded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows XP Embedded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Embedded 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Embedded Industry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Natural Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultra-mobile PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Photo Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Sort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surface Pro (2017) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deep Zoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bootcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Browser service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DELTREE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DEBUG.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Direct Cable Connection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DISKCOMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DISKCOPY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enhanced Write Filter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FDISK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Make Compatible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Push Notification Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Support Diagnostic Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NTVDM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows File Protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crimson Skies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deadly Tide ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freelancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Full House Poker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fury3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hellbender ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MechAssault ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MechCommander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Ultimate Word Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minecraft Legacy Console Editions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minesweeper Flags ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NBA Full Court Press ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NHL Rivals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olympic Decathlon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Outwars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Gotham Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ribbon Hero ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starlancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Urban Assault ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASP.NET Web Site Administration Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS-DOS Prompt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Utility Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Age of Empires: World Domination ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SkiFree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Visual Studio Lab Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D Builder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Math Solver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yammer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Server Semi-Annual Channel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Server for Itanium-based Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows 10 Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Windows Vista (counts said leak, now off-by-one), WinG (counts said leak, now heisenbug), Windows Continuum (counts said leak, now heisenbug), Singularity (counts said npe, now heisenbug), Links (counts said off-by-one, now heisenbug), Windows Server 2003 (counts said race, now npe), Microsoft Academic (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 11:54 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/killed-by-microsoft.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 8 aliases claimed by two candidates were kept on one only: Windows Phone 7 (of Windows Phone, kept by Windows Phone 7); Windows Phone 8 (of Windows Phone, kept by Windows Phone 8); Windows Embedded CE 6.0 (of Windows CE, kept by Windows Embedded CE 6.0); Windows Embedded Compact 7 (of Windows CE, kept by Windows Embedded Compact 7); Windows CE 5.0 (of Windows CE, kept by Windows CE 5.0); Windows Mobile 5.0 (of Windows Mobile, kept by Windows Mobile 5.0); Windows Mobile 6.0 (of Windows Mobile, kept by Windows Mobile 6.0); Surface Pro 2017 (of Surface Pro (1st generation), kept by Surface Pro (2017))
- Bit Flip / Works on my machine are PRELIMINARY (Z-80 SoftCard; Microsoft Bob): the owner confirms or swaps them (reasons and contenders in the report)
- 1 aliases claimed by two candidates were kept on one only: Windows 1.0 (a name the game reads as Windows 10; now Windows 1)
- scripts/bank/obvious-draft/killed-by-microsoft.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 719, pass B kept 717 of 2631 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: Windows Phone (its names match 3 different answers); Windows NT (its names match 3 different answers); Windows CE (its names match 2 different answers) |
| head recall | PASS | head 70/77 well-known probe answers playable (91%, bar 80% for claude-sonnet-5-5); all depths 111/125 (89%); 0 Inbox-only, 14 added to the Inbox; misses: Windows Thin PC, Microsoft Wireless Display Adapter, SkyDrive, Live Search, .NET Passport, Microsoft Tag, Microsoft Photo Story, Microsoft Mathematics, Microsoft Office Groove, Xbox Live Vision, Visual Studio LightSwitch, Live Tiles ... (design/recall/killed-by-microsoft-probe.md) |
| link coverage | PASS | 223/550 answers have an article (223 found now) (41%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 550 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | windows-accessory: 72/550 (13%) already score there, e.g. internet explorer, msn messenger, microsoft edge legacy, 3d pinball, hearts; operating-system: 61/550 (11%) already score there, e.g. windows vista, windows xp, windows 7, windows 95, windows 98; windows-version: 57/550 (10%) already score there, e.g. windows vista, windows xp, windows 7, windows 95, windows 98 |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 23 | 23 |
| Memory leak | 56 | 56 |
| Race condition | 159 | 159 |
| Heisenbug | 306 | 306 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 28.

Source gaps (report only, adopting a source is the owner's call): 16 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/killed-by-microsoft.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Z-80 SoftCard**: first: The Z-80 SoftCard (1980) was Microsoft's first hardware product, letting an Apple II run CP/M software.
- **Works on my machine: Microsoft Bob** (joke): Show-offs type it for the laugh, as the cartoon-house interface is the industry's running shorthand for a Microsoft flop.

Contenders:

- Bit Flip: Microsoft Kin: cautionary: Microsoft launched the Kin phones in May 2010 and discontinued them about six weeks later, after very poor sales.
- Bit Flip: DONKEY.BAS: other: DONKEY.BAS was co-written by Bill Gates and Neil Konzen and shipped with the 1981 IBM PC to demonstrate BASICA.
- Works on my machine: Windows Me: A show-off types it to get a groan, given its long-running 'Mistake Edition' nickname.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## killed-by-microsoft
_Name a Microsoft product, service or device that Microsoft has discontinued (any Windows version, app, game, console or gadget)_

Works on my machine:
- [ ] Microsoft Bob
- [ ] Encarta
- [ ] Windows Me
- [ ] Zune
- [ ] Windows ME
- [ ] Windows CE
- [ ] Windows 1.0
- [ ] other: 

Bit Flip:
- [ ] Z-80 SoftCard
- [ ] Microsoft Cordless Phone System
- [ ] ActiMates
- [ ] Comic Chat
- [ ] DONKEY.BAS
- [ ] Actimates
- [ ] Microsoft Comic Chat
- [ ] Xenix
- [ ] Windows 3.2
- [ ] Windows Unified Data Storage Server
- [ ] Windows Essential Business Server
- [ ] Windows MultiPoint Server
- [ ] Windows NT Embedded
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 255 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 5 |
| aliases | done | 88 |
| recall | done | 106 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Windows.

## windows-accessory

184 candidates; 125 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| at ⚠ counts said off-by-one | 97 | 76 | 5395 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Control Panel | 83 | 432 | 2169 | 0.99 | off-by-one | counts | npe | — |
| mode ⚠ counts said off-by-one | 56 | 69 | 487 | 0.91 | heisenbug | judge (override) | heisenbug | — |
| more ⚠ counts said off-by-one | 46 | 26 | 2793 | 0.89 | race | judge (override) | race | — |
| find ⚠ counts said npe | 12 | 52 | 1835 | 0.88 | race | judge (override) | race | — |
| route ⚠ counts said npe | 10 | 1135 | 599 | 0.85 | race | judge (override) | race | — |
| tree ⚠ counts said npe | 22 | 51 | 384 | 0.82 | race | judge (override) | race | — |
| net ⚠ counts said npe | 15 | 58 | 248 | 0.80 | race | judge (override) | race | — |
| Calculator | 10 | 43 | 285 | 0.76 | npe | counts | off-by-one | — |
| label ⚠ counts said npe | 2 | 30 | 923 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| where ⚠ counts said npe | 24 | 4 | 2417 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| Convert ⚠ counts said npe | 9 | 20 | 303 | 0.69 | race | judge (override) | race | — |
| clip ⚠ counts said npe | 14 | 14 | 262 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| Write ⚠ counts said npe | 39 | 7 | 228 | 0.65 | race | judge (override) | race | — |
| Windows Camera | 2 | 18 | 457 | 0.64 | npe | counts | leak | — |
| Format | 31 | 5 | 274 | 0.62 | npe | counts | leak | — |
| replace ⚠ counts said npe | 6 | 8 | 501 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| Hearts | 0 | 27 | 102 | 0.54 | leak | counts | leak | — |
| sort | 4 | 13 | 69 | 0.54 | leak | counts | race | — |
| debug | 8 | 8 | 39 | 0.50 | leak | counts | race | — |
| sc ⚠ counts said leak | 0 | 15 | 45 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| People | 0 | 6 | 179 | 0.45 | leak | counts | race | — |
| finger ⚠ counts said leak | 1 | 8 | 26 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| timeout ⚠ counts said leak | 9 | 3 | 19 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Photos | 0 | 5 | 37 | 0.35 | leak | counts | leak | — |
| PowerShell | 1 | 7 | 10 | 0.35 | leak | counts | npe | — |
| Paint ⚠ counts said race | 0 | 5 | 18 | 0.32 | off-by-one | judge (override) | off-by-one | — |
| Windows Version | 0 | 5 | 17 | 0.31 | race | counts | race | — |
| Windows Maps | 1 | 6 | 4 | 0.30 | leak | judge | leak | — |
| File Explorer | 0 | 8 | 4 | 0.28 | npe | judge | npe | — |
| ping ⚠ counts said race | 5 | 1 | 10 | 0.28 | npe | judge (override) | npe | — |
| reg | 5 | 1 | 3 | 0.22 | race | judge | race | — |
| Windows Terminal | 0 | 4 | 2 | 0.20 | leak | judge | leak | — |
| Internet Explorer | 0 | 3 | 2 | 0.18 | npe | judge | npe | — |
| Windows Calendar ⚠ counts said heisenbug | 0 | 0 | 31 | 0.18 | leak | judge (override) | leak | — |
| WinHelp | 0 | 2 | 3 | 0.17 | race | judge | race | — |
| ftp | 1 | 1 | 3 | 0.17 | leak | judge | leak | — |
| Hover! | 1 | 0 | 8 | 0.15 | heisenbug | judge | heisenbug | — |
| fc | 0 | 0 | 14 | 0.14 | heisenbug | counts | heisenbug | — |
| Windows Messaging | 0 | 2 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Cortana | 0 | 2 | 1 | 0.14 | race | judge | race | — |
| System Restore | 0 | 2 | 1 | 0.14 | leak | judge | leak | — |
| Narrator | 0 | 0 | 13 | 0.14 | heisenbug | counts | race | — |
| shutdown | 1 | 0 | 5 | 0.13 | leak | judge | leak | — |
| System Configuration | 0 | 0 | 8 | 0.11 | leak | judge | leak | — |
| System Information | 0 | 0 | 8 | 0.11 | race | judge | race | — |
| Magnifier | 0 | 0 | 7 | 0.11 | race | judge | race | — |
| arp | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Backup and Restore | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| hostname | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Microsoft Edge | 0 | 1 | 1 | 0.10 | npe | judge | npe | — |
| Windows Speech Recognition | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| Resource Monitor | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| File Manager | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| telnet | 0 | 1 | 1 | 0.10 | leak | judge | leak | — |
| comp | 1 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Task Manager | 1 | 0 | 2 | 0.09 | npe | judge | npe | — |
| Windows Defender | 0 | 0 | 4 | 0.08 | leak | judge | leak | — |
| Sound Recorder | 0 | 0 | 3 | 0.07 | leak | judge | leak | — |
| OneDrive | 0 | 0 | 3 | 0.07 | npe | judge | npe | — |
| curl | 0 | 0 | 3 | 0.07 | leak | judge | leak | — |
| tar | 1 | 0 | 1 | 0.07 | leak | judge | leak | — |
| HyperTerminal | 3 | 0 | 0 | 0.07 | race | judge | race | — |
| Notepad | 0 | 1 | 0 | 0.06 | off-by-one | judge | off-by-one | — |
| Windows Media Player | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Windows Mail | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Microsoft 3D Viewer | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| cscript | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Media Player | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| OpenSSH | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Microsoft Solitaire Collection | 0 | 0 | 1 | 0.04 | off-by-one | judge | off-by-one | — |
| Microsoft Store | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Feedback Hub | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Windows Contacts | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Command Prompt | 1 | 0 | 0 | 0.03 | npe | judge | npe | — |
| Registry Editor | 1 | 0 | 0 | 0.03 | leak | judge | leak | — |
| WordPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Character Map ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Disk Cleanup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snipping Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remote Desktop Connection ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DirectX Diagnostic Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Drive Optimizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sticky Notes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| On-Screen Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Movie Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outlook Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Messenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Photo Gallery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Photo Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Media Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows DVD Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Fax and Scan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft ScanDisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NTBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Groove Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Movies & TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Clipchamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paint 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Tips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quick Assist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Address Book ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phone Companion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobility Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Easy Transfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Meeting Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Package Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| System File Checker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Journal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetMeeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cardfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClipBook Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DVD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Volume Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Program Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dr. Watson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Utility Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quick View ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sysedit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS-DOS Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edlin | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| DriveSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reversi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chess Titans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Purble Place ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InkBall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ipconfig ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| chkdsk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| xcopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| attrib ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tracert ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| netstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nslookup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diskpart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fdisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| robocopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| taskkill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tasklist ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| netsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| findstr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| doskey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cacls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| certutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fsutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| schtasks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| whoami ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wmic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| runas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| forfiles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pathping ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| subst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| regsvr32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COMMAND.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DELTREE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diskcomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diskcopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exe2bin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSCDEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Recovery Console ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SULFNBK.EXE | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| WBAdmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bootcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows File Recovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outlook for Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Font Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Update Standalone Installer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D Maze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chcp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eventcreate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| extrac32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ftype ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minesweeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| FreeCell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Spider Solitaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Cadet Pinball ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mahjong Titans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hyperbowl Plus! Edition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTML Help ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Briefcase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Direct Cable Connection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phone Dialer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mshta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Paint (counts said race, now off-by-one), Windows Calendar (counts said heisenbug, now leak), Write (counts said npe, now race), ping (counts said race, now npe), route (counts said npe, now race), finger (counts said leak, now heisenbug), tree (counts said npe, now race), net (counts said npe, now race), find (counts said npe, now race), more (counts said off-by-one, now race), clip (counts said npe, now heisenbug), label (counts said npe, now heisenbug), mode (counts said off-by-one, now heisenbug), replace (counts said npe, now heisenbug), at (counts said off-by-one, now heisenbug), sc (counts said leak, now heisenbug), timeout (counts said leak, now heisenbug), where (counts said npe, now heisenbug), Convert (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:46 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/windows-accessory.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 1 aliases claimed by two candidates were kept on one only: File Compare (of comp, kept by fc)
- Bit Flip / Works on my machine are PRELIMINARY (SULFNBK.EXE; Edlin): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/windows-accessory.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 241, pass B kept 212 of 1857 harvested lines |
| obvious coverage | PASS | 40/40 obvious answers accepted |
| head recall | PASS | head 53/61 well-known probe answers playable (87%, bar 80% for claude-sonnet-5-5); all depths 97/121 (80%); 0 Inbox-only, 24 added to the Inbox; misses: Paintbrush, Object Packager, Private Character Editor, Imaging, Internet Backgammon, Internet Checkers, Internet Spades, Internet Reversi, Microsoft Chat, MSN Explorer, Personal Web Server, Voice Recorder ... (design/recall/windows-accessory-probe.md) |
| link coverage | PASS | 154/181 answers have an article (154 found now) (85%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 181 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | unix-command: 19/181 (10%) already score there, e.g. windows mail, windows calendar, tracert, netstat, nslookup |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 48 | 48 |
| Race condition | 69 | 69 |
| Heisenbug | 39 | 39 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 29.

Source gaps (report only, adopting a source is the owner's call): 24 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/windows-accessory.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: SULFNBK.EXE**: cautionary: A 2001 chain-email hoax persuaded users to delete SULFNBK.EXE, the real Windows 98/ME long-filename restore utility, by claiming it was a virus.
- **Works on my machine: Edlin** (joke): DOS veterans tease it as the notoriously awkward line editor Tim Paterson wrote in a few weeks, so typing it signals shared pain, though ordinary players would not give it sincerely.

Contenders:

- Bit Flip: Dr. Watson: oddity: Windows' crash-diagnosis tool was named Dr. Watson after Sherlock Holmes's assistant and wrote post-mortem logs of crashed programs from Windows 3.x through XP.
- Works on my machine: Dr. Watson: Windows veterans bring up its Sherlock Holmes name and its crash-dump role, but many tech-literate players would still type it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## windows-accessory
_Name a program that came with Windows_

Works on my machine:
- [ ] Cardfile
- [ ] ClipBook Viewer
- [ ] Dr. Watson
- [ ] Space Cadet Pinball
- [ ] HyperTerminal
- [ ] Edlin
- [ ] Windows Media Center
- [ ] Purble Place
- [ ] Outlook Express
- [ ] NetMeeting
- [ ] other: 

Bit Flip:
- [ ] 3D Maze
- [ ] Utility Manager
- [ ] Sysedit
- [ ] Hyperbowl Plus! Edition
- [ ] Direct Cable Connection
- [ ] SULFNBK.EXE
- [ ] Windows Messaging
- [ ] Exe2bin
- [ ] exe2bin
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 33 |
| aliases | done | 37 |
| recall | done | 112 |
| links | done | 0 |
| precision | done | 15 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Briefcase (Briefcase is a Windows shell feature (file sync folder), listed in Windows components; not a program the user launches, so out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (20): 3D Maze, ftype, Mshta, Object Packager, Private Character Editor, Imaging, Internet Backgammon, Internet Checkers, Internet Spades, Internet Reversi, Microsoft Chat, Voice Recorder, Settings, System Monitor, Microsoft To Do, Xbox Game Bar, Food & Drink, Windows Sidebar, Math Input Panel, 3D Pipes.
- Folded into an existing answer as an alias (1): Paintbrush -> Paint.
- Rejected to design/inbox-rejected/windows-accessory.md: 1.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:33 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (40): HTML Help, Briefcase, MSN Explorer, Personal Web Server, QBasic, Skype, DISM, Dial-Up Networking, Drive Converter (FAT32), Files and Settings Transfer Wizard, FrontPage Express, Get Help, Hold 'Em, IExpress, Live Captions, Lose Your Marbles, MS-DOS Executive, Maintenance Wizard, Microsoft Fax, Net Watcher, PIF Editor, Print Manager, Recorder, Registry Checker, Resource Meter, Russian Square, Steps Recorder, Tablet PC Input Panel, Terminal, Tinker, Voice Access, WebTV for Windows, WinChat, XPS Viewer, bcdedit, bitsadmin, icacls, powercfg, tzutil, wevtutil.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/windows-accessory.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

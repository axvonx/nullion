# Scoring: windows-accessory (Name a program that came with Windows)

179 answers (Bit Flip and Works on my machine left out); 79 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 26 (15%) | 5 | 0 |
| npe | 108 (60%) | 18 | 0 |
| leak | 13 (7%) | 48 | 0 |
| race | 5 (3%) | 69 | 0 |
| heisenbug | 27 (15%) | 39 | 0 |

Same tier as today: 33/179 (18%).

## Off-by-one (26)

Microsoft Edge 7.0* [20264c 5805q 9f 0s], Notepad 6.3 [7041c 1137q 2f 0s], Calculator 6.0 [1078c 458q 1f 0s], ping 6.0* [13343c 0q 0f 0s], Registry Editor 6.0* [4257c 866q 0f 0s], Snipping Tool 6.0* [3955c 57q 0f 0s], ipconfig 6.0* [1290c 227q 1f 0s], File Explorer 5.9 [3442c 5004q 1f 0s], Paint 5.9 [9681c 105q 1f 0s], Minesweeper 5.8 [2764c 416q 0f 0s], Internet Explorer 5.8 [14830c 41210q 0f 2s], Windows Media Player 5.6 [3634c 4527q 0f 0s], Microsoft Solitaire Collection 5.3 [1695c 0q 2f 0s], Command Prompt 5.2 [15570c 40186q 0f 0s], Control Panel 5.2 [7085c 350q 2f 0s], Task Manager 5.1 [4306c 1390q 1f 4s], OneDrive 5.0* [15187c 3877q 15f 0s], Microsoft Store 5.0* [5661c 1093q 1f 71s], Space Cadet Pinball 5.0* [4362c 0q 15f 4825s], Windows Movie Maker 5.0* [4046c 49q 0f 0s], Spider Solitaire 5.0* [3596c 0q 6f 0s], Windows Terminal 5.0* [1992c 622q 1f 105548s], chkdsk 5.0* [1313c 509q 1f 0s], FreeCell 5.0* [1028c 0q 2f 0s], WordPad 4.8 [51728c 96q 0f 0s], Windows Defender 4.6 [3029c 627q 0f 0s]

## Null pointer exception (108)

Outlook Express 4.1 [1544c 22516q 0f 0s], Cortana 4.0* [8338c 463q 0f 0s], Sticky Notes 4.0* [2451c 66q 3f 3s], Windows Photo Viewer 4.0* [1153c 66q 0f 0s], Disk Cleanup 4.0* [988c 145q 0f 0s], Photos 4.0* [837c 2754q 3f 0s], Sound Recorder 4.0* [819c 0q 0f 0s], Hearts 4.0* [766c 0q 4f 0s], taskkill 4.0* [733c 281q 0f 0s], Windows Mail 4.0* [509c 320q 1f 0s], Windows Messenger 4.0* [470c 203q 0f 0s], xcopy 4.0* [411c 1025q 0f 0s], Format 4.0* [201c 0q 0f 0s], Microsoft Drive Optimizer 3.6 [369c 342q 1f 0s], PowerShell 3.6 [11877c 127535q 16f 56351s], telnet 3.5 [0c 3502q 0f 0s], tracert 3.4 [3505c 727q 0f 0s], Remote Desktop Connection 3.4 [1451c 4434q 0f 0s], netstat 3.4 [1622c 1353q 1f 0s], Character Map 3.3 [2303c 19q 1f 0s], System Restore 3.3 [555c 587q 1f 1s], fdisk 3.3 [607c 869q 0f 0s], Microsoft ScanDisk 3.1 [454c 26q 0f 0s], nslookup 3.0 [2974c 663q 1f 0s], COMMAND.COM 3.0 [2236c 0q 0f 0s], File Manager 3.0 [565c 639q 5f 7060s], Weather 3.0* [22019c 0q 7f 0s], OpenSSH 3.0* [3280c 12522q 61f 0s], Xbox 3.0* [1107c 502q 0f 0s], Mahjong Titans 3.0* [1107c 0q 0f 0s], Microsoft Movies & TV 3.0* [789c 0q 0f 0s], Write 3.0* [780c 0q 2f 0s], shutdown 3.0* [774c 0q 2f 0s], tree 3.0* [743c 0q 0f 0s], whoami 3.0* [700c 16q 1f 1438s], Program Manager 3.0* [611c 0q 5f 0s], Magnifier 3.0* [486c 0q 1f 0s], Windows Photo Gallery 3.0* [456c 623q 0f 0s], debug 3.0* [409c 53409q 0f 0s], Outlook for Windows 3.0* [327c 7q 0f 0s], more 3.0* [320c 0q 0f 0s], Windows Calendar 3.0* [274c 92q 0f 0s], Clock 3.0* [271c 0q 1f 0s], CD Player 3.0* [234c 0q 1f 1s], route 3.0* [187c 0q 0f 0s], net 3.0* [182c 0q 0f 0s], find 3.0* [159c 0q 0f 0s], regsvr32 3.0* [147c 281q 0f 0s], Windows Version 3.0* [132c 34q 0f 0s], attrib 3.0* [106c 0q 0f 0s], tasklist 3.0* [71c 187q 1f 0s], ftp 3.0* [0c 0q 0f 0s], curl 3.0* [0c 0q 68f 43724s], Volume Control 3.0* [0c 0q 1f 288s], arp 3.0* [0c 0q 0f 0s], hostname 3.0* [0c 2522q 0f 0s], Backup and Restore 3.0 [256c 0q 0f 0s], HyperTerminal 2.9 [265c 145q 7f 0s], MS-DOS Editor 2.8 [1426c 0q 0f 0s], robocopy 2.8 [1951c 1797q 0f 0s] ...

## Memory leak (13)

fc 2.0 [96c 75q 0f 0s], Resource Monitor 2.0 [374c 130q 1f 0s], schtasks 1.9 [1329c 955q 0f 0s], cacls 1.8 [78c 58q 0f 0s], subst 1.7 [371c 78q 1f 0s], forfiles 1.7 [49c 96q 0f 0s], Windows Chat 1.5 [88c 5774q 2f 0s], fsutil 1.5 [516c 48q 0f 0s], Purble Place 1.4 [9738c 0q 0f 0s], certutil 1.4 [0c 158q 0f 0s], Hover! 1.2 [1343c 10773q 2f 0s], WBAdmin 1.1 [80c 46q 0f 0s], tar 0.5 [7405c 0q 0f 0s]

## Race condition (5)

Recovery Console 1.9 [111c 24q 0f 0s], Groove Music 1.9 [1438c 29q 0f 0s], Windows Easy Transfer 1.8 [223c 20q 0f 0s], Microsoft 3D Viewer 1.6 [1526c 0q 0f 0s], Windows Update Standalone Installer 1.6 [2361c 0q 0f 0s]

## Heisenbug (27)

Windows Address Book 1.9 [127c 0q 0f 0s], Feedback Hub 1.9 [311c 0q 0f 0s], ClipBook Viewer 1.9 [74c 0q 1f 0s], Utility Manager 1.9 [0c 0q 0f 0s], eventcreate 1.8 [1077c 4q 0f 0s], Windows DVD Maker 1.7 [244c 0q 0f 0s], Windows Speech Recognition 1.7 [185c 6q 0f 0s], Cardfile 1.7 [263c 0q 0f 0s], Windows Messaging 1.7 [85c 0q 0f 0s], extrac32 1.5 [917c 0q 0f 0s], Font Viewer 1.5 [0c 0q 2f 335s], Diskcomp 1.4 [0c 0q 0f 0s], Direct Cable Connection 1.4 [117c 0q 0f 170s], Windows Mobility Center 1.2 [161c 2q 0f 0s], InkBall 1.2 [619c 0q 0f 0s], Windows Journal 1.1 [251c 0q 0f 0s], Bootcfg 1.1 [0c 0q 0f 0s], MSCDEX 1.0 [201c 0q 0f 0s], Windows File Recovery 1.0 [239c 0q 0f 0s], Hyperbowl Plus! Edition 1.0* [340c 0q 0f 0s], People 1.0 [205c 0q 1f 110s], Sysedit 1.0* [53c 0q 0f 0s], replace 1.0* [40c 0q 3f 0s], label 1.0* [23c 0q 0f 0s], finger 0.9 [0c 0q 9f 0s], Windows Meeting Space 0.8 [75c 0q 0f 0s], Exe2bin 0.8 [74c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

# Scoring: mac-bundled-app (Name a program that came with a Mac)

113 answers (Bit Flip and Works on my machine left out); 54 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 16 (14%) | 16 | 0 |
| npe | 54 (48%) | 49 | 0 |
| leak | 5 (4%) | 16 | 0 |
| race | 2 (2%) | 13 | 0 |
| heisenbug | 36 (32%) | 19 | 0 |

Same tier as today: 82/113 (73%).

## Off-by-one (16)

iTunes 6.0* [18816c 3399q 5f 183s 0p], GarageBand 6.0* [9544c 16q 0f 0s 0p], FaceTime 6.0* [6743c 79q 0f 0s 0p], Time Machine 6.0* [2034c 551q 10f 77s 0p], Terminal 6.0* [1985c 444q 0f 0s 0p], Calculator 6.0* [847c 458q 1f 0s 0p], Finder 5.4 [5849c 0q 1f 0s 0p], Safari 5.1 [12336c 0q 3f 0s 0p], QuickTime Player 5.0* [3264c 862q 2f 0s 0p], iMovie 5.0* [3155c 55q 0f 0s 0p], Notes 5.0* [2761c 26q 0f 0s 0p], Pages 5.0* [2401c 0q 0f 0s 0p], TextEdit 5.0* [1931c 264q 1f 0s 0p], Keynote 5.0* [1284c 0q 2f 0s 0p], Calendar 5.0* [815c 2573q 5f 0s 0p], Mail 4.7 [1799c 466q 1f 0s 0p]

## Null pointer exception (54)

Preview 4.3 [2574c 45q 1f 6s 0p], Maps 4.0* [10792c 9525q 2f 0s 0p], System Settings 4.0* [4431c 154q 33f 0s 0p], iPhoto 4.0* [1353c 2754q 3f 0s 0p], Photo Booth 4.0* [1050c 6q 0f 0s 0p], Reminders 4.0* [407c 474q 2f 0s 0p], Contacts 4.0* [323c 4323q 4f 0s 0p], Chess 4.0* [0c 0q 0f 0s 0p], Disk Utility 3.4 [7288c 253q 0f 0s 0p], Find My 3.0* [9914c 0q 1f 0s 0p], iWork 3.0* [2303c 121q 0f 0s 0p], iChat 3.0* [1232c 4574q 0f 0s 0p], Weather 3.0* [1215c 0q 7f 0s 0p], MacPaint 3.0* [1160c 0q 0f 0s 0p], Podcasts 3.0* [1080c 137q 0f 0s 0p], iLife 3.0* [802c 5q 0f 0s 0p], Clock 3.0* [469c 0q 1f 0s 0p], Stickies 3.0* [337c 4q 2f 3s 0p], Dictionary 3.0* [300c 0q 0f 0s 0p], Screenshot 3.0* [0c 5365q 1f 0s 0p], Books 3.0* [0c 304q 1f 0s 0p], News 3.0* [0c 40q 2f 0s 0p], Apple TV 3.0* [0c 610q 0f 0s 0p], Console 3.0* [0c 0q 0f 0s 0p], Installer 3.0* [0c 0q 3f 0s 0p], DVD Player 3.0* [0c 0q 0f 0s 0p], Archive Utility 3.0* [0c 0q 0f 0s 0p], Activity Monitor 3.0 [0c 50q 4f 0s 0p], HyperCard 2.9 [3424c 11q 0f 0s 0p], Disk First Aid 2.9 [87c 0q 0f 0s 0p], Numbers 2.8 [1187c 12189q 0f 0s 0p], Network Utility 2.6 [0c 0q 0f 0s 0p], Keychain Access 2.5 [4843c 2127q 36f 0s 0p], Font Book 2.5 [546c 0q 0f 0s 0p], Boot Camp Assistant 2.5 [2370c 899q 0f 0s 0p], iDVD 2.5 [308c 4q 0f 0s 0p], Disk Copy 2.4 [48c 0q 0f 0s 0p], Drive Setup 2.4 [0c 0q 0f 0s 0p], Image Capture 2.4 [0c 374q 0f 0s 0p], Dashboard 2.3 [669c 0q 1f 0s 0p], Automator 2.3 [788c 1378q 0f 0s 0p], System Information 2.3 [0c 158q 0f 0s 0p], Script Editor 2.3 [163c 0q 0f 0s 0p], Migration Assistant 2.1 [0c 21q 5f 0s 0p], Grab 2.1 [0c 0q 2f 0s 0p], Chooser 2.0 [0c 0q 0f 0s 0p], Home 2.0* [3659c 0q 1f 0s 0p], Passwords 2.0* [1174c 14037q 0f 0s 0p], AppleWorks 2.0* [962c 2q 0f 0s 0p], MacWrite 2.0* [379c 0q 0f 0s 0p], SimpleText 2.0* [180c 0q 1f 0s 0p], Screen Sharing 2.0* [0c 435q 0f 0s 0p], Printer Setup Utility 2.0* [0c 0q 0f 0s 0p], Shortcuts 1.8 [5077c 3946q 1f 0s 0p]^

## Memory leak (5)

Freeform 1.9 [1534c 49q 0f 0s 0p], iWeb 1.9 [482c 31q 0f 0s 0p], Voice Memos 1.0* [6282c 0q 0f 0s 0p], Control Panel 0.9 [0c 350q 0f 0s 0p], Note Pad 0.9 [0c 1137q 2f 0s 0p]

## Race condition (2)

iSync 1.7 [179c 4q 32f 0s 0p], Alarm Clock 0.0* [0c 10q 4f 0s 0p]

## Heisenbug (36)

TeachText 1.9 [78c 0q 0f 0s 0p], AirPort Utility 1.9 [0c 0q 0f 0s 0p], Key Caps 1.9 [0c 0q 0f 0s 0p], Feedback Assistant 1.8 [0c 0q 0f 0s 0p], Graphing Calculator 1.8 [0c 0q 1f 0s 0p], Front Row 1.7 [863c 9q 0f 0s 0p], Network Browser 1.7 [0c 0q 0f 0s 0p], Apple Video Player 1.7 [0c 0q 0f 0s 0p], Font/DA Mover 1.7 [162c 0q 0f 0s 0p], PictureViewer 1.6 [0c 0q 0f 0s 0p], Launcher 1.5 [0c 0q 2f 0s 0p], Journal 1.5 [544c 0q 1f 0s 0p], Digital Color Meter 1.5 [0c 0q 0f 0s 0p], Apple CD Audio Player 1.5 [0c 0q 0f 0s 0p], ColorSync Utility 1.5 [101c 0q 0f 0s 0p], Scrapbook 1.5 [0c 0q 1f 0s 0p], Apple HD SC Setup 1.4 [26c 0q 0f 0s 0p], Apple File Exchange 1.4 [0c 0q 0f 0s 0p], VoiceOver Utility 1.4 [636c 0q 0f 0s 0p], Folder Actions Setup 1.4 [0c 0q 0f 0s 0p], Audio MIDI Setup 1.3 [0c 0q 0f 0s 0p], Apple System Profiler 1.3 [0c 0q 0f 0s 0p], Wireless Diagnostics 1.2 [0c 0q 0f 0s 0p], Bluetooth File Exchange 1.2 [0c 0q 0f 0s 0p], At Ease 1.2 [348c 0q 0f 0s 0p], Directory Utility 1.0 [0c 0q 0f 0s 0p], Translate 1.0* [981c 0q 4f 0s 0p], Stocks 1.0* [0c 0q 0f 0s 0p], Find File 1.0* [0c 0q 0f 0s 0p], Internet Connect 1.0* [0c 0q 0f 0s 0p], Ticket Viewer 1.0* [0c 0q 0f 0s 0p], Puzzle 1.0* [0c 0q 2f 0s 0p], iPhone Mirroring 0.8 [0c 0q 0f 0s 0p], Cyberdog 0.8 [478c 0q 0f 0s 0p], ODBC Administrator 0.3 [0c 0q 0f 0s 0p], Jigsaw Puzzle 0.0* [0c 0q 1f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
